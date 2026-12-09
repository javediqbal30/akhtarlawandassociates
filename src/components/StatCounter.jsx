import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

export default function StatCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 24, stiffness: 60 });
  const displayRef = useRef(null);

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, value, motionVal]);

  useEffect(() => {
    const unsub = spring.on('change', (v) => {
      if (displayRef.current) displayRef.current.textContent = Math.floor(v).toString();
    });
    return unsub;
  }, [spring]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center md:text-left"
    >
      <div className="font-display text-4xl md:text-5xl font-semibold text-paper">
        <span ref={displayRef}>0</span>{suffix}
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage mt-2">{label}</p>
    </motion.div>
  );
}
