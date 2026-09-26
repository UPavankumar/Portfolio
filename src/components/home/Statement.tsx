import type { ReactNode } from "react";
import { PROJECT_COLOR } from "../../data/colors";

function N({ children, color }: { children: ReactNode; color: string }) {
  return (
    <strong className="font-semibold" style={{ color }}>
      {children}
    </strong>
  );
}

/** The proof, written as one sentence instead of a stat grid. Figures come from resume.ts. */
export default function Statement() {
  return (
    <section aria-label="Results in production" className="border-t border-line">
      <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 md:px-10">
        <p className="max-w-[58rem] text-[1.65rem] font-medium leading-[1.35] tracking-[-0.02em] text-mut sm:text-4xl sm:leading-[1.3]">
          In production right now: an invoice platform that extracts, validates and files{" "}
          <N color={PROJECT_COLOR.einvoice}>2,000+ financial documents a month</N>. Data pipelines that have moved <N color={PROJECT_COLOR.aria}>100K+ records</N>. A
          content engine that brought in qualified leads <N color={PROJECT_COLOR.content}>within 30 days</N>. <N color={PROJECT_COLOR["sales-agent"]}>Four AI systems</N> shipped,
          each one replacing work that used to be done by hand.
        </p>
      </div>
    </section>
  );
}
