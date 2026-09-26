import { Link } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { formatDate, posts } from "../data/blog";
import { PROJECT_COLOR } from "../data/colors";

export default function Blog() {
  const [lead, ...rest] = posts;

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <section className="relative isolate overflow-hidden">
          <FieldBackdrop palette={PALETTES.work} seed={4.4} />
          <div className="mx-auto max-w-[80rem] px-4 pb-20 pt-36 sm:px-6 sm:pt-44 md:px-10">
            <h1 className="max-w-[48rem] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-7xl">
              Notes from building AI that does real work.
            </h1>
            <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-mut">
              Long-form write-ups of the systems I build: how they are designed, what went wrong along the way and
              what I would tell anyone building something similar.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[80rem] px-4 pb-24 sm:px-6 md:px-10">
          <Link
            to={`/blog/${lead.slug}`}
            className="group block rounded-[1.25rem] border border-line bg-panel p-7 transition-colors hover:border-mut sm:p-10"
          >
            <span aria-hidden className="block h-1 w-12 rounded-full" style={{ background: PROJECT_COLOR[lead.project] }} />
            <p className="mt-6 text-[14px] text-dim">
              <time dateTime={lead.date}>{formatDate(lead.date)}</time>
            </p>
            <h2 className="mt-2 max-w-[44rem] text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-4 max-w-[42rem] text-[17px] leading-relaxed text-mut">{lead.description}</p>
            <span className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
              Read the article
              <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/blog/${p.slug}`}
                  className="group flex h-full flex-col rounded-[1.25rem] border border-line p-7 transition-colors hover:border-mut"
                >
                  <span aria-hidden className="block h-1 w-10 rounded-full" style={{ background: PROJECT_COLOR[p.project] }} />
                  <p className="mt-5 text-[14px] text-dim">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug text-fg">{p.title}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mut">{p.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
                    Read
                    <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
