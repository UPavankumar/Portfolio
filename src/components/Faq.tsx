import { useEffect } from "react";

export type QA = { q: string; a: string };

/** Open question-and-answer list (no accordions, everything readable and indexable) with FAQPage structured data. */
export default function Faq({ title, intro, items, id }: { title: string; intro?: string; items: QA[]; id: string }) {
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
        <dl className="divide-y divide-line lg:col-span-8">
          {items.map((i) => (
            <div key={i.q} className="py-7 first:pt-0">
              <dt className="text-lg font-semibold text-fg">{i.q}</dt>
              <dd className="mt-2.5 max-w-[44rem] text-[16px] leading-relaxed text-mut">{i.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
