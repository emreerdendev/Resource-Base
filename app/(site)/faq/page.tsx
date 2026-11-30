import type { Metadata } from "next";
import { FaqPage } from "@/components/faq-page";
import { JsonLd } from "@/components/json-ld";
import { faqEn } from "@/lib/content/faq/en";
import { ogImage, shareMeta } from "@/lib/og";
import { faqPage } from "@/lib/schema";

const DESCRIPTION = "Answers about Resource Base: the directory, CVs, contributing, accounts and privacy.";

export const metadata: Metadata = {
  title: "FAQ",
  description: DESCRIPTION,
  ...shareMeta("FAQ", DESCRIPTION, "/faq", ogImage("faq", faqEn.title)),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[faqPage(faqEn)]} />
      <FaqPage />
    </>
  );
}
