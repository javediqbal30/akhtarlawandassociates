import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import Seal from './Seal';
import { getWhatsAppHref } from '../utils/whatsapp';

export default function CTASection() {
  return (
    <section className="relative bg-brand py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none" />
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-10 top-10 opacity-70 hidden md:block"
      >
        <Seal label="FILED" size={130} />
      </motion.div>
      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-lime text-xs uppercase tracking-[0.3em] mb-5"
        >
          Don't wait for the next deadline
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-6xl font-semibold text-paper leading-[1.05]"
        >
          Let's file it before it
          <br />
          becomes a notice.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 btn-gold px-7 py-4 rounded-full font-mono text-sm font-semibold tracking-wide "
          >
            Book a discovery call
            <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-paper/25 text-paper px-7 py-4 rounded-full font-mono text-sm tracking-wide hover:border-lime hover:text-lime transition-colors"
            aria-label="Open WhatsApp chat"
          >
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
