import type { MetadataRoute } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  categorySlugsQuery,
  sitemapCompaniesQuery,
  sitemapResourcesQuery,
  sitemapTagsQuery,
} from "@/sanity/lib/queries";
import { CHANGELOG } from "@/lib/content/changelog";
import { GUIDES } from "@/lib/content/guides";
import { MIN_INDEXED_TAG } from "@/lib/content/tags";
import { ABOUT_UPDATED, FAQ_UPDATED } from "@/lib/content/types";
import { LEGAL_UPDATED } from "@/lib/legal";
import { siteUrl } from "@/lib/site";

/** Placeholder `addedAt` of the resources migrated from the old site: not a real date. */
const MIGRATED = "2024-01-01T00:00:00.000Z";

type Listing = { slug: string; addedAt?: string | null };

/**
 * `lastmod` is given only where there is a real content date. Detail pages use
 * the date they show ("Added …"); Sanity's _updatedAt also moves when the link
 * checker runs.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, tags, resources, companies] = await Promise.all([
    sanityFetch<string[]>({ query: categorySlugsQuery, tags: ["taxonomy"] }),
    sanityFetch<{ slug: string; count: number }[]>({
      query: sitemapTagsQuery,
      tags: ["taxonomy", "resource-list"],
    }),
    sanityFetch<Listing[]>({ query: sitemapResourcesQuery, tags: ["resource-list"] }),
    sanityFetch<Listing[]>({ query: sitemapCompaniesQuery, tags: ["company-list"] }),
  ]);

  // Site order: Resources → Companies → CVs.
  const staticPaths: { path: string; updated?: string }[] = [
    { path: "" },
    { path: "/resources" },
    { path: "/categories" },
    { path: "/companies" },
    { path: "/cvs" },
    { path: "/about", updated: ABOUT_UPDATED },
    { path: "/faq", updated: FAQ_UPDATED },
    { path: "/guides", updated: GUIDES.map((g) => g.updated).sort().at(-1) },
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, updated: g.updated })),
    { path: "/changelog", updated: CHANGELOG[0].date },
    { path: "/privacy", updated: LEGAL_UPDATED },
    { path: "/terms", updated: LEGAL_UPDATED },
  ];
  const lastModified = (date?: string | null) => (date && date !== MIGRATED ? { lastModified: date } : {});

  return [
    ...staticPaths.map(({ path, updated }) => ({
      url: `${siteUrl}${path}`,
      ...lastModified(updated),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/companies" || path === "/resources" ? 0.9 : 0.5,
    })),
    ...resources.map(({ slug, addedAt }) => ({
      url: `${siteUrl}/resource/${slug}`,
      ...lastModified(addedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...categories.map((slug) => ({
      url: `${siteUrl}/category/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...tags
      .filter(({ count }) => count >= MIN_INDEXED_TAG)
      .map(({ slug }) => ({
        url: `${siteUrl}/tag/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ...companies.map(({ slug, addedAt }) => ({
      url: `${siteUrl}/company/${slug}`,
      ...lastModified(addedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
