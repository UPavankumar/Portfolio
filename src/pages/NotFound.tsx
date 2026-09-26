import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { PaperPlaneRight } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { openAlfred } from "../lib/alfred";
import { playClickSound, playHoverSound } from "../lib/sound";

const ROUTES = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function NotFound() {
  const { pathname } = useLocation();
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    playClickSound();
    openAlfred(`I was looking for "${q.trim()}" on Pavan's site. Where can I find it?`);
    setQ("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <div className="relative isolate overflow-hidden">
      <FieldBackdrop palette={PALETTES.lost} image="lost" />
      <main id="main" className="mx-auto flex min-h-[100dvh] max-w-[80rem] flex-col justify-center px-4 py-32 sm:px-6 md:px-10">
        <p className="text-[15px] tabular-nums text-dim">404</p>
        <h1 className="mt-3 max-w-[40rem] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl">
          Nothing lives at this address.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mut">
          <span className="break-all font-mono text-[15px] text-fg/80">{pathname}</span> doesn't exist. Tell Alfred
          what you were after and he'll point you to it.
        </p>

        <form
          onSubmit={submit}
          className="mt-9 flex max-w-[34rem] items-center gap-2 rounded-full border border-line bg-panel p-1.5 pl-5 focus-within:border-acc"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="What were you looking for?"
            placeholder="What were you looking for…"
            className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-fg outline-none placeholder:text-dim"
          />
          <button
            type="submit"
            onMouseEnter={playHoverSound}
            className="flex items-center gap-2 rounded-full bg-acc px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-fg"
          >
            Ask Alfred
            <PaperPlaneRight size={15} weight="fill" aria-hidden />
          </button>
        </form>

        <nav aria-label="Pages" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {ROUTES.map((r) => (
            <Link key={r.path} to={r.path} onMouseEnter={playHoverSound} onClick={playClickSound} className="text-mut underline decoration-line underline-offset-4 hover:text-fg hover:decoration-acc">
              {r.label}
            </Link>
          ))}
        </nav>
      </main>
      </div>
    </MotionConfig>
  );
}
