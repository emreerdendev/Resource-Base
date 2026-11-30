/** Cookie-banner choice, saved by ConsentGate: "granted" | "denied". */
export const CONSENT_KEY = "analytics-consent";

/** gtag(), defined inline in the root layout (absent without a GA id). */
function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  // The real function: gtag.js only reads `arguments` objects from dataLayer
  // as commands, so pushing a plain array there is silently ignored.
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(...args);
}

/** Load Google Analytics (defined inline in the root layout). Safe to repeat. */
export function loadAnalytics() {
  (window as unknown as { loadAnalytics?: () => void }).loadAnalytics?.();
}

/**
 * Send a GA4 event, only for visitors who accepted analytics. Never pass
 * anything that identifies a person (names, emails, usernames, search text).
 */
export function track(event: string, params: Record<string, string | number> = {}) {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== "granted") return;
    gtag("event", event, params);
  } catch {
    /* storage blocked: no analytics */
  }
}
