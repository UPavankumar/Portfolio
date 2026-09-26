import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { projects } from "../../data/resume";
import { openAlfred } from "../../lib/alfred";
import { playClickSound, playHoverSound } from "../../lib/sound";
import LiveDemo from "./demos/LiveDemo";
import { PROJECT_COLOR } from "../../data/colors";

// Short names for the switcher under the sticky replay
export const SHORT: Record<string, string> = {
  aria: "Voice AI",
  "sales-agent": "Sales agent",
  einvoice: "e-Invoicing",
  content: "Content engine",
};

function ProjectStory({ index, isActive }: { index: number; isActive: boolean }) {
  const p = projects[index];

  return (
    <article
      data-story={index}
      id={`work-${p.id}`}
      className={`flex flex-col justify-center py-12 transition-opacity duration-500 lg:min-h-[85vh] lg:py-0 ${
        isActive ? "lg:opacity-100" : "lg:opacity-40"
      }`}
    >
      <span aria-hidden className="mb-5 block h-1 w-10 rounded-full" style={{ background: PROJECT_COLOR[p.id] }} />
      <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-fg sm:text-[2.1rem]">{p.title}</h3>
      <p className="mt-5 max-w-[38rem] text-[16px] leading-relaxed text-mut">{p.problem}</p>
      <p className="mt-5 max-w-[38rem] text-lg font-medium leading-snug text-fg">{p.outcome}</p>
      <p className="mt-5 text-[14px] leading-relaxed text-dim">Built with {p.stack.join(", ")}.</p>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <Link
          to={`/projects#${p.id}`}
          onMouseEnter={playHoverSound}
          onClick={playClickSound}
          className="group inline-flex items-center gap-1.5 font-semibold text-fg"
        >
          Read the case study
          <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
        <button
          type="button"
          onMouseEnter={playHoverSound}
          onClick={() => {
            playClickSound();
            openAlfred(`How does ${p.title} work, and what was Pavan's part in it?`);
          }}
          className="font-medium transition-colors hover:text-fg"
          style={{ color: PROJECT_COLOR[p.id] }}
        >
          Ask Alfred about it
        </button>
      </div>

      {/* Below lg the replay sits under its story */}
      <LiveDemo id={p.id} className="mt-9 h-[31rem] sm:h-[28rem] lg:hidden" />
    </article>
  );
}

/** Tracks which story sits closest to the middle of the viewport. */
function useActiveStory(container: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const nodes = container.current?.querySelectorAll<HTMLElement>("[data-story]");
      if (!nodes?.length) return;
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      nodes.forEach((n, i) => {
        const r = n.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [container]);

  return active;
}

export default function WorkShowcase() {
  const storiesRef = useRef<HTMLDivElement>(null);
  const active = useActiveStory(storiesRef);
  const p = projects[active];

  return (
    <section id="work" className="border-t border-line">
      <div className="mx-auto max-w-[80rem] px-4 pt-24 sm:px-6 sm:pt-32 md:px-10">
        <h2 className="max-w-[40rem] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
          Four systems, shipped to production.
        </h2>
        <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-mut">
          Each window replays what one of them does, step by step. Pause any time.
        </p>

        <div className="mt-6 grid grid-cols-1 lg:mt-0 lg:grid-cols-12 lg:gap-16">
          <div ref={storiesRef} className="lg:col-span-5">
            {projects.map((pr, i) => (
              <ProjectStory key={pr.id} index={i} isActive={active === i} />
            ))}
          </div>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-[13vh] flex h-[74vh] max-h-[42rem] flex-col">
              <div className="relative min-h-0 flex-1">
                {/* coloured light behind the window, cross-fading as projects change */}
                <motion.div
                  aria-hidden
                  animate={{ backgroundColor: PROJECT_COLOR[p.id] }}
                  transition={{ duration: 0.8 }}
                  className="glow-drift pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] opacity-30 blur-[70px]"
                />
                {/* All four windows stay mounted; only the active one is visible and playing */}
                {projects.map((pr, i) => (
                  <motion.div
                    key={pr.id}
                    initial={false}
                    animate={
                      i === active
                        ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                        : { opacity: 0, y: i < active ? -16 : 16, scale: 0.98, filter: "blur(6px)" }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute inset-0 ${i === active ? "" : "pointer-events-none"}`}
                    inert={i !== active}
                  >
                    <LiveDemo id={pr.id} enabled={i === active} className="h-full" />
                  </motion.div>
                ))}
              </div>
              <nav aria-label="Jump to project" className="mt-5 flex items-center gap-1">
                {projects.map((pr, i) => (
                  <a
                    key={pr.id}
                    href={`#work-${pr.id}`}
                    onMouseEnter={playHoverSound}
                    aria-current={i === active ? "true" : undefined}
                    className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                      i === active ? "bg-panel-light text-fg" : "text-dim hover:text-fg"
                    }`}
                  >
                    <span className="size-1.5 rounded-full" style={{ background: PROJECT_COLOR[pr.id] }} />
                    {SHORT[pr.id]}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
