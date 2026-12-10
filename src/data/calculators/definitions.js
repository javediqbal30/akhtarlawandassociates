// Formulas, inputs and page content for every calculator in ./index.js.
// Loaded only on calculator pages. All rates come from ../taxRates.js.
//
// Shape of one definition:
//   h1        on-page heading
//   intro     opening paragraph (answers the search in two or three sentences)
//   law       the legal basis, with section numbers
//   fields    inputs: { key, type: money|number|percent|select, label, default, options?, help? }
//   compute   (values) => { primary, stats, breakdown, note }
//             each figure is { label, value, fmt: "pkr" (default) | "pct" | "text" }
//   rateTable () => { caption, columns, rows } (optional)
//   steps     "how it is calculated", in order
//   faqs      [{ q, a }], also published as FAQPage structured data

import {
  TAX_YEAR,
  SALARY_SLABS,
  BUSINESS_SLABS,
  BUSINESS_SURCHARGE,
  RENT_SLABS,
  PENSION,
  COMPANY_RATES,
  SUPER_TAX,
  MINIMUM_TAX_RATE,
  EXPORT_GOODS_RATE,
  IT_EXPORT_RATES,
  SOCIAL_MEDIA_RATES,
  PROPERTY_SALE_236C,
  PROPERTY_PURCHASE_236K,
  PROPERTY_CGT,
  SECURITIES_CGT,
  DIVIDEND_RATES,
  PROFIT_ON_DEBT_RATES,
  PRIZE_RATES,
  WHT_153_RATES,
  VEHICLE_RATES,
  VEHICLE_NONFILER_MULTIPLIER,
  CASH_WITHDRAWAL,
  SALES_TAX,
  PROVINCIAL_SERVICES_RATES,
  DONATION_CREDIT_LIMIT,
  ADVANCE_TAX_DUE_DATES,
  ZAKAT,
  salaryTax,
  salaryTaxPrevious,
  businessTax,
  rentTax,
  propertyPurchaseRate,
} from "../taxRates.js";
import { pkr, pct, slabRange, slabRule } from "../../lib/format.js";

// ---------- field helpers ----------
const money = (key, label, def, help) => ({ key, type: "money", label, default: def, help });
const number = (key, label, def, help, min = 0) => ({ key, type: "number", label, default: def, help, min });
const percent = (key, label, def, help) => ({ key, type: "percent", label, default: def, help });
const select = (key, label, options, def, help) => ({ key, type: "select", label, options, default: def, help });
const opts = (map) => Object.entries(map).map(([value, o]) => ({ value, label: o.label }));

const statusField = select(
  "status",
  "Your tax status",
  [
    { value: "filer", label: "Filer (on ATL)" },
    { value: "nonfiler", label: "Non-filer" },
  ],
  "filer",
  "Filer means your name is on FBR's Active Taxpayer List.",
);
const periodField = select(
  "period",
  "Amount entered is",
  [
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: "Yearly" },
  ],
  "monthly",
);
const holdingField = select(
  "holding",
  "Holding period",
  [
    { value: "0", label: "Up to 1 year" },
    { value: "1", label: "1 to 2 years" },
    { value: "2", label: "2 to 3 years" },
    { value: "3", label: "3 to 4 years" },
    { value: "4", label: "4 to 5 years" },
    { value: "5", label: "5 to 6 years" },
    { value: "6", label: "More than 6 years" },
  ],
  "0",
);

const annualOf = (v) => (v.period === "monthly" ? v.amount * 12 : v.amount);
const isFiler = (v) => v.status !== "nonfiler";
const safeRatio = (a, b) => (b > 0 ? a / b : 0);
const marginalLabel = (rate) => pct(rate);

/** Rate table rows from a slab list. */
function slabTable(slabs, caption) {
  return {
    caption,
    columns: ["Taxable income for the year", "Income tax"],
    rows: slabs.map((s) => [slabRange(s), slabRule(s)]),
  };
}

function filerTable(map, caption, firstColumn = "Type") {
  return {
    caption,
    columns: [firstColumn, "Filer", "Non-filer"],
    rows: Object.values(map).map((r) => [r.label, pct(r.filer), pct(r.nonfiler)]),
  };
}

// Non-filer capital gains: normal slab rates on the gain, never below the minimum rate.
function nonFilerGainTax(gain, minimumRate) {
  return Math.max(gain * minimumRate, businessTax(gain).tax);
}

// Gross annual salary that leaves `netAnnual` after salary tax (binary search).
function grossForNet(netAnnual) {
  let lo = netAnnual;
  let hi = netAnnual * 2 + 1000000;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (mid - salaryTax(mid).tax < netAnnual) lo = mid;
    else hi = mid;
  }
  return hi;
}

const ty = `${TAX_YEAR.label} (${TAX_YEAR.period})`;

export const definitions = {
  // =====================================================================
  "salary-tax-calculator": {
    h1: "Salary Tax Calculator Pakistan 2026-27",
    intro: `Enter your gross monthly or yearly salary to see the income tax your employer must deduct under the new salaried slabs for ${ty}, your take-home pay and the slab your income falls in.`,
    law: "Salary is taxed under section 12 of the Income Tax Ordinance, 2001 at the rates in Division I of Part I of the First Schedule. The employer deducts the tax every month under section 149. These salaried rates apply when salary is more than 75% of your taxable income; otherwise the non-salaried rates apply. The Finance Act 2026 lowered the rates above Rs 2.2 million, split the old 35% band into three bands and removed the surcharge on salaried income.",
    fields: [money("amount", "Gross taxable salary", 150000, "Basic pay plus taxable allowances, before tax."), periodField],
    compute(v) {
      const annual = annualOf(v);
      const r = salaryTax(annual);
      return {
        primary: { label: "Monthly income tax", value: r.tax / 12 },
        stats: [
          { label: "Yearly income tax", value: r.tax },
          { label: "Monthly take-home", value: (annual - r.tax) / 12 },
          { label: "Effective tax rate", value: safeRatio(r.tax, annual), fmt: "pct" },
          { label: "Marginal rate", value: marginalLabel(r.marginal), fmt: "text" },
        ],
        breakdown: [
          { label: "Yearly taxable salary", value: annual },
          { label: "Your slab", value: slabRange(r.slab), fmt: "text" },
          { label: "Fixed tax for the slab", value: r.slab.fixed },
          { label: `Tax on the amount above ${pkr(r.slab.from)}`, value: r.tax - r.slab.fixed },
          { label: "Total yearly tax", value: r.tax, strong: true },
          { label: "Yearly take-home salary", value: annual - r.tax, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(SALARY_SLABS, `Salaried income tax slabs, ${TAX_YEAR.label}`),
    steps: [
      "Convert the salary to a yearly figure (monthly salary multiplied by 12).",
      "Find the slab your yearly salary falls in from the table below.",
      "Add the slab's fixed tax to its percentage of the amount above the slab's starting point.",
      "Divide the yearly tax by 12 to get the tax your employer deducts each month.",
    ],
    faqs: [
      {
        q: "How much tax is deducted on a salary of Rs 100,000 a month in 2026-27?",
        a: "Rs 100,000 a month is Rs 1,200,000 a year. That falls in the 1% slab, so the tax is 1% of Rs 600,000 (the amount above Rs 600,000), which is Rs 6,000 a year or Rs 500 a month.",
      },
      {
        q: "Is salary up to Rs 50,000 a month taxable?",
        a: "No. Salary up to Rs 600,000 a year (Rs 50,000 a month) is not taxed. You should still file a return if your income is above the filing threshold or you want to be on the Active Taxpayer List.",
      },
      {
        q: "Is there a surcharge on high salaries in Tax Year 2027?",
        a: "No. The Finance Act 2026 removed the 9% surcharge that applied to salaried individuals earning above Rs 10 million in Tax Year 2026. The surcharge still applies to non-salaried individuals and AOPs.",
      },
      {
        q: "Which allowances are included in taxable salary?",
        a: "Basic pay and most allowances (house rent, conveyance, utilities, bonuses) are taxable. Some items, such as medical allowance up to 10% of basic pay where free treatment is not provided, are exempt. If you are unsure what your employer has included, check your salary certificate or ask us.",
      },
      {
        q: "What if my employer deducted more tax than this calculator shows?",
        a: "Employers sometimes deduct extra in the last months of the year to catch up. If the total deducted is more than your actual liability, you can claim a refund by filing your income tax return with the correct figures.",
      },
    ],
  },

  // =====================================================================
  "business-income-tax-calculator": {
    h1: "Business Income Tax Calculator Pakistan",
    intro: `Calculate the income tax on taxable business or professional income of an individual for ${ty}, including the 10% surcharge that applies once taxable income passes Rs 10 million.`,
    law: "Business income of individuals is taxed under section 18 at the non-salaried rates in Division I of Part I of the First Schedule. The same rates apply when salary is 75% or less of your total taxable income. Section 4AB adds a surcharge of 10% of the tax where taxable income exceeds Rs 10 million. The Finance Act 2026 left these slabs unchanged.",
    fields: [money("amount", "Taxable business income for the year", 2400000, "Profit after allowable business expenses.")],
    compute(v) {
      const r = businessTax(v.amount);
      return {
        primary: { label: "Income tax for the year", value: r.tax },
        stats: [
          { label: "Monthly equivalent", value: r.tax / 12 },
          { label: "Effective tax rate", value: safeRatio(r.tax, v.amount), fmt: "pct" },
          { label: "Marginal rate", value: marginalLabel(r.marginal), fmt: "text" },
          { label: "Surcharge (4AB)", value: r.surcharge },
        ],
        breakdown: [
          { label: "Taxable income", value: v.amount },
          { label: "Your slab", value: slabRange(r.slab), fmt: "text" },
          { label: "Tax under the slabs", value: r.baseTax },
          { label: "Surcharge at 10% (above Rs 10 million)", value: r.surcharge },
          { label: "Total income tax", value: r.tax, strong: true },
          { label: "Income after tax", value: v.amount - r.tax, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(BUSINESS_SLABS, `Non-salaried individual and AOP slabs, ${TAX_YEAR.label}`),
    steps: [
      "Work out taxable income: business receipts less allowable expenses and depreciation.",
      "Apply the non-salaried slab rates below to the taxable income.",
      `If taxable income is above ${pkr(BUSINESS_SURCHARGE.threshold)}, add a surcharge of 10% of the tax.`,
      "Deduct any adjustable withholding tax already paid during the year to find the balance payable with the return.",
    ],
    faqs: [
      {
        q: "What is the tax-free limit for business income in Pakistan?",
        a: "The first Rs 600,000 of taxable income is taxed at 0% for non-salaried individuals and AOPs. Above that, rates start at 15% and rise to 45%.",
      },
      {
        q: "Why is business income taxed more than salary?",
        a: "The law gives salaried individuals lower rates because their tax is deducted at source and they cannot deduct expenses. Business owners pay tax on profit after expenses, at the higher non-salaried rates.",
      },
      {
        q: "Does the surcharge apply to the whole tax or only the excess?",
        a: "Once taxable income exceeds Rs 10 million, the 10% surcharge is calculated on the entire income tax for the year, not only on the part above Rs 10 million.",
      },
      {
        q: "Can minimum tax apply instead of these slabs?",
        a: "Yes. Some businesses must pay minimum tax on turnover under section 113 if it is higher than the slab tax. Use our minimum tax calculator to compare the two.",
      },
    ],
  },

  // =====================================================================
  "aop-partnership-tax-calculator": {
    h1: "AOP & Partnership Tax Calculator",
    intro: `Calculate the income tax a partnership firm or association of persons (AOP) pays on its profit for ${ty}, the profit left after tax and each partner's equal share of it.`,
    law: "An AOP, which includes a firm, is taxed as a separate person under section 92 at the non-salaried rates in Division I of Part I of the First Schedule, with the section 4AB surcharge above Rs 10 million. A partner's share of the AOP's after-tax profit is exempt in the partner's hands, but it is counted when working out the rate on the partner's other income.",
    fields: [
      money("amount", "Taxable profit of the AOP", 3000000),
      number("partners", "Number of partners", 2, "Profit is shared equally for this estimate.", 1),
    ],
    compute(v) {
      const r = businessTax(v.amount);
      const partners = Math.max(1, Math.round(v.partners) || 1);
      const after = v.amount - r.tax;
      return {
        primary: { label: "Tax payable by the AOP", value: r.tax },
        stats: [
          { label: "Profit after tax", value: after },
          { label: "Each partner's share", value: after / partners },
          { label: "Effective tax rate", value: safeRatio(r.tax, v.amount), fmt: "pct" },
          { label: "Surcharge (4AB)", value: r.surcharge },
        ],
        breakdown: [
          { label: "Taxable profit", value: v.amount },
          { label: "Tax under the slabs", value: r.baseTax },
          { label: "Surcharge", value: r.surcharge },
          { label: "Total tax payable by the AOP", value: r.tax, strong: true },
          { label: `Share of each of ${partners} partner(s), exempt in their hands`, value: after / partners, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(BUSINESS_SLABS, `AOP and partnership slabs, ${TAX_YEAR.label}`),
    steps: [
      "Work out the AOP's taxable profit for the year.",
      "Apply the non-salaried slab rates to the whole profit, at the AOP level.",
      "Add the 10% surcharge if profit exceeds Rs 10 million.",
      "Divide the after-tax profit among the partners in their profit-sharing ratio.",
    ],
    faqs: [
      {
        q: "Do partners pay tax again on their share of AOP profit?",
        a: "No. The AOP pays the tax, and each partner's share of the after-tax profit is exempt. However, the share is added to the partner's other income to decide the rate that applies to that other income.",
      },
      {
        q: "Is a partnership firm taxed differently from a sole proprietor?",
        a: "The rates are the same non-salaried slabs, but a firm is taxed once on its total profit, while a sole proprietor is taxed on their own income. For larger profits, the choice of structure can change the total tax.",
      },
      {
        q: "Does an AOP need its own NTN?",
        a: "Yes. A registered firm or AOP needs its own NTN and files its own return by 30 September. The partners file their own returns as well.",
      },
      {
        q: "Can an AOP be liable to minimum tax?",
        a: "Yes, AOPs carrying on business can be liable to minimum tax on turnover under section 113 where it is higher than the normal tax.",
      },
    ],
  },

  // =====================================================================
  "freelancer-tax-calculator": {
    h1: "Freelancer Tax Calculator Pakistan 2026-27",
    intro: `See the final tax on foreign earnings from IT and IT-enabled services for ${ty}: 0.25% if you are registered with PSEB and 1% if you are not. Compare it with what you would pay under the normal slabs.`,
    law: "Export of IT and IT-enabled services is taxed under section 154A at 0.25% of the export proceeds for PSEB-registered persons and 1% for others. The bank deducts this when the foreign payment is converted. To keep the reduced rate, the proceeds must come through normal banking channels and you must file your annual return. Without this regime, the income would be taxed at the non-salaried slab rates.",
    fields: [
      money("amount", "Foreign earnings for the year (PKR)", 3000000, "Total received in Pakistan through your bank."),
      select("pseb", "Registered with PSEB?", [
        { value: "yes", label: "Yes, PSEB registered" },
        { value: "no", label: "No" },
      ], "no"),
    ],
    compute(v) {
      const rate = v.pseb === "yes" ? IT_EXPORT_RATES.pseb : IT_EXPORT_RATES.other;
      const tax = v.amount * rate;
      const normal = businessTax(v.amount).tax;
      return {
        primary: { label: "Final tax for the year", value: tax },
        stats: [
          { label: "Tax rate", value: rate, fmt: "pct" },
          { label: "Net earnings after tax", value: v.amount - tax },
          { label: "Tax under normal slabs", value: normal },
          { label: "You save", value: Math.max(0, normal - tax) },
        ],
        breakdown: [
          { label: "Foreign earnings", value: v.amount },
          { label: `Final tax at ${pct(rate)}`, value: tax, strong: true },
          { label: "If PSEB registered (0.25%)", value: v.amount * IT_EXPORT_RATES.pseb },
          { label: "If not registered (1%)", value: v.amount * IT_EXPORT_RATES.other },
        ],
        note: "The reduced rate requires the money to come through banking channels and an income tax return to be filed.",
      };
    },
    rateTable: () => ({
      caption: `Tax on IT and IT-enabled export proceeds, ${TAX_YEAR.label}`,
      columns: ["Status", "Rate on export proceeds"],
      rows: [
        ["Registered with PSEB", pct(IT_EXPORT_RATES.pseb)],
        ["Not registered with PSEB", pct(IT_EXPORT_RATES.other)],
      ],
    }),
    steps: [
      "Add up all foreign payments received in Pakistan for the year, in rupees.",
      "Apply 0.25% if you are PSEB-registered, or 1% if not.",
      "The bank usually deducts this when your payment arrives, so most freelancers have already paid it.",
      "Declare the earnings and the tax deducted in your annual return to keep the reduced rate.",
    ],
    faqs: [
      {
        q: "Do freelancers in Pakistan have to pay tax?",
        a: "Yes. Foreign freelance income received in Pakistan is taxable, but IT and IT-enabled services get a very low final tax rate of 0.25% (PSEB) or 1% if the money comes through banking channels and you file your return.",
      },
      {
        q: "Is PSEB registration worth it?",
        a: "It cuts the rate from 1% to 0.25%. On Rs 3 million of earnings that is Rs 7,500 instead of Rs 30,000. It also helps show that your income is from IT exports if FBR asks.",
      },
      {
        q: "What happens if I receive payments through Payoneer or Wise?",
        a: "Payments that end up in your Pakistani bank account through proper channels are generally treated as export proceeds. Keep your platform statements and bank credit advices as evidence.",
      },
      {
        q: "Do I still need to file a return if tax is already deducted?",
        a: "Yes. Filing is a condition for the reduced rate, and it puts you on the Active Taxpayer List, which lowers tax on your banking, property and vehicle transactions.",
      },
    ],
  },

  // =====================================================================
  "rental-income-tax-calculator": {
    h1: "Rental Income Tax Calculator Pakistan",
    intro: `Calculate the income tax on rent from a house, flat, shop or plot for ${ty}. Individuals and AOPs are taxed on gross rent under separate rental slabs, and some tenants must deduct this tax before paying you.`,
    law: "Rent received by individuals and AOPs is taxed separately under section 15 at the rates in Division VI of Part I of the First Schedule, on the gross rent for the year. Where the tenant is a company, government body or other prescribed person, it deducts tax under section 155 at the same rates for filers, and double for non-filers. Companies are taxed on rent as part of their normal income.",
    fields: [money("amount", "Rent received", 100000), periodField, statusField],
    compute(v) {
      const annual = annualOf(v);
      const r = rentTax(annual);
      const wht = isFiler(v) ? r.tax : r.tax * 2;
      return {
        primary: { label: "Income tax on rent for the year", value: r.tax },
        stats: [
          { label: "Monthly equivalent", value: r.tax / 12 },
          { label: "Effective rate", value: safeRatio(r.tax, annual), fmt: "pct" },
          { label: "Tenant WHT under 155", value: wht },
          { label: "Rent after tax", value: annual - r.tax },
        ],
        breakdown: [
          { label: "Gross rent for the year", value: annual },
          { label: "Your slab", value: slabRange(r.slab), fmt: "text" },
          { label: "Income tax on rent", value: r.tax, strong: true },
          { label: `Withholding by a prescribed tenant (${isFiler(v) ? "filer" : "non-filer, double"})`, value: wht },
        ],
        note: "Tax deducted by the tenant is adjusted against this liability when you file your return.",
      };
    },
    rateTable: () => ({
      ...slabTable(RENT_SLABS, `Rent of individuals and AOPs, ${TAX_YEAR.label}`),
      columns: ["Gross rent for the year", "Income tax"],
    }),
    steps: [
      "Add up the gross rent received for the year (monthly rent multiplied by 12).",
      "Apply the rental slabs below to the gross rent. No deduction for repairs is allowed under this regime.",
      "If your tenant is a company or other prescribed person, it deducts this tax when paying rent (double for non-filers).",
      "Report the rent and any tax deducted in your return; the deduction is adjusted against the liability.",
    ],
    faqs: [
      {
        q: "How much tax is payable on Rs 100,000 monthly rent?",
        a: "Yearly rent of Rs 1,200,000 falls in the third slab: Rs 15,000 plus 10% of the Rs 600,000 above Rs 600,000, which is Rs 75,000 a year.",
      },
      {
        q: "Is rent up to Rs 300,000 a year tax-free?",
        a: "Yes. For individuals and AOPs, gross rent up to Rs 300,000 a year is taxed at 0%.",
      },
      {
        q: "Who must deduct tax from rent?",
        a: "Companies, government bodies, AOPs and other prescribed persons who pay rent must deduct tax under section 155. Individual tenants generally do not deduct, so the landlord pays the tax with the return.",
      },
      {
        q: "Is rent added to my salary or business income?",
        a: "For individuals and AOPs, rent is taxed separately under its own slabs, so it does not push your salary or business income into a higher slab.",
      },
    ],
  },

  // =====================================================================
  "pension-tax-calculator": {
    h1: "Pension Tax Calculator Pakistan 2026-27",
    intro: `Check whether your pension is taxable in ${ty}. Pension from a former employer is exempt up to Rs 10 million a year, and only the amount above that is taxed at 5%.`,
    law: "Pension received from a former employer is exempt up to Rs 10 million a year. The amount above Rs 10 million is taxed at 5%, introduced by the Finance Act 2025 and continued for Tax Year 2027. The paying office deducts the tax at source. Pension is still declared in the annual return.",
    fields: [money("amount", "Pension received", 900000), periodField],
    compute(v) {
      const annual = annualOf(v);
      const taxable = Math.max(0, annual - PENSION.exemptUpTo);
      const tax = taxable * PENSION.rate;
      return {
        primary: { label: "Tax on pension for the year", value: tax },
        stats: [
          { label: "Monthly deduction", value: tax / 12 },
          { label: "Exempt pension", value: Math.min(annual, PENSION.exemptUpTo) },
          { label: "Taxable pension", value: taxable },
          { label: "Pension after tax", value: annual - tax },
        ],
        breakdown: [
          { label: "Yearly pension", value: annual },
          { label: "Exempt up to Rs 10 million", value: Math.min(annual, PENSION.exemptUpTo) },
          { label: "Taxed at 5%", value: taxable },
          { label: "Tax for the year", value: tax, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: `Tax on pension from a former employer, ${TAX_YEAR.label}`,
      columns: ["Yearly pension", "Tax"],
      rows: [
        [`Up to ${pkr(PENSION.exemptUpTo)}`, "Exempt"],
        [`Above ${pkr(PENSION.exemptUpTo)}`, `${pct(PENSION.rate)} of the amount above ${pkr(PENSION.exemptUpTo)}`],
      ],
    }),
    steps: [
      "Work out your yearly pension (monthly pension multiplied by 12).",
      "Take away the Rs 10 million exemption.",
      "Apply 5% to the remaining amount, if any.",
      "Divide by 12 to estimate the monthly deduction.",
    ],
    faqs: [
      {
        q: "Is pension taxable in Pakistan?",
        a: "Pension from a former employer is tax-free up to Rs 10 million a year. Only the part above that is taxed at 5%, so most pensioners pay no tax on their pension.",
      },
      {
        q: "Do pensioners need to file an income tax return?",
        a: "If your total income is above the taxable limit, or you want lower withholding on bank profit and property, filing a return is advisable. Pensioners with other income, such as rent or bank profit, often need to file.",
      },
      {
        q: "Is commuted pension or gratuity taxed the same way?",
        a: "No. Commutation and gratuity have their own rules and limits. Ask us to check your case before you receive a lump sum.",
      },
      {
        q: "Is tax on pension deducted automatically?",
        a: "Yes. The paying office or bank deducts the tax at source when your pension exceeds the exemption.",
      },
    ],
  },

  // =====================================================================
  "bonus-tax-calculator": {
    h1: "Bonus Tax Calculator for Salaried Employees",
    intro: `Find out how much tax your employer deducts when you receive a bonus in ${ty}. A bonus is added to your yearly salary, so it is taxed at your highest slab rate.`,
    law: "A bonus is part of salary under section 12 and is taxed at the salaried rates. Your employer deducts tax under section 149 on the total of your salary and bonus for the year, so the extra tax on the bonus is the difference between tax with and without it.",
    fields: [
      money("salary", "Gross monthly salary", 200000),
      money("bonus", "Bonus amount", 400000),
    ],
    compute(v) {
      const annual = v.salary * 12;
      const before = salaryTax(annual);
      const after = salaryTax(annual + v.bonus);
      const bonusTax = after.tax - before.tax;
      return {
        primary: { label: "Tax on your bonus", value: bonusTax },
        stats: [
          { label: "Bonus you receive", value: v.bonus - bonusTax },
          { label: "Tax rate on the bonus", value: safeRatio(bonusTax, v.bonus), fmt: "pct" },
          { label: "Marginal rate after bonus", value: marginalLabel(after.marginal), fmt: "text" },
          { label: "Yearly tax with bonus", value: after.tax },
        ],
        breakdown: [
          { label: "Yearly salary without bonus", value: annual },
          { label: "Tax without bonus", value: before.tax },
          { label: "Yearly salary with bonus", value: annual + v.bonus },
          { label: "Tax with bonus", value: after.tax },
          { label: "Extra tax because of the bonus", value: bonusTax, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(SALARY_SLABS, `Salaried slabs used for bonus, ${TAX_YEAR.label}`),
    steps: [
      "Work out your tax on yearly salary without the bonus.",
      "Add the bonus to yearly salary and work out the tax again.",
      "The difference is the tax on your bonus.",
      "Employers often deduct it in the month the bonus is paid, which is why that month's tax looks high.",
    ],
    faqs: [
      {
        q: "Why was so much tax deducted from my bonus?",
        a: "The bonus is added on top of your salary, so all of it is taxed at your highest slab rate. Employers may also deduct it in one month instead of spreading it, which makes that month look heavy.",
      },
      {
        q: "Is a bonus taxed at a separate rate?",
        a: "No. There is no separate bonus rate. It is treated as salary and taxed at the normal salaried slabs.",
      },
      {
        q: "Can I get back tax deducted from my bonus?",
        a: "Only if total tax deducted for the year is more than your actual liability. In that case, file your return and claim the refund.",
      },
      {
        q: "Does a bonus affect my filer status?",
        a: "No, but it may increase your income above thresholds that matter for wealth statement reconciliation. Keep your salary certificate for the return.",
      },
    ],
  },

  // =====================================================================
  "salary-increment-tax-calculator": {
    h1: "Salary Increment Tax Calculator",
    intro: `See how much of a salary increment you actually keep after income tax in ${ty}, and how your monthly tax and take-home pay change.`,
    law: "Your increased salary is taxed at the salaried rates in Division I of Part I of the First Schedule. Because the rates are progressive, the increment is taxed at your highest rate, so the rise in take-home pay is smaller than the rise in gross salary.",
    fields: [
      money("salary", "Current gross monthly salary", 150000),
      percent("increment", "Increment", 15, "Percentage rise in gross salary."),
    ],
    compute(v) {
      const oldM = v.salary;
      const newM = v.salary * (1 + (v.increment || 0) / 100);
      const oldT = salaryTax(oldM * 12).tax / 12;
      const newT = salaryTax(newM * 12).tax / 12;
      const rise = newM - oldM;
      const netRise = rise - (newT - oldT);
      return {
        primary: { label: "Extra take-home every month", value: netRise },
        stats: [
          { label: "New gross salary", value: newM },
          { label: "New monthly tax", value: newT },
          { label: "Share of increment you keep", value: safeRatio(netRise, rise), fmt: "pct" },
          { label: "Extra tax per month", value: newT - oldT },
        ],
        breakdown: [
          { label: "Current monthly salary", value: oldM },
          { label: "Current monthly tax", value: oldT },
          { label: "Current take-home", value: oldM - oldT },
          { label: "New monthly salary", value: newM },
          { label: "New monthly tax", value: newT },
          { label: "New take-home", value: newM - newT, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(SALARY_SLABS, `Salaried slabs, ${TAX_YEAR.label}`),
    steps: [
      "Work out monthly tax on your current salary.",
      "Apply the increment percentage to get the new salary and its monthly tax.",
      "Take away the extra tax from the gross increase.",
      "What is left is the real rise in your take-home pay.",
    ],
    faqs: [
      {
        q: "Can an increment reduce my take-home salary?",
        a: "No. Pakistan's slabs are progressive, so only the part of your income above each threshold is taxed at the higher rate. Your take-home always rises, though by less than the gross increase.",
      },
      {
        q: "How should I negotiate salary with tax in mind?",
        a: "Compare offers on take-home pay, not gross salary. Our net to gross calculator tells you the gross salary needed for a target take-home amount.",
      },
      {
        q: "Are allowances taxed differently from basic pay?",
        a: "Most allowances are taxed the same as basic pay. A few items, like medical allowance within limits, are exempt, so the structure of a package can make a small difference.",
      },
      {
        q: "Did the 2026-27 budget change tax on increments?",
        a: "Yes. Lower rates above Rs 2.2 million mean you keep more of an increment in Tax Year 2027 than you did in 2026 at higher salary levels.",
      },
    ],
  },

  // =====================================================================
  "net-to-gross-salary-calculator": {
    h1: "Net to Gross Salary Calculator Pakistan",
    intro: `Enter the monthly take-home pay you want and get the gross salary you need to ask for in ${ty}, with the income tax your employer would deduct.`,
    law: "Salary tax is deducted under section 149 at the salaried rates in Division I of Part I of the First Schedule. Working backwards from net pay means finding the gross salary whose tax leaves exactly your target take-home amount.",
    fields: [money("amount", "Target monthly take-home pay", 250000)],
    compute(v) {
      const grossAnnual = grossForNet(v.amount * 12);
      const tax = salaryTax(grossAnnual).tax;
      return {
        primary: { label: "Gross monthly salary needed", value: grossAnnual / 12 },
        stats: [
          { label: "Monthly income tax", value: tax / 12 },
          { label: "Yearly gross salary", value: grossAnnual },
          { label: "Effective tax rate", value: safeRatio(tax, grossAnnual), fmt: "pct" },
          { label: "Marginal rate", value: marginalLabel(salaryTax(grossAnnual).marginal), fmt: "text" },
        ],
        breakdown: [
          { label: "Gross monthly salary", value: grossAnnual / 12 },
          { label: "Less monthly income tax", value: tax / 12 },
          { label: "Monthly take-home", value: (grossAnnual - tax) / 12, strong: true },
        ],
      };
    },
    rateTable: () => slabTable(SALARY_SLABS, `Salaried slabs, ${TAX_YEAR.label}`),
    steps: [
      "Multiply your target take-home pay by 12.",
      "Find the gross yearly salary that leaves that amount after salaried tax (the calculator does this for you).",
      "Divide by 12 for the gross monthly salary to request.",
      "Remember that other deductions, such as provident fund or EOBI, are not included.",
    ],
    faqs: [
      {
        q: "What gross salary do I need for Rs 200,000 take-home?",
        a: "Enter 200,000 above. Under the 2026-27 slabs the gross figure is only slightly higher, because the effective rate at that level is low.",
      },
      {
        q: "Does this include provident fund or EOBI deductions?",
        a: "No. It covers income tax only. If your employer deducts provident fund, EOBI or loans, add those on top.",
      },
      {
        q: "Why is the gross-up larger at higher salaries?",
        a: "Each extra rupee of gross salary is taxed at your marginal rate, which rises to 35% above Rs 7 million a year. The higher your target, the more gross salary you need for each extra rupee of net pay.",
      },
      {
        q: "Should job offers be compared on gross or net?",
        a: "Compare on net take-home pay and benefits. Two offers with the same gross can differ once allowances, benefits and tax are considered.",
      },
    ],
  },

  // =====================================================================
  "budget-2026-27-salary-tax-comparison": {
    h1: "Budget 2026-27 Salary Tax Comparison",
    intro: `Compare the income tax on your salary under the ${TAX_YEAR.previous} slabs and the new ${TAX_YEAR.label} slabs from the Finance Act 2026, and see exactly how much you save each month.`,
    law: "The Finance Act 2026 reduced the salaried rates above Rs 2.2 million (23% to 20%, 30% to 25%), replaced the single 35% band above Rs 4.1 million with 29%, 32% and 35% bands, and removed the 9% surcharge on salaried income above Rs 10 million. The first three bands are unchanged, so salaries up to Rs 2.2 million a year see no change.",
    fields: [money("amount", "Gross taxable salary", 400000), periodField],
    compute(v) {
      const annual = annualOf(v);
      const prev = salaryTaxPrevious(annual).tax;
      const now = salaryTax(annual).tax;
      return {
        primary: { label: "Your monthly saving", value: (prev - now) / 12 },
        stats: [
          { label: "Yearly saving", value: prev - now },
          { label: "Monthly tax 2025-26", value: prev / 12 },
          { label: "Monthly tax 2026-27", value: now / 12 },
          { label: "Tax cut", value: safeRatio(prev - now, prev), fmt: "pct" },
        ],
        breakdown: [
          { label: "Yearly salary", value: annual },
          { label: "Tax under 2025-26 slabs (incl. surcharge)", value: prev },
          { label: "Tax under 2026-27 slabs", value: now },
          { label: "Yearly saving", value: prev - now, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: "Salaried slabs: 2025-26 versus 2026-27",
      columns: ["Yearly salary", "2025-26 rate", "2026-27 rate"],
      rows: [
        ["Up to Rs 600,000", "0%", "0%"],
        ["Rs 600,001 to Rs 1,200,000", "1%", "1%"],
        ["Rs 1,200,001 to Rs 2,200,000", "11%", "11%"],
        ["Rs 2,200,001 to Rs 3,200,000", "23%", "20%"],
        ["Rs 3,200,001 to Rs 4,100,000", "30%", "25%"],
        ["Rs 4,100,001 to Rs 5,600,000", "35%", "29%"],
        ["Rs 5,600,001 to Rs 7,000,000", "35%", "32%"],
        ["Above Rs 7,000,000", "35%", "35%"],
        ["Surcharge above Rs 10 million", "9% of tax", "None"],
      ],
    }),
    steps: [
      "Work out the yearly salary.",
      `Apply the ${TAX_YEAR.previous} slabs, adding the 9% surcharge if salary is above Rs 10 million.`,
      `Apply the ${TAX_YEAR.label} slabs.`,
      "The difference is your saving; divide by 12 for the monthly effect.",
    ],
    faqs: [
      {
        q: "Who benefits from the 2026-27 salary tax changes?",
        a: "Salaried individuals earning more than Rs 2.2 million a year (about Rs 183,000 a month). Those earning less see no change, because the first three slabs were kept as they were.",
      },
      {
        q: "When do the new salary tax rates apply?",
        a: "From 1 July 2026, for salary paid in Tax Year 2027. Employers should have applied the new rates from the July 2026 payroll.",
      },
      {
        q: "My employer still deducted tax at the old rate in July. What can I do?",
        a: "Ask payroll to correct the deduction in later months. Any excess left at the end of the year can be claimed as a refund in your return.",
      },
      {
        q: "Was the surcharge removed for everyone?",
        a: "No. It was removed for salaried individuals only. Non-salaried individuals and AOPs still pay the 10% surcharge above Rs 10 million.",
      },
    ],
  },

  // =====================================================================
  "corporate-tax-calculator": {
    h1: "Corporate Tax Calculator Pakistan 2026-27",
    intro: `Estimate the income tax and super tax payable by a company for ${ty}: 29% for most companies, 20% for small companies and 42% for banking companies, plus super tax under section 4C where it applies.`,
    law: "Companies are taxed at the rates in Division II of Part I of the First Schedule: 29% generally, 20% for a small company as defined in section 2(59AB), and 42% for banking companies. Super tax under section 4C is charged on high incomes, and minimum tax on turnover under section 113 or alternative corporate tax under section 113C may apply where higher.",
    fields: [
      money("amount", "Taxable income of the company", 600000000),
      select("type", "Type of company", opts(COMPANY_RATES), "standard"),
      select("sector", "Super tax category", opts(SUPER_TAX), "general"),
    ],
    compute(v) {
      const rate = COMPANY_RATES[v.type].rate;
      const normal = v.amount * rate;
      const st = SUPER_TAX[v.sector];
      const superTax = v.amount > st.threshold && st.rate > 0 ? v.amount * st.rate : 0;
      const total = normal + superTax;
      return {
        primary: { label: "Total tax payable", value: total },
        stats: [
          { label: "Corporate income tax", value: normal },
          { label: "Super tax (4C)", value: superTax },
          { label: "Effective rate", value: safeRatio(total, v.amount), fmt: "pct" },
          { label: "Profit after tax", value: v.amount - total },
        ],
        breakdown: [
          { label: "Taxable income", value: v.amount },
          { label: `Corporate tax at ${pct(rate)}`, value: normal },
          { label: `Super tax at ${pct(superTax ? st.rate : 0)}`, value: superTax },
          { label: "Total tax", value: total, strong: true },
        ],
        note: "Super tax is worked out on income as defined in section 4C, which can differ slightly from taxable income. Compare with minimum tax on turnover as well.",
      };
    },
    rateTable: () => ({
      caption: `Company tax rates, ${TAX_YEAR.label}`,
      columns: ["Company", "Rate"],
      rows: [
        ...Object.values(COMPANY_RATES).map((c) => [c.label, pct(c.rate)]),
        [`Super tax, income above ${pkr(SUPER_TAX.general.threshold)}`, `${pct(SUPER_TAX.general.rate)} of income`],
        [`Super tax, banks, E&P and fertilizer above ${pkr(SUPER_TAX.special.threshold)}`, `${pct(SUPER_TAX.special.rate)} of income`],
      ],
    }),
    steps: [
      "Work out the company's taxable income after allowable expenses and tax depreciation.",
      "Apply the corporate rate that fits the company: 29%, 20% (small company) or 42% (banking).",
      "Add super tax if income is above the section 4C threshold for its sector.",
      "Compare with minimum tax on turnover and pay whichever the law requires.",
    ],
    faqs: [
      {
        q: "What is the corporate tax rate in Pakistan for 2026-27?",
        a: "29% for most companies, 20% for small companies and 42% for banking companies, before super tax.",
      },
      {
        q: "What counts as a small company?",
        a: "Broadly, a company with paid-up capital plus reserves up to Rs 50 million, turnover up to Rs 250 million and up to 250 employees, that was not formed by splitting up an existing business.",
      },
      {
        q: "When do companies file their returns?",
        a: "Companies with a June year-end generally file by 31 December following the tax year. Other year-ends have their own deadlines.",
      },
      {
        q: "Is tax payable on dividends as well?",
        a: "Yes. When a company distributes after-tax profit, shareholders bear withholding tax on dividends, usually 15% for filers. See our dividend tax calculator.",
      },
    ],
  },

  // =====================================================================
  "super-tax-calculator": {
    h1: "Super Tax Calculator (Section 4C)",
    intro: `Check whether super tax under section 4C applies to your income for ${ty} and how much is due. The Finance Act 2026 replaced the old graduated table with a single 8% rate above Rs 500 million, and 10% for specified sectors above Rs 150 million.`,
    law: "Section 4C charges super tax on high earnings of all persons. For Tax Year 2027 the rate is 8% where income exceeds Rs 500 million, and 10% for banking, oil and gas exploration and production, and fertilizer businesses where income exceeds Rs 150 million. Once the threshold is crossed, the rate applies to the whole income. Qualifying exporters are excluded.",
    fields: [
      money("amount", "Income for super tax purposes", 800000000),
      select("sector", "Category", opts(SUPER_TAX), "general"),
    ],
    compute(v) {
      const st = SUPER_TAX[v.sector];
      const applies = v.amount > st.threshold && st.rate > 0;
      const tax = applies ? v.amount * st.rate : 0;
      return {
        primary: { label: "Super tax payable", value: tax },
        stats: [
          { label: "Applies?", value: applies ? "Yes" : "No", fmt: "text" },
          { label: "Threshold", value: st.threshold },
          { label: "Rate", value: applies ? st.rate : 0, fmt: "pct" },
          { label: "Headroom below threshold", value: Math.max(0, st.threshold - v.amount) },
        ],
        breakdown: [
          { label: "Income", value: v.amount },
          { label: "Threshold for this category", value: st.threshold },
          { label: "Super tax", value: tax, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: `Super tax under section 4C, ${TAX_YEAR.label}`,
      columns: ["Category", "Threshold", "Rate on income"],
      rows: Object.values(SUPER_TAX).map((s) => [s.label, s.threshold ? `Above ${pkr(s.threshold)}` : "Not applicable", pct(s.rate)]),
    }),
    steps: [
      "Work out income for section 4C purposes (taxable income plus certain items).",
      "Check the threshold for your category.",
      "If income is above it, apply the rate to the whole income.",
      "Add the result to normal income tax.",
    ],
    faqs: [
      {
        q: "Who pays super tax in Pakistan?",
        a: "Any person, including companies, AOPs and individuals, whose income exceeds Rs 500 million in Tax Year 2027, or Rs 150 million for banks, oil and gas E&P and fertilizer businesses.",
      },
      {
        q: "Did the Finance Act 2026 reduce super tax?",
        a: "Yes. The graduated 1% to 10% table above Rs 150 million was replaced for most taxpayers by a single 8% rate above Rs 500 million, which takes many medium-sized companies out of super tax.",
      },
      {
        q: "Is super tax charged only on income above the threshold?",
        a: "No. Once income crosses the threshold, the rate applies to the whole income, which is why planning near the threshold matters.",
      },
      {
        q: "Are exporters exempt from super tax?",
        a: "Qualifying exporters whose export proceeds are more than 80% of turnover are excluded from super tax for Tax Year 2027, subject to conditions.",
      },
    ],
  },

  // =====================================================================
  "minimum-tax-calculator": {
    h1: "Minimum Tax on Turnover Calculator (Section 113)",
    intro: `Compare normal income tax with minimum tax at ${pct(MINIMUM_TAX_RATE)} of turnover under section 113 and see which one your business must pay for ${ty}.`,
    law: "Section 113 requires companies, AOPs and individuals above the turnover threshold to pay minimum tax on turnover where it exceeds the tax worked out on taxable income. The standard rate is 1.25%, with lower rates for some sectors. The excess of minimum tax over normal tax can be carried forward and adjusted against future tax, within the limits the law sets.",
    fields: [
      money("turnover", "Turnover for the year", 200000000),
      money("income", "Taxable income for the year", 1000000),
      select("entity", "Taxpayer", [
        { value: "company", label: "Company (29%)" },
        { value: "individual", label: "Individual or AOP" },
      ], "company"),
    ],
    compute(v) {
      const normal = v.entity === "company" ? v.income * COMPANY_RATES.standard.rate : businessTax(v.income).tax;
      const minimum = v.turnover * MINIMUM_TAX_RATE;
      const payable = Math.max(normal, minimum);
      return {
        primary: { label: "Tax payable for the year", value: payable },
        stats: [
          { label: "Normal tax on income", value: normal },
          { label: "Minimum tax on turnover", value: minimum },
          { label: "Which applies", value: minimum > normal ? "Minimum tax" : "Normal tax", fmt: "text" },
          { label: "Excess to carry forward", value: Math.max(0, minimum - normal) },
        ],
        breakdown: [
          { label: "Turnover", value: v.turnover },
          { label: `Minimum tax at ${pct(MINIMUM_TAX_RATE)}`, value: minimum },
          { label: "Taxable income", value: v.income },
          { label: "Normal tax", value: normal },
          { label: "Tax payable (higher of the two)", value: payable, strong: true },
        ],
      };
    },
    steps: [
      "Work out normal tax on taxable income.",
      "Multiply turnover by 1.25% (or your sector's reduced rate).",
      "Pay whichever is higher.",
      "Record the excess minimum tax so it can be adjusted against future years' tax where allowed.",
    ],
    faqs: [
      {
        q: "What is minimum tax on turnover?",
        a: "A floor on tax for businesses with low declared profits. If 1.25% of turnover is more than tax on taxable income, the business pays the turnover-based figure.",
      },
      {
        q: "Does minimum tax apply to small businesses?",
        a: "Individuals and AOPs are generally covered only above a turnover threshold. Companies are covered regardless of size, with some exemptions.",
      },
      {
        q: "Are there lower minimum tax rates for some sectors?",
        a: "Yes. Distributors, rice and flour mills, oil marketing companies and some other sectors have reduced rates such as 0.25% or 0.5%. Ask us which rate applies to you.",
      },
      {
        q: "Can I get minimum tax back?",
        a: "Not as a refund, but the excess over normal tax can be carried forward and set off against tax in later years, within the limits set by section 113.",
      },
    ],
  },

  // =====================================================================
  "export-tax-calculator": {
    h1: "Export Proceeds Tax Calculator (Section 154)",
    intro: `Calculate the income tax deducted at ${pct(EXPORT_GOODS_RATE)} when export proceeds of goods are realised in ${ty}, and the net amount credited to your account.`,
    law: "Under section 154, the bank deducts tax at 1.25% of export proceeds when they are realised. For Tax Year 2027 this deduction operates as minimum tax for most exporters, so it is the least tax payable on export income. Indirect exporters and some sectors have their own rates.",
    fields: [money("amount", "Export proceeds for the year (PKR)", 100000000)],
    compute(v) {
      const tax = v.amount * EXPORT_GOODS_RATE;
      return {
        primary: { label: "Tax deducted on export proceeds", value: tax },
        stats: [
          { label: "Net proceeds credited", value: v.amount - tax },
          { label: "Rate", value: EXPORT_GOODS_RATE, fmt: "pct" },
          { label: "Monthly average tax", value: tax / 12 },
          { label: "Per Rs 1 million exported", value: 1000000 * EXPORT_GOODS_RATE },
        ],
        breakdown: [
          { label: "Export proceeds", value: v.amount },
          { label: `Tax at ${pct(EXPORT_GOODS_RATE)}`, value: tax, strong: true },
          { label: "Net credited", value: v.amount - tax },
        ],
      };
    },
    steps: [
      "Take the rupee value of export proceeds realised in the year.",
      "Multiply by 1.25%.",
      "This is deducted by the bank when the proceeds are converted.",
      "Declare the proceeds and tax in your return; compare with normal tax to see if extra is payable.",
    ],
    faqs: [
      {
        q: "What is the tax rate on exports in Pakistan for 2026-27?",
        a: "1.25% of export proceeds, deducted by the bank when the money is realised.",
      },
      {
        q: "Is export tax final or minimum?",
        a: "For Tax Year 2027 it generally works as minimum tax, so it is the least you pay. If normal tax on export profit is higher, the balance is payable with the return.",
      },
      {
        q: "Are IT exporters taxed the same way?",
        a: "No. IT and IT-enabled services fall under section 154A at 0.25% (PSEB) or 1%. Use our freelancer tax calculator for those.",
      },
      {
        q: "Are exporters exempt from super tax?",
        a: "Qualifying exporters with more than 80% export turnover are excluded from super tax for Tax Year 2027, subject to conditions.",
      },
    ],
  },

  // =====================================================================
  "content-creator-tax-calculator": {
    h1: "YouTuber & Content Creator Tax Calculator",
    intro: `Calculate the tax on income from YouTube, TikTok, Facebook and other social media platforms for ${ty}. Under section 154B, filers pay 5% and non-filers 10% of the amount received.`,
    law: "Section 154B, added in 2025, requires tax to be deducted on payments received in Pakistan from social media and digital platforms for content. The rate is 5% for filers and 10% for non-filers. For residents it operates as minimum tax.",
    fields: [money("amount", "Platform income received (PKR)", 2000000), statusField],
    compute(v) {
      const rate = isFiler(v) ? SOCIAL_MEDIA_RATES.filer : SOCIAL_MEDIA_RATES.nonfiler;
      const tax = v.amount * rate;
      return {
        primary: { label: "Tax on platform income", value: tax },
        stats: [
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "Net income", value: v.amount - tax },
          { label: "Filer would pay", value: v.amount * SOCIAL_MEDIA_RATES.filer },
          { label: "Non-filer would pay", value: v.amount * SOCIAL_MEDIA_RATES.nonfiler },
        ],
        breakdown: [
          { label: "Income received", value: v.amount },
          { label: `Tax at ${pct(rate)}`, value: tax, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: `Section 154B rates, ${TAX_YEAR.label}`,
      columns: ["Status", "Rate"],
      rows: [
        ["Filer", pct(SOCIAL_MEDIA_RATES.filer)],
        ["Non-filer", pct(SOCIAL_MEDIA_RATES.nonfiler)],
      ],
    }),
    steps: [
      "Add up platform payouts received in Pakistan for the year.",
      "Apply 5% if you are a filer or 10% if not.",
      "This is deducted when the payment is received.",
      "Declare the income in your return; as minimum tax, more may be due if normal tax is higher.",
    ],
    faqs: [
      {
        q: "Do YouTubers pay tax in Pakistan?",
        a: "Yes. Income from YouTube and other platforms is taxable. Under section 154B, 5% is deducted for filers and 10% for non-filers.",
      },
      {
        q: "Can YouTube income qualify for the 0.25% IT export rate?",
        a: "Generally no. Platform content income now has its own section 154B rate. Software or IT services sold abroad are treated differently.",
      },
      {
        q: "How can I halve the tax on my platform income?",
        a: "Become a filer. Filing your return puts you on the Active Taxpayer List and cuts the rate from 10% to 5%.",
      },
      {
        q: "Do brand deals fall under section 154B?",
        a: "Payments from local brands are usually taxed as business income or under the service withholding rules, not section 154B. Ask us to review your income streams.",
      },
    ],
  },

  // =====================================================================
  "property-sale-tax-calculator": {
    h1: "Property Sale Tax Calculator (Section 236C)",
    intro: `Calculate the advance tax a seller pays when transferring immovable property in ${ty}: ${pct(PROPERTY_SALE_236C.filer)} of the gross amount for filers and ${pct(PROPERTY_SALE_236C.nonfiler)} for non-filers.`,
    law: "Section 236C requires the registering authority or housing society to collect advance tax from the seller or transferor at the time of transfer. The rate is 2.75% for filers and 11.5% for non-filers. The tax is adjustable against the seller's capital gains tax liability for the year.",
    fields: [money("amount", "Sale value of the property", 30000000), statusField],
    compute(v) {
      const filerTax = v.amount * PROPERTY_SALE_236C.filer;
      const nonTax = v.amount * PROPERTY_SALE_236C.nonfiler;
      const tax = isFiler(v) ? filerTax : nonTax;
      return {
        primary: { label: "Advance tax payable by seller", value: tax },
        stats: [
          { label: "Rate", value: isFiler(v) ? PROPERTY_SALE_236C.filer : PROPERTY_SALE_236C.nonfiler, fmt: "pct" },
          { label: "As a filer", value: filerTax },
          { label: "As a non-filer", value: nonTax },
          { label: "Filing would save", value: nonTax - filerTax },
        ],
        breakdown: [
          { label: "Sale value", value: v.amount },
          { label: "Advance tax (236C)", value: tax, strong: true },
        ],
        note: "Adjustable against capital gains tax on the sale when you file your return.",
      };
    },
    rateTable: () => ({
      caption: `Advance tax on sale of property (236C), ${TAX_YEAR.label}`,
      columns: ["Status", "Rate on gross amount"],
      rows: [
        ["Filer", pct(PROPERTY_SALE_236C.filer)],
        ["Non-filer", pct(PROPERTY_SALE_236C.nonfiler)],
      ],
    }),
    steps: [
      "Take the gross sale value, or the FBR value if that is higher.",
      "Apply 2.75% if the seller is a filer or 11.5% if not.",
      "The tax is paid through a challan before transfer is registered.",
      "Claim it against capital gains tax when filing your return.",
    ],
    faqs: [
      {
        q: "What is 236C tax on property sale for 2026-27?",
        a: "2.75% of the gross sale value for filers and 11.5% for non-filers, collected at the time of transfer.",
      },
      {
        q: "Is 236C the same as capital gains tax?",
        a: "No. 236C is an advance tax collected on transfer. Capital gains tax is the actual tax on your profit under section 37, and the 236C amount is adjusted against it.",
      },
      {
        q: "Which value is used, the deal price or the FBR value?",
        a: "Tax is collected on the higher of the declared consideration and the FBR valuation for that area.",
      },
      {
        q: "Can I get 236C tax refunded?",
        a: "If the advance tax is more than your capital gains tax and other liabilities for the year, you can claim the excess as a refund in your return.",
      },
    ],
  },

  // =====================================================================
  "property-purchase-tax-calculator": {
    h1: "Property Purchase Tax Calculator (Section 236K)",
    intro: `Calculate the advance tax a buyer pays when registering immovable property in ${ty}. Filers pay ${pct(PROPERTY_PURCHASE_236K.filer)} of fair market value. Non-filers pay 10.5% to 18.5%, depending on the property's value.`,
    law: "Section 236K requires the registering authority to collect advance tax from the purchaser at registration. The Finance Act 2026 reduced the filer rate to 1.25%. Non-filers pay 10.5% up to Rs 50 million, 14.5% from Rs 50 million to Rs 100 million and 18.5% above that. The tax is adjustable against the buyer's income tax.",
    fields: [money("amount", "Fair market value of the property", 30000000), statusField],
    compute(v) {
      const rate = propertyPurchaseRate(v.amount, isFiler(v));
      const tax = v.amount * rate;
      const filerTax = v.amount * PROPERTY_PURCHASE_236K.filer;
      const nonTax = v.amount * propertyPurchaseRate(v.amount, false);
      return {
        primary: { label: "Advance tax payable by buyer", value: tax },
        stats: [
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "As a filer", value: filerTax },
          { label: "As a non-filer", value: nonTax },
          { label: "Filing would save", value: nonTax - filerTax },
        ],
        breakdown: [
          { label: "Fair market value", value: v.amount },
          { label: "Advance tax (236K)", value: tax, strong: true },
          { label: "Total cost before other duties", value: v.amount + tax },
        ],
        note: "Provincial stamp duty, registration fee and CVT are charged separately.",
      };
    },
    rateTable: () => ({
      caption: `Advance tax on purchase of property (236K), ${TAX_YEAR.label}`,
      columns: ["Fair market value", "Filer", "Non-filer"],
      rows: [
        ["Up to Rs 50 million", pct(PROPERTY_PURCHASE_236K.filer), pct(PROPERTY_PURCHASE_236K.nonfiler[0].rate)],
        ["Rs 50 million to Rs 100 million", pct(PROPERTY_PURCHASE_236K.filer), pct(PROPERTY_PURCHASE_236K.nonfiler[1].rate)],
        ["Above Rs 100 million", pct(PROPERTY_PURCHASE_236K.filer), pct(PROPERTY_PURCHASE_236K.nonfiler[2].rate)],
      ],
    }),
    steps: [
      "Take the fair market value of the property (the FBR value or the deal price if higher).",
      "Apply 1.25% for a filer, or the non-filer rate for the property's value band.",
      "Pay the tax by challan before registration.",
      "Claim it in your return as tax already paid.",
    ],
    faqs: [
      {
        q: "What is the 236K rate for filers in 2026-27?",
        a: "1.25% of fair market value, reduced by the Finance Act 2026 from the previous rate.",
      },
      {
        q: "Can a non-filer buy property in Pakistan?",
        a: "Non-filers face high advance tax of 10.5% to 18.5% and other restrictions on large purchases. Becoming a filer before buying usually saves far more than the cost of filing.",
      },
      {
        q: "Is 236K tax adjustable?",
        a: "Yes. It is an advance tax that you claim against your income tax liability when filing your return.",
      },
      {
        q: "Does the buyer also need to explain the source of funds?",
        a: "Yes. The purchase will appear in your wealth statement, and FBR may ask how it was funded. Plan this with your return before the purchase.",
      },
    ],
  },

  // =====================================================================
  "capital-gains-tax-property-calculator": {
    h1: "Capital Gains Tax on Property Calculator",
    intro: `Calculate the capital gains tax on selling a plot, house or flat in ${ty}. The rate depends on when you bought it, what kind of property it is and how long you held it.`,
    law: "Gains on immovable property are taxed under section 37 at the rates in Division VIII of Part I of the First Schedule. Property bought on or after 1 July 2024 is taxed at a flat 15% for filers, and at normal slab rates (at least 15%) for non-filers, regardless of holding period. Property bought on or before 30 June 2024 keeps the older rates, which fall to nil after a holding period that depends on the type of property.",
    fields: [
      money("cost", "Purchase price plus improvement costs", 20000000),
      money("sale", "Sale price", 30000000),
      select("acquired", "When was it bought?", [
        { value: "new", label: "On or after 1 July 2024" },
        { value: "old", label: "On or before 30 June 2024" },
      ], "new"),
      select("type", "Type of property", [
        { value: "plot", label: "Open plot" },
        { value: "constructed", label: "Constructed property (house)" },
        { value: "flat", label: "Flat" },
      ], "plot", "Used for property bought on or before 30 June 2024."),
      holdingField,
      statusField,
    ],
    compute(v) {
      const gain = Math.max(0, v.sale - v.cost);
      let tax;
      let rateText;
      if (v.acquired === "new") {
        if (isFiler(v)) {
          tax = gain * PROPERTY_CGT.newRegime.filer;
          rateText = pct(PROPERTY_CGT.newRegime.filer);
        } else {
          tax = nonFilerGainTax(gain, PROPERTY_CGT.newRegime.nonfilerMinimum);
          rateText = "Slab rates, at least 15%";
        }
      } else {
        const rate = PROPERTY_CGT.oldRegime[v.type][Number(v.holding)];
        tax = gain * rate;
        rateText = pct(rate);
      }
      const advance = v.sale * (isFiler(v) ? PROPERTY_SALE_236C.filer : PROPERTY_SALE_236C.nonfiler);
      return {
        primary: { label: "Capital gains tax", value: tax },
        stats: [
          { label: "Capital gain", value: gain },
          { label: "Rate applied", value: rateText, fmt: "text" },
          { label: "236C advance tax paid on sale", value: advance },
          { label: "Balance after 236C", value: tax - advance },
        ],
        breakdown: [
          { label: "Sale price", value: v.sale },
          { label: "Less cost and improvements", value: v.cost },
          { label: "Capital gain", value: gain },
          { label: "Capital gains tax", value: tax, strong: true },
          { label: "Less 236C advance tax", value: advance },
          { label: tax - advance >= 0 ? "Balance payable" : "Excess advance tax (refundable)", value: Math.abs(tax - advance), strong: true },
        ],
        note: v.acquired === "new" ? "Holding period does not matter for property bought on or after 1 July 2024." : undefined,
      };
    },
    rateTable: () => ({
      caption: "Capital gains rates for property bought on or before 30 June 2024",
      columns: ["Holding period", "Open plot", "Constructed", "Flat"],
      rows: ["Up to 1 year", "1 to 2 years", "2 to 3 years", "3 to 4 years", "4 to 5 years", "5 to 6 years", "More than 6 years"].map((label, i) => [
        label,
        pct(PROPERTY_CGT.oldRegime.plot[i]),
        pct(PROPERTY_CGT.oldRegime.constructed[i]),
        pct(PROPERTY_CGT.oldRegime.flat[i]),
      ]),
    }),
    steps: [
      "Work out the gain: sale price less purchase price and the cost of improvements.",
      "If bought on or after 1 July 2024, apply 15% (filer) or normal slab rates with a 15% minimum (non-filer).",
      "If bought on or before 30 June 2024, apply the rate for the property type and holding period from the table.",
      "Deduct the 236C advance tax paid at sale; pay any balance with your return, or claim the excess back.",
    ],
    faqs: [
      {
        q: "What is capital gains tax on property bought after July 2024?",
        a: "A flat 15% of the gain for filers, whatever the holding period. Non-filers are taxed at normal slab rates, with a minimum of 15%.",
      },
      {
        q: "When is property sale exempt from capital gains tax?",
        a: "Only for property bought on or before 30 June 2024: a flat after more than 2 years, a constructed property after more than 4 years, and an open plot after more than 6 years.",
      },
      {
        q: "Is 236C tax deducted from capital gains tax?",
        a: "Yes. The 236C advance tax paid at sale is adjusted against the capital gains tax for the year.",
      },
      {
        q: "What costs can be deducted from the gain?",
        a: "The purchase price and documented costs of improvement or construction. Keep receipts, transfer documents and bank records to support them.",
      },
    ],
  },

  // =====================================================================
  "dividend-tax-calculator": {
    h1: "Dividend Tax Calculator Pakistan",
    intro: `Calculate the tax deducted on dividends from shares, REITs, power companies and mutual funds in ${ty}, and the net amount you receive.`,
    law: "Dividends are taxed under section 150 at the rates in Division III of Part I of the First Schedule. The company deducts the tax before paying you. For most dividends it is final tax. Non-filers pay double the filer rate under the Tenth Schedule.",
    fields: [
      money("amount", "Gross dividend", 500000),
      select("type", "Dividend from", opts(DIVIDEND_RATES), "general"),
      statusField,
    ],
    compute(v) {
      const r = DIVIDEND_RATES[v.type];
      const rate = isFiler(v) ? r.filer : r.nonfiler;
      const tax = v.amount * rate;
      return {
        primary: { label: "Tax deducted on dividend", value: tax },
        stats: [
          { label: "Net dividend received", value: v.amount - tax },
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "As a filer", value: v.amount * r.filer },
          { label: "As a non-filer", value: v.amount * r.nonfiler },
        ],
        breakdown: [
          { label: "Gross dividend", value: v.amount },
          { label: `Tax at ${pct(rate)}`, value: tax, strong: true },
          { label: "Net dividend", value: v.amount - tax },
        ],
      };
    },
    rateTable: () => filerTable(DIVIDEND_RATES, `Tax on dividends, ${TAX_YEAR.label}`, "Dividend from"),
    steps: [
      "Take the gross dividend declared on your shares or units.",
      "Find the rate for the type of company or fund and your filer status.",
      "The company deducts this before crediting your account.",
      "Declare the dividend and tax in your return; for most dividends no further tax is due.",
    ],
    faqs: [
      {
        q: "What is the tax rate on dividends in Pakistan?",
        a: "15% for filers and 30% for non-filers on most listed company dividends. Power company dividends are 7.5%, and debt fund dividends are taxed at 25%.",
      },
      {
        q: "Is dividend tax final?",
        a: "For most individuals, yes. The tax deducted is the final liability on that dividend, but you still declare it in your return.",
      },
      {
        q: "Why is tax on debt fund dividends higher?",
        a: "Debt and money market fund dividends are taxed close to the rate on bank profit, so investors cannot use funds to avoid the higher rate on interest income.",
      },
      {
        q: "How do I make sure the filer rate is applied?",
        a: "Your name must be on the Active Taxpayer List on the date the dividend is paid. File your return on time and update your CNIC with your broker and registrar.",
      },
    ],
  },

  // =====================================================================
  "bank-profit-tax-calculator": {
    h1: "Bank Profit Tax Calculator Pakistan",
    intro: `Find out how much tax your bank deducts on profit from savings accounts, term deposits and government securities in ${ty}, for filers and non-filers.`,
    law: "Profit on debt is taxed under section 151. For Tax Year 2027 banks deduct 20% from filers and 40% from non-filers on profit from deposits and savings accounts. Profit on government securities for individuals is taxed at 15% for filers. Non-filers pay double under the Tenth Schedule.",
    fields: [
      money("amount", "Profit for the year", 500000),
      select("type", "Profit from", opts(PROFIT_ON_DEBT_RATES), "bank"),
      statusField,
    ],
    compute(v) {
      const r = PROFIT_ON_DEBT_RATES[v.type];
      const rate = isFiler(v) ? r.filer : r.nonfiler;
      const tax = v.amount * rate;
      return {
        primary: { label: "Tax deducted on profit", value: tax },
        stats: [
          { label: "Net profit received", value: v.amount - tax },
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "As a filer", value: v.amount * r.filer },
          { label: "Filing would save", value: v.amount * (r.nonfiler - r.filer) },
        ],
        breakdown: [
          { label: "Gross profit", value: v.amount },
          { label: `Tax at ${pct(rate)}`, value: tax, strong: true },
          { label: "Net profit", value: v.amount - tax },
        ],
      };
    },
    rateTable: () => filerTable(PROFIT_ON_DEBT_RATES, `Tax on profit on debt (151), ${TAX_YEAR.label}`, "Profit from"),
    steps: [
      "Take the gross profit credited by the bank for the year.",
      "Apply the rate for your filer status: 20% filer, 40% non-filer on bank deposits.",
      "The bank deducts it each time profit is credited.",
      "Download the tax deduction certificate from your bank to declare it in your return.",
    ],
    faqs: [
      {
        q: "How much tax is deducted on bank profit in 2026-27?",
        a: "20% for filers and 40% for non-filers on profit from bank deposits and savings accounts.",
      },
      {
        q: "On Rs 500,000 of profit, how much does a filer save over a non-filer?",
        a: "A filer pays Rs 100,000 and a non-filer Rs 200,000, so filing saves Rs 100,000 on that profit alone.",
      },
      {
        q: "Is tax on bank profit final?",
        a: "For individuals, tax on profit on debt is usually final up to a limit, after which it is adjustable. Declare it in your return either way.",
      },
      {
        q: "Is zakat deducted from bank accounts separately?",
        a: "Yes. Zakat is deducted on savings accounts on the first of Ramadan unless you submit a declaration. It is separate from income tax. See our zakat calculator.",
      },
    ],
  },

  // =====================================================================
  "capital-gains-tax-shares-calculator": {
    h1: "Capital Gains Tax on Shares Calculator",
    intro: `Calculate capital gains tax on selling listed shares and mutual fund units in ${ty}. The rate depends on when you bought them, how long you held them and whether you are a filer.`,
    law: "Gains on listed securities are taxed under section 37A at the rates in Division VII of Part I of the First Schedule, usually collected by NCCPL. Securities acquired on or after 1 July 2024 are taxed at a flat 15% for filers. Securities acquired between 1 July 2022 and 30 June 2024 are taxed by holding period. Those acquired from 1 July 2013 to 30 June 2022 are taxed at 12.5%, and those acquired before 1 July 2013 are exempt.",
    fields: [
      money("amount", "Capital gain", 1000000),
      select("acquired", "When were they acquired?", [
        { value: "new", label: "On or after 1 July 2024" },
        { value: "2022", label: "1 July 2022 to 30 June 2024" },
        { value: "2013", label: "1 July 2013 to 30 June 2022" },
        { value: "old", label: "Before 1 July 2013" },
      ], "new"),
      { ...holdingField, help: "Used for securities acquired from 1 July 2022 to 30 June 2024." },
      statusField,
    ],
    compute(v) {
      const gain = Math.max(0, v.amount);
      let tax;
      let rateText;
      if (v.acquired === "new") {
        if (isFiler(v)) {
          tax = gain * SECURITIES_CGT.newRegime.filer;
          rateText = pct(SECURITIES_CGT.newRegime.filer);
        } else {
          tax = nonFilerGainTax(gain, SECURITIES_CGT.newRegime.nonfilerMinimum);
          rateText = "Slab rates, at least 15%";
        }
      } else {
        const rate =
          v.acquired === "2022"
            ? SECURITIES_CGT.regime2022[Number(v.holding)]
            : v.acquired === "2013"
              ? SECURITIES_CGT.regime2013
              : SECURITIES_CGT.before2013;
        tax = gain * rate;
        rateText = pct(rate);
      }
      return {
        primary: { label: "Capital gains tax", value: tax },
        stats: [
          { label: "Rate applied", value: rateText, fmt: "text" },
          { label: "Gain after tax", value: gain - tax },
          { label: "Effective rate", value: safeRatio(tax, gain), fmt: "pct" },
          { label: "Status", value: isFiler(v) ? "Filer" : "Non-filer", fmt: "text" },
        ],
        breakdown: [
          { label: "Capital gain", value: gain },
          { label: "Capital gains tax", value: tax, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: `Capital gains on listed securities (37A), ${TAX_YEAR.label}`,
      columns: ["Acquired", "Rate for filers"],
      rows: [
        ["On or after 1 July 2024", `${pct(SECURITIES_CGT.newRegime.filer)} flat`],
        ["1 July 2022 to 30 June 2024", "15% falling to 0% after 6 years"],
        ["1 July 2013 to 30 June 2022", pct(SECURITIES_CGT.regime2013)],
        ["Before 1 July 2013", pct(SECURITIES_CGT.before2013)],
      ],
    }),
    steps: [
      "Work out the gain: sale proceeds less purchase cost, per your NCCPL statement.",
      "Find the regime from the acquisition date.",
      "Apply the rate; for 2022 to 2024 acquisitions, use the holding period.",
      "NCCPL usually collects the tax; declare the gain and the tax in your return.",
    ],
    faqs: [
      {
        q: "What is capital gains tax on PSX shares for 2026-27?",
        a: "15% for filers on shares bought on or after 1 July 2024, whatever the holding period. Older holdings follow the earlier rates.",
      },
      {
        q: "Who collects capital gains tax on shares?",
        a: "NCCPL calculates and collects it through your broker, and issues a certificate you can use in your return.",
      },
      {
        q: "Can I offset losses against gains?",
        a: "Losses on listed securities can generally be set off against gains on securities in the same year, and carried forward within the limits of the law.",
      },
      {
        q: "Are mutual fund units taxed the same way?",
        a: "Yes, gains on redeeming mutual fund units fall under section 37A, though funds deduct the tax themselves on redemption.",
      },
    ],
  },

  // =====================================================================
  "prize-bond-tax-calculator": {
    h1: "Prize Bond & Lottery Tax Calculator",
    intro: `Calculate the tax deducted from prize bond, lottery, raffle and quiz winnings in ${ty}, and the prize money you take home.`,
    law: "Prizes are taxed under section 156 at the rates in Division VI of Part III of the First Schedule. The payer deducts the tax before paying the prize, and it is a final tax. Prize bond winnings are taxed at 15% for filers. Lottery, raffle, quiz and promotional prizes are taxed at 20% for filers. Non-filers pay double.",
    fields: [
      money("amount", "Prize amount", 1500000),
      select("type", "Type of prize", opts(PRIZE_RATES), "prizeBond"),
      statusField,
    ],
    compute(v) {
      const r = PRIZE_RATES[v.type];
      const rate = isFiler(v) ? r.filer : r.nonfiler;
      const tax = v.amount * rate;
      return {
        primary: { label: "Tax deducted from prize", value: tax },
        stats: [
          { label: "Prize you receive", value: v.amount - tax },
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "As a filer", value: v.amount * r.filer },
          { label: "As a non-filer", value: v.amount * r.nonfiler },
        ],
        breakdown: [
          { label: "Prize amount", value: v.amount },
          { label: `Tax at ${pct(rate)}`, value: tax, strong: true },
          { label: "Net prize", value: v.amount - tax },
        ],
      };
    },
    rateTable: () => filerTable(PRIZE_RATES, `Tax on prizes (156), ${TAX_YEAR.label}`, "Prize"),
    steps: [
      "Take the gross prize amount.",
      "Apply the rate for the type of prize and your filer status.",
      "The payer deducts the tax before paying you.",
      "It is a final tax; declare the prize in your return and wealth statement.",
    ],
    faqs: [
      {
        q: "How much tax is deducted on prize bond winnings?",
        a: "15% for filers and 30% for non-filers, deducted by the State Bank or bank branch before paying the prize.",
      },
      {
        q: "Is tax on prize bonds final?",
        a: "Yes. It is a final tax, so no further income tax is due on that prize, but it must be shown in your return and wealth statement.",
      },
      {
        q: "Are lottery and raffle prizes taxed differently?",
        a: "Yes. Lottery, raffle, quiz and promotional prizes are taxed at 20% for filers and 40% for non-filers.",
      },
      {
        q: "What if the prize is a car or other item?",
        a: "Tax is worked out on the fair market value of the prize and usually must be paid before the item is handed over.",
      },
    ],
  },

  // =====================================================================
  "withholding-tax-calculator": {
    h1: "Withholding Tax Calculator (Section 153)",
    intro: `Calculate the income tax to deduct from payments for goods, services and contracts in ${ty}, with filer and non-filer rates from the FBR withholding tax card.`,
    law: "Section 153 requires prescribed persons, including companies, AOPs and government bodies, to deduct tax when paying for goods, services or the execution of contracts. Rates are in Division III of Part III of the First Schedule and differ by type of payment and recipient. Non-filers suffer double the rate.",
    fields: [
      money("amount", "Gross payment amount", 1000000),
      select("type", "Nature of payment", opts(WHT_153_RATES), "goodsCompany"),
      statusField,
    ],
    compute(v) {
      const r = WHT_153_RATES[v.type];
      const rate = isFiler(v) ? r.filer : r.nonfiler;
      const tax = v.amount * rate;
      return {
        primary: { label: "Withholding tax to deduct", value: tax },
        stats: [
          { label: "Net payment to supplier", value: v.amount - tax },
          { label: "Rate", value: rate, fmt: "pct" },
          { label: "Filer rate", value: r.filer, fmt: "pct" },
          { label: "Non-filer rate", value: r.nonfiler, fmt: "pct" },
        ],
        breakdown: [
          { label: "Gross payment", value: v.amount },
          { label: `Withholding at ${pct(rate)}`, value: tax, strong: true },
          { label: "Net payable", value: v.amount - tax },
        ],
        note: "Withholding is generally worked out on the amount excluding sales tax. Some categories are minimum tax for the recipient.",
      };
    },
    rateTable: () => filerTable(WHT_153_RATES, `Section 153 withholding rates, ${TAX_YEAR.label}`, "Payment"),
    steps: [
      "Take the gross payment, excluding sales tax.",
      "Choose the nature of the payment and check the recipient's ATL status on the payment date.",
      "Deduct tax at the matching rate and deposit it with FBR.",
      "File the monthly withholding statement and give the supplier a certificate.",
    ],
    faqs: [
      {
        q: "Who must deduct withholding tax under section 153?",
        a: "Companies, AOPs, government bodies and other prescribed persons paying for goods, services or contracts above the yearly thresholds.",
      },
      {
        q: "Is withholding tax charged on the amount including sales tax?",
        a: "Generally no. Income tax withholding is worked out on the value excluding sales tax.",
      },
      {
        q: "Why are non-filers charged double?",
        a: "Under the Tenth Schedule, recipients not on the Active Taxpayer List suffer withholding at twice the normal rate, to encourage filing.",
      },
      {
        q: "Can the supplier claim the tax deducted?",
        a: "Yes, where it is adjustable. For categories treated as minimum tax, the deduction is the least tax payable on that income.",
      },
    ],
  },

  // =====================================================================
  "vehicle-registration-tax-calculator": {
    h1: "Car Registration Tax Calculator Pakistan",
    intro: `Calculate the advance income tax collected when you register a new car in ${ty}, based on engine capacity, the car's value and whether you are a filer.`,
    law: "Section 231B requires the motor vehicle registering authority to collect advance tax at registration, at a percentage of the vehicle's value that rises with engine capacity. Non-filers pay three times the filer rate. The tax is adjustable against your income tax. Provincial registration fees and token tax are charged separately.",
    fields: [
      money("amount", "Value of the vehicle", 5000000),
      select("cc", "Engine capacity", VEHICLE_RATES.map((r) => ({ value: r.value, label: r.label })), "1300"),
      statusField,
    ],
    compute(v) {
      const band = VEHICLE_RATES.find((r) => r.value === v.cc) || VEHICLE_RATES[0];
      const filerTax = v.amount * band.filer;
      const nonTax = filerTax * VEHICLE_NONFILER_MULTIPLIER;
      const tax = isFiler(v) ? filerTax : nonTax;
      return {
        primary: { label: "Advance tax on registration", value: tax },
        stats: [
          { label: "Rate", value: isFiler(v) ? band.filer : band.filer * VEHICLE_NONFILER_MULTIPLIER, fmt: "pct" },
          { label: "As a filer", value: filerTax },
          { label: "As a non-filer", value: nonTax },
          { label: "Filing would save", value: nonTax - filerTax },
        ],
        breakdown: [
          { label: "Vehicle value", value: v.amount },
          { label: "Engine capacity", value: band.label, fmt: "text" },
          { label: "Advance tax (231B)", value: tax, strong: true },
        ],
        note: "Provincial registration fee, number plate and token tax are extra.",
      };
    },
    rateTable: () => ({
      caption: `Advance tax on vehicle registration (231B), ${TAX_YEAR.label}`,
      columns: ["Engine capacity", "Filer", "Non-filer"],
      rows: VEHICLE_RATES.map((r) => [r.label, pct(r.filer), pct(r.filer * VEHICLE_NONFILER_MULTIPLIER)]),
    }),
    steps: [
      "Take the vehicle's value as per the invoice.",
      "Find the rate for its engine capacity.",
      "Multiply by three if the buyer is a non-filer.",
      "Pay at registration and claim it in your income tax return.",
    ],
    faqs: [
      {
        q: "How much tax is paid on registering a 1300cc car?",
        a: "1.5% of the car's value for filers and 4.5% for non-filers. On a Rs 5 million car, that is Rs 75,000 for a filer and Rs 225,000 for a non-filer.",
      },
      {
        q: "Is car registration tax refundable?",
        a: "It is adjustable against your income tax for the year. If your total tax paid exceeds your liability, you can claim a refund in your return.",
      },
      {
        q: "Is this the same as token tax?",
        a: "No. Token tax is a yearly provincial tax collected by the excise department. Advance tax under section 231B is a federal income tax collected once at registration.",
      },
      {
        q: "Do used cars attract this tax on transfer?",
        a: "Transfer of a registered vehicle has its own advance tax under section 231B(2) for vehicles transferred within a set period. Ask us for your case.",
      },
    ],
  },

  // =====================================================================
  "cash-withdrawal-tax-calculator": {
    h1: "Cash Withdrawal Tax Calculator Pakistan",
    intro: `Check how much tax a bank deducts when a non-filer withdraws cash in ${ty}. Non-filers pay ${pct(CASH_WITHDRAWAL.nonfiler)} on cash withdrawals above Rs 50,000 in a day. Filers pay nothing.`,
    law: "Section 231AB requires banks to deduct advance tax from non-filers whose cash withdrawals exceed Rs 50,000 in a day, at 0.8% of the amount. Persons on the Active Taxpayer List are not charged. The tax is adjustable when the non-filer later files a return.",
    fields: [
      money("amount", "Cash withdrawn in a day", 100000),
      number("days", "Such withdrawals per month", 4, "How many days a month you withdraw this much."),
      { ...statusField, default: "nonfiler" },
    ],
    compute(v) {
      const applies = !isFiler(v) && v.amount > CASH_WITHDRAWAL.dailyThreshold;
      const daily = applies ? v.amount * CASH_WITHDRAWAL.nonfiler : 0;
      const days = Math.max(0, v.days || 0);
      return {
        primary: { label: "Tax per withdrawal day", value: daily },
        stats: [
          { label: "Monthly tax", value: daily * days },
          { label: "Yearly tax", value: daily * days * 12 },
          { label: "Applies?", value: applies ? "Yes" : "No", fmt: "text" },
          { label: "As a filer", value: 0 },
        ],
        breakdown: [
          { label: "Cash withdrawn in a day", value: v.amount },
          { label: "Daily threshold", value: CASH_WITHDRAWAL.dailyThreshold },
          { label: "Tax for that day", value: daily, strong: true },
          { label: "Yearly cost at this pattern", value: daily * days * 12, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: `Tax on cash withdrawal (231AB), ${TAX_YEAR.label}`,
      columns: ["Status", "Withdrawals above Rs 50,000 a day"],
      rows: [
        ["Filer", "Nil"],
        ["Non-filer", pct(CASH_WITHDRAWAL.nonfiler)],
      ],
    }),
    steps: [
      "Add up cash withdrawn from all your accounts in a bank in one day.",
      "If you are a filer, no tax applies.",
      "If you are a non-filer and the total is above Rs 50,000, the bank deducts 0.8% of the amount.",
      "Multiply by how often you withdraw this much to see the yearly cost.",
    ],
    faqs: [
      {
        q: "Is there tax on cash withdrawal for filers?",
        a: "No. Filers on the Active Taxpayer List pay no tax on cash withdrawals.",
      },
      {
        q: "What is the cash withdrawal tax for non-filers?",
        a: "0.8% of the amount when total cash withdrawals exceed Rs 50,000 in a day.",
      },
      {
        q: "Does online transfer or card payment count?",
        a: "No. The tax applies to cash withdrawals. Bank transfers, card payments and cheques deposited in other accounts are not cash withdrawals.",
      },
      {
        q: "Can I get the cash withdrawal tax back?",
        a: "It is adjustable. When you file your return, the tax deducted is counted against your liability, and any excess can be claimed.",
      },
    ],
  },

  // =====================================================================
  "sales-tax-calculator": {
    h1: "Sales Tax (GST) Calculator Pakistan",
    intro: `Add sales tax to a price, or work out the sales tax inside a tax-inclusive price, at the standard ${pct(SALES_TAX.standard)} rate or any other rate. Include ${pct(SALES_TAX.furtherTax)} further tax when supplying to an unregistered buyer.`,
    law: "Sales tax on goods is charged under section 3 of the Sales Tax Act, 1990 at the standard rate of 18% of the value of supply. Section 3(1A) adds further tax of 4% on taxable supplies to persons not registered for sales tax. Reduced or fixed rates apply to items in the Eighth Schedule, and some goods are exempt under the Sixth Schedule.",
    fields: [
      money("amount", "Amount", 100000),
      select("mode", "The amount is", [
        { value: "add", label: "Before tax (add GST)" },
        { value: "remove", label: "Tax-inclusive (remove GST)" },
      ], "add"),
      percent("rate", "Sales tax rate", 18),
      select("buyer", "Buyer", [
        { value: "registered", label: "Registered" },
        { value: "unregistered", label: "Unregistered (+4%)" },
      ], "registered"),
    ],
    compute(v) {
      const rate = (v.rate || 0) / 100;
      const further = v.buyer === "unregistered" ? SALES_TAX.furtherTax : 0;
      const base = v.mode === "remove" ? v.amount / (1 + rate + further) : v.amount;
      const st = base * rate;
      const ft = base * further;
      const total = base + st + ft;
      return {
        primary: { label: v.mode === "remove" ? "Sales tax included" : "Sales tax to add", value: st + ft },
        stats: [
          { label: "Value excluding tax", value: base },
          { label: "Total including tax", value: total },
          { label: "Sales tax", value: st },
          { label: "Further tax", value: ft },
        ],
        breakdown: [
          { label: "Value of supply", value: base },
          { label: `Sales tax at ${pct(rate)}`, value: st },
          { label: `Further tax at ${pct(further)}`, value: ft },
          { label: "Invoice total", value: total, strong: true },
        ],
      };
    },
    rateTable: () => ({
      caption: "Federal sales tax rates on goods",
      columns: ["Item", "Rate"],
      rows: [
        ["Standard rate", pct(SALES_TAX.standard)],
        ["Further tax on supplies to unregistered persons", pct(SALES_TAX.furtherTax)],
        ["Eighth Schedule goods", "Reduced rates as listed"],
        ["Sixth Schedule goods", "Exempt"],
      ],
    }),
    steps: [
      "To add tax: multiply the value by the rate and add it.",
      "To remove tax: divide the tax-inclusive amount by (1 + rate) to get the value, then take the difference.",
      "For unregistered buyers, add further tax at 4% of the value.",
      "Show value, tax and total separately on your sales tax invoice.",
    ],
    faqs: [
      {
        q: "What is the sales tax rate in Pakistan?",
        a: "The standard federal rate on goods is 18%. Some goods have reduced rates under the Eighth Schedule or are exempt under the Sixth Schedule.",
      },
      {
        q: "How do I calculate GST from a total price?",
        a: "Divide the total by 1.18 to get the value excluding tax. The difference is the sales tax. For Rs 118,000, the value is Rs 100,000 and the tax Rs 18,000.",
      },
      {
        q: "What is further tax?",
        a: "An extra 4% charged on taxable supplies made to buyers who are not registered for sales tax, to encourage registration.",
      },
      {
        q: "Is sales tax on services the same?",
        a: "No. Most services are taxed by the provinces at their own rates. Use our sales tax on services calculator for PRA, SRB, KPRA and BRA.",
      },
    ],
  },

  // =====================================================================
  "provincial-sales-tax-services-calculator": {
    h1: "Sales Tax on Services Calculator (PRA, SRB, KPRA, BRA)",
    intro: "Calculate provincial sales tax on services at the standard rate for Punjab, Sindh, Khyber Pakhtunkhwa or Balochistan, and the total amount to invoice your client.",
    law: "Under the Constitution, sales tax on services is collected by the provinces: the Punjab Revenue Authority (PRA), Sindh Revenue Board (SRB), Khyber Pakhtunkhwa Revenue Authority (KPRA) and Balochistan Revenue Authority (BRA). Each has its own law and schedule of services. The standard rate is 16% in Punjab and 15% in the other provinces, with reduced rates for some services.",
    fields: [
      money("amount", "Value of service", 100000),
      select("province", "Province", opts(PROVINCIAL_SERVICES_RATES), "pra"),
    ],
    compute(v) {
      const p = PROVINCIAL_SERVICES_RATES[v.province];
      const tax = v.amount * p.rate;
      return {
        primary: { label: "Sales tax on services", value: tax },
        stats: [
          { label: "Total invoice", value: v.amount + tax },
          { label: "Rate", value: p.rate, fmt: "pct" },
          { label: "Authority", value: p.label, fmt: "text" },
          { label: "Value of service", value: v.amount },
        ],
        breakdown: [
          { label: "Value of service", value: v.amount },
          { label: `${p.label} at ${pct(p.rate)}`, value: tax },
          { label: "Invoice total", value: v.amount + tax, strong: true },
        ],
        note: "Some services, such as restaurants paid by card or IT services, have reduced rates. Check your service's entry in the provincial schedule.",
      };
    },
    rateTable: () => ({
      caption: "Standard provincial sales tax rates on services",
      columns: ["Province", "Standard rate"],
      rows: Object.values(PROVINCIAL_SERVICES_RATES).map((p) => [p.label, pct(p.rate)]),
    }),
    steps: [
      "Find which province the service is provided in, or where the client is located, as the law requires.",
      "Apply that province's rate to the value of the service.",
      "Add it to the invoice and charge your client.",
      "Deposit it with the provincial authority with your monthly return.",
    ],
    faqs: [
      {
        q: "What is the PRA sales tax rate on services?",
        a: "The standard rate in Punjab is 16%. Some services have reduced rates under the Punjab Sales Tax on Services Act.",
      },
      {
        q: "Which province's tax applies if I serve clients in another province?",
        a: "It depends on where the service is provided and where the recipient is located under each provincial law. Businesses serving several provinces often need to register with more than one authority.",
      },
      {
        q: "Do I need separate registration with PRA or SRB?",
        a: "Yes. Federal sales tax registration with FBR does not cover provincial sales tax on services. You register separately with each provincial authority.",
      },
      {
        q: "Can I claim input tax on services?",
        a: "Input tax adjustment is allowed under each province's rules, with restrictions. Keep valid invoices from registered suppliers.",
      },
    ],
  },

  // =====================================================================
  "input-output-sales-tax-calculator": {
    h1: "Input & Output Sales Tax Calculator",
    intro: `Work out the net sales tax payable in your monthly return after input tax adjustment, applying the ${pct(SALES_TAX.inputCap, 0)} cap under section 8B and the amount you carry forward.`,
    law: "Under section 7 of the Sales Tax Act, 1990, a registered person deducts input tax paid on purchases from output tax charged on sales. Section 8B limits this adjustment to 90% of output tax for the period, so at least 10% of output tax is paid in cash. Unadjusted input tax is carried forward to later periods.",
    fields: [
      money("output", "Output tax on sales this month", 900000),
      money("input", "Input tax on purchases this month", 850000),
    ],
    compute(v) {
      const cap = v.output * SALES_TAX.inputCap;
      const adjustable = Math.min(v.input, cap);
      const payable = Math.max(0, v.output - adjustable);
      const carry = Math.max(0, v.input - adjustable);
      return {
        primary: { label: "Net sales tax payable", value: payable },
        stats: [
          { label: "Input tax adjusted", value: adjustable },
          { label: "Carried forward", value: carry },
          { label: "90% cap on input", value: cap },
          { label: "Cap applied?", value: v.input > cap ? "Yes" : "No", fmt: "text" },
        ],
        breakdown: [
          { label: "Output tax", value: v.output },
          { label: "Input tax claimed", value: v.input },
          { label: "Maximum adjustable (90% of output)", value: cap },
          { label: "Input tax adjusted", value: adjustable },
          { label: "Net payable", value: payable, strong: true },
          { label: "Input tax carried forward", value: carry },
        ],
      };
    },
    steps: [
      "Total the output tax charged on sales invoices for the month.",
      "Total the input tax on valid purchase invoices for the same month.",
      "Adjust input tax up to 90% of output tax.",
      "Pay the balance with the return and carry forward any input tax not adjusted.",
    ],
    faqs: [
      {
        q: "What is the 90% input tax rule?",
        a: "Under section 8B, input tax can be adjusted only up to 90% of output tax in a period, so at least 10% of output tax is paid in cash. The rest of the input is carried forward.",
      },
      {
        q: "Can all input tax be claimed?",
        a: "No. Input tax on certain items, such as vehicles, entertainment and goods used for exempt supplies, is not adjustable under section 8. Fake or flying invoices are also disallowed.",
      },
      {
        q: "Does the 90% cap apply to every business?",
        a: "It applies to most registered persons. Some sectors and exporters are exempt from the cap or have their own refund rules.",
      },
      {
        q: "When is the monthly sales tax return due?",
        a: "The return is generally due by the 18th of the following month, with tax paid by the 15th. Late filing brings penalties and default surcharge.",
      },
    ],
  },

  // =====================================================================
  "filer-vs-non-filer-tax-calculator": {
    h1: "Filer vs Non-Filer Tax Calculator Pakistan",
    intro: `See how much extra tax you pay in ${ty} as a non-filer on everyday transactions, such as buying property, registering a car, bank profit, dividends and cash withdrawals, and what filing a return would save.`,
    law: "Persons not on FBR's Active Taxpayer List pay higher withholding tax under the Tenth Schedule of the Income Tax Ordinance, usually double the filer rate, and in some cases a fixed higher rate (such as 10.5% to 18.5% on property purchase and three times the rate on vehicle registration). Filing your return on time puts you on the list.",
    fields: [
      money("property", "Property you will buy (value)", 20000000),
      money("vehicle", "Car you will register (value)", 5000000),
      select("cc", "Car engine capacity", VEHICLE_RATES.map((r) => ({ value: r.value, label: r.label })), "1300"),
      money("profit", "Bank profit for the year", 500000),
      money("dividend", "Dividends for the year", 200000),
      money("cash", "Cash withdrawn on days above Rs 50,000 (yearly total)", 2000000),
    ],
    compute(v) {
      const band = VEHICLE_RATES.find((r) => r.value === v.cc) || VEHICLE_RATES[0];
      const items = [
        ["Property purchase (236K)", v.property * PROPERTY_PURCHASE_236K.filer, v.property * propertyPurchaseRate(v.property, false)],
        ["Car registration (231B)", v.vehicle * band.filer, v.vehicle * band.filer * VEHICLE_NONFILER_MULTIPLIER],
        ["Bank profit (151)", v.profit * PROFIT_ON_DEBT_RATES.bank.filer, v.profit * PROFIT_ON_DEBT_RATES.bank.nonfiler],
        ["Dividends (150)", v.dividend * DIVIDEND_RATES.general.filer, v.dividend * DIVIDEND_RATES.general.nonfiler],
        ["Cash withdrawals (231AB)", 0, v.cash * CASH_WITHDRAWAL.nonfiler],
      ];
      const filerTotal = items.reduce((s, i) => s + i[1], 0);
      const nonTotal = items.reduce((s, i) => s + i[2], 0);
      return {
        primary: { label: "Extra tax as a non-filer", value: nonTotal - filerTotal },
        stats: [
          { label: "Total as a filer", value: filerTotal },
          { label: "Total as a non-filer", value: nonTotal },
          { label: "Non-filer pays", value: filerTotal ? `${(nonTotal / filerTotal).toFixed(1)}x more` : "More", fmt: "text" },
          { label: "Filing saves you", value: nonTotal - filerTotal },
        ],
        breakdown: items.map(([label, f, n]) => ({ label: `${label}: filer ${pkr(f)}`, value: n })).concat([
          { label: "Non-filer total", value: nonTotal, strong: true },
        ]),
        note: "Each line shows the filer amount in the label and the non-filer amount on the right.",
      };
    },
    rateTable: () => ({
      caption: `Filer and non-filer rates, ${TAX_YEAR.label}`,
      columns: ["Transaction", "Filer", "Non-filer"],
      rows: [
        ["Property purchase (236K)", pct(PROPERTY_PURCHASE_236K.filer), "10.5% to 18.5%"],
        ["Property sale (236C)", pct(PROPERTY_SALE_236C.filer), pct(PROPERTY_SALE_236C.nonfiler)],
        ["Car registration, 1001cc to 1300cc", "1.5%", "4.5%"],
        ["Bank profit (151)", pct(PROFIT_ON_DEBT_RATES.bank.filer), pct(PROFIT_ON_DEBT_RATES.bank.nonfiler)],
        ["Dividends (150)", pct(DIVIDEND_RATES.general.filer), pct(DIVIDEND_RATES.general.nonfiler)],
        ["Cash withdrawal above Rs 50,000 a day", "Nil", pct(CASH_WITHDRAWAL.nonfiler)],
      ],
    }),
    steps: [
      "Enter the transactions you expect this year.",
      "The calculator applies filer and non-filer rates to each.",
      "The difference is what non-filing costs you.",
      "Compare it with the cost of filing your return; for most people filing pays for itself.",
    ],
    faqs: [
      {
        q: "How do I become a filer in Pakistan?",
        a: "Register on FBR's IRIS portal, file your income tax return and wealth statement, and your name is added to the Active Taxpayer List. We can do this for you.",
      },
      {
        q: "How long does it take to appear on the Active Taxpayer List?",
        a: "Returns filed by the due date appear on the next weekly or periodic ATL update. Late filers are added after paying a surcharge.",
      },
      {
        q: "Is it worth filing if I have no taxable income?",
        a: "Usually yes. Filing costs little, and being on the list cuts withholding tax on property, cars, bank profit and dividends, often by half or more.",
      },
      {
        q: "Does FBR restrict non-filers beyond higher tax?",
        a: "Yes. Besides higher withholding rates, non-filers can face restrictions on large transactions such as buying property or vehicles, and are more likely to receive notices from FBR.",
      },
    ],
  },

  // =====================================================================
  "income-tax-refund-calculator": {
    h1: "Income Tax Refund Calculator Pakistan",
    intro: `Compare the tax deducted from your salary and other adjustable withholding with your actual liability for ${ty}, to see whether FBR owes you a refund or you still owe tax.`,
    law: "Tax deducted by your employer under section 149, together with adjustable advance tax (for example on vehicle registration or property purchase), is credited against your liability when you file your return. Where the tax paid exceeds the liability, you can claim a refund under section 170.",
    fields: [
      money("salary", "Yearly taxable salary", 2400000),
      money("deducted", "Tax deducted by employer", 180000),
      money("other", "Other adjustable tax paid", 10000, "E.g. vehicle registration or 236K, if adjustable."),
    ],
    compute(v) {
      const liability = salaryTax(v.salary).tax;
      const paid = v.deducted + v.other;
      const diff = paid - liability;
      return {
        primary: { label: diff >= 0 ? "Refund due to you" : "Tax still payable", value: Math.abs(diff) },
        stats: [
          { label: "Your actual liability", value: liability },
          { label: "Total tax paid", value: paid },
          { label: "Outcome", value: diff > 0 ? "Refund" : diff < 0 ? "Payable" : "Settled", fmt: "text" },
          { label: "Effective rate on salary", value: safeRatio(liability, v.salary), fmt: "pct" },
        ],
        breakdown: [
          { label: "Tax on salary for the year", value: liability },
          { label: "Tax deducted by employer", value: v.deducted },
          { label: "Other adjustable tax", value: v.other },
          { label: diff >= 0 ? "Refund due" : "Balance payable", value: Math.abs(diff), strong: true },
        ],
      };
    },
    rateTable: () => slabTable(SALARY_SLABS, `Salaried slabs, ${TAX_YEAR.label}`),
    steps: [
      "Work out the tax due on your yearly salary.",
      "Add up tax deducted by your employer (from your salary certificate) and other adjustable tax.",
      "If tax paid is more than the liability, the difference is your refund.",
      "Claim it by filing your return and a refund application on IRIS.",
    ],
    faqs: [
      {
        q: "How do I claim an income tax refund in Pakistan?",
        a: "File your return with the correct income and tax deducted, then submit a refund application on IRIS. FBR verifies it and may ask for documents before issuing the refund.",
      },
      {
        q: "How long does an FBR refund take?",
        a: "It varies. Simple salary refunds with clear certificates are processed faster. We follow up on refund claims for clients.",
      },
      {
        q: "Which taxes are adjustable for a refund?",
        a: "Tax deducted from salary and advance taxes such as on vehicle registration, property purchase and some utility bills. Final taxes, such as on dividends or prize bonds, are not refundable.",
      },
      {
        q: "Can I claim a refund for previous years?",
        a: "Refund claims are subject to time limits. If you have excess tax from earlier years, ask us to review the returns as soon as possible.",
      },
    ],
  },

  // =====================================================================
  "advance-tax-calculator": {
    h1: "Advance Income Tax Installment Calculator (Section 147)",
    intro: `Split your estimated tax for ${ty} into the four quarterly advance tax installments due under section 147, after deducting tax already withheld.`,
    law: "Section 147 requires companies, AOPs and individuals with business or other non-salary income above the prescribed limit to pay advance tax in four quarterly installments: by 25 September, 25 December, 25 March and 15 June. Each installment is broadly a quarter of the estimated tax for the year less tax withheld at source. Underpaying can lead to default surcharge.",
    fields: [
      money("tax", "Estimated tax for the year", 1200000),
      money("withheld", "Tax already deducted or expected at source", 200000),
    ],
    compute(v) {
      const net = Math.max(0, v.tax - v.withheld);
      const each = net / 4;
      return {
        primary: { label: "Each quarterly installment", value: each },
        stats: [
          { label: "Net advance tax for the year", value: net },
          { label: "Tax withheld at source", value: v.withheld },
          { label: "First due", value: ADVANCE_TAX_DUE_DATES[0], fmt: "text" },
          { label: "Installments", value: "4", fmt: "text" },
        ],
        breakdown: ADVANCE_TAX_DUE_DATES.map((d, i) => ({ label: `Installment ${i + 1}, due ${d}`, value: each })).concat([
          { label: "Total advance tax", value: net, strong: true },
        ]),
      };
    },
    rateTable: () => ({
      caption: `Advance tax due dates, ${TAX_YEAR.label}`,
      columns: ["Quarter", "Due date"],
      rows: ADVANCE_TAX_DUE_DATES.map((d, i) => [`Quarter ${i + 1}`, d]),
    }),
    steps: [
      "Estimate taxable income and tax for the year.",
      "Deduct tax already withheld or expected to be withheld at source.",
      "Divide the balance into four equal installments.",
      "Pay each by its due date through a computerised challan (CPR).",
    ],
    faqs: [
      {
        q: "Who has to pay advance tax in Pakistan?",
        a: "Companies, AOPs and individuals with business or other non-salary income above the prescribed limit. Salaried individuals usually do not, because their employer deducts tax.",
      },
      {
        q: "What happens if I miss an advance tax installment?",
        a: "Default surcharge can be charged on the unpaid amount for the period of delay. The installment can also be adjusted in later quarters.",
      },
      {
        q: "Can I revise my estimate during the year?",
        a: "Yes. If your income changes, you can file a revised estimate and adjust remaining installments.",
      },
      {
        q: "Is advance tax adjustable?",
        a: "Yes. Advance tax paid is credited against your final liability when you file your return.",
      },
    ],
  },

  // =====================================================================
  "donation-tax-credit-calculator": {
    h1: "Donation Tax Credit Calculator (Section 61)",
    intro: `Calculate the tax credit you can claim in ${ty} for donations to approved charities and welfare organisations under section 61, within the limit of 30% of taxable income for individuals and 20% for companies.`,
    law: "Section 61 gives a tax credit for donations to approved non-profit organisations, government bodies and other listed institutions. The credit equals your average rate of tax multiplied by the lower of the donation and 30% of taxable income (20% for companies). Donations must be made by cheque or bank transfer, with a receipt from an approved organisation.",
    fields: [
      money("income", "Taxable income for the year", 5000000),
      money("donation", "Donation to approved charity", 500000),
      select("type", "Taxpayer", [
        { value: "salaried", label: "Salaried individual" },
        { value: "business", label: "Business individual or AOP" },
        { value: "company", label: "Company" },
      ], "salaried"),
    ],
    compute(v) {
      const tax =
        v.type === "company"
          ? v.income * COMPANY_RATES.standard.rate
          : v.type === "business"
            ? businessTax(v.income).tax
            : salaryTax(v.income).tax;
      const avg = safeRatio(tax, v.income);
      const limitRate = v.type === "company" ? DONATION_CREDIT_LIMIT.company : DONATION_CREDIT_LIMIT.individual;
      const eligible = Math.min(v.donation, v.income * limitRate);
      const credit = Math.min(tax, eligible * avg);
      return {
        primary: { label: "Tax credit for your donation", value: credit },
        stats: [
          { label: "Tax before credit", value: tax },
          { label: "Tax after credit", value: tax - credit },
          { label: "Average tax rate", value: avg, fmt: "pct" },
          { label: "Eligible donation", value: eligible },
        ],
        breakdown: [
          { label: "Taxable income", value: v.income },
          { label: `Donation limit (${pct(limitRate, 0)} of income)`, value: v.income * limitRate },
          { label: "Eligible donation", value: eligible },
          { label: "Tax credit (average rate x eligible)", value: credit, strong: true },
        ],
      };
    },
    steps: [
      "Work out your tax on taxable income and your average rate (tax divided by income).",
      "Cap the donation at 30% of taxable income (20% for companies).",
      "Multiply the eligible donation by your average rate.",
      "Claim the credit in your return with the charity's receipt and proof of bank payment.",
    ],
    faqs: [
      {
        q: "Which donations qualify for a tax credit in Pakistan?",
        a: "Donations to non-profit organisations approved under section 2(36), government bodies and institutions listed in the Ordinance. Ask the organisation for proof of approval.",
      },
      {
        q: "Do cash donations qualify?",
        a: "No. Donations must be made through a crossed cheque or bank transfer, supported by a receipt from the organisation.",
      },
      {
        q: "Is zakat the same as a donation for tax?",
        a: "No. Zakat paid under the Zakat and Ushr Ordinance is a deductible allowance under section 60, not a section 61 credit. They are claimed differently.",
      },
      {
        q: "Can the credit create a refund?",
        a: "The credit reduces tax payable for the year. Where your withholding is more than the reduced liability, the excess can be claimed as a refund.",
      },
    ],
  },

  // =====================================================================
  "zakat-calculator": {
    h1: "Zakat Calculator Pakistan",
    intro: "Calculate zakat at 2.5% on your cash, bank balances, gold, silver, business stock and money owed to you, after deducting debts due, and check whether your wealth reaches the silver nisab.",
    law: "Zakat is due at 2.5% on zakatable wealth held for a lunar year once it reaches the nisab. The silver nisab is 52.5 tola (612.36 grams) of silver. In Pakistan, banks deduct zakat on savings accounts on the first of Ramadan under the Zakat and Ushr Ordinance, 1980, unless you submit a declaration. Zakat paid this way is deductible from taxable income under section 60.",
    fields: [
      money("cash", "Cash in hand", 100000),
      money("bank", "Bank balances", 500000),
      money("gold", "Value of gold", 600000),
      money("silver", "Value of silver", 0),
      money("stock", "Business stock and goods for sale", 0),
      money("receivable", "Money owed to you (recoverable)", 0),
      money("debts", "Debts and bills due now", 100000),
      money("silverRate", "Silver rate per tola today", 4500, "Check today's market rate; the nisab is 52.5 tola."),
    ],
    compute(v) {
      const assets = v.cash + v.bank + v.gold + v.silver + v.stock + v.receivable;
      const net = Math.max(0, assets - v.debts);
      const nisab = ZAKAT.nisabSilverTola * v.silverRate;
      const due = net >= nisab && nisab > 0 ? net * ZAKAT.rate : 0;
      return {
        primary: { label: "Zakat payable", value: due },
        stats: [
          { label: "Net zakatable wealth", value: net },
          { label: "Silver nisab", value: nisab },
          { label: "Above nisab?", value: net >= nisab ? "Yes" : "No", fmt: "text" },
          { label: "Monthly if spread", value: due / 12 },
        ],
        breakdown: [
          { label: "Total zakatable assets", value: assets },
          { label: "Less debts due", value: v.debts },
          { label: "Net zakatable wealth", value: net },
          { label: "Zakat at 2.5%", value: due, strong: true },
        ],
        note: "Rules on gold jewellery, receivables and debts differ between schools of thought. Consult a scholar for your situation.",
      };
    },
    steps: [
      "Add up cash, bank balances, gold, silver, business stock and recoverable money owed to you.",
      "Deduct debts and bills that are due now.",
      "Compare the result with the nisab (52.5 tola of silver at today's rate).",
      "If it is at or above the nisab, zakat is 2.5% of the net amount.",
    ],
    faqs: [
      {
        q: "What is the nisab for zakat in Pakistan?",
        a: "The silver nisab is 52.5 tola (612.36 grams) of silver. Multiply 52.5 by today's silver rate per tola to get the rupee amount.",
      },
      {
        q: "Does the bank deduct zakat automatically?",
        a: "Yes. Banks deduct 2.5% from savings accounts above the nisab on the first of Ramadan, unless you have filed a zakat exemption declaration (CZ-50).",
      },
      {
        q: "Is zakat deductible from income tax?",
        a: "Zakat paid under the Zakat and Ushr Ordinance is a deductible allowance from taxable income under section 60. Keep the bank certificate as proof.",
      },
      {
        q: "Is zakat due on the house I live in?",
        a: "No. Personal-use assets such as your home, car and furniture are not zakatable. Property held for sale may be.",
      },
    ],
  },
};

export default definitions;
