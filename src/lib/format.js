// Number formatting shared by the calculators and the build scripts.

const grouping = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

/** "Rs 1,234,567" (negative values keep their sign). */
export function pkr(value) {
  const n = Math.round(Number(value) || 0);
  return `${n < 0 ? "-" : ""}Rs ${grouping.format(Math.abs(n))}`;
}

/** 0.125 -> "12.5%" */
export function pct(value, digits = 2) {
  const n = (Number(value) || 0) * 100;
  return `${Number(n.toFixed(digits))}%`;
}

/** 1234567 -> "1,234,567" */
export function num(value) {
  return grouping.format(Math.round(Number(value) || 0));
}

/** Human label for a slab range, e.g. "Rs 600,001 to Rs 1,200,000". */
export function slabRange(slab) {
  if (slab.from === 0) return `Up to ${pkr(slab.to)}`;
  if (slab.to === Infinity) return `Above ${pkr(slab.from)}`;
  return `${pkr(slab.from + 1)} to ${pkr(slab.to)}`;
}

/** Human label for a slab's tax, e.g. "Rs 6,000 + 11% of the amount above Rs 1,200,000". */
export function slabRule(slab) {
  if (slab.rate === 0 && slab.fixed === 0) return "No tax";
  const part = `${pct(slab.rate)} of the amount above ${pkr(slab.from)}`;
  return slab.fixed ? `${pkr(slab.fixed)} + ${part}` : part;
}
