import { MotionConfig, motion } from "framer-motion";
import { projects } from "../data/resume";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import { ALSO_BUILT, CASE_DETAIL } from "../data/caseStudies";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import LiveDemo from "../components/home/demos/LiveDemo";
import { SHORT } from "../components/home/WorkShowcase";
import { PROJECT_COLOR } from "../data/colors";
import { openAlfred } from "../lib/alfred";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <section className="relative isolate overflow-hidden">
        <FieldBackdrop palette={PALETTES.work} seed={5.7} />
        <div className="mx-auto max-w-[80rem] px-4 pb-20 pt-36 sm:px-6 sm:pt-44 md:px-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="max-w-[52rem] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-7xl"
          >
            Four systems that do the work so people don't have to.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mt-7 max-w-[38rem] text-lg leading-relaxed text-mut"
          >
            What each one replaced, how it's built and what it changed. The windows are simulated replays of
            each system at work.
          </motion.p>
          <nav aria-label="Case studies" className="mt-10 flex flex-wrap gap-2">
            {projects.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] text-mut transition-colors hover:border-mut hover:text-fg"
              >
                <span className="size-2 rounded-full" style={{ background: PROJECT_COLOR[p.id] }} />
                {SHORT[p.id]}
              </a>
            ))}
          </nav>
        </div>
        </section>

        {projects.map((p) => (
          <article key={p.id} id={p.id} className="border-t border-line">
            <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <span aria-hidden className="mb-5 block h-1 w-10 rounded-full" style={{ background: PROJECT_COLOR[p.id] }} />
                <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">{p.title}</h2>
                <p className="mt-5 text-xl font-medium leading-snug text-fg/90">{p.outcome}</p>

                <div className="mt-10 space-y-8">
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">The problem</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-mut">{p.problem}</p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">What I built</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-mut">{p.build}</p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">The hard part</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-mut">{CASE_DETAIL[p.id]?.hard}</p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">Decisions that made it work</h3>
                    <ul className="mt-3 space-y-2.5">
                      {CASE_DETAIL[p.id]?.decisions.map((d) => (
                        <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0" style={{ background: PROJECT_COLOR[p.id] }} />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">How a run goes</h3>
                    <ol className="mt-3 space-y-1.5">
                      {p.pipeline.map((step, i) => (
                        <li key={step} className="flex gap-3 text-[15px] text-mut">
                          <span className="w-4 shrink-0 tabular-nums text-dim">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg">Where this fits</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-mut">{CASE_DETAIL[p.id]?.fits}</p>
                  </div>
                  <p className="text-[14px] leading-relaxed text-dim">Built with {p.stack.join(", ")}.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    openAlfred(`How does ${p.title} work, and what was Pavan's part in it?`);
                  }}
                  className="mt-8 text-[15px] font-medium transition-colors hover:text-fg"
                  style={{ color: PROJECT_COLOR[p.id] }}
                >
                  Ask Alfred about it
                </button>
              </div>

              <div className="lg:col-span-7">
                <LiveDemo id={p.id} className="h-[31rem] sm:h-[32rem] lg:sticky lg:top-28 lg:h-[36rem]" />
              </div>
            </div>
          </article>
        ))}
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-5">
              How I judge whether a system worked.
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-mut lg:col-span-7">
              <p>
                A demo proves very little. A system has worked when people rely on it every day and the numbers that matter
                to the business have moved. For each of the systems above, that meant agreeing up front on what to measure:
                documents processed without anyone touching them, time from enquiry to reply, how many leads reached the
                right person, how often a check caught a problem before it reached a customer or a regulator.
              </p>
              <p>
                It also means measuring the unglamorous things. How many items ended up in a review queue, and why? How
                often did a provider fail, and did anyone notice? How many drafts were sent without edits? These numbers
                show where the system is strong and where the next improvement should go.
              </p>
              <p>
                Every system here records what it does, which is what makes this possible. When someone asks how an
                invoice was handled, which salesperson owns a lead or why an article was held back, the answer is a query,
                not a guess. That traceability is also what lets a business trust automation with work that matters.
              </p>
              <p>
                Finally, a system has worked when it keeps working. The best sign is a quiet one: months later, the
                pipeline is still running, the review queue is still short, and the people who used to do the work by hand
                have moved on to the parts of their job that need them.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 md:px-10">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">Also built</h2>
            <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-mut">
              Smaller systems and earlier work that shaped how I build today.
            </p>
            <dl className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {ALSO_BUILT.map((b) => (
                <div key={b.title}>
                  <dt className="text-xl font-semibold text-fg">{b.title}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-mut">{b.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
