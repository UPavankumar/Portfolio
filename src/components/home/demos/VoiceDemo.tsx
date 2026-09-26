import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DemoWindow from "./DemoWindow";
import { useDemoControls, useLoopStep, useTypewriter } from "../hooks";

// step: 0 connect, 1 caller, 2 think, 3 aria (cut off), 4 caller barges in, 5 think, 6 aria, 7 hold
const DURATIONS = [900, 2300, 700, 2600, 2100, 600, 3400, 2600];

const LINES = {
  caller1: "Hi, I need to move my appointment to Thursday.",
  aria1: "Sure. On Thursday the 14th I have 10:30 or 3 p.m. open, or if you'd prefer the",
  caller2: "Actually, can we do Friday instead?",
  aria2: "Of course. Friday the 15th at 10:30 is booked, and I've sent the confirmation by SMS.",
};

type Stage = "idle" | "listening" | "thinking" | "speaking";
const STAGE: Stage[] = ["idle", "listening", "thinking", "speaking", "listening", "thinking", "speaking", "idle"];

const ENGINES: { stage: Stage; name: string; role: string }[] = [
  { stage: "listening", name: "Groq Whisper", role: "Hearing" },
  { stage: "thinking", name: "LLaMA 3.1", role: "Reasoning" },
  { stage: "speaking", name: "ElevenLabs", role: "Speaking" },
];

const BAR_COUNT = 40;

function Bubble({ who, children, note }: { who: "caller" | "aria"; children: ReactNode; note?: string }) {
  const aria = who === "aria";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${aria ? "items-start" : "items-end"}`}
    >
      <span className="mb-1 text-[11px] text-dim">{aria ? "Aria" : "Caller"}</span>
      <p
        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
          aria ? "rounded-tl-md bg-acc/12 text-fg" : "rounded-tr-md bg-panel-light text-fg/90"
        }`}
      >
        {children}
      </p>
      {note && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-1.5 text-[11px] text-warn"
        >
          {note}
        </motion.span>
      )}
    </motion.div>
  );
}

export default function VoiceDemo({ active }: { active: boolean }) {
  const paused = useDemoControls()?.paused ?? false;
  const step = useLoopStep(DURATIONS, active);
  const stage = STAGE[step];
  const caller1 = useTypewriter(LINES.caller1, step >= 1, 30, paused).text;
  const aria1 = useTypewriter(LINES.aria1, step >= 3, 42, paused).text;
  const caller2 = useTypewriter(LINES.caller2, step >= 4, 30, paused).text;
  const aria2 = useTypewriter(LINES.aria2, step >= 6, 42, paused).text;
  const amp = stage === "speaking" ? 1 : stage === "listening" ? 0.7 : stage === "thinking" ? 0.12 : 0.05;
  const latency = step >= 6 ? "284 ms" : step >= 3 ? "312 ms" : "-";

  return (
    <DemoWindow title="Aria, inbound call">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
          <motion.div
            animate={{ scale: 1 + amp * 0.14 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="size-9 rounded-full bg-[radial-gradient(circle_at_32%_30%,#cfe8f8,#5fb3e8_48%,#2f7fb5)]"
          />
          <div>
            <p className="text-sm font-semibold text-fg">Aria</p>
            <p className="text-[12px] text-mut">Voice assistant over WebRTC</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[11px] text-dim">Response time</p>
            <p className="font-mono text-sm font-medium tabular-nums text-acc">{latency}</p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-5 py-4">
          <AnimatePresence initial={false}>
            {step >= 1 && <Bubble key="c1" who="caller">{caller1}</Bubble>}
            {step >= 3 && (
              <Bubble key="a1" who="aria" note={step >= 4 ? "Caller interrupted. Aria stopped and listened." : undefined}>
                {aria1}
                {step >= 4 && <span className="text-dim">…</span>}
              </Bubble>
            )}
            {step >= 4 && <Bubble key="c2" who="caller">{caller2}</Bubble>}
            {step >= 6 && <Bubble key="a2" who="aria">{aria2}</Bubble>}
          </AnimatePresence>
          {step === 0 && <p className="self-center text-[12px] text-dim">Connecting call</p>}
        </div>

        <div className="border-t border-line px-5 pb-4 pt-3">
          <div className="flex h-11 items-center justify-center gap-[3px]" aria-hidden>
            {Array.from({ length: BAR_COUNT }).map((_, i) => {
              const envelope = Math.sin((i / (BAR_COUNT - 1)) * Math.PI);
              return (
                <motion.span
                  key={i}
                  animate={{ scaleY: 0.15 + amp * envelope }}
                  transition={{ duration: 0.35 }}
                  className="block h-full w-[3px] origin-center"
                >
                  <span
                    className={`wave-bar block h-full w-full rounded-full ${stage === "listening" ? "bg-mut" : "bg-acc"}`}
                    style={{ animationDuration: `${0.45 + ((i * 37) % 11) / 20}s`, animationDelay: `${-(i % 7) * 0.13}s` }}
                  />
                </motion.span>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {ENGINES.map((e) => {
              const on = stage === e.stage;
              return (
                <div
                  key={e.name}
                  className={`rounded-lg px-2.5 py-1.5 transition-colors duration-300 ${on ? "bg-acc/15" : "bg-panel-light/60"}`}
                >
                  <p className={`text-[11px] ${on ? "text-acc" : "text-dim"}`}>{e.role}</p>
                  <p className={`truncate text-[12px] font-medium ${on ? "text-fg" : "text-mut"}`}>{e.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DemoWindow>
  );
}
