// On-page SEO text for every route, kept in one place so lengths can be
// checked automatically (scripts/check-seo.mjs runs before every build).
//
// Rules for this site:
//   title        50-55 characters (main keyword first, brand last)
//   description  145-155 characters (answer the search, then invite the click)
// Blog posts follow the same rules, enforced inside Sanity Studio.

export const SEO_LIMITS = {
  title: { min: 50, max: 55 },
  description: { min: 145, max: 155 },
};

// Static pages
export const pageSeo = {
  home: {
    title: "Tax Lawyer in Lahore for FBR, NTN & SECP | Akhtar Law",
    description:
      "Tax and corporate lawyer in Lahore for income tax returns, FBR notice replies, NTN, sales tax and SECP company registration. Talk to Advocate Jawad today.",
  },
  about: {
    title: "About Advocate Muhammad Jawad Chaudhary | Akhtar Law",
    description:
      "Meet Advocate Muhammad Jawad Chaudhary, founder of Akhtar Law & Associates, a Lahore tax and corporate law firm serving clients across all of Pakistan.",
  },
  services: {
    title: "Tax, FBR & SECP Legal Services in Pakistan | Akhtar Law",
    description:
      "Income tax returns, sales tax, FBR notice replies, business and SECP registration, trademark and tax litigation, each filed personally by Advocate Jawad.",
  },
  calculators: {
    title: "Free Tax Calculators Pakistan 2026-27 | Akhtar Law",
    description:
      "33 free tax calculators for Pakistan updated for the Finance Act 2026: salary, business, property, freelancer, sales tax, withholding and filer savings.",
  },
  insights: {
    title: "FBR Deadlines, Tax Notices & Filing Tips | Akhtar Law",
    description:
      "Short explainers and reels on FBR deadlines, tax notices, freelancer taxes and business registration in Pakistan, updated as the tax rules keep changing.",
  },
  blog: {
    title: "Tax & Corporate Law Blog for Pakistan | Akhtar Law",
    description:
      "Practical guides on income tax returns, FBR notices, sales tax and SECP company registration in Pakistan, written by Advocate Muhammad Jawad Chaudhary.",
  },
  contact: {
    title: "Contact Our Tax Lawyer in Lahore Today | Akhtar Law",
    description:
      "Contact Akhtar Law & Associates in Lahore by call, WhatsApp or email for income tax filing, FBR notice replies or business registration. Quick response.",
  },
  notFound: {
    title: "Page Not Found | Akhtar Law & Associates in Lahore",
    description:
      "The page you are looking for has moved or no longer exists. Browse our tax, FBR and SECP services or contact Akhtar Law & Associates in Lahore directly.",
  },
};

// Service detail pages, keyed by service id (see src/data/services.js)
export const serviceSeo = {
  "income-tax": {
    title: "Income Tax Return Filing in Lahore & Pakistan | ALA",
    description:
      "File your income tax return with FBR before 30 September. Salaried, business, AOP and company returns with wealth statement and ATL status handled fully.",
  },
  "sales-tax": {
    title: "Sales Tax Registration & Monthly Return Filing | ALA",
    description:
      "STRN sales tax registration and monthly GST return filing with input/output reconciliation, digital invoicing and withholding statements done properly.",
  },
  "provincial-revenue": {
    title: "PRA, SRA, BRA & KRA Registration and Returns | ALA",
    description:
      "Provincial sales tax on services registration and return filing with PRA, SRA, BRA and KRA across Punjab, Sindh, Balochistan and Khyber Pakhtunkhwa.",
  },
  "business-registration": {
    title: "Business Registration & NTN in Lahore, Pakistan | ALA",
    description:
      "Register your sole proprietorship or partnership with FBR, get your NTN linked to your CNIC, and receive bank-ready documents for your growing business.",
  },
  "company-incorporation": {
    title: "SECP Company Registration in Pakistan | Akhtar Law",
    description:
      "Register a private limited company, SMC or LLP with SECP. Name reservation, memorandum, articles and annual SECP compliance filings handled from start.",
  },
  "trademark": {
    title: "Trademark Registration in Pakistan (IPO) | Akhtar Law",
    description:
      "Protect your brand name and logo with a trademark search, class selection and IPO-Pakistan filing, handled for businesses and independent creators alike.",
  },
  "ngo": {
    title: "NGO, NPO & Trust Registration in Pakistan | Akhtar Law",
    description:
      "Register your NGO, NPO, trust or welfare organisation in Pakistan, with annual compliance and income tax exemption support from an experienced advocate.",
  },
  "chamber": {
    title: "Chamber of Commerce Registration in Lahore | Akhtar Law",
    description:
      "Get Chamber of Commerce membership registration for trade, tenders and export documentation. We prepare and file your papers and follow up until done.",
  },
  "tax-litigation": {
    title: "Tax Litigation Lawyer in Lahore, FBR Appeals | ALA",
    description:
      "Representation before FBR, the Commissioner Appeals and the Appellate Tribunal when your tax matter goes beyond a notice reply. Speak to an advocate now.",
  },
  "corporate-consultancy": {
    title: "Corporate & Tax Consultancy for Businesses | Akhtar Law",
    description:
      "Ongoing tax and corporate structuring advice for growing businesses in Pakistan that need more than one-off filings, from an advocate who knows your file.",
  },
  "dts-license": {
    title: "DTS License for Travel Agents & Tour Operators | ALA",
    description:
      "Department of Tourist Services licence for travel agencies, tour operators and Umrah organisers. Documents, filing and follow-up handled for you in full.",
  },
  "construction-license": {
    title: "PEC C4, C5 & C6 Contractor License Registration | ALA",
    description:
      "Pakistan Engineering Council contractor registration for C4, C5 and C6 categories, with document preparation, filing and renewal for construction firms.",
  },
  "pesb": {
    title: "PSEB Registration for IT & Software Exporters | ALA",
    description:
      "Register with the Pakistan Software Export Board to access reduced tax rates on IT exports. Complete PSEB registration and renewal support for IT firms.",
  },
};
