import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CHANGELOG } from "@/lib/content/changelog";
import { formatDate } from "@/lib/format-date";
import { ogImage, shareMeta } from "@/lib/og";
import { person, webPage } from "@/lib/schema";

const DESCRIPTION = "What’s new on Resource Base: new features, fixes and changes to the directory of resources, companies and CVs, with the newest first.";

export const metadata: Metadata = {
  title: "Changelog",
  description: DESCRIPTION,
  ...shareMeta("Changelog", DESCRIPTION, "/changelog", ogImage("changelog", "Changelog")),
};

export default function ChangelogPage() {
  return (
    <div lang="en" className="mx-auto max-w-4xl">
      <JsonLd data={[webPage("WebPage", "Changelog", DESCRIPTION, "/changelog"), person]} />
      <h1 className="text-3xl font-bold tracking-tight">Changelog</h1>
      <p className="mt-2 text-muted-foreground">{DESCRIPTION}</p>
      <div className="mt-8 space-y-10">
        {CHANGELOG.map((entry) => (
          <section key={entry.date}>
            <time dateTime={entry.date} className="text-xs text-muted-foreground">
              {formatDate(entry.date)}
            </time>
            <h2 className="mt-1 text-lg font-semibold tracking-tight">{entry.title}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
              {entry.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
