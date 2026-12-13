// Writes lib/og-versions.json: for every share image in public (og.png and
// public/og/*.png), the first 10 hex digits of its SHA-256. lib/og.ts puts
// that into the image URL (?v=…), so a changed image gets a new address and
// X and LinkedIn fetch it again instead of their cached copy. Run by
// `pnpm og:build`; run `pnpm og:versions` after replacing public/og.png by
// hand. `--check` only compares and fails when the file is out of date.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const target = new URL("lib/og-versions.json", root);

export async function ogVersions() {
  const files = ["og.png", ...(await readdir(new URL("public/og/", root))).filter((f) => f.endsWith(".png")).sort().map((f) => `og/${f}`)];
  const entries = await Promise.all(
    files.map(async (f) => [f, createHash("sha256").update(await readFile(new URL(`public/${f}`, root))).digest("hex").slice(0, 10)]),
  );
  return `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const next = await ogVersions();
  if (process.argv.includes("--check")) {
    const current = await readFile(target, "utf8").catch(() => "");
    if (current !== next) {
      console.error("lib/og-versions.json is out of date: run `pnpm og:versions`");
      process.exit(1);
    }
    console.log("lib/og-versions.json matches the images");
  } else {
    await writeFile(target, next);
    console.log("lib/og-versions.json written");
  }
}
