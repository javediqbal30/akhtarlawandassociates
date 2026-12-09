import { defineField, defineType } from "sanity";
import SeoPreviewInput from "../components/SeoPreviewInput";
import { SEO_LIMITS } from "../../data/seoMeta";

const T = SEO_LIMITS.title;
const D = SEO_LIMITS.description;

function lengthRule(label, { min, max }) {
  return (Rule) =>
    Rule.required()
      .error(`${label} is required.`)
      .custom((value) => {
        const n = (value || "").trim().length;
        if (!n) return true;
        return n >= min && n <= max
          ? true
          : `${label} is ${n} characters. It must be ${min}-${max}.`;
      });
}

// Reusable SEO object. The site-wide rules are enforced as errors, so a
// post cannot be published until both lengths are right:
// title 50-55 characters, description 145-155 characters.
export default defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  components: { input: SeoPreviewInput },
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: "metaTitle",
      title: "SEO title",
      type: "string",
      description:
        `Shown in the Google result and the browser tab. Must be ${T.min}-${T.max} characters, main keyword first, brand last.`,
      validation: lengthRule("SEO title", T),
    }),
    defineField({
      name: "metaDescription",
      title: "SEO description",
      type: "text",
      rows: 3,
      description:
        `The grey text under the title in Google. Must be ${D.min}-${D.max} characters: answer the search, then invite the click.`,
      validation: lengthRule("SEO description", D),
    }),
    defineField({
      name: "focusKeyword",
      title: "Focus keyword",
      type: "string",
      description:
        "The main search phrase this post should rank for, e.g. \"FBR notice reply\". Used for the keyword checks above.",
    }),
    defineField({
      name: "ogImage",
      title: "Social share image",
      type: "image",
      description:
        "Optional. Shown when the link is shared on WhatsApp, Facebook or LinkedIn. 1200x630 works best. Leave empty to use the main image.",
      options: { hotspot: true },
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      description: "Turn on only for posts that should not appear in Google.",
      initialValue: false,
    }),
  ],
});
