import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { faqs as defaultFaqs } from '../data/faqs';

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const faqs = items && items.length ? items : defaultFaqs;

  return (
    <div className="divide-y divide-forest/12">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-left focus:outline-none group"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg md:text-xl text-ink group-hover:text-forest transition-colors">
                {f.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="shrink-0 w-9 h-9 rounded-full bg-forest/8 flex items-center justify-center text-forest"
              >
                <FiPlus size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-stone leading-relaxed text-sm md:text-base max-w-2xl">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
