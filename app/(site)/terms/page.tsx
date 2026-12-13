import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing your use of Resource Base: accounts, submitting resources and companies, sharing CVs, acceptable use and the limits of liability.",
  ...shareMeta("Terms of Service", "The terms governing your use of Resource Base: accounts, submitting resources and companies, sharing CVs, acceptable use and the limits of liability.", "/terms"),
};

export default function TermsPage() {
  return <LegalPage kind="terms" />;
}
