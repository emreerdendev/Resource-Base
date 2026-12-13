import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";
import { JsonLd } from "@/components/json-ld";
import { aboutEn } from "@/lib/content/about/en";
import { ogImage, shareMeta } from "@/lib/og";
import { organization, person, webPage } from "@/lib/schema";

const DESCRIPTION = "What Resource Base is: a free, community-maintained directory of resources, companies and CVs. How it works, who makes it and how to contribute.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  ...shareMeta(aboutEn.title, DESCRIPTION, "/about", ogImage("about", aboutEn.title)),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[webPage("AboutPage", aboutEn.title, DESCRIPTION, "/about"), organization, person]} />
      <AboutPage />
    </>
  );
}
