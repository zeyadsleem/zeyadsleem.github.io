// Bundle budget report: walks build/, prints the largest assets and fails
// if total JS or CSS exceeds budget. Run via `pnpm analyze` (which also
// emits bundle-stats.html via rollup-plugin-visualizer) or directly after
// a build. Budgets are generous ceilings to catch regressions, not targets:
// project screenshots ship as data URIs inside the JS, so JS is image-heavy.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";

const BUDGET = { jsGzip: 900_000, cssGzip: 20_000 };
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push({ path: p, size: statSync(p).size });
  }
})("build");

const sized = files
  .filter((f) => /\.(js|css)$/.test(f.path))
  .map((f) => ({ ...f, gzip: gzipSync(readFileSync(f.path)).length }))
  .sort((a, b) => b.gzip - a.gzip);

for (const f of sized.slice(0, 15)) {
  console.log(`${f.path}  raw=${f.size}  gzip=${f.gzip}`);
}
const jsGzip = sized.filter((f) => f.path.endsWith(".js")).reduce((s, f) => s + f.gzip, 0);
const cssGzip = sized.filter((f) => f.path.endsWith(".css")).reduce((s, f) => s + f.gzip, 0);
console.log(`TOTAL js gzip=${jsGzip} (budget ${BUDGET.jsGzip})`);
console.log(`TOTAL css gzip=${cssGzip} (budget ${BUDGET.cssGzip})`);
if (jsGzip > BUDGET.jsGzip || cssGzip > BUDGET.cssGzip) {
  console.error("Bundle budget exceeded");
  process.exit(1);
}
console.log("Bundle budget OK");
