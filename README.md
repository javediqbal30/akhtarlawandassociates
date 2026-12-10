# Akhtar Law & Associates website

React 19 + Vite + Tailwind single-page site, with a blog managed in an
embedded Sanity Studio.

| URL            | What it is                                     |
| -------------- | ---------------------------------------------- |
| `/blog`        | Blog list, 3 posts per row on desktop          |
| `/blog/:slug`  | Blog post page (content, tables, links, SEO)   |
| `/studio`      | Sanity Studio: write and publish posts         |

Sanity project `in0u6pz4`, dataset `production`. Settings live in `.env`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173  and  http://localhost:5173/studio
npm run build      # writes sitemap.xml (including blog posts), then builds dist/
```

## One-time Sanity setup

Open https://www.sanity.io/manage → project `in0u6pz4` → **API** → **CORS origins**
and add, each with **Allow credentials** ticked:

- `http://localhost:5173`
- `https://akhtarlawandassociates.com`
- `https://www.akhtarlawandassociates.com`

The first visit to `/studio` on a new domain also offers to add the origin for you.

## Code map

- `src/sanity/` — Studio config and schemas (`post`, `category`, `blockContent`, `seo`)
- `src/sanity/components/SeoPreviewInput.jsx` — live Google preview and SEO checklist in the Studio
- `src/lib/sanity.js` — read-only client, image URLs and GROQ queries
- `src/components/blog/` — blog card and the rich-text renderer (links, tables, images)
- `src/pages/Blog.jsx`, `src/pages/BlogPost.jsx`, `src/pages/Studio.jsx`

## Hosting

This is a single-page app, so every path must fall back to `index.html`
(otherwise refreshing `/blog/...` or `/studio` gives a 404).

The live site is deployed on Cloudflare Workers: `npx wrangler deploy` reads
`wrangler.jsonc`, runs `npm run build` and serves `dist/` with
single-page-app fallback. Do not add a `public/_redirects` file with a
`/* /index.html 200` rule: Cloudflare rejects it as an infinite loop.
Configs are also included for Vercel (`vercel.json`) and Apache/cPanel
(`public/.htaccess`).

New posts show on the site within about a minute of publishing. Rebuild and
redeploy to refresh `sitemap.xml` with new post URLs.
