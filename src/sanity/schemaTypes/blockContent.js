import { defineArrayMember, defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";
import { DocumentIcon } from "@sanity/icons/Document";
import { ImageIcon } from "@sanity/icons/Image";
import { ThListIcon } from "@sanity/icons/ThList";

// Rich-text body for blog posts: headings, lists, two kinds of links,
// images and tables (rows and columns are added by the editor).
export default defineType({
  name: "blockContent",
  title: "Content",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          {
            name: "internalLink",
            type: "object",
            title: "Link to blog post",
            icon: DocumentIcon,
            fields: [
              defineField({
                name: "reference",
                title: "Blog post",
                type: "reference",
                to: [{ type: "post" }],
                validation: (Rule) => Rule.required(),
              }),
            ],
          },
          {
            name: "link",
            type: "object",
            title: "Link (website page or external URL)",
            icon: LinkIcon,
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                description:
                  "A page on this website starts with / (e.g. /services/income-tax or /contact). Any other site: the full address starting with https://.",
                validation: (Rule) =>
                  Rule.required().uri({
                    allowRelative: true,
                    scheme: ["http", "https", "mailto", "tel"],
                  }),
              }),
              defineField({
                name: "openInNewTab",
                title: "Open in a new tab",
                type: "boolean",
                description: "Recommended for links to other websites.",
                initialValue: false,
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      icon: ImageIcon,
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for Google and screen readers.",
          validation: (Rule) => Rule.required().warning("Alt text helps image SEO."),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
        }),
      ],
    }),
    defineArrayMember({
      name: "dataTable",
      type: "object",
      title: "Table",
      icon: ThListIcon,
      fields: [
        defineField({
          name: "table",
          title: "Table",
          type: "table",
          description: "Use the buttons to add or remove rows and columns.",
        }),
        defineField({
          name: "hasHeaderRow",
          title: "First row is a header",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string",
          description: "Optional short note shown under the table.",
        }),
      ],
      preview: {
        select: { rows: "table.rows", caption: "caption" },
        prepare({ rows, caption }) {
          const r = Array.isArray(rows) ? rows.length : 0;
          const c = r ? rows[0]?.cells?.length || 0 : 0;
          return {
            title: caption || "Table",
            subtitle: `${r} rows × ${c} columns`,
            media: ThListIcon,
          };
        },
      },
    }),
  ],
});
