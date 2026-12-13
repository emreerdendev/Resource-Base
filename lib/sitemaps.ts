import "server-only";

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

/**
 * One sitemap per page template, listed by the index at /sitemap.xml, so
 * Search Console's Pages report can be filtered per template. Google ignores
 * changefreq and priority; `lastmod` is given only where there is a real
 * content date. Detail pages use the date they show ("Added …"); Sanity's
 * _updatedAt also moves when the link checker runs.
 */
export const SITEMAPS = ["pages", "resources", "companies", "categories"] as const;
export type SitemapName = (typeof SITEMAPS)[number];

type Entry = { path: string; lastmod?: string | null };
type Listing = { slug: string; addedAt?: string | null };

/** Placeholder `addedAt` of the resources migrated from the old site: not a real date. */
const MIGRATED = "2024-01-01T00:00:00.000Z";
const realDate = (date?: string | null) => (date && date !== MIGRATED ? date : null);

const BUILDERS: Record<SitemapName, () => Promise<Entry[]>> = {
  // Site order: Resources → Companies → CVs, then the about pages.
  pages: async () => [
    { path: "/" },
    { path: "/resources" },
    { path: "/categories" },
    { path: "/companies" },
    { path: "/cvs" },
    { path: "/about", lastmod: ABOUT_UPDATED },
    { path: "/faq", lastmod: FAQ_UPDATED },
    { path: "/guides", lastmod: GUIDES.map((g) => g.updated).sort().at(-1) },
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, lastmod: g.updated })),
    { path: "/changelog", lastmod: CHANGELOG[0].date },
    { path: "/privacy", lastmod: LEGAL_UPDATED },
    { path: "/terms", lastmod: LEGAL_UPDATED },
  ],
  resources: async () => {
    const rows = await sanityFetch<Listing[]>({ query: sitemapResourcesQuery, tags: ["resource-list"] });
    return rows.map(({ slug, addedAt }) => ({ path: `/resource/${slug}`, lastmod: realDate(addedAt) }));
  },
  companies: async () => {
    const rows = await sanityFetch<Listing[]>({ query: sitemapCompaniesQuery, tags: ["company-list"] });
    return rows.map(({ slug, addedAt }) => ({ path: `/company/${slug}`, lastmod: realDate(addedAt) }));
  },
  // Categories and the tags large enough to be indexed.
  categories: async () => {
    const [categories, tags] = await Promise.all([
      sanityFetch<string[]>({ query: categorySlugsQuery, tags: ["taxonomy"] }),
      sanityFetch<{ slug: string; count: number }[]>({
        query: sitemapTagsQuery,
        tags: ["taxonomy", "resource-list"],
      }),
    ]);
    return [
      ...categories.map((slug) => ({ path: `/category/${slug}` })),
      ...tags.filter(({ count }) => count >= MIN_INDEXED_TAG).map(({ slug }) => ({ path: `/tag/${slug}` })),
    ];
  },
};

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const xmlResponse = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

const tag = (name: string, value?: string | null) => (value ? `<${name}>${escapeXml(value)}</${name}>` : "");

export const sitemapUrl = (name: SitemapName) => `${siteUrl}/sitemap-${name}.xml`;

/** One template's sitemap. */
export async function sitemapResponse(name: SitemapName) {
  const entries = await BUILDERS[name]();
  const urls = entries.map(({ path, lastmod }) => `<url>${tag("loc", `${siteUrl}${path}`)}${tag("lastmod", lastmod)}</url>`);
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`);
}

/** The index at /sitemap.xml; each file's lastmod is its newest entry's. */
export async function sitemapIndexResponse() {
  const items = await Promise.all(
    SITEMAPS.map(async (name) => {
      const newest = (await BUILDERS[name]())
        .map((e) => e.lastmod)
        .filter((d): d is string => !!d)
        .sort()
        .at(-1);
      return `<sitemap>${tag("loc", sitemapUrl(name))}${tag("lastmod", newest)}</sitemap>`;
    }),
  );
  return xmlResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>`);
}
