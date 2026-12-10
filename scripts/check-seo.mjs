// Fails the build if any page's SEO title or description is outside the
// site rules, or if a service has no SEO entry. Runs before `vite build`.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { SEO_LIMITS, pageSeo, serviceSeo } from "../src/data/seoMeta.js";
import { calculators, CALCULATOR_SEO_LIMITS } from "../src/data/calculators/index.js";
import { definitions } from "../src/data/calculators/definitions.js";

const here = dirname(fileURLToPath(import.meta.url));
const T = SEO_LIMITS.title;
const D = SEO_LIMITS.description;
const problems = [];
const rows = [];

function check(name, { title = "", description = "" } = {}, limits = SEO_LIMITS) {
  const t = title.length;
  const d = description.length;
  const ok =
    t >= limits.title.min && t <= limits.title.max && d >= limits.description.min && d <= limits.description.max;
  rows.push(`${ok ? "ok " : "BAD"}  ${name.padEnd(48)} title ${String(t).padStart(2)}  description ${d}`);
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

// Calculators: own length rules, unique titles, and a full page definition with FAQs.
const seenTitles = new Set();
for (const c of calculators) {
  const name = `calculator:${c.slug}`;
  check(name, c.seo, CALCULATOR_SEO_LIMITS);
  if (seenTitles.has(c.seo.title)) {
    rows.push(`BAD  ${name} duplicate title`);
    problems.push(`${name} (duplicate title)`);
  }
  seenTitles.add(c.seo.title);
  const def = definitions[c.slug];
  if (!def || !def.faqs || def.faqs.length < 3) {
    rows.push(`BAD  ${name} missing definition or fewer than 3 FAQs`);
    problems.push(`${name} (content)`);
  }
}

const CT = CALCULATOR_SEO_LIMITS.title;
const CD = CALCULATOR_SEO_LIMITS.description;
console.log(`SEO check (pages: title ${T.min}-${T.max}, description ${D.min}-${D.max}; calculators: title ${CT.min}-${CT.max}, description ${CD.min}-${CD.max})`);
console.log(rows.join("\n"));
if (problems.length) {
  console.error(`\n${problems.length} SEO problem(s): ${problems.join(", ")}`);
  process.exit(1);
}
console.log(`\nAll ${rows.length} pages pass.`);
