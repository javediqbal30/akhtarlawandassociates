import { motion } from 'framer-motion';
import { processSteps } from '../data/process';

export default function ProcessSteps() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {processSteps.map((s, i) => (
        <motion.div
          key={s.step}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-forest/15 via-transparent to-lime/25 hover:to-lime/60 transition-all duration-500"
        >
          <div className="relative rounded-2xl bg-white h-full p-7 flex flex-col gap-4 overflow-hidden">
            <span className="absolute top-5 right-6 font-mono text-4xl font-semibold text-forest/5 group-hover:text-forest/10 transition-colors">
              {s.step}
            </span>
            <div className="w-12 h-12 rounded-xl bg-forest/8 flex items-center justify-center text-forest font-mono text-sm font-semibold group-hover:bg-forest group-hover:text-lime transition-colors duration-400">
              {s.step}
            </div>
            <h3 className="font-display text-xl font-semibold text-ink leading-snug">{s.title}</h3>
            <p className="text-stone text-sm leading-relaxed">{s.detail}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
