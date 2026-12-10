// Central SEO config + JSON-LD builders.
// NOTE: set VITE_SITE_URL in your deploy environment (e.g. https://akhtarlaw.pk)
// so canonical URLs, Open Graph URLs and the sitemap all use the real domain.

export const SITE_NAME = "Akhtar Law & Associates";

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  (typeof window !== "undefined" && window.location && window.location.origin) ||
  "https://yourdomain.com"
).replace(/\/+$/, "");

export const DEFAULT_DESCRIPTION =
  "Tax and corporate lawyer in Lahore for income tax returns, FBR notice replies, NTN, sales tax and SECP company registration. Talk to Advocate Jawad today.";

// 1200x630 social share image (navy logo on white)
export const DEFAULT_OG_IMAGE = "/og-image.png";

export const PHONE_DISPLAY = "0300-7535050";
export const PHONE_E164 = "+923007535050";
export const EMAIL = "advjawadch@gmail.com";
export const INSTAGRAM = "https://instagram.com/akht_arlaw";
export const AREAS = ["Lahore", "Islamabad", "Bahawalpur"];

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return SITE_URL + (path.startsWith("/") ? path : "/" + path);
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "Attorney"],
    "@id": SITE_URL + "/#organization",
    name: SITE_NAME,
    alternateName: "ALA",
    url: SITE_URL + "/",
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: DEFAULT_DESCRIPTION,
    telephone: PHONE_E164,
    email: EMAIL,
    priceRange: "$$",
    slogan: "We Defend What You Earn",
    knowsAbout: [
      "Income Tax Return Filing",
      "FBR Notices",
      "Sales Tax Registration",
      "SECP Company Incorporation",
      "Business Registration",
      "Tax Litigation",
    ],
    founder: {
      "@type": "Person",
      name: "Muhammad Jawad Chaudhary",
      jobTitle: "Advocate & Taxation Lawyer",
    },
    areaServed: AREAS.map((name) => ({ "@type": "City", name })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    sameAs: [INSTAGRAM],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_URL + "/#website",
    url: SITE_URL + "/",
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": SITE_URL + "/#organization" },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.short,
    serviceType: service.title,
    provider: { "@id": SITE_URL + "/#organization" },
    areaServed: AREAS.map((name) => ({ "@type": "City", name })),
    url: absoluteUrl(`/services/${service.id}`),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListSchema(services) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: absoluteUrl(`/services/${s.id}`),
    })),
  };
}

// A free, browser-based calculator page.
export function calculatorSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    provider: { "@id": SITE_URL + "/#organization" },
  };
}

export function calculatorListSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pakistan tax calculators",
    numberOfItems: items.length,
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: absoluteUrl(c.path),
    })),
  };
}

export function blogSchema(posts) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": SITE_URL + "/blog#blog",
    name: `${SITE_NAME} Blog`,
    url: absoluteUrl("/blog"),
    publisher: { "@id": SITE_URL + "/#organization" },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.publishedAt,
    })),
  };
}

export function articleSchema({ title, description, slug, image, publishedAt, updatedAt, author }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${slug}`) },
    headline: title,
    description,
    image: image ? [absoluteUrl(image)] : undefined,
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    author: { "@type": "Person", name: author || "Muhammad Jawad Chaudhary" },
    publisher: { "@id": SITE_URL + "/#organization" },
  };
}
