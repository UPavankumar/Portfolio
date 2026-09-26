import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

/** A thin progress line across the top on route changes. Never blocks the page. */
export default function PageTransitionLoader() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
  const [run, setRun] = useState(0);

  useLayoutEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setRun((r) => r + 1);
  }, [pathname]);

  return (
    <AnimatePresence>
      {run > 0 && (
        <motion.div
          key={run}
          aria-hidden
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], opacity: { times: [0, 0.7, 1], duration: 0.6 } }}
          className="fixed inset-x-0 top-0 z-[100000] h-[2px] origin-left bg-acc"
        />
      )}
    </AnimatePresence>
  );
}
