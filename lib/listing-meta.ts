import { STUDIO_LABELS } from "@/lib/company-taxonomy";
import { siteName } from "@/lib/site";
import type { Company, Resource } from "@/lib/types";

/**
 * Search titles and fallback descriptions for detail pages, put together from
 * the fields a listing already has. Only <title> and meta tags use them: the
 * name shown on the page and the stored document are left as they are.
 */

const TITLE_MAX = 60;
/** Longer descriptions are cut off in search results. */
const DESCRIPTION_MAX = 155;
const SUFFIX = ` · ${siteName}`;

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const label = (value: string) => STUDIO_LABELS[value] ?? value;
/** Drops soft hyphens and other invisible characters pasted into a field. */
const visible = (s: string) => s.replace(/[­​-‏⁠﻿]/g, "").trim();
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** A full title: with the site name when it fits. */
export function fitTitle(title: string) {
  return { absolute: title.length + SUFFIX.length <= TITLE_MAX ? title + SUFFIX : title };
}

/** "nerdcave.com" and "nerdcave.com/tailwind-cheat-sheet". */
function site(url: string) {
  try {
    const { hostname, pathname, search } = new URL(url);
    const host = hostname.replace(/^www\./, "");
    const path = pathname.replace(/\/(index\.html)?$/, "");
    return { host, full: !search && path.length <= 30 ? host + path : host };
  } catch {
    return { host: "", full: "" };
  }
}

/** The most specific category (they are stored parent first). */
const mainCategory = (r: Resource) => r.categories?.[r.categories.length - 1]?.title;

/**
 * What tells apart resources of the same name: the `author` field when it is
 * short (it also holds longer notes), otherwise the site. None when that would
 * only repeat the name ("GummyType", gummytype.com).
 */
function qualifier(r: Resource) {
  const name = visible(r.name);
  const fits = (q: string) => q.length > 0 && name.length + q.length <= TITLE_MAX;
  const author = visible(r.author ?? "");
  if (squash(author) && squash(author) !== squash(name) && author.length <= 30 && fits(author)) return author;
  const { host, full } = site(r.url);
  const repeats = [host, host.split(".")[0]].some((h) => squash(h) === squash(name));
  if (full !== host && fits(full)) return full;
  return !repeats && fits(host) ? host : "";
}

export function resourceTitle(r: Resource) {
  const name = visible(r.name);
  const extra = qualifier(r);
  if (extra) return `${name} (${extra})`;
  const category = mainCategory(r);
  return category && name.length + category.length <= TITLE_MAX ? `${name} – ${category}` : name;
}

export function resourceDescription(r: Resource) {
  if (r.description) return r.description;
  const extra = qualifier(r);
  const { host } = site(r.url);
  const category = mainCategory(r);
  const turkish = r.language?.includes("tr");
  const english = r.language?.includes("en");
  const language = turkish ? (english ? "in English and Turkish" : "in Turkish") : "";
  const facts = [
    `a ${r.pricing ? `${r.pricing} ` : ""}resource${category ? ` in ${category}` : ""}`,
    host && !extra.startsWith(host) && `at ${host}`,
    language,
  ].filter(Boolean);
  const text = [
    `${visible(r.name)}${extra ? ` (${extra})` : ""}: ${facts.join(", ")}.`,
    r.tags?.length ? `Topics: ${list(r.tags.slice(0, 3).map((t) => t.title))}.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const closing = ` See details and similar picks on ${siteName}.`;
  return text.length + closing.length <= DESCRIPTION_MAX ? text + closing : text;
}

export const companyTitle = (c: Company) => `${visible(c.name)} — Careers & How to Apply`;

export function companyDescription(c: Company) {
  if (c.description) return c.description;
  const places = [...c.cities.map(label), ...c.otherLocations];
  const ways = [
    c.emails.length > 0 && "application email",
    c.careerLinks.length > 0 && "career page",
    c.linkedin && "LinkedIn",
  ].filter((w): w is string => !!w);
  const about = [
    places.length > 0 && `Location: ${places.slice(0, 3).join(", ")}.`,
    c.sectors.length > 0 && `Sector: ${c.sectors.slice(0, 2).map(label).join(", ")}.`,
    c.workModels.length > 0 && `Work model: ${c.workModels.map(label).join(", ")}.`,
  ].filter(Boolean);
  const text = [
    ways.length ? `How to apply to ${visible(c.name)}: ${list(ways)}.` : `${visible(c.name)} in the company directory.`,
    ...about,
  ].join(" ");
  const closing = ` Save it and track your application on ${siteName}.`;
  return text.length + closing.length <= DESCRIPTION_MAX ? text + closing : text;
}
