import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX, FiCheckCircle, FiZap, FiShield } from "react-icons/fi";
import Seo from "../components/Seo";
import Eyebrow from "../components/Eyebrow";
import FAQAccordion from "../components/FAQAccordion";
import CTASection from "../components/CTASection";
import CalculatorCard from "../components/calculators/CalculatorCard";
import categoryIcons from "../components/calculators/categoryIcons";
import { pageSeo } from "../data/seoMeta";
import {
  CALCULATORS_PATH,
  calculators,
  calculatorCategories,
  calculatorPath,
} from "../data/calculators";
import { TAX_YEAR } from "../data/taxRates";
import { breadcrumbSchema, calculatorListSchema, faqSchema } from "../lib/seo";

const hubFaqs = [
  {
    q: "Are these tax calculators updated for 2026-27?",
    a: `Yes. Every calculator uses the rates for ${TAX_YEAR.label} (${TAX_YEAR.period}) as amended by the ${TAX_YEAR.law}, including the new salaried slabs, the removal of the salaried surcharge, the 1.25% filer rate on property purchase and the revised super tax.`,
  },
  {
    q: "Are the calculators free to use?",
    a: "Yes. All calculators are free, work in your browser and do not ask for your name, CNIC or any sign-up. Nothing you enter is stored or sent to us unless you choose to share your result on WhatsApp.",
  },
  {
    q: "How accurate are the results?",
    a: "The calculators apply the published rates exactly, so the figures are accurate for the inputs you give. Your final liability can differ because of exemptions, credits, other income or FBR circulars, so treat the result as a reliable estimate, not legal advice.",
  },
  {
    q: "Which calculator should I use for my salary?",
    a: "Use the salary tax calculator for monthly tax and take-home pay. To see how much the 2026-27 budget saves you, use the budget comparison calculator, and for job offers use the net to gross salary calculator.",
  },
  {
    q: "Can you file my return after I calculate my tax?",
    a: "Yes. Akhtar Law & Associates files income tax returns, sales tax returns and replies to FBR notices for individuals and businesses across Pakistan. Share your result with us on WhatsApp to get started.",
  },
];

export default function Calculators() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      calculators.filter(
        (c) =>
          (active === "all" || c.category === active) &&
          (!q || `${c.name} ${c.short}`.toLowerCase().includes(q)),
      ),
    [q, active],
  );
  const groups = calculatorCategories
    .map((cat) => ({ ...cat, items: filtered.filter((c) => c.category === cat.id) }))
    .filter((g) => g.items.length);

  return (
    <div className="bg-brand-top pt-28">
      <Seo
        title={pageSeo.calculators.title}
        description={pageSeo.calculators.description}
        path={CALCULATORS_PATH}
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tax Calculators", path: CALCULATORS_PATH },
          ]),
          calculatorListSchema(calculators.map((c) => ({ name: c.name, path: calculatorPath(c.slug) }))),
          faqSchema(hubFaqs),
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-6 md:pb-20">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
            Updated for the {TAX_YEAR.law}
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-paper md:text-6xl">
            Free tax calculators for <span className="text-gold-gradient italic">Pakistan</span> {TAX_YEAR.short}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">
            {calculators.length} calculators for salary, business, property, investments, withholding and sales tax.
            Each one applies the current FBR rates and explains the law behind the figure.
          </p>

          <div className="relative mx-auto mt-9 max-w-xl">
            <FiSearch className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-stone" size={18} />
            <label htmlFor="calc-search" className="sr-only">Search calculators</label>
            <input
              id="calc-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. salary, property, freelancer"
              className="w-full rounded-full border border-white/15 bg-white py-4 pl-12 pr-12 text-[15px] text-ink shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] focus:outline-none focus:ring-4 focus:ring-lime/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone hover:text-ink"
              >
                <FiX size={18} />
              </button>
            )}
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-paper/80">
            <li className="inline-flex items-center gap-2"><FiCheckCircle className="text-lime" /> {TAX_YEAR.label} rates</li>
            <li className="inline-flex items-center gap-2"><FiZap className="text-lime" /> Instant results</li>
            <li className="inline-flex items-center gap-2"><FiShield className="text-lime" /> Free, no sign-up</li>
          </ul>
        </div>
      </section>

      {/* LIST */}
      <section className="bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="-mx-5 mb-12 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Filter by category">
            <div className="flex w-max gap-2 md:w-auto md:flex-wrap md:justify-center">
              {[{ id: "all", label: "All calculators" }, ...calculatorCategories].map((cat) => {
                const Icon = categoryIcons[cat.id];
                const isActive = active === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(cat.id)}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-forest text-paper shadow-navy"
                        : "border border-forest/15 bg-white text-stone hover:border-forest hover:text-forest"
                    }`}
                  >
                    {Icon && <Icon size={15} />} {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {groups.length === 0 && (
            <div className="rounded-2xl border border-dashed border-forest/20 bg-white p-12 text-center">
              <p className="font-display text-xl font-semibold text-ink">No calculator matches "{query}"</p>
              <p className="mt-2 text-stone">
                Try another word, or{" "}
                <Link to="/contact" className="font-semibold text-forest underline underline-offset-4">ask us directly</Link>.
              </p>
            </div>
          )}

          <div className="space-y-16">
            {groups.map((g) => {
              const Icon = categoryIcons[g.id];
              return (
                <section key={g.id} aria-labelledby={`cat-${g.id}`}>
                  <div className="mb-6 flex items-end justify-between gap-4 border-b border-forest/10 pb-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-lime">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h2 id={`cat-${g.id}`} className="font-display text-2xl font-semibold text-ink md:text-3xl">
                          {g.label} calculators
                        </h2>
                        <p className="mt-1 text-sm text-stone">{g.blurb}</p>
                      </div>
                    </div>
                    <span className="hidden shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-stone sm:block">
                      {g.items.length} {g.items.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {g.items.map((c) => (
                      <CalculatorCard key={c.slug} calc={c} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mb-4 font-display text-3xl font-semibold text-ink md:text-5xl">About our tax calculators</h2>
          <p className="mb-10 text-stone">How the calculators work and what to do with your result.</p>
          <FAQAccordion items={hubFaqs} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
