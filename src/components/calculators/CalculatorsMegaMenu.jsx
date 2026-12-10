import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import {
  CALCULATORS_PATH,
  calculators,
  calculatorCategories,
  calculatorPath,
  calculatorsInCategory,
} from "../../data/calculators";
import { TAX_YEAR } from "../../data/taxRates";
import categoryIcons from "./categoryIcons";

const featured = [
  "salary-tax-calculator",
  "property-purchase-tax-calculator",
  "freelancer-tax-calculator",
  "filer-vs-non-filer-tax-calculator",
].map((slug) => calculators.find((c) => c.slug === slug));

// Desktop dropdown under the header. Opened on hover/focus by the Navbar.
export default function CalculatorsMegaMenu({ id, onMouseEnter, onMouseLeave, onNavigate }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-0 right-0 top-full hidden lg:block"
    >
      <div className="mx-auto max-w-7xl px-5 pt-3 md:px-8">
        <div className="grid max-h-[calc(100vh-110px)] grid-cols-[290px_minmax(0,1fr)] overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-[0_40px_90px_-30px_rgba(4,11,31,0.55)]">
          {/* Featured column */}
          <div className="relative overflow-hidden bg-brand p-7 text-paper">
            <div className="absolute inset-0 bg-noise pointer-events-none" />
            <div className="relative flex h-full flex-col">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-lime">
                Tax Year {TAX_YEAR.short}
              </p>
              <p className="mt-3 font-display text-2xl font-semibold leading-tight">
                {calculators.length} free tax calculators
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sage">
                Updated for the {TAX_YEAR.law}. Instant results with the law explained.
              </p>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/60">Most used</p>
              <ul className="mt-2 space-y-1">
                {featured.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={calculatorPath(c.slug)}
                      onClick={onNavigate}
                      className="group flex items-center justify-between gap-2 rounded-lg py-1.5 text-sm text-paper/90 transition-colors hover:text-lime"
                    >
                      {c.name}
                      <FiArrowRight className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={CALCULATORS_PATH}
                onClick={onNavigate}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full btn-gold px-5 py-3 text-sm font-semibold"
              >
                Browse all calculators <FiArrowUpRight />
              </Link>
            </div>
          </div>

          {/* All calculators by category */}
          <div className="overflow-y-auto p-7 xl:p-8">
            <div className="columns-3 gap-8">
              {calculatorCategories.map((cat) => {
                const Icon = categoryIcons[cat.id];
                return (
                  <div key={cat.id} className="mb-6 break-inside-avoid">
                    <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                      <Icon size={13} /> {cat.label}
                    </p>
                    <ul>
                      {calculatorsInCategory(cat.id).map((c) => (
                        <li key={c.slug}>
                          <Link
                            to={calculatorPath(c.slug)}
                            onClick={onNavigate}
                            className="-mx-2 block rounded-md px-2 py-1.5 text-[13.5px] leading-snug text-ink/80 transition-colors hover:bg-paper hover:text-forest"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
