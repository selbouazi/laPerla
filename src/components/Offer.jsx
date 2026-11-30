import { useLayoutEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { images } from '../content.js';
import { Eyebrow, Icon, Photo, Reveal } from './ui.jsx';

function Card({ item, img, index, total }) {
  const [title, text, alt] = item;
  return (
    <article className="group relative h-full w-full overflow-hidden rounded-[2rem] bg-espresso">
      <Photo
        name={img}
        alt={alt}
        sizes="(min-width: 1024px) 34vw, 80vw"
        className="transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-[1.06]"
        width={800}
        height={1060}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-cream sm:p-8">
        <p className="tabular text-xs font-medium tracking-[0.2em] text-peach" dir="ltr">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
        <h3 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-[2.1rem]">{title}</h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-cream/85">{text}</p>
      </div>
    </article>
  );
}

/**
 * «Qué incluye»: en escritorio, una fila de tarjetas que avanza en horizontal
 * mientras se baja (sección fijada). En móvil y con «reducir movimiento», un
 * carrusel deslizable con imán.
 */
export default function Offer({ tx }) {
  const o = tx.offer;
  const section = useRef(null);
  const track = useRef(null);
  const reduce = useReducedMotion();
  const [shift, setShift] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const pinned = desktop && !reduce;

  // Cuánto hay que desplazar la fila para ver la última tarjeta
  useLayoutEffect(() => {
    if (!pinned || !track.current) return undefined;
    const measure = () => setShift(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned, tx]);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, rtl ? shift : -shift]);
  const bar = useTransform(smooth, [0, 1], [0.08, 1]);

  const header = (
    <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
      <div>
        <Eyebrow>{o.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-6xl">{o.title}</h2>
      </div>
      <p className="hidden items-center gap-2 text-sm text-cocoa lg:flex" aria-hidden="true">
        {o.hint}
        <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" />
      </p>
    </div>
  );

  const cards = o.items.map((item, i) => (
    <Card key={item[0]} item={item} img={images.offer[i]} index={i} total={o.items.length} />
  ));

  if (pinned) {
    return (
      <section id="preparamos" ref={section} className="sheet relative bg-paper" style={{ height: `calc(100vh + ${shift}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-20">
          {header}
          <m.ul ref={track} style={{ x }} className="flex w-max gap-6 ps-[max(2rem,calc((100vw-80rem)/2+2rem))] pe-8">
            {cards.map((c, i) => (
              <li key={o.items[i][0]} className="h-[62vh] w-[30vw] min-w-[340px] shrink-0">{c}</li>
            ))}
            <li className="w-[8vw] shrink-0" aria-hidden="true" />
          </m.ul>
          <div className="mx-auto w-full max-w-7xl px-8" aria-hidden="true">
            <div className="h-px w-full bg-espresso/15">
              <m.div style={{ scaleX: bar }} className="h-px origin-left bg-terracotta rtl:origin-right" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="preparamos" ref={section} className="sheet bg-paper py-20">
      <Reveal>{header}</Reveal>
      <ul ref={track} tabIndex={0} aria-label={o.title} className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards.map((c, i) => (
          <li key={o.items[i][0]} className="aspect-[3/4] w-[80vw] max-w-[360px] shrink-0 snap-center">{c}</li>
        ))}
      </ul>
      <p className="mt-3 px-5 text-sm text-cocoa sm:px-8">{o.hint}</p>
    </section>
  );
}
