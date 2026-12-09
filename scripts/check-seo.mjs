// Fails the build if any page's SEO title or description is outside the
// site rules, or if a service has no SEO entry. Runs before `vite build`.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { SEO_LIMITS, pageSeo, serviceSeo } from "../src/data/seoMeta.js";

const here = dirname(fileURLToPath(import.meta.url));
const T = SEO_LIMITS.title;
const D = SEO_LIMITS.description;
const problems = [];
const rows = [];

function check(name, { title = "", description = "" } = {}) {
  const t = title.length;
  const d = description.length;
  const ok = t >= T.min && t <= T.max && d >= D.min && d <= D.max;
  rows.push(`${ok ? "ok " : "BAD"}  ${name.padEnd(26)} title ${String(t).padStart(2)}  description ${d}`);
  if (!ok) problems.push(name);
}

for (const [name, meta] of Object.entries(pageSeo)) check(`page:${name}`, meta);

// Every service in services.js must have its own SEO entry.
const servicesSrc = readFileSync(resolve(here, "../src/data/services.js"), "utf8");
const serviceIds = [...servicesSrc.matchAll(/^\s*id:\s*'([^']+)'/gm)].map((m) => m[1]);
for (const id of serviceIds) {
  if (!serviceSeo[id]) {
    rows.push(`BAD  service:${id.padEnd(18)} missing from src/data/seoMeta.js`);
    problems.push(`service:${id}`);
  } else {
    check(`service:${id}`, serviceSeo[id]);
  }
}

console.log(`SEO check (title ${T.min}-${T.max}, description ${D.min}-${D.max})`);
console.log(rows.join("\n"));
if (problems.length) {
  console.error(`\n${problems.length} SEO problem(s): ${problems.join(", ")}`);
  process.exit(1);
}
console.log(`\nAll ${rows.length} pages pass.`);
