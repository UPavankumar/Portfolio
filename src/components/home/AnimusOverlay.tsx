import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AssassinCreedHero from "../AssassinCreedHero";

const CODE = "animus";

/** Global "type animus" listener. Returns [open, setOpen]. Ignores keystrokes in form fields. */
export function useAnimusCode() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-CODE.length);
      if (buffer === CODE) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return [open, setOpen] as const;
}

/** Easter egg: the original Assassin's Creed–style hero, booted like an Animus sync. */
export default function AnimusOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (!open) {
      setSynced(false);
      return;
    }
    const t = setTimeout(() => setSynced(true), 1100);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="animus"
          role="dialog"
          aria-modal="true"
          aria-label="Animus easter egg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.3 }}
          // any link inside the Animus menu exits the overlay after navigating
          onClickCapture={(e) => {
            if ((e.target as HTMLElement).closest("a")) setTimeout(onClose, 50);
          }}
          className="fixed inset-0 z-[9999] bg-black"
        >
          {!synced ? (
            <div className="grid h-full place-items-center font-mono text-[#84f7ff]">
              <div className="w-72 text-center">
                <p className="text-xs uppercase tracking-[0.4em]">Synchronizing</p>
                <div className="mt-4 h-0.5 w-full overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="h-full bg-[#84f7ff] shadow-[0_0_12px_#84f7ff]"
                  />
                </div>
                <p className="mt-3 text-[10px] text-white/40">genetic memory: pavan_kumar.seq</p>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ clipPath: "inset(50% 0 50% 0)" }}
              animate={{ clipPath: "inset(0% 0 0% 0)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <AssassinCreedHero />
            </motion.div>
          )}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-50 rounded-full border border-white/30 bg-black/60 px-4 py-2 font-mono text-xs text-white backdrop-blur hover:bg-white hover:text-black"
          >
            Exit Animus · Esc
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
