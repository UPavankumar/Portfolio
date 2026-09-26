import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { posts, formatDate } from "../../data/blog";
import { PROJECT_COLOR } from "../../data/colors";

const STEPS = [
  {
    title: "Map the manual work first",
    body: "Before any code, I sit with the process as it runs today: where the data arrives, who touches it, what they check, where it goes and where it breaks. Most automation projects fail because they automate an imagined process instead of the real one. A clear map also shows which steps are worth automating first, usually the ones that are frequent, repetitive and error-prone.",
  },
  {
    title: "Design the pipeline, not just the model",
    body: "A useful AI system is mostly plumbing: ingestion from the places data already lives, extraction, categorization, validation, assignment and delivery into the systems people already use, such as Outlook, Odoo or PostgreSQL. The language model is one step inside that pipeline. When people say AI is just a chatbot with an LLM behind it, this is the part they are missing.",
  },
  {
    title: "Put deterministic checks around every AI step",
    body: "Language models are flexible and occasionally wrong. Rules are rigid and predictable. Every generative step in my systems is wrapped in checks: schema validation, reconciliation of totals, required fields, forbidden claims. Anything that fails is flagged with a specific reason, so people only look at the cases that genuinely need judgement.",
  },
  {
    title: "Keep a human where it counts",
    body: "The best place for a person is usually at the final decision, not in the data entry. My sales agent drafts replies instead of sending them; my invoice pipeline routes rejected documents to a review queue. People stay accountable, mistakes stay cheap, and trust grows with every draft that needs no edits.",
  },
  {
    title: "Ship small, measure, then expand",
    body: "I prefer to put one well-defined flow into production and measure it (time to reply, documents processed, rejections, hours saved) before widening the scope. Real usage teaches more than any plan, and a working system earns the trust needed for the next one.",
  },
];

const SERVICES = [
  {
    key: "einvoice",
    title: "Document and ETL pipelines",
    body: "Invoices, credit notes, orders and reports that arrive as PDFs, spreadsheets or emails, turned into validated, structured data and delivered into your database, ERP or regulatory gateway. Built for multi-tenant use, with an audit trail for every document.",
  },
  {
    key: "sales-agent",
    title: "AI agents for leads and operations",
    body: "Agents that ingest email, categorize every message, research the sender, draft replies and assign leads by rules you set, such as region and seniority, with PostgreSQL and your CRM kept in sync. My current agent handles more than 100 inbound emails a day.",
  },
  {
    key: "aria",
    title: "Real-time voice assistants",
    body: "Phone-style voice agents built on WebRTC with streaming speech recognition, reasoning and speech synthesis. Designed around a latency budget, with proper interruption handling, answers grounded in your own knowledge base, and fallbacks when a provider fails.",
  },
  {
    key: "content",
    title: "Fast websites and content engines",
    body: "Enterprise websites built for speed and search (my latest scores 100 for performance and ranks well), plus content engines that research topics and keywords, write to Google's EEAT standards and pass a quality gate before anything is published.",
  },
];

/** How I work, what I build and the latest writing: the substance under the proof. */
export default function Approach() {
  const latest = posts.slice(0, 4);

  return (
    <>
      <section className="border-t border-line">
        <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 md:px-10">
          <h2 className="max-w-[44rem] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
            How I turn manual work into systems that run on their own.
          </h2>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-mut">
            Every project follows the same principles. They are the reason the systems keep running in production
            instead of becoming another abandoned pilot.
          </p>
          <ol className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="mt-1 text-[15px] font-semibold tabular-nums text-acc">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold text-fg">{s.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-mut">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 md:px-10">
          <h2 className="max-w-[44rem] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
            What I build.
          </h2>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-mut">
            Four kinds of systems, each one already running in production for real businesses.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title} className="rounded-[1.25rem] border border-line p-7 sm:p-8">
                <span aria-hidden className="block h-1 w-10 rounded-full" style={{ background: PROJECT_COLOR[s.key] }} />
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-fg">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-mut">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 md:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="max-w-[40rem] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
              Latest writing.
            </h2>
            <Link to="/blog" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
              All articles <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {latest.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="group grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8">
                  <p className="text-[14px] text-dim md:col-span-2">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </p>
                  <div className="md:col-span-10">
                    <h3 className="flex items-center gap-3 text-xl font-semibold text-fg transition-colors group-hover:text-acc">
                      <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: PROJECT_COLOR[p.project] }} />
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-[48rem] text-[15px] leading-relaxed text-mut">{p.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
