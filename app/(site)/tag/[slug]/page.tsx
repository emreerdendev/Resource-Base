import { ResourceGrid } from "@/components/resource-grid";
import { T } from "@/components/t";
import { JsonLd } from "@/components/json-ld";
import { MIN_INDEXED_TAG, tagIntro } from "@/lib/content/tags";
import { breadcrumb, collection } from "@/lib/schema";
import { shareMeta } from "@/lib/og";
import type { TagWithResources } from "@/lib/types";
import { sanityFetch } from "@/sanity/lib/fetch";
import { tagBySlugQuery } from "@/sanity/lib/queries";
import { hasSlug } from "@/sanity/lib/slugs";
import { ChevronRight, Hash } from "lucide-react";
import type { Metadata } from "next";
import { NavLink as Link } from "@/components/nav-link";
import { notFound } from "next/navigation";

/**
 * Nothing is prerendered at build: each page renders on its first visit and
 * is then served from the cache until its document changes. (Prerendered pages
 * weren't loaded into the deployed cache anyway, so the build only spent
 * Sanity requests.) Returning [] keeps the route cacheable.
 */
export async function generateStaticParams() {
  return [];
}

async function load(slug: string) {
  if (!(await hasSlug("tag", slug))) return null;
  return sanityFetch<TagWithResources | null>({
    query: tagBySlugQuery,
    params: { slug },
    tags: ["taxonomy", "resource-list"],
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = await load(slug);
  if (!tag) return {};
  const title = `${tag.title} Resources`;
  const description = tagIntro(slug, tag.title);
  return {
    title,
    description,
    ...shareMeta(title, description, `/tag/${slug}`),
    // Too few resources to be worth a search result; its links still count.
    ...(tag.resources.length < MIN_INDEXED_TAG && { robots: { index: false, follow: true } }),
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tag = await load(slug);
  if (!tag) notFound();
  const intro = tagIntro(slug, tag.title);

  return (
    <div className="mx-auto max-w-4xl">
      <JsonLd
        data={[
          collection(`${tag.title} Resources`, intro, `/tag/${slug}`, tag.resources),
          breadcrumb([
            { name: "Resources", path: "/resources" },
            { name: tag.title, path: `/tag/${slug}` },
          ]),
        ]}
      />
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/resources" className="hover:text-foreground">
          <T k="tag.home" />
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">#{tag.title}</span>
      </nav>

      <div className="mb-8 flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-xl bg-primary/10 text-primary">
          <Hash className="size-7" />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{tag.title}</h1>
          <p className="text-muted-foreground">
            <T k="tag.resources" values={{ count: tag.resources.length }} />
          </p>
        </div>
      </div>

      <p lang="en" className="mb-8 text-sm leading-relaxed text-muted-foreground">
        {intro}
      </p>

      <ResourceGrid resources={tag.resources} />
    </div>
  );
}
