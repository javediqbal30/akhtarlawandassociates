import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { calculatorPath } from "../../data/calculators";
import categoryIcons from "./categoryIcons";

export default function CalculatorCard({ calc }) {
  const Icon = categoryIcons[calc.category];
  return (
    <Link
      to={calculatorPath(calc.slug)}
      className="group relative flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime/60 hover:shadow-[0_24px_50px_-28px_rgba(10,42,120,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/[0.07] text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-lime">
          <Icon size={20} />
        </span>
        <FiArrowUpRight
          className="text-stone transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
          size={20}
        />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">{calc.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone">{calc.short}</p>
      {calc.popular && (
        <span className="mt-auto pt-5">
          <span className="inline-block rounded-full bg-lime/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a6a12]">
            Popular
          </span>
        </span>
      )}
    </Link>
  );
}
