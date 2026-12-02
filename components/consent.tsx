"use client";

import { Button } from "@/components/ui/button";
import { NavLink as Link } from "@/components/nav-link";
import { CONSENT_KEY, loadAnalytics } from "@/lib/analytics";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const KEY = CONSENT_KEY;

function readStoredConsent(): "granted" | "denied" | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(KEY);
  return stored === "granted" || stored === "denied" ? stored : null;
}

/**
 * Cookie/analytics consent banner. Google Analytics is loaded only after the
 * visitor accepts: here on "Accept", or by the root layout on later visits.
 * Declining, or not choosing, loads nothing. The choice persists in
 * localStorage; the banner shows until one is made.
 *
 * `gaId` only gates the banner: if GA isn't configured there is nothing to
 * consent to, so no banner is shown.
 */
export function ConsentGate({ gaId }: { gaId?: string }) {
  const { t } = useTranslation();
  // null until the stored choice is read after hydration, so the server
  // and first client render match.
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  useEffect(() => {
    // Reads storage once on mount; the standard pattern for client-only state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(readStoredConsent());
  }, []);

  const choose = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    setConsent(value);
    if (value === "granted") loadAnalytics();
  };

  if (!gaId) return null;

  if (consent !== null) return null;

  // In the server HTML, so it paints with the page instead of appearing late
  // (it was the largest element on short pages). For visitors who already
  // chose, the root layout's inline script marks <html data-consent> before
  // the first paint and this rule keeps it hidden until it unmounts.
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 [html[data-consent]_&]:hidden">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 rounded-xl border border-border bg-background/95 p-4 shadow-lg ring-1 ring-black/5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {t("consent.message")}{" "}
          <Link
            href="/privacy"
            className="text-primary underline-offset-2 hover:underline"
          >
            {t("footer.privacy")}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={() => choose("denied")}>
            {t("consent.decline")}
          </Button>
          <Button size="sm" onClick={() => choose("granted")}>
            {t("consent.accept")}
          </Button>
        </div>
      </div>
    </div>
  );
}
