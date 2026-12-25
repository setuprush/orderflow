// Sync the vendored Setup Rush palettes from the sibling setuprush-chart repo
// (packages/chart/themes/setuprush-themes.json, generated there by
// `npm run build:themes`). The vendored copy is committed so this app builds
// without the sibling checkout; run this after any palette change there.
//
//   node scripts/sync-themes.mjs           copy upstream -> lib/themes/
//   node scripts/sync-themes.mjs --check   fail if the copy is stale
import { copyFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "..", "setuprush-chart", "packages", "chart", "themes", "setuprush-themes.json");
const dest = join(root, "lib", "themes", "setuprush-themes.json");

let upstream;
try {
  upstream = readFileSync(source, "utf8");
} catch {
  console.error(`sync-themes: cannot read ${source} (is setuprush-chart checked out beside this repo?)`);
  process.exit(1);
}

if (process.argv.includes("--check")) {
  if (readFileSync(dest, "utf8") !== upstream) {
    console.error("sync-themes: lib/themes/setuprush-themes.json is stale; run `npm run sync:themes`");
    process.exit(1);
  }
  console.log("sync-themes: OK (vendored themes match setuprush-chart)");
} else {
  copyFileSync(source, dest);
  console.log("sync-themes: copied setuprush-chart themes -> lib/themes/setuprush-themes.json");
}
