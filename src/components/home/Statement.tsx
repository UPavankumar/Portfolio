import type { ReactNode } from "react";

function N({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-fg">{children}</strong>;
}

/** The proof, written as one sentence instead of a stat grid. Figures come from resume.ts. */
export default function Statement() {
  return (
    <section aria-label="Results in production" className="border-t border-line">
      <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 md:px-10">
        <p className="max-w-[58rem] text-[1.65rem] font-medium leading-[1.35] tracking-[-0.02em] text-mut sm:text-4xl sm:leading-[1.3]">
          In production right now: an invoice platform that extracts, validates and files{" "}
          <N>2,000+ financial documents a month</N>. Data pipelines that have moved <N>100K+ records</N>. A
          content engine that brought in qualified leads <N>within 30 days</N>. <N>Four AI systems</N> shipped,
          each one replacing work that used to be done by hand.
        </p>
      </div>
    </section>
  );
}
