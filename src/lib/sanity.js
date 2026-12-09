import { apiVersion, dataset, projectId } from "../sanity/env";

// Dependency-free, read-only access to Sanity for the public website.
// Queries go to the API CDN (fast, cached, published content only), so
// the blog adds almost nothing to the site's JavaScript bundle.
const API_HOST = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`;

export async function sanityFetch(query, params = {}) {
  const search = new URLSearchParams({ query, perspective: "published" });
  for (const [key, value] of Object.entries(params)) {
    search.set(`$${key}`, JSON.stringify(value));
  }
  const res = await fetch(`${API_HOST}?${search.toString()}`);
  if (!res.ok) throw new Error(`Sanity request failed: HTTP ${res.status}`);
  const json = await res.json();
  return json.result;
}

// ---------- Images ----------
// Asset refs look like "image-<id>-<width>x<height>-<format>".
function parseRef(ref) {
  const [, id, dims, format] = ref.split("-");
  const [w, h] = dims.split("x").map(Number);
  return { id, w, h, format };
}

/**
 * Build a Sanity CDN image URL that respects the editor's crop and hotspot.
 *   imageUrl(image, { width: 800, height: 500 })   -> cropped to 800x500
 *   imageUrl(image, { width: 1200 })                -> resized, keeps ratio
 */
export function imageUrl(image, { width, height, quality = 80 } = {}) {
  const ref = image?.asset?._ref || image?.asset?._id;
  if (!ref) return "";
  const { id, w, h, format } = parseRef(ref);
  const base = `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${w}x${h}.${format}`;
  const q = new URLSearchParams({ auto: "format", q: String(quality) });

  // Editor crop (fractions trimmed from each side).
  const crop = image.crop || { top: 0, bottom: 0, left: 0, right: 0 };
  const cx = Math.round(crop.left * w);
  const cy = Math.round(crop.top * h);
  const cw = Math.round(w - (crop.left + crop.right) * w);
  const ch = Math.round(h - (crop.top + crop.bottom) * h);
  const cropped = cx || cy || cw !== w || ch !== h;

  if (width && height) {
    // Fit the target ratio inside the crop area, centred on the hotspot.
    const target = width / height;
    let rw = cw;
    let rh = Math.round(cw / target);
    if (rh > ch) {
      rh = ch;
      rw = Math.round(ch * target);
    }
    const hx = image.hotspot ? image.hotspot.x * w : cx + cw / 2;
    const hy = image.hotspot ? image.hotspot.y * h : cy + ch / 2;
    const left = Math.round(Math.min(Math.max(hx - rw / 2, cx), cx + cw - rw));
    const top = Math.round(Math.min(Math.max(hy - rh / 2, cy), cy + ch - rh));
    q.set("rect", `${left},${top},${rw},${rh}`);
    q.set("w", String(width));
    q.set("h", String(height));
  } else {
    if (cropped) q.set("rect", `${cx},${cy},${cw},${ch}`);
    if (width) q.set("w", String(width));
    q.set("fit", "max");
  }
  return `${base}?${q.toString()}`;
}

// ---------- Text helpers ----------
export function blockText(block) {
  return (block?.children || []).map((c) => c.text || "").join("");
}

export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ---------- Queries ----------
const cardFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  mainImage{ ..., alt },
  "category": category->title,
  "readingMinutes": round(length(pt::text(body)) / 5 / 200)
`;

export const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc){ ${cardFields} }`;

export const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  ${cardFields},
  author,
  _updatedAt,
  seo{ metaTitle, metaDescription, focusKeyword, noIndex, ogImage },
  body[]{
    ...,
    markDefs[]{
      ...,
      _type == "internalLink" => { "slug": @.reference->slug.current }
    }
  },
  "related": *[_type == "post" && slug.current != $slug && defined(slug.current) && publishedAt <= now()]
    | order(publishedAt desc)[0...3]{ ${cardFields} }
}`;
