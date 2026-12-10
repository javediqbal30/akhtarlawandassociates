import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiRotateCcw, FiArrowUpRight, FiInfo } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { num } from "../../lib/format";
import { formatFigure, defaultValues } from "./figures";
import { TAX_YEAR } from "../../data/taxRates";
import { getWhatsAppHref } from "../../utils/whatsapp";

const inputBase =
  "w-full rounded-xl border border-forest/15 bg-paper/60 text-ink text-[15px] transition-colors focus:border-forest focus:bg-white focus:outline-none focus:ring-4 focus:ring-forest/10";

function FieldLabel({ id, field }) {
  return (
    <label htmlFor={id} className="mb-2 block text-[13px] font-semibold text-ink">
      {field.label}
    </label>
  );
}

function Help({ field }) {
  if (!field.help) return null;
  return <p className="mt-1.5 text-xs leading-relaxed text-stone">{field.help}</p>;
}

function MoneyField({ field, value, onChange }) {
  const id = useId();
  return (
    <div>
      <FieldLabel id={id} field={field} />
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone">
          Rs
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value ? num(value) : ""}
          placeholder="0"
          onChange={(e) => onChange(Number(e.target.value.replace(/[^\d]/g, "")) || 0)}
          className={`${inputBase} py-3 pl-11 pr-4 font-semibold tabular-nums`}
        />
      </div>
      <Help field={field} />
    </div>
  );
}

function NumberField({ field, value, onChange, suffix }) {
  const id = useId();
  return (
    <div>
      <FieldLabel id={id} field={field} />
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={field.min ?? 0}
          step="any"
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className={`${inputBase} py-3 pl-4 ${suffix ? "pr-10" : "pr-4"} font-semibold tabular-nums`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone">
            {suffix}
          </span>
        )}
      </div>
      <Help field={field} />
    </div>
  );
}

// Short option lists render as a segmented control; longer ones as a select.
function SelectField({ field, value, onChange }) {
  const id = useId();
  const segmented = field.options.length <= 3 && field.options.every((o) => o.label.length <= 26);

  if (segmented) {
    return (
      <div role="radiogroup" aria-labelledby={id}>
        <p id={id} className="mb-2 block text-[13px] font-semibold text-ink">
          {field.label}
        </p>
        <div className="flex flex-wrap gap-1 rounded-xl border border-forest/15 bg-paper/60 p-1">
          {field.options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange(o.value)}
                className={`flex-1 min-w-[7rem] rounded-lg px-3 py-2 text-[13px] font-semibold transition-all ${
                  active
                    ? "bg-forest text-paper shadow-[0_6px_16px_-8px_rgba(10,42,120,0.8)]"
                    : "text-stone hover:bg-white hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
        <Help field={field} />
      </div>
    );
  }

  return (
    <div>
      <FieldLabel id={id} field={field} />
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat py-3 pl-4 pr-10 font-medium`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230A2A78' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
        }}
      >
        {field.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Help field={field} />
    </div>
  );
}

function Field({ field, value, onChange }) {
  if (field.type === "money") return <MoneyField field={field} value={value} onChange={onChange} />;
  if (field.type === "percent") return <NumberField field={field} value={value} onChange={onChange} suffix="%" />;
  if (field.type === "select") return <SelectField field={field} value={value} onChange={onChange} />;
  return <NumberField field={field} value={value} onChange={onChange} />;
}

export default function CalculatorWidget({ meta, definition }) {
  const initial = useMemo(() => defaultValues(definition.fields), [definition]);
  const [values, setValues] = useState(initial);
  const result = useMemo(() => definition.compute(values), [definition, values]);
  const primaryText = formatFigure(result.primary);

  const set = (key) => (v) => setValues((prev) => ({ ...prev, [key]: v }));
  const whatsappMessage = `Hi, I used the ${meta.name} on your website. ${result.primary.label}: ${primaryText}. I would like advice on my case.`;

  return (
    <div className="grid overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-[0_30px_80px_-40px_rgba(4,11,31,0.45)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      {/* Inputs */}
      <form className="p-6 md:p-9" onSubmit={(e) => e.preventDefault()} aria-label={`${meta.name} inputs`}>
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-forest">Step 1</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-ink md:text-2xl">Enter your details</h2>
          </div>
          <button
            type="button"
            onClick={() => setValues(initial)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-forest/15 px-3.5 py-2 text-xs font-semibold text-stone transition-colors hover:border-forest hover:text-forest"
          >
            <FiRotateCcw size={13} /> Reset
          </button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {definition.fields.map((field) => {
            // Number inputs pair up two per row only when there are three or more of them.
            const numberFields = definition.fields.filter((f) => f.type !== "select").length;
            const wide = field.type === "select" || numberFields < 3;
            return (
              <div key={field.key} className={wide ? "sm:col-span-2" : ""}>
                <Field field={field} value={values[field.key]} onChange={set(field.key)} />
              </div>
            );
          })}
        </div>
        <p className="mt-7 flex items-start gap-2 text-xs leading-relaxed text-stone">
          <FiInfo className="mt-0.5 shrink-0 text-forest" size={14} />
          Results update as you type. Rates are for {TAX_YEAR.label} ({TAX_YEAR.period}) under the {TAX_YEAR.law}.
        </p>
      </form>

      {/* Result */}
      <aside className="relative overflow-hidden bg-brand p-6 text-paper md:p-9" aria-live="polite">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="relative">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-lime">
            Your result · {TAX_YEAR.short}
          </p>
          <p className="mt-5 text-sm text-sage">{result.primary.label}</p>
          <motion.p
            key={primaryText}
            initial={{ opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-1 font-display text-4xl font-semibold tabular-nums tracking-tight text-gold-gradient md:text-5xl"
          >
            {primaryText}
          </motion.p>

          <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
            {result.stats.map((s) => (
              <div key={s.label} className="bg-ink/40 p-4">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-sage">{s.label}</dt>
                <dd className="mt-1.5 text-base font-semibold tabular-nums text-paper md:text-lg">{formatFigure(s)}</dd>
              </div>
            ))}
          </dl>

          {result.breakdown?.length > 0 && (
            <div className="mt-7">
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Breakdown</p>
              <ul className="divide-y divide-white/10 text-sm">
                {result.breakdown.map((b) => (
                  <li key={b.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className={b.strong ? "font-semibold text-paper" : "text-paper/70"}>{b.label}</span>
                    <span className={`shrink-0 tabular-nums ${b.strong ? "font-semibold text-lime" : "text-paper"}`}>
                      {formatFigure(b)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.note && <p className="mt-5 text-xs leading-relaxed text-sage">{result.note}</p>}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsAppHref(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full btn-gold px-5 py-3 text-sm font-semibold"
            >
              <FaWhatsapp size={16} /> Discuss this result
            </a>
            <Link
              to="/contact"
              state={{ service: meta.name }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-lime hover:text-lime"
            >
              Book a consultation <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
