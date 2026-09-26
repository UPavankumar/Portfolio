import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ask, extractName, type ChatMsg } from "../lib/ask";
import { getVisitorJourneyData } from "../lib/tracker";
import { ALFRED_EVENT } from "../lib/alfred";
import { PaperPlaneRight, Plus, X } from "@phosphor-icons/react";

const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL as string | undefined;

// Join all messages into a readable transcript
function buildTranscript(msgs: { from: string; text: string }[]): string {
  return msgs
    .filter((m) => m.text && m.text.trim())
    .map((m) => `${m.from === "you" ? "User" : "Alfred"}: ${m.text.trim()}`)
    .join("\n\n");
}

// First user message — used as the "topic"
function firstQuestion(msgs: { from: string; text: string }[]): string {
  const userMsgs = msgs.filter((m) => m.from === "you" && m.text && m.text.trim());
  return userMsgs[0]?.text.trim().slice(0, 300) || "(no question)";
}

// Extract visitor details from their messages — no AI, just regex/pattern matching
function extractVisitorDetails(msgs: { from: string; text: string }[]): {
  email: string;
  phone: string;
  company: string;
  role: string;
} {
  const allUserText = msgs
    .filter((m) => m.from === "you" && m.text)
    .map((m) => m.text)
    .join(" ");

  // Email — standard regex
  const emailMatch = allUserText.match(
    /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/
  );

  // Phone — 7+ digit sequences with optional +, -, spaces, parens
  const phoneMatch = allUserText.match(
    /(?:\+?\d{1,3}[\s\-]?)?\(?\d{2,5}\)?[\s\-]?\d{3,5}[\s\-]?\d{3,5}/
  );

  // Company — patterns like "work at X", "from X", "company is X", "at X company"
  const companyPatterns = [
    /(?:work(?:ing)?\s+(?:at|for|with)|from|company\s+(?:is|called)|at)\s+([A-Z][A-Za-z0-9\s&.\-]{1,40}?)(?:\s*[.,;!?]|\s+(?:and|as|where|i |we |my |for |since|in ))/i,
    /(?:represent(?:ing)?|belong\s+to|part\s+of|joined)\s+([A-Z][A-Za-z0-9\s&.\-]{1,40}?)(?:\s*[.,;!?]|\s+(?:and|as|where|i |we |my ))/i,
  ];
  let company = "";
  for (const p of companyPatterns) {
    const m = allUserText.match(p);
    if (m?.[1]) {
      company = m[1].trim();
      break;
    }
  }

  // Role/title — patterns like "I'm a developer", "I work as a PM", "my role is"
  const rolePatterns = [
    /(?:i'?m\s+a(?:n)?\s+|i\s+am\s+a(?:n)?\s+|work\s+as\s+a(?:n)?\s+|my\s+(?:role|title|position|designation)\s+is\s+)([A-Za-z\s]{2,40}?)(?:\s*[.,;!?]|\s+(?:at|in|from|and|with|for|here|who|looking))/i,
  ];
  let role = "";
  for (const p of rolePatterns) {
    const m = allUserText.match(p);
    if (m?.[1]) {
      role = m[1].trim();
      break;
    }
  }

  return {
    email: emailMatch?.[0] || "",
    phone: phoneMatch?.[0] || "",
    company,
    role,
  };
}

// Fire-and-forget lead capture — no AI, just raw data + pattern extraction
function sendLead(
  msgs: { from: string; text: string }[],
  userName: string | null
): boolean {
  const userMsgs = msgs.filter((m) => m.from === "you" && m.text.trim());
  if (!WEBHOOK_URL || userMsgs.length < 1) return false;

  const details = extractVisitorDetails(msgs);
  const journey = getVisitorJourneyData();

  const payload = JSON.stringify({
    name: userName || "Unknown Visitor",
    email: details.email,
    phone: details.phone,
    company: details.company,
    role: details.role,
    topic: firstQuestion(msgs),
    transcript: buildTranscript(msgs),
    timestamp: new Date().toISOString(),
    referrer: document.referrer || "direct",
    navigationPath: journey.pathSummary,
    timeOnSite: journey.durationFormatted,
    visitorJourney: journey,
  });

  // Use fetch with keepalive: true — preserves POST method across Google Apps Script 302 redirects
  fetch(WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain" },
    body: payload,
  }).catch(() => {});

  return true;
}

type Msg = { from: "you" | "bot"; text: string };

const SUGGESTIONS = [
  "What has he built with voice AI?",
  "What's his stack?",
  "How do I contact him?",
];

const GREETING =
  "Good day. I'm Alfred, Mr. Pavan Kumar's personal assistant. May I have the pleasure of knowing your name?";

export default function AskPortfolio() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep refs in sync with state for pagehide / unload events
  const msgsRef = useRef(msgs);
  const userNameRef = useRef(userName);
  const leadSentRef = useRef(false);

  useEffect(() => {
    msgsRef.current = msgs;
  }, [msgs]);

  useEffect(() => {
    userNameRef.current = userName;
  }, [userName]);

  // Lead capture wrapper using latest refs
  const triggerLeadCapture = useCallback(() => {
    if (leadSentRef.current) return;
    const sent = sendLead(msgsRef.current, userNameRef.current);
    if (sent) leadSentRef.current = true;
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open, streaming]);

  // Escape to close — fire lead capture first
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerLeadCapture();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, triggerLeadCapture]);

  // Fire lead capture if tab is closed or navigated away
  useEffect(() => {
    const handleExit = () => triggerLeadCapture();
    window.addEventListener("pagehide", handleExit);
    window.addEventListener("beforeunload", handleExit);
    return () => {
      window.removeEventListener("pagehide", handleExit);
      window.removeEventListener("beforeunload", handleExit);
    };
  }, [triggerLeadCapture]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  // Reset conversation — capture lead from the old session first
  const handleNewChat = useCallback(() => {
    triggerLeadCapture();
    leadSentRef.current = false;
    setMsgs([{ from: "bot", text: GREETING }]);
    setInput("");
    setBusy(false);
    setStreaming(false);
    setUserName(null);
  }, [triggerLeadCapture]);

  const userMsgCount = msgs.filter((m) => m.from === "you").length;

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");

    // Extract name from input (mirrors Streamlit logic)
    const detectedName = extractName(q);
    if (detectedName) setUserName(detectedName);

    const history: ChatMsg[] = msgs.map((m) => ({
      role: m.from === "you" ? "user" : "assistant",
      content: m.text,
    }));

    leadSentRef.current = false;
    setMsgs((m) => [...m, { from: "you", text: q }]);
    setBusy(true);
    setStreaming(true);

    // Add a placeholder bot message that we'll stream into
    setMsgs((m) => [...m, { from: "bot", text: "" }]);

    try {
      const ans = await ask(
        q,
        history,
        // onChunk: append each token to the last (bot) message
        (chunk) => {
          setMsgs((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = {
              from: "bot",
              text: copy[copy.length - 1].text + chunk,
            };
            return copy;
          });
        },
        userMsgCount + 1 // +1 because we just added one
      );

      // Fallback: If streaming didn't produce text (e.g. fallback to local answer or API error), fill in the complete answer
      setMsgs((prev) => {
        const copy = [...prev];
        const lastIndex = copy.length - 1;
        if (lastIndex >= 0 && copy[lastIndex].from === "bot" && !copy[lastIndex].text) {
          copy[lastIndex] = { from: "bot", text: ans };
        }
        return copy;
      });
    } finally {
      setBusy(false);
      setStreaming(false);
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

  return (
    <>
      {/* Launcher button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileTap={{ scale: 0.97 }}
            className="fixed bottom-5 right-5 z-[9995] flex items-center gap-2.5 rounded-full bg-acc py-2 pl-2 pr-5 text-[15px] font-semibold text-ink shadow-[0_16px_40px_-12px_rgba(47,127,181,0.7)] transition-colors duration-200 hover:bg-fg"
            aria-expanded={open}
          >
            <span className="grid size-8 place-items-center rounded-full bg-ink/15 text-sm font-semibold">A</span>
            Ask Alfred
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
              onClick={() => { triggerLeadCapture(); setOpen(false); }}
              className="pointer-events-auto fixed inset-0 z-[99998] bg-ink/70 backdrop-blur-sm sm:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-3 left-3 right-3 z-[99999] flex h-[34rem] max-h-[85svh] origin-bottom-right flex-col overflow-hidden rounded-[1.25rem] border border-line bg-panel shadow-[0_40px_100px_-30px_rgba(3,10,20,0.95)] sm:bottom-5 sm:left-auto sm:right-5 sm:w-[25rem]"
              role="dialog"
              aria-label="Chat with Alfred, Pavan's assistant"
            >
              <div className="flex items-center gap-3 border-b border-line py-3 pl-4 pr-2">
                <span className="grid size-9 place-items-center rounded-xl bg-acc-deep text-sm font-semibold text-white">A</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold text-fg">
                    Alfred{userName && <span className="font-normal text-mut">, talking with {userName}</span>}
                  </p>
                  <p className="flex items-center gap-1.5 text-[12px] text-ok">
                    <span className="size-1.5 rounded-full bg-ok" /> Online
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNewChat}
                  aria-label="Start a new chat"
                  title="New chat"
                  className="grid size-9 place-items-center rounded-full text-mut transition-colors hover:bg-panel-light hover:text-fg"
                >
                  <Plus size={17} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => { triggerLeadCapture(); setOpen(false); }}
                  aria-label="Close chat"
                  className="grid size-9 place-items-center rounded-full text-mut transition-colors hover:bg-panel-light hover:text-fg"
                >
                  <X size={17} aria-hidden />
                </button>
              </div>

              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={`w-fit max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                      m.from === "you"
                        ? "ml-auto rounded-tr-md bg-acc text-ink"
                        : "rounded-tl-md bg-panel-light text-fg"
                    }`}
                  >
                    {m.text ||
                      (streaming && i === msgs.length - 1 ? (
                        <span className="flex gap-1 py-1.5" aria-label="Alfred is typing">
                          {[0, 1, 2].map((d) => (
                            <span key={d} className="size-1.5 animate-pulse rounded-full bg-mut" style={{ animationDelay: `${d * 0.15}s` }} />
                          ))}
                        </span>
                      ) : null)}
                    {streaming && i === msgs.length - 1 && m.text && (
                      <span className="caret ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-acc" />
                    )}
                  </div>
                ))}

                {msgs.length === 1 && (
                  <div className="flex flex-col items-end gap-2 pt-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-line px-3.5 py-2 text-[13px] text-fg/90 transition-colors hover:border-acc/60 hover:text-fg"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2 border-t border-line p-2.5 pl-4 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset has-[input:focus-visible]:ring-acc/60"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  name="alfred-message"
                  aria-label="Your message to Alfred"
                  placeholder={userName ? `Your message, ${userName}…` : "Your message to Alfred…"}
                  disabled={busy}
                  className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-fg outline-none placeholder:text-dim disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label="Send message"
                  className="grid size-10 place-items-center rounded-full bg-acc text-ink transition-[background-color,border-color,color,transform] duration-200 hover:bg-fg active:scale-95 disabled:opacity-40"
                >
                  <PaperPlaneRight size={17} weight="fill" aria-hidden />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
