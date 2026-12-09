import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

// Editorial "service index": one service per row, divided by hairlines.
// The single interaction is deliberate: on hover the row fills with logo
// navy from the left and the arrow turns to point at the detail page.
export default function ServiceList({ services, compact = false }) {
  return (
    <ol className="border-b border-ink/10">
      {services.map((s, i) => (
        <motion.li
          key={s.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
          className="border-t border-ink/10"
        >
          <Link
            to={`/services/${s.id}`}
            className="group relative block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            {/* navy fill that sweeps in from the left */}
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-forest transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />

            <div
              className={`relative grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.15fr)_3rem] gap-x-4 md:gap-x-8 gap-y-3 px-1 md:px-5 ${
                compact ? 'py-6 md:py-7' : 'py-7 md:py-9'
              }`}
            >
              <span className="pt-1 font-mono text-xs tabular-nums tracking-[0.2em] text-stone transition-colors duration-500 group-hover:text-azure-light">
                {s.tag}
              </span>

              <div className="min-w-0">
                <h3 className="font-display text-xl md:text-2xl font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors duration-500 group-hover:text-white">
                  {s.title}
                </h3>
                {s.popular && (
                  <p className="mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-light transition-colors duration-500 group-hover:text-azure-light">
                    <span className="h-px w-5 bg-current" />
                    Most requested
                  </p>
                )}
              </div>

              {/* arrow: on mobile it sits beside the title */}
              <span className="row-start-1 col-start-3 md:col-start-4 self-start mt-0.5 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-forest">
                <FiArrowRight
                  size={18}
                  className="-rotate-45 transition-transform duration-500 group-hover:rotate-0"
                />
              </span>

              <div className="col-start-2 col-span-2 md:col-start-3 md:col-span-1 md:row-start-1 min-w-0">
                <p className="text-[15px] leading-relaxed text-stone transition-colors duration-500 group-hover:text-paper/80">
                  {s.short}
                </p>
                {!compact && s.subcategories?.length > 0 && (
                  <p className="mt-3 text-[13px] leading-relaxed text-ink/70 transition-colors duration-500 group-hover:text-sage">
                    <span className="font-semibold text-ink transition-colors duration-500 group-hover:text-white">
                      For:{' '}
                    </span>
                    {s.subcategories.join(' · ')}
                  </p>
                )}
              </div>
            </div>
          </Link>
        </motion.li>
      ))}
    </ol>
  );
}
