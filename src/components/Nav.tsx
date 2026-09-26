import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { playClickSound, playHoverSound } from "../lib/sound";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Work", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const spring = { type: "spring", bounce: 0.18, duration: 0.5 } as const;

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[9999] flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Main"
        className={`pointer-events-auto flex w-full max-w-[34rem] items-center justify-between gap-2 rounded-full border py-1.5 pl-5 pr-1.5 backdrop-blur-xl transition-colors duration-500 lg:w-max lg:max-w-none ${
          scrolled || open ? "border-line bg-panel/90" : "border-line/60 bg-panel/60"
        }`}
      >
        <Link
          to="/"
          onMouseEnter={playHoverSound}
          onClick={() => {
            playClickSound();
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mr-2 text-[15px] font-semibold tracking-[-0.01em] text-fg lg:mr-4"
        >
          Pavan Kumar
        </Link>

        <ul className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className={({ isActive }) =>
                  `relative block rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-mut hover:text-fg"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 -z-10 rounded-full bg-fg" />
                    )}
                    {link.name}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative grid size-10 place-items-center rounded-full bg-panel-light lg:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
            transition={spring}
            className="absolute h-[1.5px] w-4 rounded-full bg-fg"
          />
          <motion.span
            animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
            transition={spring}
            className="absolute h-[1.5px] w-4 rounded-full bg-fg"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="pointer-events-auto fixed inset-0 -z-10 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="space-y-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.path}
                    end
                    onClick={playClickSound}
                    className={({ isActive }) =>
                      `block py-1 text-5xl font-semibold tracking-[-0.03em] ${isActive ? "text-fg" : "text-dim"}`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="/Pavan_Resume.pdf"
              download="Pavan_Kumar_Resume.pdf"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-12 text-[15px] text-mut underline decoration-line underline-offset-4"
            >
              Download résumé
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
