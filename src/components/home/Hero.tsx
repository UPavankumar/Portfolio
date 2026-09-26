import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, PaperPlaneRight } from "@phosphor-icons/react";
import { profile } from "../../data/resume";
import { openAlfred } from "../../lib/alfred";
import { playClickSound, playHoverSound } from "../../lib/sound";
import GradientField from "../GradientField";
import StackRibbon from "./StackRibbon";

/** Generated artwork (public/images/hero.jpg) blended over the live field; hidden if missing. */
function HeroArt() {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <img
      src="/images/hero.jpg"
      alt=""
      onError={() => setOk(false)}
      className="kenburns absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-screen"
      decoding="async"
      fetchPriority="high"
    />
  );
}

const GREETING = [
  "Good day. I'm Alfred, Pavan's assistant.",
  "I know his projects, his stack and the kind of roles he's looking for. What would you like to know?",
];

const SUGGESTIONS = [
  "What has he built with voice AI?",
  "Could he automate our invoice processing?",
  "What roles is he open to?",
];

const ease = [0.16, 1, 0.3, 1] as const;

/** Streams Alfred's greeting, one message after the other. Instant under reduced motion. */
function useStreamedGreeting() {
  const reduce = useReducedMotion();
  const full = GREETING.join("\n");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(full.length);
      return;
    }
    if (n >= full.length) return;
    // start after the headline has landed, pause briefly between the two messages
    const delay = n === 0 ? 900 : full[n - 1] === "\n" ? 520 : 22;
    const t = setTimeout(() => setN(n + 1), delay);
    return () => clearTimeout(t);
  }, [n, full, reduce]);

  const shown = full.slice(0, n).split("\n");
  return { messages: shown, done: n >= full.length };
}

function AlfredCard() {
  const { messages, done } = useStreamedGreeting();
  const [q, setQ] = useState("");

  const ask = (question: string) => {
    playClickSound();
    openAlfred(question);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    ask(q.trim());
    setQ("");
  };

  return (
    <div className="rounded-[1.25rem] border border-line bg-panel shadow-[0_40px_100px_-40px_rgba(20,60,95,0.55)]">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="grid size-9 place-items-center rounded-xl bg-acc-deep text-sm font-semibold text-white">A</span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-fg">Alfred</p>
          <p className="text-[13px] text-mut">Pavan's AI assistant, answers in seconds</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 text-[12px] text-ok">
          <span className="size-1.5 rounded-full bg-ok" />
          Online
        </span>
      </div>

      <div className="flex min-h-[15rem] flex-col gap-3 px-5 py-5" aria-live="polite">
        {messages.map(
          (m, i) =>
            m && (
              <p
                key={i}
                className="w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-panel-light px-4 py-2.5 text-[15px] leading-relaxed text-fg"
              >
                {m}
                {!done && i === messages.length - 1 && (
                  <span className="caret ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-acc" />
                )}
              </p>
            ),
        )}

        <motion.div
          initial={false}
          animate={{ opacity: done ? 1 : 0, y: done ? 0 : 6 }}
          transition={{ duration: 0.5, ease }}
          className="mt-auto flex flex-wrap justify-end gap-2 pt-2"
        >
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              tabIndex={done ? 0 : -1}
              onMouseEnter={playHoverSound}
              onClick={() => ask(s)}
              className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-fg/90 transition-colors duration-200 hover:border-acc/60 hover:text-fg active:scale-[0.98]"
            >
              {s}
            </button>
          ))}
        </motion.div>
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 rounded-b-[1.25rem] border-t border-line p-2.5 pl-5 focus-within:bg-panel-light/40 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset has-[input:focus-visible]:ring-acc/60">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Your question for Alfred"
          placeholder="Ask about Pavan's work…"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-fg outline-none placeholder:text-dim"
        />
        <button
          type="submit"
          onMouseEnter={playHoverSound}
          className="flex items-center gap-2 rounded-full bg-acc px-4 py-2.5 text-sm font-semibold text-ink transition-[background-color,border-color,color,transform] duration-200 hover:bg-fg active:scale-[0.98]"
        >
          Ask Alfred
          <PaperPlaneRight size={16} weight="fill" aria-hidden />
        </button>
      </form>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Live colour field, darkened behind the text column so copy stays readable */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <GradientField />
        <HeroArt />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,15,17,0.88)_0%,rgba(14,15,17,0.6)_40%,rgba(14,15,17,0)_72%)]" />
        <div className="absolute inset-0 bg-ink/45 lg:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="mx-auto grid min-h-[calc(100dvh-4.5rem)] max-w-[80rem] grid-cols-1 items-center gap-12 px-4 pb-16 pt-28 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-[15px] text-mut"
          >
            <span className="size-1.5 rounded-full bg-ok" aria-hidden />
            <span>
              <span className="font-medium text-fg">Pavan Kumar</span> is available for AI automation roles
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.05 }}
            className="mt-6 max-w-[42rem] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4rem]"
          >
            {profile.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mut"
          >
            Voice agents, sales agents and document pipelines that replace manual work in production.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <a
              href="#work"
              onMouseEnter={playHoverSound}
              className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-5 pr-2 text-[15px] font-semibold text-ink transition-transform duration-200 active:scale-[0.98]"
            >
              See the work
              <span className="grid size-8 place-items-center rounded-full bg-ink/10 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-0.5">
                <ArrowRight size={16} weight="bold" aria-hidden />
              </span>
            </a>
            <a
              href="/Pavan_Resume.pdf"
              download="Pavan_Kumar_Resume.pdf"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-fg underline decoration-line underline-offset-[6px] transition-colors hover:decoration-acc"
            >
              Download résumé
              <ArrowUpRight size={15} aria-hidden className="text-mut transition-colors group-hover:text-acc" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <AlfredCard />
          <p className="mt-3 px-1 text-[13px] text-dim">
            This is the real assistant. Your question opens the full chat.{" "}
            <Link to="/contact" className="text-mut underline decoration-line hover:text-fg hover:decoration-acc">
              Prefer a message?
            </Link>
          </p>
        </motion.div>
      </div>
      <StackRibbon />
    </section>
  );
}
