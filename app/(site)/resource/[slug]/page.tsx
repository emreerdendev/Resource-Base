import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ResourceDetail } from "@/components/resource-detail";
import { siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { breadcrumb } from "@/lib/schema";
import { OG_IMAGE } from "@/lib/og";
import { fitTitle, resourceDescription, resourceTitle } from "@/lib/listing-meta";
import { loadResource } from "./data";

/**
 * Nothing is prerendered at build: each page renders on its first visit and
 * is then served from the cache until its document changes. (Prerendered pages
 * weren't loaded into the deployed cache anyway, so the build only spent
 * Sanity requests.) Returning [] keeps the route cacheable.
 */
export async function generateStaticParams() {
  return [];
}

const load = loadResource;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await load(slug);
  if (!resource) return {};
  const title = resourceTitle(resource);
  const description = resourceDescription(resource);
  const url = `${siteUrl}/resource/${slug}`;
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await load(slug);
  if (!resource) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: resource.name,
    description: resource.description ?? undefined,
    url: `${siteUrl}/resource/${slug}`,
    mainEntity: { "@type": "WebSite", name: resource.name, url: resource.url },
  };

  const category = resource.categories?.[0];
  const trail = breadcrumb([
    { name: "Resources", path: "/resources" },
    ...(category ? [{ name: category.title, path: `/category/${category.slug}` }] : []),
    { name: resource.name, path: `/resource/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={[structuredData, trail]} />
      <ResourceDetail resource={resource} />
    </>
  );
}
