import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { NavLink as Link } from "@/components/nav-link";
import { GUIDES } from "@/lib/content/guides";
import { ogImage, shareMeta } from "@/lib/og";
import { person, webPage } from "@/lib/schema";
import { ArrowRight } from "lucide-react";

const DESCRIPTION =
  "Short, practical guides on applying to companies, tracking applications, improving your CV and finding good resources.";

export const metadata: Metadata = {
  title: "Guides",
  description: DESCRIPTION,
  ...shareMeta("Guides", DESCRIPTION, "/guides", ogImage("guides", "Guides")),
};

export default function GuidesPage() {
  return (
    <div lang="en" className="mx-auto max-w-4xl">
      <JsonLd data={[webPage("CollectionPage", "Guides", DESCRIPTION, "/guides"), person]} />
      <h1 className="text-3xl font-bold tracking-tight">Guides</h1>
      <p className="mt-2 text-muted-foreground">{DESCRIPTION}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="card-hover group flex flex-col gap-2 rounded-xl border border-border bg-card p-5"
          >
            <h2 className="font-semibold">{g.title}</h2>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              Read
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
