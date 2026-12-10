// Generates public/sitemap.xml. Runs automatically before `npm run build`.
// Set VITE_SITE_URL (e.g. https://akhtarlaw.pk) so the URLs use your real domain.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { calculators, CALCULATORS_PATH } from "../src/data/calculators/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const SITE_URL = (process.env.VITE_SITE_URL || "https://akhtarlawandassociates.com").replace(
  /\/+$/,
  "",
);

// Keep this list in sync with src/data/services.js
const serviceIds = [
  "income-tax",
  "sales-tax",
  "provincial-revenue",
  "business-registration",
  "company-incorporation",
  "trademark",
  "ngo",
  "chamber",
  "tax-litigation",
  "corporate-consultancy",
  "dts-license",
  "construction-license",
  "pesb",
];

const today = new Date().toISOString().slice(0, 10);

// Blog posts come from Sanity. If the API cannot be reached, the build
// still succeeds and the sitemap simply lists the static pages.
const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || "in0u6pz4";
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || "production";

async function fetchPosts() {
  const query = encodeURIComponent(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now() && seo.noIndex != true]{ "slug": slug.current, "lastmod": _updatedAt }`,
  );
  const url = `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/query/${SANITY_DATASET}?query=${query}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { result } = await res.json();
    return Array.isArray(result) ? result : [];
  } catch (err) {
    console.warn(`sitemap: could not load blog posts from Sanity (${err.message})`);
    return [];
  }
}

const posts = await fetchPosts();

const routes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/services", priority: "0.9", changefreq: "monthly" },
  { path: CALCULATORS_PATH, priority: "0.9", changefreq: "monthly" },
  { path: "/insights", priority: "0.6", changefreq: "weekly" },
  { path: "/blog", priority: "0.8", changefreq: "daily" },
  { path: "/contact", priority: "0.5", changefreq: "yearly" },
  ...serviceIds.map((id) => ({
    path: `/services/${id}`,
    priority: "0.7",
    changefreq: "monthly",
  })),
  ...calculators.map((c) => ({
    path: `${CALCULATORS_PATH}/${c.slug}`,
    priority: "0.8",
    changefreq: "monthly",
  })),
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: p.lastmod ? p.lastmod.slice(0, 10) : today,
  })),
];

const body = routes
  .map(
    (r) =>
      `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${r.lastmod || today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

writeFileSync(resolve(here, "../public/sitemap.xml"), xml);
console.log(`sitemap.xml: ${routes.length} URLs written for ${SITE_URL}`);
