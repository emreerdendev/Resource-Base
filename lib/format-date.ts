const FORMAT = new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** "2026-11-30" → "November 30, 2026". */
export const formatDate = (iso: string) => FORMAT.format(new Date(iso));
