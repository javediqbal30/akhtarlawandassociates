// Every rate the tax calculators use, in one place.
// Tax Year 2027 = 1 July 2026 to 30 June 2027, as amended by the Finance Act 2026.
//
// When the next Finance Act is passed, update the numbers in this file (and
// TAX_YEAR below). The calculators, rate tables and worked examples on every
// calculator page are generated from these values.
//
// Plain JavaScript on purpose: the build scripts (scripts/check-seo.mjs and
// scripts/gen-sitemap.mjs) import this through src/data/calculators/.

export const TAX_YEAR = {
  label: "Tax Year 2027",
  short: "2026-27",
  period: "1 July 2026 to 30 June 2027",
  law: "Finance Act 2026",
  previous: "Tax Year 2026 (2025-26)",
  reviewed: "December 2026", // shown on every calculator page; update when rates are re-checked
};

// ---------- Income tax slabs (First Schedule, Part I) ----------
// Each slab: income above `from` up to `to` is taxed at `fixed` + `rate` x (income - from).

// Salaried individuals (salary is more than 75% of taxable income).
// Finance Act 2026 cut the upper rates and split the old 35% band into three.
export const SALARY_SLABS = [
  { from: 0, to: 600000, fixed: 0, rate: 0 },
  { from: 600000, to: 1200000, fixed: 0, rate: 0.01 },
  { from: 1200000, to: 2200000, fixed: 6000, rate: 0.11 },
  { from: 2200000, to: 3200000, fixed: 116000, rate: 0.2 },
  { from: 3200000, to: 4100000, fixed: 316000, rate: 0.25 },
  { from: 4100000, to: 5600000, fixed: 541000, rate: 0.29 },
  { from: 5600000, to: 7000000, fixed: 976000, rate: 0.32 },
  { from: 7000000, to: Infinity, fixed: 1424000, rate: 0.35 },
];
// No section 4AB surcharge on salaried individuals from Tax Year 2027.
export const SALARY_SURCHARGE = { rate: 0, threshold: 10000000 };

// Salaried slabs for the previous year (Tax Year 2026), kept for the budget comparison.
export const SALARY_SLABS_PREVIOUS = [
  { from: 0, to: 600000, fixed: 0, rate: 0 },
  { from: 600000, to: 1200000, fixed: 0, rate: 0.01 },
  { from: 1200000, to: 2200000, fixed: 6000, rate: 0.11 },
  { from: 2200000, to: 3200000, fixed: 116000, rate: 0.23 },
  { from: 3200000, to: 4100000, fixed: 346000, rate: 0.3 },
  { from: 4100000, to: Infinity, fixed: 616000, rate: 0.35 },
];
export const SALARY_SURCHARGE_PREVIOUS = { rate: 0.09, threshold: 10000000 };

// Non-salaried individuals and AOPs (business, profession, freelancing on normal regime).
// Unchanged by the Finance Act 2026.
export const BUSINESS_SLABS = [
  { from: 0, to: 600000, fixed: 0, rate: 0 },
  { from: 600000, to: 1200000, fixed: 0, rate: 0.15 },
  { from: 1200000, to: 1600000, fixed: 90000, rate: 0.2 },
  { from: 1600000, to: 3200000, fixed: 170000, rate: 0.3 },
  { from: 3200000, to: 5600000, fixed: 650000, rate: 0.4 },
  { from: 5600000, to: Infinity, fixed: 1610000, rate: 0.45 },
];
// Section 4AB surcharge: 10% of the tax where taxable income exceeds Rs 10 million.
export const BUSINESS_SURCHARGE = { rate: 0.1, threshold: 10000000 };

// Rent of individuals and AOPs, taxed separately on gross rent (section 15, Division VI).
export const RENT_SLABS = [
  { from: 0, to: 300000, fixed: 0, rate: 0 },
  { from: 300000, to: 600000, fixed: 0, rate: 0.05 },
  { from: 600000, to: 2000000, fixed: 15000, rate: 0.1 },
  { from: 2000000, to: Infinity, fixed: 155000, rate: 0.25 },
];

// Pension from a former employer: exempt up to Rs 10 million a year, 5% above it.
export const PENSION = { exemptUpTo: 10000000, rate: 0.05 };

// ---------- Companies ----------
export const COMPANY_RATES = {
  standard: { label: "Company (standard rate)", rate: 0.29 },
  small: { label: "Small company", rate: 0.2 },
  banking: { label: "Banking company", rate: 0.42 },
};

// Super tax (section 4C). Applies to the whole income once the threshold is crossed.
export const SUPER_TAX = {
  general: { label: "Most persons and companies", threshold: 500000000, rate: 0.08 },
  special: { label: "Banks, oil and gas E&P, fertilizer", threshold: 150000000, rate: 0.1 },
  exporter: { label: "Qualifying exporter (more than 80% export turnover)", threshold: 0, rate: 0 },
};

// Minimum tax on turnover (section 113), standard rate.
export const MINIMUM_TAX_RATE = 0.0125;

// ---------- Final / special regimes ----------
export const EXPORT_GOODS_RATE = 0.0125; // section 154
export const IT_EXPORT_RATES = { pseb: 0.0025, other: 0.01 }; // section 154A
export const SOCIAL_MEDIA_RATES = { filer: 0.05, nonfiler: 0.1 }; // section 154B

// ---------- Property ----------
export const PROPERTY_SALE_236C = { filer: 0.0275, nonfiler: 0.115 };
export const PROPERTY_PURCHASE_236K = {
  filer: 0.0125,
  // Non-filer rate depends on the fair market value of the property.
  nonfiler: [
    { upTo: 50000000, rate: 0.105 },
    { upTo: 100000000, rate: 0.145 },
    { upTo: Infinity, rate: 0.185 },
  ],
};

// Capital gains on immovable property (section 37).
export const PROPERTY_CGT = {
  // Bought on or after 1 July 2024.
  newRegime: { filer: 0.15, nonfilerMinimum: 0.15 },
  // Bought on or before 30 June 2024: rate falls with holding period.
  // Index 0 = up to 1 year, 1 = 1-2 years ... 6 = more than 6 years.
  oldRegime: {
    plot: [0.15, 0.125, 0.1, 0.075, 0.05, 0.025, 0],
    constructed: [0.15, 0.1, 0.075, 0.05, 0, 0, 0],
    flat: [0.15, 0.075, 0, 0, 0, 0, 0],
  },
};

// Capital gains on listed securities (section 37A).
export const SECURITIES_CGT = {
  newRegime: { filer: 0.15, nonfilerMinimum: 0.15 }, // acquired on or after 1 July 2024
  // Acquired 1 July 2022 to 30 June 2024, by holding period (same indexing as above).
  regime2022: [0.15, 0.125, 0.1, 0.075, 0.05, 0.025, 0],
  regime2013: 0.125, // acquired 1 July 2013 to 30 June 2022
  before2013: 0,
};

// ---------- Withholding on investment income ----------
export const DIVIDEND_RATES = {
  general: { label: "Listed company, REIT or equity fund", filer: 0.15, nonfiler: 0.3 },
  ipp: { label: "Power generation company (IPP)", filer: 0.075, nonfiler: 0.15 },
  debtFund: { label: "Debt or money market fund", filer: 0.25, nonfiler: 0.5 },
  noTax: { label: "Company with losses or no tax paid", filer: 0.25, nonfiler: 0.5 },
};

export const PROFIT_ON_DEBT_RATES = {
  bank: { label: "Bank deposit or savings account", filer: 0.2, nonfiler: 0.4 },
  govt: { label: "Government securities (individual)", filer: 0.15, nonfiler: 0.3 },
};

export const PRIZE_RATES = {
  prizeBond: { label: "Prize bond or crossword prize", filer: 0.15, nonfiler: 0.3 },
  lottery: { label: "Lottery, raffle, quiz or promotion", filer: 0.2, nonfiler: 0.4 },
};

// ---------- Withholding on payments (section 153) ----------
export const WHT_153_RATES = {
  goodsCompany: { label: "Supply of goods by a company", filer: 0.05, nonfiler: 0.1 },
  goodsOthers: { label: "Supply of goods by an individual or AOP", filer: 0.055, nonfiler: 0.11 },
  goodsAgri: { label: "Rice, cotton seed or edible oil", filer: 0.015, nonfiler: 0.03 },
  servicesSpecified: { label: "Specified services (transport, courier, security, etc.)", filer: 0.07, nonfiler: 0.14 },
  servicesIT: { label: "IT and IT-enabled services", filer: 0.04, nonfiler: 0.08 },
  servicesProfessional: { label: "Independent professionals (doctors, lawyers, accountants)", filer: 0.15, nonfiler: 0.3 },
  servicesOther: { label: "Other services", filer: 0.14, nonfiler: 0.28 },
  contractCompany: { label: "Contract executed by a company", filer: 0.075, nonfiler: 0.15 },
  contractOthers: { label: "Contract executed by an individual or AOP", filer: 0.08, nonfiler: 0.16 },
};

// Advance tax on motor vehicle registration (section 231B), % of value by engine size.
// Non-filers pay three times the filer rate.
export const VEHICLE_RATES = [
  { value: "850", label: "Up to 850cc", filer: 0.005 },
  { value: "1000", label: "851cc to 1000cc", filer: 0.01 },
  { value: "1300", label: "1001cc to 1300cc", filer: 0.015 },
  { value: "1600", label: "1301cc to 1600cc", filer: 0.02 },
  { value: "1800", label: "1601cc to 1800cc", filer: 0.03 },
  { value: "2000", label: "1801cc to 2000cc", filer: 0.05 },
  { value: "2500", label: "2001cc to 2500cc", filer: 0.07 },
  { value: "3000", label: "2501cc to 3000cc", filer: 0.09 },
  { value: "3001", label: "Above 3000cc", filer: 0.12 },
];
export const VEHICLE_NONFILER_MULTIPLIER = 3;

// Cash withdrawal by non-filers (section 231AB).
export const CASH_WITHDRAWAL = { dailyThreshold: 50000, filer: 0, nonfiler: 0.008 };

// ---------- Sales tax ----------
export const SALES_TAX = { standard: 0.18, furtherTax: 0.04, inputCap: 0.9 };

// Provincial sales tax on services (standard rates).
export const PROVINCIAL_SERVICES_RATES = {
  pra: { label: "Punjab (PRA)", rate: 0.16 },
  srb: { label: "Sindh (SRB)", rate: 0.15 },
  kpra: { label: "Khyber Pakhtunkhwa (KPRA)", rate: 0.15 },
  bra: { label: "Balochistan (BRA)", rate: 0.15 },
};

// ---------- Other ----------
export const DONATION_CREDIT_LIMIT = { individual: 0.3, company: 0.2 }; // section 61
export const ADVANCE_TAX_DUE_DATES = ["25 September", "25 December", "25 March", "15 June"]; // section 147
export const ZAKAT = { rate: 0.025, nisabSilverTola: 52.5 };

// ---------- Helpers ----------

/** Tax on `income` under a slab table. Returns the tax, the slab used and its marginal rate. */
export function slabTax(income, slabs) {
  const x = Math.max(0, Number(income) || 0);
  let slab = slabs[0];
  for (const s of slabs) if (x > s.from) slab = s;
  const tax = slab.fixed + (x - slab.from) * slab.rate;
  return { tax: Math.max(0, tax), slab, marginal: slab.rate };
}

function withSurcharge(income, slabs, surcharge) {
  const base = slabTax(income, slabs);
  const extra = income > surcharge.threshold ? base.tax * surcharge.rate : 0;
  return { ...base, baseTax: base.tax, surcharge: extra, tax: base.tax + extra };
}

export const salaryTax = (income) => withSurcharge(income, SALARY_SLABS, SALARY_SURCHARGE);
export const salaryTaxPrevious = (income) =>
  withSurcharge(income, SALARY_SLABS_PREVIOUS, SALARY_SURCHARGE_PREVIOUS);
export const businessTax = (income) => withSurcharge(income, BUSINESS_SLABS, BUSINESS_SURCHARGE);
export const rentTax = (rent) => slabTax(rent, RENT_SLABS);

export function propertyPurchaseRate(value, filer) {
  if (filer) return PROPERTY_PURCHASE_236K.filer;
  return PROPERTY_PURCHASE_236K.nonfiler.find((t) => value <= t.upTo).rate;
}
