/** Long page content, kept out of the i18n locale files (those ship on every page). */
export type FaqItem = { q: string; a: string };
export type FaqSection = { id: string; title: string; items: FaqItem[] };
export type FaqDoc = { title: string; intro: string; sections: FaqSection[] };

export type AboutSection = { heading: string; body: string[] };
export type AboutDoc = { title: string; intro: string; sections: AboutSection[] };
