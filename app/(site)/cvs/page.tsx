import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { GuideLinks } from "@/components/guide-links";
import { ogImage, shareMeta } from "@/lib/og";
import { webPage } from "@/lib/schema";
import { CvsClient } from "@/components/cvs-client";

const DESCRIPTION =
  "Real CVs shared by the community, by field, seniority and technology — see how others present their experience.";

export const metadata: Metadata = {
  title: "CVs",
  description: DESCRIPTION,
  ...shareMeta("CVs", DESCRIPTION, "/cvs", ogImage("cvs", "CVs")),
};

// Static shell (intro in the HTML); the listing loads from the edge-cached
// /api/cvs and URL filters apply after hydration.
export default function CvsPage() {
  return (
    <>
      <JsonLd data={[webPage("CollectionPage", "CVs", DESCRIPTION, "/cvs")]} />
      <CvsClient mode="all" guides={<GuideLinks slugs={["learn-from-cv-examples"]} />} />
    </>
  );
}
