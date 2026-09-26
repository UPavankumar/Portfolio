import { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Drives a scripted demo: returns the current step index, advancing through
 * `durations` (ms per step) and looping back to 0. Holds still while `active`
 * is false. With reduced motion, shows the final step and stays there.
 */
export function useLoopStep(durations: number[], active: boolean) {
  const reduce = useReducedMotion();
  const last = durations.length - 1;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(last);
      return;
    }
    if (!active) return;
    const t = setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), durations[step]);
    return () => clearTimeout(t);
  }, [step, active, reduce, last, durations]);

  return step;
}

/** Reveals `text` one character at a time once `start` is true. */
export function useTypewriter(text: string, start: boolean, cps = 45, paused = false) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) setN(0);
  }, [start]);

  useEffect(() => {
    if (!start || paused) return;
    if (reduce) {
      setN(text.length);
      return;
    }
    if (n >= text.length) return;
    const t = setTimeout(() => setN((x) => x + 1), 1000 / cps);
    return () => clearTimeout(t);
  }, [text, start, cps, reduce, paused, n]);

  return { text: text.slice(0, n), done: n >= text.length };
}

/** Pause state shared between a demo frame and the demo inside it. */
export const DemoControls = createContext<{ paused: boolean; toggle: () => void } | null>(null);
export const useDemoControls = () => useContext(DemoControls);
