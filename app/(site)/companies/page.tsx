import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { GuideLinks } from "@/components/guide-links";
import { ogImage, shareMeta } from "@/lib/og";
import { webPage } from "@/lib/schema";
import { CompaniesClient } from "@/components/companies-client";
import { CompaniesIntro } from "@/components/companies-intro";
import type { Company } from "@/lib/types";
import { sanityFetch } from "@/sanity/lib/fetch";
import { allCompaniesQuery } from "@/sanity/lib/queries";

const DESCRIPTION =
  "A free, community-curated list of companies with their application emails, career pages and LinkedIn.";

export const metadata: Metadata = {
  title: "Companies",
  description: DESCRIPTION,
  ...shareMeta("Companies", DESCRIPTION, "/companies", ogImage("companies", "Companies")),
};

/**
 * Static: rendered once and served from the cache until a company changes
 * (the "company-list" tag). The random order is applied in the browser.
 */
export default async function CompaniesPage() {
  const companies = await sanityFetch<Company[]>({
    query: allCompaniesQuery,
    tags: ["company-list"],
  });

  return (
    <>
      <JsonLd data={[webPage("CollectionPage", "Companies", DESCRIPTION, "/companies")]} />
      <CompaniesClient
        companies={companies}
        intro={
          <CompaniesIntro
            count={companies.length}
            guides={<GuideLinks slugs={["apply-to-companies-directly", "track-job-applications"]} />}
          />
        }
      />
    </>
  );
}
