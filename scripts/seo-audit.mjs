// Monthly crawl audit of the live site (no dependencies, read-only GETs).
//   pnpm seo:audit                     → https://resource-base.com
//   pnpm seo:audit -- --base=http://localhost:3000 --external --json=out.json
// Fetches every URL in the sitemaps once and reports: status, canonical,
// noindex (meta and X-Robots-Tag), H1 count, duplicate and long titles and
// descriptions, HTML size, response time, share images, orphan pages, click
// depth from the home page, in-page #anchors, internal links that redirect or
// fail, a made-up URL's 404, and (with --external) outside links that fail.
// Slow on purpose: the site rate-limits at 600 requests a minute per IP.
import { writeFile } from "node:fs/promises";

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");
const BASE = (arg("base") ?? "https://resource-base.com").replace(/\/$/, "");
const CANONICAL_BASE = "https://resource-base.com";
const CHECK_EXTERNAL = process.argv.includes("--external");
const UA = "ResourceBaseAudit/1.0 (+https://resource-base.com)";
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
const HTML_WARN = 1_000_000; // Googlebot reads the first 2 MB; warn well before.

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const local = (url) => url.replace(CANONICAL_BASE, BASE);
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function get(url, { method = "GET", redirect = "manual" } = {}) {
  for (let attempt = 0; ; attempt++) {
    const started = performance.now();
    try {
      const res = await fetch(url, { method, redirect, headers: { "User-Agent": UA } });
      const body = method === "GET" ? await res.text() : "";
      if (res.status === 429 && attempt < 3) {
        await sleep(30_000);
        continue;
      }
      return { status: res.status, headers: res.headers, body, ms: Math.round(performance.now() - started) };
    } catch (error) {
      if (attempt < 2) {
        await sleep(2000);
        continue;
      }
      return { status: 0, headers: new Headers(), body: "", ms: 0, error: String(error) };
    }
  }
}

/** Runs `fn` over items, `limit` at a time, with a pause between requests. */
async function pool(items, limit, fn, pause = 200) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i], i);
        await sleep(pause);
      }
    }),
  );
  return results;
}

const findings = [];
const report = (kind, url, detail = "") => findings.push({ kind, url, detail });

// robots.txt and llms.txt: real text files, not an HTML page with status 200.
for (const path of ["/robots.txt", "/llms.txt"]) {
  const r = await get(`${BASE}${path}`);
  if (r.status !== 200 || /^\s*<!doctype html/i.test(r.body)) report("text-file", path, `status ${r.status}`);
  if (path === "/robots.txt" && !/^Sitemap:\s*https:\/\/\S+/im.test(r.body)) report("robots-sitemap", path, "no Sitemap line");
}

// Sitemaps: the index, its files, and every URL in exactly one file.
const sitemapUrls = new Map(); // url → sitemap file
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1].trim()));
const root = await get(`${BASE}/sitemap.xml`);
const files = root.body.includes("<sitemapindex") ? locs(root.body) : [`${CANONICAL_BASE}/sitemap.xml`];
for (const file of files) {
  const r = file.endsWith("/sitemap.xml") && !root.body.includes("<sitemapindex") ? root : await get(local(file));
  if (r.status !== 200) report("sitemap-file", file, `status ${r.status}`);
  for (const url of locs(r.body)) {
    if (!url.startsWith(`${CANONICAL_BASE}/`) && url !== CANONICAL_BASE) report("sitemap-url", url, "not an absolute site URL");
    if (sitemapUrls.has(url)) report("sitemap-duplicate", url, `in ${sitemapUrls.get(url)} and ${file}`);
    else sitemapUrls.set(url, file);
  }
}
const urls = [...sitemapUrls.keys()];
console.log(`${files.length} sitemap file(s), ${urls.length} URLs; crawling ${BASE} …`);

// Every page once.
const pages = await pool(urls, 2, async (url, i) => {
  const r = await get(local(url));
  if ((i + 1) % 100 === 0) console.log(`  ${i + 1}/${urls.length}`);
  const html = r.body;
  const head = html.slice(0, html.indexOf("</head>") + 1 || undefined);
  const all = (re) => [...html.matchAll(re)].map((m) => decode(m[1]));
  const meta = (name) => head.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];
  return {
    url,
    status: r.status,
    ms: r.ms,
    bytes: Buffer.byteLength(html),
    location: r.headers.get("location"),
    xRobots: r.headers.get("x-robots-tag"),
    canonicals: [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => decode(m[1])),
    robots: meta("robots") ?? "",
    titles: [...head.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1])),
    description: decode(meta("description") ?? ""),
    descriptions: (head.match(/<meta name="description"/g) ?? []).length,
    h1: (html.match(/<h1[\s>]/g) ?? []).length,
    ogImage: decode(meta("og:image") ?? ""),
    links: [...new Set(all(/<a [^>]*href="(\/[^"]*)"/g).map((h) => h.split("#")[0] || "/"))],
    anchors: [...new Set(all(/<a [^>]*href="#([^"]+)"/g))],
    ids: new Set(all(/ id="([^"]+)"/g)),
    external: [...new Set(all(/<a [^>]*href="(https?:\/\/[^"]+)"/g).filter((h) => !h.startsWith(CANONICAL_BASE)))],
  };
});

for (const p of pages) {
  if (p.status !== 200) {
    report("status", p.url, `${p.status}${p.location ? ` → ${p.location}` : ""}`);
    continue;
  }
  if (p.canonicals.length !== 1) report("canonical-count", p.url, String(p.canonicals.length));
  // new URL() writes the root with its "/", as browsers and Google do.
  else if (new URL(p.canonicals[0]).href !== new URL(p.url).href) report("canonical", p.url, p.canonicals[0]);
  if (/noindex/i.test(p.robots) || /noindex/i.test(p.xRobots ?? "")) report("noindex-in-sitemap", p.url, p.robots || p.xRobots);
  if (p.h1 !== 1) report("h1", p.url, `${p.h1} H1`);
  if (p.titles.length !== 1) report("title-count", p.url, String(p.titles.length));
  if (p.descriptions !== 1) report("description-count", p.url, String(p.descriptions));
  if ((p.titles[0] ?? "").length > TITLE_MAX) report("title-long", p.url, `${p.titles[0].length}: ${p.titles[0]}`);
  if (p.description.length > DESCRIPTION_MAX) report("description-long", p.url, `${p.description.length}`);
  if (!p.description) report("description-missing", p.url);
  if (p.bytes > HTML_WARN) report("html-size", p.url, `${Math.round(p.bytes / 1000)} KB`);
  for (const a of p.anchors) if (!p.ids.has(a)) report("anchor", p.url, `#${a}`);
}

const dupes = (field) => {
  const seen = new Map();
  for (const p of pages.filter((p) => p.status === 200)) {
    const v = field(p);
    if (v) seen.set(v, [...(seen.get(v) ?? []), p.url]);
  }
  return [...seen].filter(([, list]) => list.length > 1);
};
for (const [v, list] of dupes((p) => p.titles[0])) report("title-duplicate", list.join(" "), v);
for (const [v, list] of dupes((p) => p.description)) report("description-duplicate", list.join(" "), v);

// Orphans and click depth (links as they are in the raw HTML).
const path = (url) => url.replace(CANONICAL_BASE, "") || "/";
const byPath = new Map(pages.map((p) => [path(p.url), p]));
const inbound = new Map();
for (const p of pages) for (const l of p.links) if (l !== path(p.url)) inbound.set(l, (inbound.get(l) ?? 0) + 1);
for (const p of pages) if (path(p.url) !== "/" && !inbound.get(path(p.url))) report("orphan", p.url);
const depth = new Map([["/", 0]]);
for (let queue = ["/"]; queue.length; ) {
  const current = queue.shift();
  for (const l of byPath.get(current)?.links ?? []) {
    if (byPath.has(l) && !depth.has(l)) {
      depth.set(l, depth.get(current) + 1);
      queue.push(l);
    }
  }
}
const depths = [...byPath.keys()].map((p) => depth.get(p) ?? Infinity);
for (const [p] of byPath) if (!depth.has(p)) report("unreachable-from-home", `${CANONICAL_BASE}${p}`);

// Internal link targets outside the sitemap: they should answer 200 directly.
const extraTargets = [...new Set(pages.flatMap((p) => p.links))].filter((l) => !byPath.has(l) && !l.startsWith("/api/"));
await pool(extraTargets, 2, async (l) => {
  const r = await get(`${BASE}${l}`, { method: "HEAD" });
  if (r.status !== 200) report("internal-link", l, `${r.status}${r.headers.get("location") ? ` → ${r.headers.get("location")}` : ""}`);
});

// Share images answer 200.
const images = [...new Set(pages.map((p) => p.ogImage).filter(Boolean))];
await pool(images, 2, async (img) => {
  const r = await get(local(img), { method: "HEAD" });
  if (r.status !== 200) report("og-image", img, `status ${r.status}`);
});

// A made-up URL: a real 404 with noindex.
const fake = await get(`${BASE}/resource/audit-${Date.now()}-does-not-exist`);
if (fake.status !== 404) report("soft-404", "/resource/<made-up>", `status ${fake.status}`);
if (!/<meta name="robots" content="[^"]*noindex/.test(fake.body)) report("404-noindex", "/resource/<made-up>");

// Outside links (link rot); report only.
if (CHECK_EXTERNAL) {
  const external = [...new Set(pages.flatMap((p) => p.external))];
  console.log(`checking ${external.length} outside links …`);
  await pool(external, 4, async (href) => {
    let r = await get(href, { method: "HEAD", redirect: "follow" });
    if (r.status === 405 || r.status === 403) r = await get(href, { redirect: "follow" });
    if (r.status === 0 || r.status === 404 || r.status === 410 || r.status >= 500) report("external-link", href, `${r.status || r.error}`);
  }, 100);
}

// Summary.
const ok = pages.filter((p) => p.status === 200);
const times = ok.map((p) => p.ms).sort((a, b) => a - b);
const sizes = ok.map((p) => p.bytes).sort((a, b) => a - b);
const pct = (list, q) => list[Math.min(list.length - 1, Math.floor(list.length * q))];
const reachable = depths.filter(Number.isFinite);
console.log(`\n${ok.length}/${pages.length} pages answered 200`);
console.log(`response time: median ${pct(times, 0.5)} ms, p90 ${pct(times, 0.9)} ms, max ${times.at(-1)} ms`);
console.log(`HTML size: median ${Math.round(pct(sizes, 0.5) / 1000)} KB, max ${Math.round(sizes.at(-1) / 1000)} KB`);
console.log(`click depth from home: max ${Math.max(...reachable)}, ${reachable.filter((d) => d > 3).length} pages deeper than 3`);
const kinds = Object.groupBy(findings, (f) => f.kind);
if (!findings.length) console.log("no findings");
for (const [kind, list] of Object.entries(kinds)) {
  console.log(`\n${kind} (${list.length})`);
  for (const f of list.slice(0, 15)) console.log(`  ${f.url}${f.detail ? `  ${f.detail}` : ""}`);
  if (list.length > 15) console.log(`  … ${list.length - 15} more`);
}
const json = arg("json");
if (json) await writeFile(json, JSON.stringify({ base: BASE, at: new Date().toISOString(), findings, pages: pages.map((p) => ({ ...p, ids: undefined })) }, null, 2));
process.exitCode = findings.length ? 1 : 0;
