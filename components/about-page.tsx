"use client";

import { aboutEn } from "@/lib/content/about/en";
import { useLocalizedDoc } from "@/lib/use-localized-doc";

const LOADERS = {
  de: () => import("@/lib/content/about/de").then((m) => m.aboutDe),
  fr: () => import("@/lib/content/about/fr").then((m) => m.aboutFr),
  es: () => import("@/lib/content/about/es").then((m) => m.aboutEs),
  tr: () => import("@/lib/content/about/tr").then((m) => m.aboutTr),
};

export function AboutPage() {
  const doc = useLocalizedDoc(aboutEn, LOADERS);
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight">{doc.title}</h1>
      <p className="mt-2 text-muted-foreground">{doc.intro}</p>
      <div className="mt-8 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-lg font-semibold tracking-tight">{s.heading}</h2>
            <div className="mt-2 space-y-2">
              {s.body.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
