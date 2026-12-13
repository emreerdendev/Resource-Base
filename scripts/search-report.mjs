// Read-only Search Console and Bing Webmaster reports (no dependencies).
//   pnpm seo:report summary        last 28 days vs the 28 before, by template
//   pnpm seo:report opportunities  page + query at position 5–20, many impressions, few clicks
//   pnpm seo:report intents        long-tail, question, comparison, price, problem, year, branded
//   pnpm seo:report bing           Bing traffic, queries and crawl
// Credentials stay outside the repo, in ~/.config/seo (override with SEO_CONFIG_DIR):
//   google-oauth-token.json  authorized-user token (webmasters.readonly scope)
//   bing-api-key             Bing Webmaster API key
// Search Console data is 2–3 days late, so periods end 3 days ago.
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const DIR = process.env.SEO_CONFIG_DIR ?? join(homedir(), ".config/seo");
const PROPERTY = "sc-domain:resource-base.com";
const SITE = "https://resource-base.com";
const BRAND = /(resource|resources|resorce|resouce|resourse|resoure)\s*-?\s*bases?/i;

const day = (offset) => new Date(Date.now() - offset * 86_400_000).toISOString().slice(0, 10);
const period = (from, to) => ({ startDate: day(from), endDate: day(to) });

async function googleToken() {
  const t = JSON.parse(await readFile(join(DIR, "google-oauth-token.json"), "utf8"));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: t.client_id,
      client_secret: t.client_secret,
      refresh_token: t.refresh_token,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status}): run ~/.config/seo/google_login.py again`);
  return (await res.json()).access_token;
}

let token;
async function query(body) {
  token ??= await googleToken();
  const rows = [];
  for (let startRow = 0; ; startRow += 25_000) {
    const res = await fetch(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(PROPERTY)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ rowLimit: 25_000, startRow, ...body }),
      },
    );
    if (!res.ok) throw new Error(`Search Console ${res.status}: ${await res.text()}`);
    const page = (await res.json()).rows ?? [];
    rows.push(...page);
    if (page.length < 25_000) return rows;
  }
}

const template = (url) => url.replace(SITE, "").split("/")[1] || "home";
const pct = (n) => `${(n * 100).toFixed(1)}%`;
const pos = (n) => n.toFixed(1);
const table = (rows) => console.table(rows);

async function summary() {
  const [now, before] = await Promise.all([
    query({ ...period(30, 3), dimensions: ["page"] }),
    query({ ...period(58, 31), dimensions: ["page"] }),
  ]);
  const group = (rows) => {
    const out = {};
    for (const r of rows) {
      const t = (out[template(r.keys[0])] ??= { impressions: 0, clicks: 0, weighted: 0, pages: 0 });
      t.impressions += r.impressions;
      t.clicks += r.clicks;
      t.weighted += r.position * r.impressions;
      t.pages += 1;
    }
    return out;
  };
  const a = group(now);
  const b = group(before);
  console.log(`${day(30)} … ${day(3)} vs ${day(58)} … ${day(31)}`);
  table(
    Object.entries(a)
      .sort(([, x], [, y]) => y.impressions - x.impressions)
      .map(([name, t]) => ({
        template: name,
        pages: t.pages,
        impressions: t.impressions,
        before: b[name]?.impressions ?? 0,
        clicks: t.clicks,
        clicksBefore: b[name]?.clicks ?? 0,
        position: pos(t.weighted / t.impressions),
      })),
  );
}

async function opportunities() {
  const rows = await query({ ...period(30, 3), dimensions: ["page", "query"] });
  table(
    rows
      .filter((r) => r.position >= 5 && r.position <= 20 && r.impressions >= 20 && r.ctr < 0.02)
      .sort((x, y) => y.impressions - x.impressions)
      .slice(0, 30)
      .map((r) => ({
        page: r.keys[0].replace(SITE, ""),
        query: r.keys[1],
        impressions: r.impressions,
        clicks: r.clicks,
        ctr: pct(r.ctr),
        position: pos(r.position),
      })),
  );
}

// The checklist's monthly regex groups (case-insensitive; RE2-safe word edges).
const INTENTS = {
  "long-tail (5+ words)": /^(\S+\s){4,}\S+$/,
  "prompt-like (8+ words)": /^(\S+\s+){7,}\S+$/,
  question: /^(how|what|why|who|can|is|does|nasıl|neden|kim|como|cómo|wie|warum|comment|pourquoi) |(^|\s)(nasıl|nedir|neden|hangi)(\s|$)/i,
  comparison: /(^|\s)(best|top|vs|versus|alternative|alternatives|compare|review|en iyi|alternatif|karşılaştırma)(\s|$)/i,
  "price / free": /(^|\s)(price|pricing|cost|free|discount|buy|trial|ücretsiz|bedava|fiyat)(\s|$)/i,
  problem: /(^|\s)(fix|error|not working|broken|problem|hata|çalışmıyor)(\s|$)/i,
  "has a year": /20[2-3][0-9]/,
  branded: BRAND,
};

async function intents() {
  const rows = await query({ ...period(93, 3), dimensions: ["query"] });
  const total = rows.reduce((s, r) => s + r.impressions, 0);
  console.log(`${rows.length} visible queries, ${total} impressions (${day(93)} … ${day(3)}); rare queries are hidden by Google`);
  for (const [name, re] of Object.entries(INTENTS)) {
    const hits = rows.filter((r) => re.test(r.keys[0])).sort((x, y) => y.impressions - x.impressions);
    const imp = hits.reduce((s, r) => s + r.impressions, 0);
    const clicks = hits.reduce((s, r) => s + r.clicks, 0);
    console.log(`\n${name}: ${hits.length} queries, ${imp} impressions, ${clicks} clicks`);
    for (const r of hits.slice(0, 8)) console.log(`  ${r.impressions}\t${r.clicks}\t${pos(r.position)}\t${r.keys[0]}`);
  }
}

async function bing() {
  const key = (await readFile(join(DIR, "bing-api-key"), "utf8")).trim();
  const call = async (method) => {
    const url = `https://ssl.bing.com/webmaster/api.svc/json/${method}?apikey=${key}&siteUrl=${encodeURIComponent(`${SITE}/`)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Bing ${method} ${res.status}`);
    return (await res.json()).d ?? [];
  };
  const date = (s) => new Date(Number(/\d+/.exec(s)[0])).toISOString().slice(0, 10);
  const [traffic, queries, crawl] = await Promise.all([call("GetRankAndTrafficStats"), call("GetQueryStats"), call("GetCrawlStats")]);
  console.log("Traffic (last 14 days)");
  table(traffic.slice(-14).map((d) => ({ date: date(d.Date), impressions: d.Impressions, clicks: d.Clicks })));
  console.log("Top queries");
  table(
    queries
      .sort((x, y) => y.Impressions - x.Impressions)
      .slice(0, 15)
      .map((q) => ({ query: q.Query, impressions: q.Impressions, clicks: q.Clicks, position: q.AvgImpressionPosition })),
  );
  console.log("Crawl (last 7 days)");
  table(
    crawl.slice(-7).map((d) => ({
      date: date(d.Date),
      crawled: d.CrawledPages,
      inIndex: d.InIndex,
      "4xx": d.Code4xx,
      "5xx": d.Code5xx,
      robotsBlocked: d.BlockedByRobotsTxt,
    })),
  );
}

const commands = { summary, opportunities, intents, bing };
const command = commands[process.argv[2]];
if (!command) {
  console.log(`usage: pnpm seo:report <${Object.keys(commands).join("|")}>`);
  process.exit(1);
}
await command();
