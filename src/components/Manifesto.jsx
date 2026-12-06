import { useEffect, useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { Sprig } from './ui.jsx';

/**
 * Texto que se rellena palabra a palabra al hacer scroll (idea tomada de Orvante):
 * las palabras pasan de un marrón apagado a crema en orden de lectura.
 */
export default function Manifesto({ tx }) {
  const m = tx.manifesto;
  const section = useRef(null);
  const words = useRef([]);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 0.75', 'end 0.6'] });
  const list = m.text.split(' ');

  const paint = (p) => {
    const n = words.current.length;
    const edge = 3; // borde suave de 3 palabras
    words.current.forEach((el, i) => {
      if (!el) return;
      const t = Math.min(1, Math.max(0, (p * (n + edge) - i) / edge));
      el.style.opacity = String(0.42 + 0.58 * t); // mínimo 0,42: contraste ≥ 3:1 en texto grande
    });
  };

  useMotionValueEvent(scrollYProgress, 'change', (p) => { if (!reduce) paint(p); });
  useEffect(() => { paint(reduce ? 1 : scrollYProgress.get()); }, [reduce, tx]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="sabe3" ref={section} className="on-dark sheet bg-ink px-5 py-28 text-cream sm:px-8 lg:py-40">
      <div className="mx-auto max-w-4xl text-center">
        <p className="tracking-eyebrow inline-flex items-center gap-3 text-xs font-medium uppercase text-peach">
          <Sprig className="h-3 w-10 text-peach/80" />
          {m.eyebrow}
          <Sprig className="h-3 w-10 -scale-x-100 text-peach/80" />
        </p>
        <p className="mt-10 font-display text-[1.9rem] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3.3rem]">
          {list.map((w, i) => (
            <span key={`${i}-${w}`} ref={(el) => { words.current[i] = el; }} style={{ opacity: 1 }}>
              {w}{i < list.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
        <p className="mt-12 font-display text-xl italic text-peach sm:text-2xl">«{m.quote}»</p>
      </div>
    </section>
  );
}
