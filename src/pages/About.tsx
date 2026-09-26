import { Link } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { DownloadSimple } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import Faq from "../components/Faq";
import { ABOUT_FAQ } from "../data/faqs";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { certifications, education, employment, profile, skills } from "../data/resume";

const FOCUS = [
  {
    title: "Lead ingestion and routing",
    body: "Agents that take in 100+ inbound emails a day, categorize each one, research the sender and assign leads round-robin by region and seniority, with PostgreSQL kept in sync with Odoo.",
  },
  {
    title: "Fast websites that rank",
    body: "Enterprise websites built for speed and search. My latest scores 100 for performance, ranks well, and runs a content engine that researches topics and keywords and writes to EEAT standards.",
  },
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
        <FieldBackdrop palette={PALETTES.about} seed={3.1} />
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
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-[15px] font-semibold text-ink transition-transform duration-200 active:scale-[0.98]"
              >
                <DownloadSimple size={17} weight="bold" aria-hidden />
                Download résumé
              </a>
              <Link
                to="/contact"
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

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-5">
              How I got here.
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-mut lg:col-span-7">
              <p>
                I studied Computer Science with a specialisation in Data Science at MVJ College of Engineering in Bengaluru,
                graduating in 2024. Data science taught me to look at problems through the data behind them, but the part
                I enjoyed most was always what happened after the analysis: turning an insight into something that runs
                on its own.
              </p>
              <p>
                My first professional role was as a Data Analyst Consultant at Spire Technologies. I built Python and SQL
                pipelines that processed more than 100,000 records with better data quality, created Power BI dashboards
                for recruitment analytics that cut reporting turnaround by 15%, and optimised MongoDB workflows with Python
                and AWS. It was my first taste of how much time an organisation spends moving data around by hand.
              </p>
              <p>
                In July 2025 I joined Envision Beyond as a Business Analyst Trainee. The team had no data pipelines yet, so I
                wrote the first ETL scripts for extraction, clean-up and scheduled refreshes, automated recurring reports and
                manual data entry with Python, and built the early dashboards that later became the reporting layer for the
                AI automation work. Three months later I was promoted straight to Business Analyst, skipping a level.
              </p>
              <p>
                Since then my work has been about replacing manual workflows with systems. I led the multi-tenant
                e-Invoicing platform that now processes more than 2,000 financial documents a month for Malaysian LHDN
                compliance. I built an email lead agent that handles more than 100 inbound emails a day, categorizing,
                researching, drafting and assigning each lead by region and seniority, with PostgreSQL synced to Odoo. I
                built the company's enterprise website, which scores 100 for performance and ranks well, and the content
                engine that runs on it, which brought in qualified inbound leads within 30 days and first-page rankings
                within two months. Alongside that I built Aria, a real-time voice assistant, and migrated legacy UiPath
                workflows to IBM RPA.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-5">
              What I mean when I say AI.
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-mut lg:col-span-7">
              <p>
                A lot of what is sold as AI today is a chatbot with a language model behind it. That can be useful, but it is
                rarely what changes how a business runs. The systems that do are pipelines, and the model is only one step
                inside them.
              </p>
              <p>
                A real AI system starts with <strong className="text-fg">data ingestion</strong>: pulling emails, documents
                and records from the places they already arrive. It <strong className="text-fg">categorizes</strong> what
                comes in, deciding what each item is and what should happen to it. It <strong className="text-fg">extracts
                and validates</strong>, turning messy input into structured data and refusing anything that does not pass
                the rules. It <strong className="text-fg">routes and assigns</strong>, sending each item to the right
                person or system, for example leads by region and seniority. And it <strong className="text-fg">integrates
                and records</strong>, writing results into PostgreSQL, Odoo or Outlook and keeping an audit trail of every
                step.
              </p>
              <p>
                The language model does the parts that need language: reading an email, drafting a reply, summarising a
                company, writing an article. Everything around it is engineering, and that engineering decides whether the
                system can be trusted with 100 emails a day or 2,000 documents a month.
              </p>
            </div>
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
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-5">
              What working with me looks like.
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-mut lg:col-span-7">
              <p>
                I start by understanding the work, not the technology. That means talking to the people who do the job
                today, watching where the data comes from and where it goes, and writing down what they check and where
                things go wrong. It is the least glamorous part of any project and the one that decides whether the result
                gets used.
              </p>
              <p>
                Then I build in small, working pieces. The first version handles one well-defined flow end to end, in
                production, with real data. It is measured against numbers that matter to the business, such as time to
                reply, documents processed, rejections or hours saved, before anything is widened.
              </p>
              <p>
                I explain what I build in plain language. The people who own a process should understand what the system
                does, where a person still decides, and what happens when something fails. Every system I ship keeps a
                record of what it did, so nobody has to take its behaviour on trust.
              </p>
              <p>
                I also care about handover. A system should not depend on me to keep running. That means clear
                configuration instead of hard-coded rules, logs that explain what happened, and documentation that the next
                person can follow. The e-Invoicing platform, for example, is set up so that adding a new tenant is a
                configuration task rather than a development project.
              </p>
              <p>
                And I stay close to outcomes. A pipeline that runs but that nobody relies on is not finished. I would rather
                ship something modest that a team uses every day than something impressive that sits unused. Usefulness is the only benchmark I trust.
              </p>
            </div>
          </div>
        </section>

        <Faq id="about-faq" title="For recruiters and hiring managers" intro="The questions I am asked most in interviews and first calls." items={ABOUT_FAQ} />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
