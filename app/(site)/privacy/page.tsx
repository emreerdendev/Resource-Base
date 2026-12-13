import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Resource Base collects, uses and protects your data: what an account stores, cookies and analytics, CVs, third parties, retention and your rights.",
  ...shareMeta("Privacy Policy", "How Resource Base collects, uses and protects your data: what an account stores, cookies and analytics, CVs, third parties, retention and your rights.", "/privacy"),
};

export default function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}
