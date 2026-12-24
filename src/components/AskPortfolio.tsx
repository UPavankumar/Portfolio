import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ask, type ChatMsg } from "../lib/ask";
import {
  EMPTY_VISITOR,
  firstName,
  hasContactIntent,
  isDecline,
  leadEnabled,
  loadVisitor,
  looksLikeBadEmail,
  readDetails,
  saveVisitor,
  sendLead,
  type Visitor,
} from "../lib/lead";
import { ALFRED_EVENT } from "../lib/alfred";
import { profile } from "../data/resume";
import { CheckCircle, PaperPlaneRight, Plus, X } from "@phosphor-icons/react";

/** `flow` marks Alfred's own name/email exchanges, which are kept out of the AI's context. */
type Msg = { from: "you" | "bot"; text: string; flow?: boolean };
type Awaiting = "name" | "email" | null;

const SUGGESTIONS = [
  "What has he built with voice AI?",
  "Is he a fit for an AI engineer role?",
  "What's his tech stack?",
  "How do I contact him?",
];

const GREETING =
  "Good day. I'm Alfred, Mr. Pavan Kumar's personal assistant. May I have the pleasure of knowing your name? Or, if you prefer, simply ask your question.";

const welcomeBack = (name: string) =>
  `Welcome back, ${firstName(name)}. What would you like to know about Mr. Kumar?`;

const greetingFor = (v: Visitor): Msg => ({ from: "bot", text: v.name ? welcomeBack(v.name) : GREETING, flow: true });

/** Does the message ask something, beyond introducing the visitor? */
const asksSomething = (t: string) =>
  /\?/.test(t) ||
  /\b(what|how|who|why|where|when|which|tell me|show me|can you|could you|does he|is he|has he|did he|do you|explain|describe|walk me)\b/i.test(t);

const newChatId = () => "chat_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function AskPortfolio() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greetingFor(EMPTY_VISITOR)]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [visitor, setVisitor] = useState<Visitor>(EMPTY_VISITOR);
  const [awaiting, setAwaiting] = useState<Awaiting>("name");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Refs mirror state for async code and page-exit handlers, which would otherwise see stale values.
  const msgsRef = useRef(msgs);
  msgsRef.current = msgs;
  const visitorRef = useRef(visitor);
  const awaitingRef = useRef<Awaiting>("name");
  const chatIdRef = useRef("");
  const answeredRef = useRef(0); // AI answers given in this chat
  const emailAsksRef = useRef(0); // times Alfred has offered to pass on the visitor's email
  const emailDeclinedRef = useRef(false);
  const lastSentRef = useRef(""); // what the last lead send contained, to avoid duplicates
  const abortRef = useRef<AbortController | null>(null);

  const expect = (next: Awaiting) => {
    awaitingRef.current = next;
    setAwaiting(next);
  };

  const updateVisitor = (found: Partial<Visitor>) => {
    const next = { ...visitorRef.current };
    for (const [k, v] of Object.entries(found) as [keyof Visitor, string][]) {
      // Company and role: first mention wins; name and email: the latest correction wins.
      if (v && (k === "name" || k === "email" || !next[k])) next[k] = v;
    }
    visitorRef.current = next;
    setVisitor(next);
    saveVisitor(next);
    return next;
  };

  // Restore the visitor from earlier in this tab (client only, so the server render stays identical).
  useEffect(() => {
    chatIdRef.current = newChatId();
    const saved = loadVisitor();
    if (!saved.name && !saved.email) return;
    visitorRef.current = saved;
    setVisitor(saved);
    if (saved.name && !msgsRef.current.some((m) => m.from === "you")) {
      setMsgs([greetingFor(saved)]);
      expect(null);
    }
  }, []);

  const pushLead = useCallback((event: "contact_shared" | "chat_ended", closing = false) => {
    const v = visitorRef.current;
    const userCount = msgsRef.current.filter((m) => m.from === "you").length;
    const signature = `${chatIdRef.current}|${userCount}|${v.name}|${v.email}|${v.phone}`;
    if (signature === lastSentRef.current) return;
    if (sendLead({ chatId: chatIdRef.current, event, visitor: v, msgs: msgsRef.current, closing })) {
      lastSentRef.current = signature;
    }
  }, []);

  const close = useCallback(() => {
    pushLead("chat_ended");
    setOpen(false);
  }, [pushLead]);

  // Auto-scroll to the newest message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open, streaming]);

  // Escape closes the panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Send the lead if the tab is closed or hidden mid-conversation
  useEffect(() => {
    const onExit = () => pushLead("chat_ended", true);
    const onHide = () => document.visibilityState === "hidden" && onExit();
    window.addEventListener("pagehide", onExit);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", onExit);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [pushLead]);

  // Focus the input when the chat opens or Alfred is waiting on an answer
  useEffect(() => {
    if (open && !busy) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open, busy]);

  const handleNewChat = useCallback(() => {
    pushLead("chat_ended");
    abortRef.current?.abort();
    chatIdRef.current = newChatId();
    answeredRef.current = 0;
    emailAsksRef.current = 0;
    emailDeclinedRef.current = false;
    setMsgs([greetingFor(visitorRef.current)]);
    expect(visitorRef.current.name ? null : "name");
    setInput("");
    setBusy(false);
    setStreaming(false);
  }, [pushLead]);

  const bot = (text: string, flow = true) => setMsgs((m) => [...m, { from: "bot", text, flow }]);

  /** Mark the latest visitor message as handled by the name/email flow (kept out of AI context). */
  const consumeLastUserMsg = () =>
    setMsgs((m) => {
      const copy = [...m];
      for (let i = copy.length - 1; i >= 0; i--) {
        if (copy[i].from === "you") {
          copy[i] = { ...copy[i], flow: true };
          break;
        }
      }
      return copy;
    });

  /**
   * Handle replies to "what's your name?" / "may I take your email?".
   * Returns true when the message was fully handled and needs no AI answer.
   */
  function handleFlow(q: string, found: Partial<Visitor>, before: Visitor): boolean {
    const v = visitorRef.current;
    const first = firstName(v.name);
    const step = awaitingRef.current;

    if (step === "name") {
      expect(null);
      if (found.name && q.split(/\s+/).length <= 6 && !asksSomething(q)) {
        consumeLastUserMsg();
        bot(
          `A pleasure to meet you, ${first}. How may I help? I can tell you about Mr. Kumar's Voice AI work, his automation platforms, his technical stack, or how to reach him.`,
        );
        return true;
      }
      if (!found.name && isDecline(q)) {
        consumeLastUserMsg();
        bot("Quite all right. What would you like to know about Mr. Kumar?");
        return true;
      }
      return false; // A question (perhaps with a name in it): let the AI answer.
    }

    if (step === "email") {
      if (found.email) {
        expect(null);
        const question = asksSomething(q.replace(found.email, ""));
        if (!question) consumeLastUserMsg();
        bot(
          `Thank you${first ? `, ${first}` : ""}. I've passed ${v.email} to Mr. Kumar, and he'll be in touch with you directly.` +
            (question ? "" : " Is there anything else you'd like to know in the meantime?"),
        );
        return !question;
      }
      if (looksLikeBadEmail(q)) {
        consumeLastUserMsg();
        bot(`That address looks incomplete. Could you check it? Or say "skip" if you'd rather not share it.`);
        return true;
      }
      if (isDecline(q)) {
        expect(null);
        emailDeclinedRef.current = true;
        consumeLastUserMsg();
        bot(
          `Of course, no need at all. Should you change your mind, you can reach him at ${profile.email}. Is there anything else I can tell you?`,
        );
        return true;
      }
      if (found.name && !before.name && !asksSomething(q)) {
        consumeLastUserMsg();
        bot(`Thank you, ${first}. And the best email address to reach you?`);
        return true; // still waiting for the email
      }
      expect(null);
      return false; // They moved on to a question.
    }
    return false;
  }

  async function send(text: string) {
    const q = text.trim().slice(0, 600);
    if (!q || busy) return;
    setInput("");

    const step = awaitingRef.current;
    const before = visitorRef.current;
    const found = readDetails(q, {
      expectName: step === "name" || (step === "email" && !before.name),
      expectEmail: step === "email",
      haveName: Boolean(before.name),
    });
    const v = updateVisitor(found);
    const newEmail = Boolean(found.email && found.email !== before.email);

    // History for the AI, before this message is added. Name/email exchanges are left out.
    const history: ChatMsg[] = msgsRef.current
      .filter((m) => !m.flow && m.text.trim())
      .map((m) => ({ role: m.from === "you" ? "user" : "assistant", content: m.text }));

    setMsgs((m) => [...m, { from: "you", text: q }]);
    const handled = handleFlow(q, found, before);
    // msgsRef is refreshed on render; make sure the lead below includes this message.
    msgsRef.current = [...msgsRef.current, { from: "you", text: q }];
    if (newEmail) pushLead("contact_shared");
    if (handled) return;

    const gen = chatIdRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    setStreaming(true);
    setMsgs((m) => [...m, { from: "bot", text: "" }]);

    const appendToLast = (chunk: string, replace = false) =>
      setMsgs((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last?.from !== "bot") return prev;
        copy[copy.length - 1] = { ...last, text: replace ? chunk : last.text + chunk };
        return copy;
      });

    try {
      const answer = await ask(q, {
        history,
        visitor: { name: v.name, email: v.email, company: v.company, role: v.role },
        signal: controller.signal,
        onChunk: (chunk) => gen === chatIdRef.current && appendToLast(chunk),
      });
      if (gen !== chatIdRef.current) return; // A new chat was started meanwhile.

      // Built-in answers (offline fallback) arrive whole rather than streamed.
      setMsgs((prev) => {
        const last = prev[prev.length - 1];
        if (last?.from === "bot" && !last.text) {
          const copy = [...prev];
          copy[copy.length - 1] = { from: "bot", text: answer || "My apologies, I couldn't answer just now. Please try again." };
          return copy;
        }
        return prev;
      });
      answeredRef.current += 1;

      // Offer to pass the visitor's email to Pavan: when they show intent to get in touch,
      // or once after a couple of questions. Never more than twice, never after a "no".
      const cur = visitorRef.current;
      const intent = hasContactIntent(q);
      if (
        leadEnabled &&
        !cur.email &&
        !emailDeclinedRef.current &&
        awaitingRef.current === null &&
        ((intent && emailAsksRef.current < 2) || (answeredRef.current >= 2 && emailAsksRef.current === 0))
      ) {
        emailAsksRef.current += 1;
        setStreaming(false);
        await wait(450);
        if (gen !== chatIdRef.current) return;
        const who = cur.name ? `${firstName(cur.name)}, if` : "If";
        bot(
          cur.name
            ? `${who} you'd like Mr. Kumar to follow up with you personally, I'd be glad to pass along your email address. Just type it here, or say "skip".`
            : `${who} you'd like Mr. Kumar to follow up with you personally, I'd be glad to pass along your name and email address. Just type them here, or say "skip".`,
        );
        expect("email");
      }
    } finally {
      if (gen === chatIdRef.current) {
        setBusy(false);
        setStreaming(false);
      }
    }
  }

  // Let any page open Alfred (optionally with a question already asked) via openAlfred()
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    const onOpen = (e: Event) => {
      const question = (e as CustomEvent<{ question?: string }>).detail?.question;
      setOpen(true);
      if (question) setTimeout(() => sendRef.current(question), 250);
    };
    window.addEventListener(ALFRED_EVENT, onOpen);
    return () => window.removeEventListener(ALFRED_EVENT, onOpen);
  }, []);

  // Hide the hero's own Alfred card while the full chat is open (CSS reads this flag).
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.alfredOpen = "1";
    else delete root.dataset.alfredOpen;
    return () => {
      delete root.dataset.alfredOpen;
    };
  }, [open]);

  // On narrow screens the hero card is already the assistant: hide the launcher while it is on screen.
  const [narrow, setNarrow] = useState(false);
  const [heroCardOnScreen, setHeroCardOnScreen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const card = document.querySelector("[data-alfred-card]");
    let io: IntersectionObserver | undefined;
    if (card) {
      io = new IntersectionObserver(([entry]) => setHeroCardOnScreen(entry.isIntersecting), { threshold: 0.2 });
      io.observe(card);
    }
    return () => {
      mq.removeEventListener("change", sync);
      io?.disconnect();
    };
  }, []);

  const hasUserMsgs = msgs.some((m) => m.from === "you");
  const placeholder = awaiting === "name" ? "Your name, or a question…" : "Your message to Alfred…";

  return (
    <>
      {/* Launcher button */}
      <AnimatePresence>
        {!open && !(narrow && heroCardOnScreen) && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileTap={{ scale: 0.97 }}
            className="alfred-launcher group fixed bottom-5 right-5 z-[9995] flex items-center gap-3 rounded-full border border-line/80 bg-panel/95 py-2 pl-2 pr-5 text-[15px] font-medium text-fg shadow-[0_18px_50px_-16px_rgba(0,0,0,0.65)] backdrop-blur transition-colors duration-200 hover:border-acc/50"
            aria-expanded={open}
          >
            <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-acc to-acc-deep text-[13px] font-semibold text-white shadow-inner">
              A
            </span>
            <span className="alfred-launcher-copy flex flex-col items-start leading-tight">
              <span className="text-[14px] font-semibold">Ask Alfred</span>
              <span className="text-[11px] text-mut">Answers about Pavan, in seconds</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel & mobile backdrop */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="pointer-events-auto fixed inset-0 z-[99998] bg-ink/70 backdrop-blur-sm sm:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 bottom-3 z-[99999] flex h-[38rem] max-h-[88svh] origin-bottom-right flex-col overflow-hidden rounded-[1.5rem] border border-line bg-panel shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[26rem]"
              role="dialog"
              aria-label="Chat with Alfred, Pavan's assistant"
            >
              <header className="relative flex items-center gap-3 border-b border-line px-4 py-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-acc to-acc-deep text-[14px] font-semibold text-white shadow-inner">
                  A
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold tracking-tight text-fg">
                    Alfred<span className="ml-1.5 font-normal text-mut">· Pavan’s assistant</span>
                  </p>
                  {visitor.email ? (
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11.5px] text-ok" title={visitor.email}>
                      <CheckCircle size={12} weight="fill" aria-hidden /> Pavan will follow up by email
                    </p>
                  ) : (
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-mut">
                      <span className="size-1.5 rounded-full bg-ok shadow-[0_0_0_3px_rgba(52,199,123,0.15)]" />
                      Online
                      {visitor.name && <span className="truncate">· talking with {firstName(visitor.name)}</span>}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleNewChat}
                  aria-label="Start a new chat"
                  title="New chat"
                  className="grid size-8 place-items-center rounded-lg text-mut transition-colors hover:bg-panel-light hover:text-fg"
                >
                  <Plus size={16} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close chat"
                  className="grid size-8 place-items-center rounded-lg text-mut transition-colors hover:bg-panel-light hover:text-fg"
                >
                  <X size={16} aria-hidden />
                </button>
              </header>

              <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
                {msgs.map((m, i) =>
                  m.from === "you" ? (
                    <div key={i} className="flex justify-end">
                      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-acc px-3.5 py-2.5 text-[14px] leading-relaxed text-ink">
                        {m.text}
                      </div>
                    </div>
                  ) : (
                    <div key={i} className="flex gap-2.5">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-acc to-acc-deep text-[11px] font-semibold text-white">
                        A
                      </span>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="break-words text-[14px] leading-relaxed text-fg">
                          {m.text ? <RichText text={m.text} /> : null}
                          {!m.text && streaming && i === msgs.length - 1 && (
                            <span className="flex gap-1 py-1.5" aria-label="Alfred is typing">
                              {[0, 1, 2].map((d) => (
                                <span key={d} className="size-1.5 animate-pulse rounded-full bg-mut" style={{ animationDelay: `${d * 0.15}s` }} />
                              ))}
                            </span>
                          )}
                          {streaming && i === msgs.length - 1 && m.text && (
                            <span className="caret ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-acc" />
                          )}
                        </div>
                      </div>
                    </div>
                  ),
                )}

                {!hasUserMsgs && (
                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-dim">Try one of these</p>
                    <div className="grid gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => send(s)}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-panel-light/40 px-3.5 py-2.5 text-left text-[13px] text-fg/90 transition-colors hover:border-acc/50 hover:bg-panel-light"
                        >
                          <span>{s}</span>
                          <span className="text-mut transition-colors group-hover:text-acc">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-line px-3 pb-4 pt-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="flex items-end gap-2 rounded-2xl border border-line bg-panel-light/60 p-1.5 pl-3.5 transition-colors focus-within:border-acc/60"
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    name="alfred-message"
                    aria-label="Your message to Alfred"
                    placeholder={placeholder}
                    autoComplete={awaiting === "email" ? "email" : awaiting === "name" ? "name" : "off"}
                    maxLength={600}
                    disabled={busy}
                    className="min-w-0 flex-1 bg-transparent py-2.5 text-[14.5px] text-fg outline-none placeholder:text-dim disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={busy || !input.trim()}
                    aria-label="Send message"
                    className="grid size-9 shrink-0 place-items-center rounded-xl bg-acc text-ink transition-[background-color,transform] duration-200 hover:bg-fg active:scale-95 disabled:opacity-40"
                  >
                    <PaperPlaneRight size={16} weight="fill" aria-hidden />
                  </button>
                </form>
                <p className="mt-2.5 px-1 text-[12px] leading-snug text-dim">
                  Answers come from Pavan’s own project notes. Ask him to pass anything on.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ---------------------------------------------------------------------------
// Light formatting for Alfred's replies: paragraphs, "- " bullets, **bold**, and clickable
// emails / links. Built as React nodes, so model output is never injected as HTML.
// ---------------------------------------------------------------------------

const INLINE =
  /(\*\*[^*\n]+\*\*|[\w.+-]+@[\w-]+\.[\w.-]*\w|https?:\/\/[^\s)]+[^\s).,;:!?]|(?:www\.|linkedin\.com\/|github\.com\/|portfolio-u-pavan-kumar\.web\.app)[^\s)]*[^\s).,;:!?])/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    const link = "underline decoration-acc/50 underline-offset-2 hover:decoration-acc";
    if (/^[\w.+-]+@[\w-]+\./.test(part))
      return <a key={i} href={`mailto:${part}`} className={link}>{part}</a>;
    if (/^(https?:\/\/|www\.|linkedin\.com|github\.com|portfolio-u-pavan-kumar)/.test(part)) {
      const href = part.startsWith("http") ? part : `https://${part}`;
      // Pages of this site open in place, so the conversation carries on.
      if (href.startsWith(profile.site))
        return <Link key={i} to={href.slice(profile.site.length) || "/"} className={link}>{part}</Link>;
      return <a key={i} href={href} target="_blank" rel="noreferrer" className={link}>{part}</a>;
    }
    return part;
  });
}

function RichText({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={blocks.length} className="list-disc space-y-1 pl-4 marker:text-mut">
        {bullets.map((b, i) => <li key={i}>{inline(b)}</li>)}
      </ul>,
    );
    bullets = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bullet = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      bullets.push(bullet[1]);
      continue;
    }
    flush();
    if (line) blocks.push(<p key={blocks.length}>{inline(line.replace(/^#+\s*/, ""))}</p>);
  }
  flush();
  return <div className="space-y-2">{blocks}</div>;
}

