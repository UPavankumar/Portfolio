import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { employment, skills } from "../../data/resume";
import { playClickSound, playHoverSound } from "../../lib/sound";

const TOOLKIT = ["AI", "Enterprise APIs", "Cloud & Data", "Languages"];

/** Career in brief plus the everyday toolkit. Newest role first. */
export default function Trajectory() {
  const roles = [...employment].reverse();
  const toolkit = skills.filter((s) => TOOLKIT.includes(s.group));

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-4 py-24 sm:px-6 sm:py-32 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
              From trainee to Business Analyst in three months.
            </h2>
            <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-mut">
              Promoted past a level at Envision Beyond after writing the team's first ETL scripts. Now leading
              the AI automation work.
            </p>
            <Link
              to="/about"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
              className="group mt-7 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg"
            >
              Read the full story
              <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative border-l border-line">
            {roles.map((r, i) => (
              <li key={r.period} className="relative pb-12 pl-8 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${i === 0 ? "bg-acc" : "bg-line"}`}
                />
                <p className="text-[14px] tabular-nums text-dim">{r.period}</p>
                <h3 className="mt-1 text-xl font-semibold text-fg">{r.role}</h3>
                <p className="text-[15px] text-mut">
                  {r.company}, {r.type.toLowerCase()}
                </p>
                <ul className="mt-4 space-y-2">
                  {r.points.slice(0, i === 0 ? 3 : 2).map((pt) => (
                    <li key={pt} className="max-w-[40rem] text-[15px] leading-relaxed text-mut">
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-20">
            <h3 className="text-xl font-semibold text-fg">What I work with every day</h3>
            <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {toolkit.map((g) => (
                <div key={g.group}>
                  <dt className="text-[14px] font-medium text-fg">{g.group}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-mut">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
