import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiCheckCircle, FiChevronRight, FiClock, FiShield, FiZap } from "react-icons/fi";
import Seo from "../components/Seo";
import Eyebrow from "../components/Eyebrow";
import FAQAccordion from "../components/FAQAccordion";
import CTASection from "../components/CTASection";
import CalculatorWidget from "../components/calculators/CalculatorWidget";
import { defaultValues, formatFigure } from "../components/calculators/figures";
import CalculatorCard from "../components/calculators/CalculatorCard";
import categoryIcons from "../components/calculators/categoryIcons";
import NotFound from "./NotFound";
import {
  CALCULATORS_PATH,
  calculatorBySlug,
  calculatorCategories,
  calculatorPath,
} from "../data/calculators";
import definitions from "../data/calculators/definitions";
import { TAX_YEAR } from "../data/taxRates";
import { pkr } from "../lib/format";
import { breadcrumbSchema, calculatorSchema, faqSchema } from "../lib/seo";

const sections = [
  { id: "about", label: "About this calculator" },
  { id: "how", label: "How it is calculated" },
  { id: "rates", label: "Rates for 2026-27" },
  { id: "example", label: "Worked example" },
  { id: "faqs", label: "FAQs" },
];

function describeInput(field, value) {
  if (field.type === "money") return pkr(value);
  if (field.type === "percent") return `${value}%`;
  if (field.type === "select") return field.options.find((o) => o.value === value)?.label ?? value;
  return String(value);
}

function WorkedExample({ definition }) {
  const values = defaultValues(definition.fields);
  const result = definition.compute(values);
  return (
    <div className="rounded-2xl border border-forest/10 bg-paper/70 p-6 md:p-7">
      <p className="text-sm font-semibold text-ink">Inputs used</p>
      <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        {definition.fields.map((f) => (
          <li key={f.key} className="flex justify-between gap-4 border-b border-forest/10 pb-2">
            <span className="text-stone">{f.label}</span>
            <span className="text-right font-semibold text-ink">{describeInput(f, values[f.key])}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[15px] leading-relaxed text-ink">
        With these figures, <strong>{result.primary.label.toLowerCase()}</strong> comes to{" "}
        <strong className="text-forest">{formatFigure(result.primary)}</strong>.{" "}
        {result.stats.slice(0, 2).map((s, i) => (
          <span key={s.label}>
            {i === 0 ? "" : " "}
            {s.label} is {formatFigure(s)}.
          </span>
        ))}
      </p>
    </div>
  );
}

export default function CalculatorPage() {
  const { slug } = useParams();
  const meta = calculatorBySlug[slug];
  const definition = definitions[slug];
  if (!meta || !definition) return <NotFound />;

  const category = calculatorCategories.find((c) => c.id === meta.category);
  const Icon = categoryIcons[meta.category];
  const path = calculatorPath(slug);
  const table = definition.rateTable ? definition.rateTable() : null;
  const visibleSections = sections.filter((s) => s.id !== "rates" || table);
  const related = meta.related.map((s) => calculatorBySlug[s]).filter(Boolean);

  return (
    <div className="bg-brand-top pt-28">
      <Seo
        title={meta.seo.title}
        description={meta.seo.description}
        path={path}
        jsonLd={[
          calculatorSchema({ name: meta.name, description: meta.seo.description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tax Calculators", path: CALCULATORS_PATH },
            { name: meta.name, path },
          ]),
          faqSchema(definition.faqs),
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-4 md:pb-16">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-paper/60">
              <li>
                <Link to="/" className="hover:text-lime transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><FiChevronRight size={12} /></li>
              <li>
                <Link to={CALCULATORS_PATH} className="hover:text-lime transition-colors">Tax Calculators</Link>
              </li>
              <li aria-hidden="true"><FiChevronRight size={12} /></li>
              <li className="text-paper/90" aria-current="page">{meta.name}</li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
              <Icon size={13} /> {category?.label}
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-paper md:text-6xl">
              {definition.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">{definition.intro}</p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-paper/80">
              <li className="inline-flex items-center gap-2"><FiCheckCircle className="text-lime" /> {TAX_YEAR.law}</li>
              <li className="inline-flex items-center gap-2"><FiZap className="text-lime" /> Instant result</li>
              <li className="inline-flex items-center gap-2"><FiShield className="text-lime" /> Free, no sign-up</li>
              <li className="inline-flex items-center gap-2"><FiClock className="text-lime" /> Rates reviewed {TAX_YEAR.reviewed}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="relative bg-paper pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="-translate-y-6 md:-translate-y-8">
            <CalculatorWidget key={slug} meta={meta} definition={definition} />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-paper pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <article className="min-w-0 space-y-14">
            <section id="about" className="scroll-mt-32">
              <Eyebrow>Legal basis</Eyebrow>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                How the {meta.name.toLowerCase()} works
              </h2>
              <p className="mt-4 text-[16px] leading-[1.8] text-stone">{definition.law}</p>
            </section>

            <section id="how" className="scroll-mt-32">
              <Eyebrow>Method</Eyebrow>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">How it is calculated</h2>
              <ol className="mt-6 space-y-4">
                {definition.steps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-lime">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-[15px] leading-relaxed text-ink/85">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            {table && (
              <section id="rates" className="scroll-mt-32">
                <Eyebrow>Rates</Eyebrow>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  Rates for {TAX_YEAR.label} ({TAX_YEAR.short})
                </h2>
                <div className="mt-6 overflow-x-auto rounded-2xl border border-forest/10 bg-white">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <caption className="px-5 pt-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-stone">
                      {table.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-forest/10">
                        {table.columns.map((c) => (
                          <th key={c} scope="col" className="px-5 py-3.5 font-semibold text-ink">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row) => (
                        <tr key={row.join("|")} className="border-b border-forest/5 last:border-0 odd:bg-paper/50">
                          {row.map((cell, i) => (
                            <td key={i} className={`px-5 py-3 ${i === 0 ? "font-medium text-ink" : "text-stone"}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section id="example" className="scroll-mt-32">
              <Eyebrow>Example</Eyebrow>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">Worked example</h2>
              <div className="mt-6">
                <WorkedExample definition={definition} />
              </div>
            </section>

            <p className="rounded-2xl border border-lime/30 bg-lime/[0.07] p-5 text-sm leading-relaxed text-ink/80">
              <strong className="text-ink">Please note:</strong> this calculator gives an estimate based on the {TAX_YEAR.law} rates
              for {TAX_YEAR.label}. Your final liability can differ because of exemptions, other income, credits or FBR
              circulars. It is not legal advice. For a filing or a notice, speak to Advocate Jawad.
            </p>
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <nav aria-label="On this page" className="rounded-2xl border border-forest/10 bg-white p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-stone">On this page</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {visibleSections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-ink/80 transition-colors hover:text-forest">{s.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative overflow-hidden rounded-2xl bg-brand p-6 text-paper">
              <div className="absolute inset-0 bg-noise pointer-events-none" />
              <div className="relative">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-lime">Need it filed?</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug">
                  Get your return or reply prepared by an advocate.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-sage">
                  Income tax, sales tax and FBR notices handled personally by Advocate Jawad.
                </p>
                <Link
                  to="/contact"
                  state={{ service: meta.name }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full btn-gold px-5 py-3 text-sm font-semibold"
                >
                  Book a consultation <FiArrowUpRight />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-forest/10 bg-white p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-stone">Related calculators</p>
              <ul className="mt-4 space-y-1">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={calculatorPath(r.slug)}
                      className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm text-ink/85 transition-colors hover:bg-paper hover:text-forest"
                    >
                      {r.name}
                      <FiChevronRight className="shrink-0 text-stone group-hover:text-forest" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mb-4 font-display text-3xl font-semibold text-ink md:text-5xl">
            {meta.name}: frequently asked questions
          </h2>
          <p className="mb-10 text-stone">Short answers based on the rules for {TAX_YEAR.label}.</p>
          <FAQAccordion items={definition.faqs} />
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-paper py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Eyebrow>Keep going</Eyebrow>
              <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">Related tax calculators</h2>
            </div>
            <Link
              to={CALCULATORS_PATH}
              className="inline-flex w-fit items-center gap-2 font-mono text-sm uppercase tracking-wide text-forest"
            >
              <FiArrowLeft /> All calculators
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <CalculatorCard key={r.slug} calc={r} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
