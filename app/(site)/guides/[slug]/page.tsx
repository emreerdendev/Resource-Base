import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { NavLink as Link } from "@/components/nav-link";
import { findGuide, GUIDES } from "@/lib/content/guides";
import { formatDate } from "@/lib/format-date";
import { ogImage, shareMeta } from "@/lib/og";
import { article, breadcrumb, organization, person } from "@/lib/schema";
import { ArrowRight, ChevronRight } from "lucide-react";

// Every guide is prerendered; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  if (!guide) return {};
  const { title, description, slug } = guide;
  return {
    title,
    description,
    ...shareMeta(title, description, `/guides/${slug}`, ogImage(`guide-${slug}`, title)),
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div lang="en" className="mx-auto max-w-3xl">
      <JsonLd
        data={[
          article(guide, ogImage(`guide-${guide.slug}`, guide.title).url),
          breadcrumb([
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          organization,
          person,
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/guides" className="hover:text-foreground">
          Guides
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate text-foreground">{guide.title}</span>
      </nav>

      <article>
        <h1 className="text-3xl font-bold tracking-tight">{guide.title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          By{" "}
          <a href="https://emreerden.dev" target="_blank" rel="author noopener noreferrer" className="hover:text-foreground">
            Emre Erden
          </a>{" "}
          · Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </p>
        <p className="mt-6 leading-relaxed text-muted-foreground">{guide.intro}</p>

        <div className="mt-8 space-y-8">
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg font-semibold tracking-tight">{s.heading}</h2>
              <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {s.body?.map((p) => <p key={p}>{p}</p>)}
                {s.steps && (
                  <ul className="list-disc space-y-1 pl-5">
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => <p key={p}>{p}</p>)}
                {s.links?.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    {label}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <aside className="mt-12 border-t border-border pt-6">
        <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">More guides</h2>
        <ul className="mt-3 space-y-2">
          {others.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="text-sm font-medium text-primary hover:underline">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
