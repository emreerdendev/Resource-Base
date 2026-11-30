"use client";

import { faqEn } from "@/lib/content/faq/en";
import { useLocalizedDoc } from "@/lib/use-localized-doc";

const LOADERS = {
  de: () => import("@/lib/content/faq/de").then((m) => m.faqDe),
  fr: () => import("@/lib/content/faq/fr").then((m) => m.faqFr),
  es: () => import("@/lib/content/faq/es").then((m) => m.faqEs),
  tr: () => import("@/lib/content/faq/tr").then((m) => m.faqTr),
};

export function FaqPage() {
  const doc = useLocalizedDoc(faqEn, LOADERS);
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight">{doc.title}</h1>
      <p className="mt-2 text-muted-foreground">{doc.intro}</p>
      <div className="mt-8 space-y-10">
        {doc.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
            <div className="mt-4 space-y-5">
              {s.items.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-sm font-semibold">{q}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
