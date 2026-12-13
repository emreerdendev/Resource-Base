import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ogImage, shareMeta } from "@/lib/og";
import { webPage } from "@/lib/schema";
import { CategoriesClient } from "@/components/categories-client";
import { sanityFetch } from "@/sanity/lib/fetch";
import { allCategoriesQuery } from "@/sanity/lib/queries";
import type { Category } from "@/lib/types";

const DESCRIPTION = "Browse every category in the Resource Base directory, from AI tools and APIs to fonts, icons and courses, with the number of resources in each.";

export const metadata: Metadata = {
  title: "Categories",
  description: DESCRIPTION,
  ...shareMeta("Categories", DESCRIPTION, "/categories", ogImage("categories", "Categories")),
};

export default async function CategoriesPage() {
  const categories = await sanityFetch<Category[]>({
    query: allCategoriesQuery,
    tags: ["taxonomy", "resource-list"],
  });

  return (
    <>
      <JsonLd data={[webPage("CollectionPage", "Categories", DESCRIPTION, "/categories")]} />
      <CategoriesClient categories={categories} />
    </>
  );
}
