// Share images (1200×630 PNG) for the main sections, every guide and every
// category (read from Sanity), written to public/og. The categories that have
// one are listed in lib/og-versions.json; others use the site's image. Run
// `pnpm og:build` after adding a guide or category or changing a title and
// commit the files: each image's URL carries a hash of the file, so a changed
// image gets a new address. Text is laid out by satori and rasterised by resvg: no browser, and
// nothing runs on the Worker.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createClient } from "@sanity/client";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { GUIDES } from "../lib/content/guides.ts";
import { ogVersions } from "./og-versions.mjs";

const require = createRequire(import.meta.url);
const root = new URL("..", import.meta.url);
const WIDTH = 1200;
const HEIGHT = 630;
const COLORS = { bg: "#0d0d12", grid: "#15141b", fg: "#f3f2f7", muted: "#a3a1ad", brand: "#a78bfa" };

const categories = await createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "77o1dw6w",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-10-01",
  token: process.env.SANITY_API_READ_TOKEN,
  perspective: "published",
  useCdn: false,
}).fetch('*[_type == "category" && defined(slug.current)] | order(slug.current asc) { title, "slug": slug.current }');

/** key (file name), heading, path. */
const PAGES = [
  ["resources", "Resources for development, design and more", "/resources"],
  ["companies", "Companies and how to apply to each", "/companies"],
  ["cvs", "CVs shared by the community", "/cvs"],
  ["categories", "Browse every category", "/categories"],
  ["about", "About Resource Base", "/about"],
  ["faq", "Frequently Asked Questions", "/faq"],
  ["guides", "Guides", "/guides"],
  ["changelog", "Changelog", "/changelog"],
  ...GUIDES.map((g) => [`guide-${g.slug}`, g.title, `/guides/${g.slug}`]),
  ...categories.map((c) => [`category-${c.slug}`, c.title, `/category/${c.slug}`]),
];

const h = (type, style, ...children) => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

const font = (file) => readFile(require.resolve(`@fontsource/inter/files/${file}`));
const dataUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** A faint grid of cells, like the site's footer strip. */
const grid = () => {
  const cells = [];
  for (let x = 2; x < WIDTH; x += 12)
    for (let y = 2; y < HEIGHT; y += 12) cells.push(`<rect x="${x}" y="${y}" width="8" height="8" rx="1"/>`);
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><g fill="${COLORS.grid}">${cells.join("")}</g></svg>`,
  );
};

const card = (heading, path, logo, background) =>
  h(
    "div",
    {
      width: WIDTH,
      height: HEIGHT,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "72px 88px 72px 100px",
      backgroundColor: COLORS.bg,
      backgroundImage: `url(${background})`,
      borderLeft: `12px solid ${COLORS.brand}`,
      fontFamily: "Inter",
    },
    h(
      "div",
      { display: "flex", alignItems: "center", gap: 20 },
      { type: "img", props: { src: logo, style: { width: 64, height: 64, borderRadius: 14 } } },
      h("div", { fontSize: 34, fontWeight: 700, color: COLORS.fg }, "Resource Base"),
    ),
    h(
      "div",
      {
        display: "flex",
        fontSize: heading.length > 40 ? 64 : 76,
        fontWeight: 700,
        lineHeight: 1.1,
        letterSpacing: -1.5,
        color: COLORS.fg,
        maxWidth: 980,
      },
      heading,
    ),
    h(
      "div",
      { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: COLORS.muted },
      h("div", { color: COLORS.brand }, `resource-base.com${path}`),
      h("div", {}, "Free · Open source"),
    ),
  );

const [regular, bold, regularExt, boldExt, logoSvg] = await Promise.all([
  font("inter-latin-400-normal.woff"),
  font("inter-latin-700-normal.woff"),
  font("inter-latin-ext-400-normal.woff"),
  font("inter-latin-ext-700-normal.woff"),
  readFile(new URL("public/icon.svg", root), "utf8"),
]);
const fonts = [
  { name: "Inter", data: regular, weight: 400 },
  { name: "Inter", data: bold, weight: 700 },
  // Letters outside basic Latin (Turkish etc.).
  { name: "Inter", data: regularExt, weight: 400 },
  { name: "Inter", data: boldExt, weight: 700 },
];
const logo = dataUri(logoSvg);
const background = grid();
const out = new URL("public/og/", root);
await mkdir(out, { recursive: true });

for (const [key, heading, path] of PAGES) {
  const svg = await satori(card(heading, path, logo, background), { width: WIDTH, height: HEIGHT, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: WIDTH } }).render().asPng();
  await writeFile(new URL(`${key}.png`, out), png);
}
await writeFile(new URL("lib/og-versions.json", root), await ogVersions());
console.log(`${PAGES.length} share images written to public/og`);
