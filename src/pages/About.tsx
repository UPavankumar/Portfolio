import { Link } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { DownloadSimple } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { certifications, education, employment, profile, skills } from "../data/resume";
import { playClickSound, playHoverSound } from "../lib/sound";

const FOCUS = [
  {
    title: "Real-time voice",
    body: "Voice loops on WebRTC and Whisper that answer fast enough to feel like a phone call, handle interruptions and keep working when a provider goes down.",
  },
  {
    title: "Document pipelines",
    body: "Schema-validated extraction from PDFs and spreadsheets into PostgreSQL and regulatory gateways, isolated per tenant.",
  },
  {
    title: "Inbox and sales agents",
    body: "Agents that read inbound email, research the company, draft a reply in Outlook and track the conversation from there.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const roles = [...employment].reverse();

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <section className="relative isolate overflow-hidden">
        <FieldBackdrop palette={PALETTES.about} image="about" />
        <div className="mx-auto max-w-[80rem] px-4 pb-24 pt-36 sm:px-6 sm:pt-44 md:px-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="max-w-[56rem] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-7xl"
          >
            I build what companies still do by hand.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
          >
            <p className="text-lg leading-relaxed text-mut lg:col-span-7">{profile.summary}</p>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:justify-end">
              <a
                href="/Pavan_Resume.pdf"
                download="Pavan_Kumar_Resume.pdf"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-[15px] font-semibold text-ink transition-transform duration-200 active:scale-[0.98]"
              >
                <DownloadSimple size={17} weight="bold" aria-hidden />
                Download résumé
              </a>
              <Link
                to="/contact"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[15px] font-medium text-fg transition-colors hover:border-mut"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-5">
              Deterministic code where it matters, AI where it earns its place.
            </h2>
            <ul className="divide-y divide-line lg:col-span-7">
              {FOCUS.map((f) => (
                <li key={f.title} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-xl font-semibold text-fg">{f.title}</h3>
                  <p className="mt-2 max-w-[40rem] text-[16px] leading-relaxed text-mut">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="experience" className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="experience" className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl lg:sticky lg:top-28">
                Experience
              </h2>
            </div>
            <ol className="relative border-l border-line lg:col-span-7">
              {roles.map((r, i) => (
                <li key={r.period} className="relative pb-14 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${i === 0 ? "bg-acc" : "bg-line"}`}
                  />
                  <p className="text-[14px] tabular-nums text-dim">{r.period}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-fg">{r.role}</h3>
                  <p className="text-[15px] text-mut">
                    {r.company}, {r.place}. {r.type}.
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-mut">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-dim" />
                        <span className="max-w-[40rem]">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-5">
              <div>
                <h2 className="text-xl font-semibold text-fg">Education</h2>
                <p className="mt-3 text-[16px] text-fg/90">{education.degree}</p>
                <p className="text-[15px] text-mut">{education.school}</p>
                <p className="mt-1 text-[14px] tabular-nums text-dim">
                  {education.period}, {education.detail}
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-fg">Certifications</h2>
                <ul className="mt-3 space-y-1.5">
                  {certifications.map((c) => (
                    <li key={c} className="text-[15px] text-mut">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-xl font-semibold text-fg">Skills</h2>
              <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                {skills.map((g) => (
                  <div key={g.group}>
                    <dt className="text-[14px] font-medium text-fg">{g.group}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-mut">{g.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
