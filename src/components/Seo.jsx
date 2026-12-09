import { useEffect } from "react";
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
} from "../lib/seo";
import { SEO_LIMITS } from "../data/seoMeta";

/**
 * Per-page SEO. Relies on React 19's built-in document metadata support:
 * <title>, <meta> and <link> rendered here are hoisted into <head> and
 * swapped automatically on route changes.
 *
 * Props:
 *  - title       full SEO title, used exactly as given (50-55 characters,
 *                see src/data/seoMeta.js). Falls back to the site name.
 *  - description meta description (<= ~160 chars ideally)
 *  - path        route path, used for canonical + og:url (e.g. "/services")
 *  - image       Open Graph image (absolute or root-relative)
 *  - type        og:type ("website" | "article" | "profile")
 *  - noindex     add <meta name="robots" content="noindex, nofollow">
 *  - jsonLd      one schema object or an array of them
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}) {
  const resolvedPath =
    path || (typeof window !== "undefined" ? window.location.pathname : "/");
  const fullTitle = title || SITE_NAME;

  // Development guard: flag any page whose title or description falls
  // outside the agreed lengths, so it is caught before it ships.
  if (import.meta.env.DEV && !noindex) {
    const t = SEO_LIMITS.title;
    const d = SEO_LIMITS.description;
    if (fullTitle.length < t.min || fullTitle.length > t.max) {
      console.warn(`[SEO] title is ${fullTitle.length} chars (want ${t.min}-${t.max}): "${fullTitle}"`);
    }
    if (description.length < d.min || description.length > d.max) {
      console.warn(`[SEO] description is ${description.length} chars (want ${d.min}-${d.max}) on ${resolvedPath}`);
    }
  }
  const canonical = absoluteUrl(resolvedPath);
  const ogImage = absoluteUrl(image);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  // Drop the static fallback tags from index.html once this component is
  // mounted, so JS-capable crawlers see a single, page-specific set.
  useEffect(() => {
    document.querySelectorAll("head [data-default]").forEach((el) => el.remove());
  }, []);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
