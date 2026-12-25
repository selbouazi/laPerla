import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { images } from '../content.js';
import { Icon } from './ui.jsx';

/** Visor de fotos a pantalla completa (dialog nativo: Esc y foco atrapado de serie). */
function Lightbox({ g, index, setIndex }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const total = images.gallery.length;
  const open = index !== null;
  const go = useCallback((d) => setIndex((i) => (i + d + total) % total), [setIndex, total]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const img = open ? images.gallery[index] : null;
  const closeOnBackdrop = (e) => { if (e.target === e.currentTarget) setIndex(null); };
  const roundBtn = 'z-10 flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-lg transition duration-300 hover:bg-cream';

  return (
    <dialog
      ref={ref}
      aria-label={g.title}
      onClose={() => setIndex(null)}
      onClick={closeOnBackdrop}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
          onClick={closeOnBackdrop}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            const rtl = document.documentElement.dir === 'rtl';
            if (Math.abs(dx) > 50) go((dx < 0) !== rtl ? 1 : -1);
            touch.current = null;
          }}
        >
          <button type="button" onClick={() => setIndex(null)} aria-label={g.close} className={`absolute end-4 top-4 ${roundBtn} motion-safe:hover:rotate-90`}>
            <Icon name="close" />
          </button>
          <button type="button" onClick={() => go(-1)} aria-label={g.prev} className={`absolute start-3 top-1/2 -translate-y-1/2 sm:start-6 ${roundBtn}`}>
            <Icon name="chevron" className="h-6 w-6 -scale-x-100 rtl:scale-x-100" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={g.next} className={`absolute end-3 top-1/2 -translate-y-1/2 sm:end-6 ${roundBtn}`}>
            <Icon name="chevron" className="h-6 w-6 rtl:-scale-x-100" />
          </button>
          <AnimatePresence mode="wait">
            <m.img
              key={img}
              src={`/img/${img}-1200.webp`}
              srcSet={`/img/${img}-800.webp 800w, /img/${img}-1200.webp 1200w`}
              sizes="(min-width: 1024px) 70vw, 100vw"
              alt={g.alts[index]}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </AnimatePresence>
          <p className="max-w-xl text-center text-sm text-cream/90">
            {g.alts[index]} <span className="tabular text-cream/70">· {index + 1} {g.of} {total}</span>
          </p>
        </div>
      )}
    </dialog>
  );
}

const BIG = 0; // foto que empieza a pantalla completa
const ease = (t) => t * t * (3 - 2 * t);

/**
 * Galería: empieza con una foto a pantalla completa que, al bajar, se encoge
 * hasta ocupar su sitio en el mosaico mientras aparecen las demás.
 */
export default function Gallery({ tx }) {
  const g = tx.gallery;
  const section = useRef(null);
  const grid = useRef(null);
  const big = useRef(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(null);
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  const [geo, setGeo] = useState({ s: 3, x: 0, y: 0, ox: 0, oy: 0 });
  const lastTrigger = useRef(null);
  const setIdx = useCallback((v) => {
    setIndex(v);
    if (v === null) requestAnimationFrame(() => lastTrigger.current?.focus({ preventScroll: true }));
  }, []);

  // Cuánto hay que ampliar y mover el mosaico para que la foto grande llene la pantalla
  useEffect(() => {
    const measure = () => {
      setWide(window.matchMedia('(min-width: 1024px)').matches);
      const b = big.current, r = grid.current;
      if (!b || !r) return;
      const cx = b.offsetLeft + b.offsetWidth / 2, cy = b.offsetTop + b.offsetHeight / 2;
      const W = document.documentElement.clientWidth, H = window.innerHeight;
      setGeo({ s: Math.max(W / b.offsetWidth, H / b.offsetHeight) * 1.04, x: W / 2 - (r.offsetLeft + cx), y: H / 2 - (r.offsetTop + cy), ox: cx, oy: cy });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [wide]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const p = useTransform(scrollYProgress, (v) => 1 - ease(Math.min(1, Math.max(0, (v - 0.12) / 0.7))));
  const scale = useTransform(p, (v) => 1 + (geo.s - 1) * v);
  const x = useTransform(p, (v) => geo.x * v);
  const y = useTransform(p, (v) => geo.y * v);
  const title = useTransform(p, [1, 0.8], [1, 0]);
  const radius = useTransform(p, (v) => 24 / (1 + (geo.s - 1) * v));

  const open = (i) => (e) => { lastTrigger.current = e.currentTarget; setIndex(i); };
  // Columnas del mosaico: [foto, altura relativa]
  const cols = wide
    ? [[[1, 1.1], [5, 0.9]], [[3, 0.8], [6, 1.2]], [[BIG, 2.6], [8, 1]], [[2, 1.2], [9, 0.8]], [[4, 0.9], [7, 1.1]]]
    : [[[1, 1.2], [3, 0.9], [6, 1]], [[2, 0.9], [BIG, 2], [8, 0.9]], [[5, 1], [4, 0.9], [7, 1.2]]];

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" ref={section} className="on-dark relative z-10 bg-ink text-cream" style={{ height: reduce ? undefined : '260svh' }}>
      <div className={`${reduce ? 'relative' : 'sticky top-0'} h-svh overflow-hidden`}>
        <m.div
          ref={grid}
          style={reduce ? undefined : { x, y, scale, transformOrigin: `${geo.ox}px ${geo.oy}px` }}
          className="absolute inset-x-2 bottom-[5.5rem] top-[5.5rem] flex gap-2 md:bottom-4 md:top-[6.5rem] lg:inset-x-4 lg:gap-4"
        >
          {cols.map((col, c) => (
            <div key={c} className={`flex min-w-0 flex-col gap-2 lg:gap-4 ${c === (wide ? 2 : 1) ? 'flex-[1.6]' : 'flex-1'}`}>
              {col.map(([i, h]) => (
                <m.div key={i} ref={i === BIG ? big : undefined} style={{ flex: `${h} 1 0`, borderRadius: reduce ? 24 : radius }} className="min-h-0 overflow-hidden">
                  <button type="button" onClick={open(i)} aria-label={`${g.zoom}: ${g.alts[i]}`} className="group relative block h-full w-full cursor-zoom-in">
                    <img
                      src={`/img/${images.gallery[i]}-800.webp`}
                      srcSet={`/img/${images.gallery[i]}-400.webp 400w, /img/${images.gallery[i]}-800.webp 800w, /img/${images.gallery[i]}-1200.webp 1200w`}
                      sizes={i === BIG ? '100vw' : '(min-width: 1024px) 18vw, 28vw'} alt="" loading="lazy" decoding="async" width="800" height="1000"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-110"
                    />
                  </button>
                </m.div>
              ))}
            </div>
          ))}
        </m.div>
        <m.div style={reduce ? undefined : { opacity: title }} className={`pointer-events-none flex flex-col items-center justify-center px-5 text-center ${reduce ? 'sr-only' : 'absolute inset-0 bg-ink/60'}`}>
          <p className="tracking-eyebrow text-xs font-medium uppercase text-cream">{g.eyebrow}</p>
          <h2 id="galeria-titulo" className="mt-4 max-w-5xl font-display text-6xl font-medium leading-[0.95] tracking-[-0.025em] sm:text-8xl lg:text-[8.5rem]">{g.title}</h2>
        </m.div>
      </div>
      <Lightbox g={g} index={index} setIndex={setIdx} />
    </section>
  );
}
