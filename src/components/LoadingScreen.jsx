import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import mark from '../assets/mark-white.png';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.6, 0.05, 0.1, 0.9] }}
          className="fixed inset-0 z-[999] bg-brand flex flex-col items-center justify-center"
        >
          <motion.img
            src={mark}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-36 md:w-44 h-auto"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-gold-gradient mt-2"
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-[11px] text-sage tracking-[0.3em] mt-4 uppercase"
          >
            Akhtar Law &amp; Associates
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
