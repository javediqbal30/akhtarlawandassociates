// The calculator catalogue: names, categories, URLs and SEO text.
// Kept light (no formulas, no long content) because the header menu imports it
// on every page. Formulas and page content live in ./definitions.js, which is
// only downloaded when a calculator page is opened.
//
// SEO rules for calculators (checked by scripts/check-seo.mjs before every build):
//   title        50-55 characters
//   description  135-155 characters

export const CALCULATOR_SEO_LIMITS = {
  title: { min: 50, max: 55 },
  description: { min: 135, max: 155 },
};

export const CALCULATORS_PATH = "/tax-calculators";

export const calculatorCategories = [
  {
    id: "income",
    label: "Income Tax",
    blurb: "Salary, business, freelance, rent and pension income for Tax Year 2027.",
  },
  {
    id: "business",
    label: "Business & Corporate",
    blurb: "Company tax, super tax, minimum tax and export regimes.",
  },
  {
    id: "property",
    label: "Property",
    blurb: "Advance tax when you buy or sell, and capital gains when you profit.",
  },
  {
    id: "investment",
    label: "Savings & Investments",
    blurb: "Dividends, bank profit, shares and prize bonds.",
  },
  {
    id: "withholding",
    label: "Withholding Tax",
    blurb: "Tax deducted on payments, vehicles and cash withdrawals.",
  },
  {
    id: "sales",
    label: "Sales Tax",
    blurb: "Federal GST, provincial services tax and input adjustment.",
  },
  {
    id: "planning",
    label: "Tax Planning",
    blurb: "Refunds, advance tax, tax credits, zakat and filer status.",
  },
];

export const calculators = [
  // ---------------- Income Tax ----------------
  {
    slug: "salary-tax-calculator",
    name: "Salary Tax Calculator",
    category: "income",
    popular: true,
    short: "Monthly and annual income tax on salary under the new 2026-27 slabs.",
    seo: {
      title: "Salary Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Work out income tax on your monthly or annual salary under the Finance Act 2026 slabs, with take-home pay, effective rate and the exact slab applied.",
    },
    related: ["net-to-gross-salary-calculator", "budget-2026-27-salary-tax-comparison", "bonus-tax-calculator", "income-tax-refund-calculator"],
  },
  {
    slug: "business-income-tax-calculator",
    name: "Business Income Tax Calculator",
    category: "income",
    popular: true,
    short: "Tax on business or professional income of individuals, with surcharge.",
    seo: {
      title: "Business Income Tax Calculator Pakistan | Akhtar Law",
      description:
        "Calculate income tax on business or professional income for Tax Year 2027, including the 10% surcharge above Rs 10 million, using current FBR slabs.",
    },
    related: ["aop-partnership-tax-calculator", "minimum-tax-calculator", "advance-tax-calculator", "freelancer-tax-calculator"],
  },
  {
    slug: "aop-partnership-tax-calculator",
    name: "AOP & Partnership Tax Calculator",
    category: "income",
    short: "Tax on a firm's profit and each partner's after-tax share.",
    seo: {
      title: "AOP & Partnership Tax Calculator 2026-27 | Akhtar Law",
      description:
        "Calculate income tax payable by an AOP or partnership firm on its profit for 2026-27, plus each partner's after-tax share, using current FBR rates.",
    },
    related: ["business-income-tax-calculator", "minimum-tax-calculator", "corporate-tax-calculator", "advance-tax-calculator"],
  },
  {
    slug: "freelancer-tax-calculator",
    name: "Freelancer Tax Calculator",
    category: "income",
    popular: true,
    short: "0.25% or 1% final tax on foreign IT earnings, compared with normal slabs.",
    seo: {
      title: "Freelancer Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Find the tax on foreign freelance and IT export earnings at 0.25% with PSEB or 1% without it, and see how much you save versus normal income tax slabs.",
    },
    related: ["content-creator-tax-calculator", "business-income-tax-calculator", "export-tax-calculator", "filer-vs-non-filer-tax-calculator"],
  },
  {
    slug: "rental-income-tax-calculator",
    name: "Rental Income Tax Calculator",
    category: "income",
    popular: true,
    short: "Tax on rent received from a house, shop or plot under section 15.",
    seo: {
      title: "Rental Income Tax Calculator Pakistan | Akhtar Law",
      description:
        "Calculate income tax on rent from a house, flat or shop for Tax Year 2027 under the separate rental slabs, plus the tax your tenant must deduct as WHT.",
    },
    related: ["property-sale-tax-calculator", "capital-gains-tax-property-calculator", "filer-vs-non-filer-tax-calculator", "business-income-tax-calculator"],
  },
  {
    slug: "pension-tax-calculator",
    name: "Pension Tax Calculator",
    category: "income",
    short: "Tax on pension above the Rs 10 million yearly exemption.",
    seo: {
      title: "Pension Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Check whether your pension is taxable in 2026-27. Pension up to Rs 10 million a year is exempt and the excess is taxed at 5%. Get your exact figure here.",
    },
    related: ["salary-tax-calculator", "bank-profit-tax-calculator", "zakat-calculator", "income-tax-refund-calculator"],
  },
  {
    slug: "bonus-tax-calculator",
    name: "Bonus Tax Calculator",
    category: "income",
    short: "Extra tax your employer deducts when you are paid a bonus.",
    seo: {
      title: "Bonus Tax Calculator Pakistan for Salaried | Akhtar Law",
      description:
        "See how much income tax is deducted from your bonus in Pakistan for 2026-27, the bonus you actually receive and the marginal rate it is taxed at.",
    },
    related: ["salary-tax-calculator", "salary-increment-tax-calculator", "net-to-gross-salary-calculator", "income-tax-refund-calculator"],
  },
  {
    slug: "salary-increment-tax-calculator",
    name: "Salary Increment Tax Calculator",
    category: "income",
    short: "How much of a pay rise you keep after the extra income tax.",
    seo: {
      title: "Salary Increment Tax Calculator Pakistan | Akhtar Law",
      description:
        "Find out how much of your salary increment you keep after income tax in 2026-27, your new monthly tax and take-home pay, before you accept the offer.",
    },
    related: ["salary-tax-calculator", "bonus-tax-calculator", "net-to-gross-salary-calculator", "budget-2026-27-salary-tax-comparison"],
  },
  {
    slug: "net-to-gross-salary-calculator",
    name: "Net to Gross Salary Calculator",
    category: "income",
    short: "The gross salary you need for a target monthly take-home pay.",
    seo: {
      title: "Net to Gross Salary Calculator Pakistan | Akhtar Law",
      description:
        "Enter the take-home salary you want and get the gross salary to ask for in Pakistan, with the monthly income tax worked out under the 2026-27 slabs.",
    },
    related: ["salary-tax-calculator", "salary-increment-tax-calculator", "bonus-tax-calculator", "budget-2026-27-salary-tax-comparison"],
  },
  {
    slug: "budget-2026-27-salary-tax-comparison",
    name: "Budget 2026-27 Salary Tax Comparison",
    category: "income",
    popular: true,
    short: "Your salary tax under 2025-26 versus 2026-27, side by side.",
    seo: {
      title: "Budget 2026-27 Salary Tax Comparison Tool | Akhtar Law",
      description:
        "Compare income tax on your salary under the 2025-26 and 2026-27 slabs and see your exact monthly and yearly saving from the Finance Act 2026 rate cuts.",
    },
    related: ["salary-tax-calculator", "net-to-gross-salary-calculator", "salary-increment-tax-calculator", "income-tax-refund-calculator"],
  },

  // ---------------- Business & Corporate ----------------
  {
    slug: "corporate-tax-calculator",
    name: "Corporate Tax Calculator",
    category: "business",
    popular: true,
    short: "Company tax at 29%, 20% or 42%, plus super tax.",
    seo: {
      title: "Corporate Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Calculate corporate income tax for a Pakistani company in Tax Year 2027 at 29%, 20% small company or 42% banking rate, with super tax under section 4C.",
    },
    related: ["super-tax-calculator", "minimum-tax-calculator", "dividend-tax-calculator", "advance-tax-calculator"],
  },
  {
    slug: "super-tax-calculator",
    name: "Super Tax Calculator",
    category: "business",
    short: "Section 4C super tax on high-earning persons and companies.",
    seo: {
      title: "Super Tax Calculator Section 4C Pakistan | Akhtar Law",
      description:
        "Check whether super tax under section 4C applies to your income in 2026-27 and how much is due: 8% above Rs 500 million, or 10% for banks and E&P.",
    },
    related: ["corporate-tax-calculator", "minimum-tax-calculator", "export-tax-calculator", "advance-tax-calculator"],
  },
  {
    slug: "minimum-tax-calculator",
    name: "Minimum Tax on Turnover Calculator",
    category: "business",
    short: "Section 113 turnover tax versus normal tax, whichever is higher.",
    seo: {
      title: "Minimum Tax on Turnover Calculator (113) | Akhtar Law",
      description:
        "Compare normal income tax with 1.25% minimum tax on turnover under section 113 and see which one your business pays for Tax Year 2027, and the excess.",
    },
    related: ["corporate-tax-calculator", "business-income-tax-calculator", "aop-partnership-tax-calculator", "advance-tax-calculator"],
  },
  {
    slug: "export-tax-calculator",
    name: "Export Proceeds Tax Calculator",
    category: "business",
    short: "1.25% tax deducted on realised export proceeds of goods.",
    seo: {
      title: "Export Income Tax Calculator Pakistan | Akhtar Law",
      description:
        "Calculate the 1.25% income tax deducted on export proceeds of goods under section 154 for 2026-27, and the net amount credited to your bank account.",
    },
    related: ["freelancer-tax-calculator", "super-tax-calculator", "corporate-tax-calculator", "sales-tax-calculator"],
  },
  {
    slug: "content-creator-tax-calculator",
    name: "YouTuber & Content Creator Tax",
    category: "business",
    short: "Section 154B tax on income from YouTube and social media platforms.",
    seo: {
      title: "YouTuber & Content Creator Tax Calculator | Akhtar Law",
      description:
        "Calculate tax on YouTube, TikTok and social media platform income in Pakistan under section 154B: 5% for filers and 10% for non-filers in 2026-27.",
    },
    related: ["freelancer-tax-calculator", "business-income-tax-calculator", "filer-vs-non-filer-tax-calculator", "bank-profit-tax-calculator"],
  },

  // ---------------- Property ----------------
  {
    slug: "property-sale-tax-calculator",
    name: "Property Sale Tax Calculator (236C)",
    category: "property",
    popular: true,
    short: "Advance tax the seller pays when transferring property.",
    seo: {
      title: "Property Sale Tax Calculator 236C 2026-27 | Akhtar Law",
      description:
        "Calculate the 236C advance tax paid by a property seller in Pakistan for 2026-27: 2.75% for filers and 11.5% for non-filers of the gross sale value.",
    },
    related: ["property-purchase-tax-calculator", "capital-gains-tax-property-calculator", "filer-vs-non-filer-tax-calculator", "rental-income-tax-calculator"],
  },
  {
    slug: "property-purchase-tax-calculator",
    name: "Property Purchase Tax Calculator (236K)",
    category: "property",
    popular: true,
    short: "Advance tax the buyer pays on registration of property.",
    seo: {
      title: "Property Purchase Tax Calculator 236K | Akhtar Law",
      description:
        "Work out 236K advance tax a buyer pays on property in Pakistan for 2026-27: 1.25% for filers and 10.5% to 18.5% for non-filers by property value.",
    },
    related: ["property-sale-tax-calculator", "capital-gains-tax-property-calculator", "filer-vs-non-filer-tax-calculator", "rental-income-tax-calculator"],
  },
  {
    slug: "capital-gains-tax-property-calculator",
    name: "Capital Gains Tax on Property",
    category: "property",
    popular: true,
    short: "Section 37 tax on the gain when you sell a plot, house or flat.",
    seo: {
      title: "Capital Gains Tax on Property Calculator | Akhtar Law",
      description:
        "Calculate capital gains tax on selling a plot, house or flat in Pakistan by purchase date and holding period, under the section 37 rates for 2026-27.",
    },
    related: ["property-sale-tax-calculator", "property-purchase-tax-calculator", "capital-gains-tax-shares-calculator", "rental-income-tax-calculator"],
  },

  // ---------------- Savings & Investments ----------------
  {
    slug: "dividend-tax-calculator",
    name: "Dividend Tax Calculator",
    category: "investment",
    short: "Withholding tax on dividends from shares, REITs and mutual funds.",
    seo: {
      title: "Dividend Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Calculate tax deducted on dividends from shares, REITs, IPPs and mutual funds in Pakistan for 2026-27, for filers and non-filers, with the net payout.",
    },
    related: ["capital-gains-tax-shares-calculator", "bank-profit-tax-calculator", "prize-bond-tax-calculator", "filer-vs-non-filer-tax-calculator"],
  },
  {
    slug: "bank-profit-tax-calculator",
    name: "Bank Profit Tax Calculator",
    category: "investment",
    popular: true,
    short: "Tax deducted on profit from savings accounts and deposits.",
    seo: {
      title: "Bank Profit Tax Calculator Pakistan 2026 | Akhtar Law",
      description:
        "Find the tax deducted on profit from bank deposits, savings accounts and government securities in 2026-27 under section 151, for filers and non-filers.",
    },
    related: ["dividend-tax-calculator", "prize-bond-tax-calculator", "filer-vs-non-filer-tax-calculator", "zakat-calculator"],
  },
  {
    slug: "capital-gains-tax-shares-calculator",
    name: "Capital Gains Tax on Shares",
    category: "investment",
    short: "Section 37A tax on gains from PSX shares and mutual funds.",
    seo: {
      title: "Capital Gains Tax on Shares Calculator PSX | Akhtar Law",
      description:
        "Calculate capital gains tax on selling PSX shares and mutual fund units under section 37A for 2026-27, based on purchase date, holding and filer status.",
    },
    related: ["dividend-tax-calculator", "capital-gains-tax-property-calculator", "bank-profit-tax-calculator", "filer-vs-non-filer-tax-calculator"],
  },
  {
    slug: "prize-bond-tax-calculator",
    name: "Prize Bond & Lottery Tax Calculator",
    category: "investment",
    short: "Final tax on prize bond, lottery and raffle winnings.",
    seo: {
      title: "Prize Bond Tax Calculator Pakistan 2026-27 | Akhtar Law",
      description:
        "Calculate tax deducted on prize bond, lottery, raffle and quiz winnings in Pakistan under section 156 for 2026-27, and the prize money you take home.",
    },
    related: ["bank-profit-tax-calculator", "dividend-tax-calculator", "filer-vs-non-filer-tax-calculator", "zakat-calculator"],
  },

  // ---------------- Withholding Tax ----------------
  {
    slug: "withholding-tax-calculator",
    name: "Withholding Tax Calculator (153)",
    category: "withholding",
    popular: true,
    short: "Tax to deduct on payments for goods, services and contracts.",
    seo: {
      title: "Withholding Tax Calculator Pakistan 153 | Akhtar Law",
      description:
        "Calculate withholding tax under section 153 on payments for goods, services and contracts in Pakistan for 2026-27, with filer and non-filer rates.",
    },
    related: ["sales-tax-calculator", "input-output-sales-tax-calculator", "minimum-tax-calculator", "filer-vs-non-filer-tax-calculator"],
  },
  {
    slug: "vehicle-registration-tax-calculator",
    name: "Car Registration Tax Calculator",
    category: "withholding",
    popular: true,
    short: "Advance tax on registering a car, by engine size and value.",
    seo: {
      title: "Car Registration Tax Calculator Pakistan | Akhtar Law",
      description:
        "Calculate advance income tax on registering a new car in Pakistan for 2026-27 by engine capacity and value, for filers and non-filers, under 231B.",
    },
    related: ["filer-vs-non-filer-tax-calculator", "cash-withdrawal-tax-calculator", "property-purchase-tax-calculator", "withholding-tax-calculator"],
  },
  {
    slug: "cash-withdrawal-tax-calculator",
    name: "Cash Withdrawal Tax Calculator",
    category: "withholding",
    short: "0.8% tax on non-filers withdrawing more than Rs 50,000 a day.",
    seo: {
      title: "Cash Withdrawal Tax Calculator Pakistan | Akhtar Law",
      description:
        "Check the tax a bank deducts when a non-filer withdraws more than Rs 50,000 cash in a day under section 231AB, and what you would save as a filer.",
    },
    related: ["filer-vs-non-filer-tax-calculator", "bank-profit-tax-calculator", "vehicle-registration-tax-calculator", "withholding-tax-calculator"],
  },

  // ---------------- Sales Tax ----------------
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax (GST) Calculator",
    category: "sales",
    popular: true,
    short: "Add or remove 18% GST, with 4% further tax for unregistered buyers.",
    seo: {
      title: "Sales Tax Calculator Pakistan 18% GST | Akhtar Law",
      description:
        "Add or remove 18% sales tax from any price in Pakistan, including 4% further tax on supplies to unregistered buyers, with a clear invoice breakdown.",
    },
    related: ["input-output-sales-tax-calculator", "provincial-sales-tax-services-calculator", "withholding-tax-calculator", "export-tax-calculator"],
  },
  {
    slug: "provincial-sales-tax-services-calculator",
    name: "Sales Tax on Services Calculator",
    category: "sales",
    short: "PRA, SRB, KPRA and BRA sales tax on services by province.",
    seo: {
      title: "Sales Tax on Services Calculator PRA SRB | Akhtar Law",
      description:
        "Calculate provincial sales tax on services for Punjab PRA at 16% and Sindh SRB, KPRA and Balochistan BRA at 15%, with the total invoice value.",
    },
    related: ["sales-tax-calculator", "input-output-sales-tax-calculator", "withholding-tax-calculator", "business-income-tax-calculator"],
  },
  {
    slug: "input-output-sales-tax-calculator",
    name: "Input & Output Sales Tax Calculator",
    category: "sales",
    short: "Net sales tax payable after the 90% input tax cap.",
    seo: {
      title: "Input Output Sales Tax Calculator Pakistan | Akhtar Law",
      description:
        "Work out net sales tax payable for your monthly return after input tax adjustment, applying the 90% cap under section 8B and the amount carried forward.",
    },
    related: ["sales-tax-calculator", "provincial-sales-tax-services-calculator", "withholding-tax-calculator", "minimum-tax-calculator"],
  },

  // ---------------- Tax Planning ----------------
  {
    slug: "filer-vs-non-filer-tax-calculator",
    name: "Filer vs Non-Filer Tax Calculator",
    category: "planning",
    popular: true,
    short: "How much extra tax you pay as a non-filer, item by item.",
    seo: {
      title: "Filer vs Non-Filer Tax Calculator Pakistan | Akhtar Law",
      description:
        "See how much extra tax a non-filer pays in Pakistan on property, cars, bank profit, dividends and cash withdrawals, and what filing a return would save.",
    },
    related: ["property-purchase-tax-calculator", "vehicle-registration-tax-calculator", "bank-profit-tax-calculator", "cash-withdrawal-tax-calculator"],
  },
  {
    slug: "income-tax-refund-calculator",
    name: "Income Tax Refund Calculator",
    category: "planning",
    short: "Whether you are owed a refund or still owe tax on salary.",
    seo: {
      title: "Income Tax Refund Calculator Pakistan | Akhtar Law",
      description:
        "Compare tax deducted from your salary and other adjustable withholding with your actual 2026-27 liability to see if FBR owes you a refund or you owe tax.",
    },
    related: ["salary-tax-calculator", "bonus-tax-calculator", "donation-tax-credit-calculator", "advance-tax-calculator"],
  },
  {
    slug: "advance-tax-calculator",
    name: "Advance Tax Installment Calculator",
    category: "planning",
    short: "Quarterly section 147 installments and their due dates.",
    seo: {
      title: "Advance Income Tax Calculator Section 147 | Akhtar Law",
      description:
        "Split your estimated annual income tax into the four quarterly advance tax installments due under section 147, with due dates for Tax Year 2027.",
    },
    related: ["business-income-tax-calculator", "corporate-tax-calculator", "minimum-tax-calculator", "income-tax-refund-calculator"],
  },
  {
    slug: "donation-tax-credit-calculator",
    name: "Donation Tax Credit Calculator",
    category: "planning",
    short: "Section 61 tax credit for donations to approved charities.",
    seo: {
      title: "Donation Tax Credit Calculator Section 61 | Akhtar Law",
      description:
        "Calculate the income tax credit you can claim for donations to approved charities under section 61 in 2026-27, within the 30% or 20% income limit.",
    },
    related: ["income-tax-refund-calculator", "salary-tax-calculator", "zakat-calculator", "business-income-tax-calculator"],
  },
  {
    slug: "zakat-calculator",
    name: "Zakat Calculator",
    category: "planning",
    short: "2.5% zakat on savings, gold, silver and business stock above nisab.",
    seo: {
      title: "Zakat Calculator Pakistan with Nisab 2026 | Akhtar Law",
      description:
        "Calculate zakat at 2.5% on your cash, bank balance, gold, silver and business stock after debts, and check whether your wealth crosses the silver nisab.",
    },
    related: ["donation-tax-credit-calculator", "bank-profit-tax-calculator", "pension-tax-calculator", "prize-bond-tax-calculator"],
  },
];

export const calculatorBySlug = Object.fromEntries(calculators.map((c) => [c.slug, c]));

export function calculatorPath(slug) {
  return `${CALCULATORS_PATH}/${slug}`;
}

export function calculatorsInCategory(id) {
  return calculators.filter((c) => c.category === id);
}

export default calculators;
