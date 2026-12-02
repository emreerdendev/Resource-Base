import type { FaqDoc } from "@/lib/content/types";
import type { Guide } from "@/lib/content/guides";
import { OG_IMAGE } from "@/lib/og";
import { contactEmail, siteDescription, siteName, siteUrl } from "@/lib/site";

const CONTEXT = "https://schema.org";
const REPO_URL = "https://github.com/emreerdendev/Resource-Base";

const PERSON_ID = `${siteUrl}/#emre-erden`;
const ORGANIZATION_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;

/** "2026-11-30" → "2026-11-30T12:00:00+00:00": noon UTC is the same day almost everywhere. */
const atNoon = (date: string) => `${date}T12:00:00+00:00`;
const ref = (id: string) => ({ "@id": id });
const absolute = (path: string) => `${siteUrl}${path}`;

/** The author, with the same identity as on the author's other sites. */
export const person = {
  "@context": CONTEXT,
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Emre Erden",
  url: "https://emreerden.dev",
  sameAs: [
    "https://emreerden.dev",
    "https://github.com/emreerdendev",
    "https://x.com/emreerdendev",
    "https://www.linkedin.com/in/emreerdendev",
  ],
};

export const organization = {
  "@context": CONTEXT,
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteName,
  url: siteUrl,
  logo: absolute("/icon.svg"),
  email: contactEmail,
  founder: ref(PERSON_ID),
  sameAs: [REPO_URL],
};

export const website = {
  "@context": CONTEXT,
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en",
  publisher: ref(ORGANIZATION_ID),
  author: ref(PERSON_ID),
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/resources?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

/** Same trail as the page's visible breadcrumb; the last item is the page. */
export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": CONTEXT,
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

export const faqPage = (doc: FaqDoc) => ({
  "@context": CONTEXT,
  "@type": "FAQPage",
  mainEntity: doc.sections.flatMap((s) =>
    s.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  ),
});

export const article = (guide: Guide, image: string) => ({
  "@context": CONTEXT,
  "@type": "Article",
  headline: guide.title,
  description: guide.description,
  image: absolute(image),
  datePublished: atNoon(guide.published),
  dateModified: atNoon(guide.updated),
  inLanguage: "en",
  mainEntityOfPage: absolute(`/guides/${guide.slug}`),
  author: ref(PERSON_ID),
  publisher: ref(ORGANIZATION_ID),
});

export const webPage = (type: "WebPage" | "AboutPage" | "CollectionPage", name: string, description: string, path: string) => ({
  "@context": CONTEXT,
  "@type": type,
  name,
  description,
  url: absolute(path),
  inLanguage: "en",
  isPartOf: ref(WEBSITE_ID),
  author: ref(PERSON_ID),
  image: absolute(OG_IMAGE.url),
});

/** A category or tag page and the resources on it. */
export const collection = (
  name: string,
  description: string | undefined,
  path: string,
  resources: { name: string; slug: string }[],
) => ({
  "@context": CONTEXT,
  "@type": "CollectionPage",
  name,
  url: absolute(path),
  description,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: resources.length,
    itemListElement: resources.slice(0, 50).map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: r.name,
      url: absolute(`/resource/${r.slug}`),
    })),
  },
});
