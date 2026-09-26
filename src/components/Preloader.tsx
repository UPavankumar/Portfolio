import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const VALID_ROUTES = ["/", "/about", "/projects", "/contact"];

// English, then the languages of home (Kannada, Telugu, Tamil), then a few more
const GREETINGS = ["Hello", "ನಮಸ್ಕಾರ", "నమస్కారం", "வணக்கம்", "Bonjour", "こんにちは"];
const STEP_MS = 170;
const SEEN_KEY = "pk-intro-seen";

function shouldPlay(pathname: string) {
  if (!VALID_ROUTES.includes(pathname)) return false;
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

/** A one-second multilingual hello, once per browser session. Click or any key skips it. */
export default function Preloader() {
  const location = useLocation();
  const [visible, setVisible] = useState(() => shouldPlay(location.pathname));
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable: the intro simply plays again next time */
    }
    const skip = () => setVisible(false);
    window.addEventListener("keydown", skip);
    const t = setInterval(() => {
      setIndex((i) => {
        if (i >= GREETINGS.length - 1) {
          clearInterval(t);
          setTimeout(skip, 260);
          return i;
        }
        return i + 1;
      });
    }, STEP_MS);
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", skip);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          onClick={() => setVisible(false)}
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100000] grid place-items-center bg-ink px-4 select-none"
          aria-hidden
        >
          <p className="text-[clamp(3rem,11vw,7rem)] font-semibold leading-none tracking-[-0.03em] text-fg">
            {GREETINGS[index]}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
