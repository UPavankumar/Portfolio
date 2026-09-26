import { useEffect } from "react";
import { Plus } from "@phosphor-icons/react";

export type QA = { q: string; a: string };

/** Collapsible question-and-answer list (max 6) with FAQPage structured data. */
export default function Faq({ title, intro, items: all, id }: { title: string; intro?: string; items: QA[]; id: string }) {
  const items = all.slice(0, 6);
  useEffect(() => {
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.dataset.faq = id;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, [id, items]);

  return (
    <section aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id={`${id}-title`} className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">
              {title}
            </h2>
            {intro && <p className="mt-4 text-[16px] leading-relaxed text-mut">{intro}</p>}
          </div>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {items.map((i) => (
            <details key={i.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
                {i.q}
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-mut transition-transform duration-200 group-open:rotate-45"><Plus size={14} /></span>
              </summary>
              <p className="-mt-1 max-w-[44rem] pb-7 text-[16px] leading-relaxed text-mut">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
