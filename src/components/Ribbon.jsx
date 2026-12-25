import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

function Band({ words, x, className }) {
  return (
    <div className={`relative -mx-8 overflow-hidden py-4 lg:py-6 ${className}`}>
      <m.p style={{ x }} className="w-max whitespace-nowrap font-display text-4xl font-semibold leading-none lg:text-7xl">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i}>{w}<svg viewBox="0 0 24 24" className="mx-5 inline-block h-[0.5em] w-[0.5em] align-middle lg:mx-9" fill="currentColor"><path d="M12 0l2.6 5.7L20.5 3.5 18.300 9.400 24 12l-5.700 2.600 2.200 5.900-5.900-2.200L12 24l-2.600-5.700-5.900 2.200 2.200-5.900L0 12l5.700-2.600-2.200-5.900 5.900 2.200z" /></svg></span>
        ))}
      </m.p>
    </div>
  );
}

/** Dos cintas cruzadas que se deslizan al hacer scroll (adorno). */
export default function Ribbon({ tx }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const b = useTransform(scrollYProgress, [0, 1], ['-32%', '-2%']);
  const words = tx.monta.categories.map(([, label]) => label);
  return (
    <div ref={ref} aria-hidden="true" dir="ltr" className="relative z-10 overflow-hidden bg-paper py-20 lg:py-28">
      <Band words={words} x={reduce ? 0 : a} className="rotate-[-3deg] bg-[#22305f] text-cream" />
      <Band words={words} x={reduce ? 0 : b} className="-mt-1 rotate-[2.5deg] bg-gold text-ink shadow-[0_20px_50px_-20px_rgb(28_18_12/0.6)] lg:-mt-6" />
    </div>
  );
}
