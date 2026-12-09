import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

export default defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
    { name: "settings", title: "Settings" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      description: "The main heading (H1) shown on the post page.",
      validation: (Rule) => [
        Rule.required().error("A title is required."),
        Rule.max(100).warning("Keep the title under 100 characters."),
      ],
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      group: "content",
      description:
        "The web address: /blog/your-slug. Click Generate, then keep it short with the main keyword. Do not change it after publishing.",
      options: {
        source: "title",
        maxLength: 75,
        slugify: (input) =>
          input
            .toLowerCase()
            .trim()
            .replace(/&/g, " and ")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .replace(/^-|-$/g, "")
            .slice(0, 75),
      },
      validation: (Rule) => Rule.required().error("Generate a slug before publishing."),
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      group: "content",
      description: "Shown on the blog card and at the top of the post. 1600x900 or larger.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image in a few words. Important for SEO and accessibility.",
          validation: (Rule) => Rule.required().warning("Add alt text for SEO."),
        }),
      ],
      validation: (Rule) => Rule.required().warning("Posts without an image look empty on the blog page."),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 3,
      group: "content",
      description: "1-2 sentences shown on the blog card under the title.",
      validation: (Rule) => Rule.max(220).warning("Keep the summary under 220 characters."),
    }),
    defineField({
      name: "body",
      title: "Content",
      type: "blockContent",
      group: "content",
      description:
        "Write the article. Select text and use the link buttons to link another post, a page of this site, or an external website. Use the + menu for images and tables.",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
      validation: (Rule) => Rule.required().error("Fill in the SEO tab before publishing."),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "settings",
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      group: "settings",
      initialValue: "Muhammad Jawad Chaudhary",
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      group: "settings",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Published date, newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", date: "publishedAt", media: "mainImage", slug: "slug.current" },
    prepare({ title, date, media, slug }) {
      const d = date ? new Date(date).toLocaleDateString("en-GB") : "No date";
      return { title, subtitle: `${d} · /blog/${slug || "..."}`, media };
    },
  },
});
