import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { blockText, imageUrl } from "../../lib/sanity";

// Turns heading text into a stable id, used for the table of contents.
export function headingId(block) {
  return blockText(block)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

// Links get their own colour (royal blue, gold underline, gold wash on hover) so
// they stand out from the body text.
const linkClass =
  "text-forest-light font-semibold underline decoration-lime decoration-2 underline-offset-4 hover:text-ink hover:bg-lime/40 rounded-sm transition-colors";

function SmartLink({ href = "", newTab, children }) {
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  if (isInternal && !newTab) {
    return (
      <Link to={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//i.test(href);
  const openNew = newTab || external;
  return (
    <a
      href={href}
      className={`${linkClass} inline-flex items-baseline gap-0.5`}
      target={openNew ? "_blank" : undefined}
      rel={openNew ? "noopener noreferrer" : undefined}
    >
      {children}
      {external && <FiArrowUpRight className="self-center shrink-0" size={14} aria-hidden />}
    </a>
  );
}

function TableBlock({ value }) {
  const rows = value?.table?.rows || [];
  if (!rows.length) return null;
  const hasHeader = value.hasHeaderRow !== false;
  const head = hasHeader ? rows[0] : null;
  const body = hasHeader ? rows.slice(1) : rows;
  return (
    <figure className="my-10">
      <div className="overflow-x-auto rounded-2xl border border-forest/15 bg-white shadow-sm">
        <table className="w-full text-left text-sm md:text-[15px] border-collapse">
          {head && (
            <thead className="bg-forest text-paper">
              <tr>
                {head.cells.map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {body.map((row) => (
              <tr key={row._key} className="border-t border-forest/10 even:bg-paper/60">
                {row.cells.map((cell, i) => (
                  <td key={i} className="px-4 py-3 text-ink/85 align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {value.caption && (
        <figcaption className="mt-3 text-center text-xs text-stone">{value.caption}</figcaption>
      )}
    </figure>
  );
}

const components = {
  block: {
    normal: ({ children }) => (
      <p className="my-5 text-[17px] leading-[1.8] text-ink/85">{children}</p>
    ),
    h2: ({ children, value }) => (
      <h2
        id={headingId(value)}
        className="scroll-mt-28 mt-14 mb-4 font-display text-2xl md:text-3xl font-semibold text-ink leading-tight"
      >
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3
        id={headingId(value)}
        className="scroll-mt-28 mt-10 mb-3 font-display text-xl md:text-2xl font-semibold text-ink"
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-8 mb-2 font-display text-lg font-semibold text-ink">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-lime bg-forest/5 rounded-r-xl px-6 py-4 text-lg italic text-forest">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-5 ml-6 list-disc space-y-2 text-[17px] leading-[1.75] text-ink/85 marker:text-forest">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-5 ml-6 list-decimal space-y-2 text-[17px] leading-[1.75] text-ink/85 marker:text-forest marker:font-semibold">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    code: ({ children }) => (
      <code className="rounded bg-forest/10 px-1.5 py-0.5 text-[0.9em] text-forest">{children}</code>
    ),
    underline: ({ children }) => <span className="underline">{children}</span>,
    link: ({ value, children }) => (
      <SmartLink href={value?.href} newTab={value?.openInNewTab}>
        {children}
      </SmartLink>
    ),
    internalLink: ({ value, children }) =>
      value?.slug ? (
        <SmartLink href={`/blog/${value.slug}`}>{children}</SmartLink>
      ) : (
        <span>{children}</span>
      ),
  },
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <figure className="my-10">
          <img
            src={imageUrl(value, { width: 1200 })}
            alt={value.alt || ""}
            loading="lazy"
            className="w-full rounded-2xl"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center text-xs text-stone">{value.caption}</figcaption>
          )}
        </figure>
      ) : null,
    dataTable: TableBlock,
  },
};

// ---------- Minimal Portable Text renderer ----------
// Sanity stores rich text as JSON blocks. This turns them into React
// elements using the component map above, without extra libraries.

function renderSpan(span, markDefs) {
  // Line breaks typed with Shift+Enter arrive as newline characters in the text.
  const parts = (span.text || "").split("\n");
  let node = parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {part}
    </Fragment>
  ));
  for (const mark of span.marks || []) {
    const def = markDefs.find((d) => d._key === mark);
    const Mark = def ? components.marks[def._type] : components.marks[mark];
    if (Mark) node = <Mark value={def}>{node}</Mark>;
    else if (mark === "em") node = <em>{node}</em>;
    else if (mark === "strike-through") node = <s>{node}</s>;
  }
  return <Fragment key={span._key}>{node}</Fragment>;
}

function renderChildren(block) {
  const markDefs = block.markDefs || [];
  return (block.children || []).map((child) =>
    child._type === "span" ? renderSpan(child, markDefs) : null,
  );
}

function renderBlock(block) {
  const Style = components.block[block.style || "normal"] || components.block.normal;
  return (
    <Style key={block._key} value={block}>
      {renderChildren(block)}
    </Style>
  );
}

// Consecutive list items (possibly nested by level) become <ul>/<ol> trees.
function renderList(items, level = 1) {
  const List = components.list[items[0].listItem] || components.list.bullet;
  const out = [];
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    const nested = [];
    let j = i + 1;
    while (j < items.length && (items[j].level || 1) > level) nested.push(items[j++]);
    out.push(
      <li key={item._key} className="pl-1">
        {renderChildren(item)}
        {nested.length > 0 && renderList(nested, level + 1)}
      </li>,
    );
    i = j;
  }
  return <List key={items[0]._key + "-list"}>{out}</List>;
}

export default function PortableBody({ value }) {
  const blocks = Array.isArray(value) ? value : [];
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block._type === "block" && block.listItem) {
      const group = [block];
      while (
        i + 1 < blocks.length &&
        blocks[i + 1]._type === "block" &&
        blocks[i + 1].listItem &&
        (blocks[i + 1].listItem === block.listItem || (blocks[i + 1].level || 1) > 1)
      ) {
        group.push(blocks[++i]);
      }
      out.push(renderList(group));
    } else if (block._type === "block") {
      out.push(renderBlock(block));
    } else {
      const Type = components.types[block._type];
      if (Type) out.push(<Type key={block._key} value={block} />);
    }
  }
  return <>{out}</>;
}
