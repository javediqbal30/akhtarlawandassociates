import { useFormValue } from "sanity";
import { Box, Card, Flex, Stack, Text } from "@sanity/ui";
import { blockText } from "../../lib/sanity";
import { SEO_LIMITS } from "../../data/seoMeta";

const T = SEO_LIMITS.title;
const D = SEO_LIMITS.description;

const SITE_HOST = "akhtarlawandassociates.com";

function check(pass, label, warnOnly = false) {
  return { pass, label, warnOnly };
}

function Row({ item }) {
  const tone = item.pass ? "#1a7f37" : item.warnOnly ? "#9a6700" : "#cf222e";
  return (
    <Flex align="flex-start" gap={2}>
      <Text size={1} style={{ color: tone, minWidth: 14 }}>
        {item.pass ? "✓" : "!"}
      </Text>
      <Text size={1} muted={item.pass}>
        {item.label}
      </Text>
    </Flex>
  );
}

// Renders the normal SEO fields, then a live Google preview and an
// on-page checklist, so editors see the result of each change as they type.
export default function SeoPreviewInput(props) {
  const doc = useFormValue([]) || {};
  const seo = props.value || {};

  const title = (seo.metaTitle || "").trim();
  const description = (seo.metaDescription || "").trim();
  const slug = doc.slug?.current || "your-post-slug";
  const keyword = (seo.focusKeyword || "").trim().toLowerCase();
  const bodyText = Array.isArray(doc.body)
    ? doc.body.filter((b) => b._type === "block").map(blockText).join(" ")
    : "";
  const words = bodyText.split(/\s+/).filter(Boolean).length;
  const linkTypes = new Set(
    (Array.isArray(doc.body) ? doc.body : [])
      .flatMap((b) => b.markDefs || [])
      .map((m) => m._type),
  );
  const hasInternal =
    linkTypes.has("internalLink") ||
    (Array.isArray(doc.body) ? doc.body : [])
      .flatMap((b) => b.markDefs || [])
      .some((m) => m._type === "link" && typeof m.href === "string" && m.href.startsWith("/"));

  const checks = [
    check(title.length >= T.min && title.length <= T.max, `SEO title: ${title.length} characters (must be ${T.min}-${T.max})`),
    check(
      description.length >= D.min && description.length <= D.max,
      `SEO description: ${description.length} characters (must be ${D.min}-${D.max})`,
    ),
    check(Boolean(doc.mainImage?.asset), "Main image added"),
    check(Boolean(doc.mainImage?.alt), "Main image has alt text"),
    check(words >= 300, `Content length: ${words} words (300+ recommended)`, true),
    check(hasInternal, "At least one internal link to another page or post", true),
  ];
  if (keyword) {
    checks.push(
      check(title.toLowerCase().includes(keyword), "Focus keyword appears in the SEO title"),
      check(
        description.toLowerCase().includes(keyword),
        "Focus keyword appears in the SEO description",
      ),
      check(
        slug.replace(/-/g, " ").includes(keyword),
        "Focus keyword appears in the slug",
        true,
      ),
      check(bodyText.toLowerCase().includes(keyword), "Focus keyword appears in the content"),
    );
  }

  const shownTitle = title.length > 60 ? title.slice(0, 57) + "..." : title;
  const shownDesc =
    description.length > 160 ? description.slice(0, 157) + "..." : description;

  return (
    <Stack space={4}>
      {props.renderDefault(props)}

      <Card padding={4} radius={2} border>
        <Stack space={3}>
          <Text size={1} weight="semibold">
            Google preview
          </Text>
          <Box>
            <div style={{ fontFamily: "Arial, sans-serif", maxWidth: 600 }}>
              <div style={{ fontSize: 12, color: "#4d5156" }}>
                {SITE_HOST} › blog › {slug}
              </div>
              <div style={{ fontSize: 20, color: "#1a0dab", lineHeight: 1.3, margin: "4px 0" }}>
                {shownTitle || "Your SEO title appears here"}
              </div>
              <div style={{ fontSize: 14, color: "#4d5156", lineHeight: 1.58 }}>
                {shownDesc || "Your SEO description appears here."}
              </div>
            </div>
          </Box>
        </Stack>
      </Card>

      <Card padding={4} radius={2} border>
        <Stack space={3}>
          <Text size={1} weight="semibold">
            SEO checklist
          </Text>
          {checks.map((c) => (
            <Row key={c.label} item={c} />
          ))}
        </Stack>
      </Card>
    </Stack>
  );
}
