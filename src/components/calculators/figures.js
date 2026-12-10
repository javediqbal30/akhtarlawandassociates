import { pkr, pct } from "../../lib/format";

/** Display text for a calculator figure ({ value, fmt }). */
export function formatFigure(figure) {
  if (!figure) return "";
  if (figure.fmt === "pct") return pct(figure.value);
  if (figure.fmt === "text") return String(figure.value);
  return pkr(figure.value);
}

/** Initial input values from a calculator's field list. */
export function defaultValues(fields) {
  return Object.fromEntries(fields.map((f) => [f.key, f.default]));
}
