import { createElement } from "react";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { table } from "@sanity/table";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { TagIcon } from "@sanity/icons/Tag";
import { schemaTypes } from "./schemaTypes";
import { dataset, projectId, studioBasePath } from "./env";

// The Studio is served by the website itself, so its own origin is the site:
// previews open on localhost in development and on the live domain in production.
const SITE_URL = window.location.origin;

// ALA monogram (navy tile) as the Studio workspace icon.
const BrandIcon = () =>
  createElement("img", {
    src: "/icon-512.png",
    alt: "",
    style: { width: "100%", height: "100%", borderRadius: 4, objectFit: "cover" },
  });

export default defineConfig({
  name: "akhtar-law",
  title: "Akhtar Law & Associates",
  icon: BrandIcon,
  projectId,
  dataset,
  basePath: studioBasePath,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Blog posts")
              .icon(DocumentTextIcon)
              .child(
                S.documentTypeList("post")
                  .title("Blog posts")
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
            S.listItem()
              .title("Categories")
              .icon(TagIcon)
              .child(S.documentTypeList("category").title("Categories")),
          ]),
    }),
    table(),
  ],
  schema: { types: schemaTypes },
  document: {
    // "Open preview" action: view the live post on the website.
    productionUrl: async (prev, { document }) => {
      if (document._type === "post" && document.slug?.current) {
        return `${SITE_URL}/blog/${document.slug.current}`;
      }
      return prev;
    },
  },
});
