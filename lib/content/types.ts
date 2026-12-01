/** ISO date of the last text change; update it with the text (sitemap). */
export const ABOUT_UPDATED = "2026-11-30";
export const FAQ_UPDATED = "2026-11-30";

/** Long page content, kept out of the i18n locale files (those ship on every page). */
export type FaqItem = { q: string; a: string };
export type FaqSection = { id: string; title: string; items: FaqItem[] };
export type FaqDoc = { title: string; intro: string; sections: FaqSection[] };

export type AboutSection = { heading: string; body: string[] };
export type AboutDoc = { title: string; intro: string; sections: AboutSection[] };
