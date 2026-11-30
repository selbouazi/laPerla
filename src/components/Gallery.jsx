import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { images } from '../content.js';
import { Eyebrow, Icon, Photo, Reveal } from './ui.jsx';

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

function Tile({ img, alt, zoom, onOpen, ratio }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${zoom}: ${alt}`}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] transition duration-500 ease-out hover:shadow-[0_28px_50px_-24px_rgb(28_18_12/0.6)]"
    >
      <div className={ratio}>
        <Photo name={img} alt="" sizes="(min-width: 1024px) 30vw, 46vw" className="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-110" />
      </div>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25">
        <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-cream/95 text-espresso opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
          <Icon name="zoom" className="h-5 w-5" />
        </span>
      </span>
    </button>
  );
}

const RATIOS = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]'];

/** Galería en tres columnas que se desplazan a distinta velocidad (profundidad al hacer scroll). */
export default function Gallery({ tx }) {
  const g = tx.gallery;
  const section = useRef(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(null);
  const lastTrigger = useRef(null);
  const setIdx = useCallback((v) => {
    setIndex(v);
    if (v === null) requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const y0 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y1 = useTransform(scrollYProgress, [0, 1], [-50, 110]);
  const y2 = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const ys = [y0, y1, y2];

  const tiles = images.gallery.map((img, i) => ({ img, i }));
  const cols = [0, 1, 2].map((c) => tiles.filter((t) => t.i % 3 === c));
  const open = (i) => (e) => { lastTrigger.current = e.currentTarget; setIndex(i); };

  return (
    <section aria-labelledby="galeria-titulo" ref={section} className="sheet overflow-hidden bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>{g.eyebrow}</Eyebrow>
          <h2 id="galeria-titulo" className="mt-4 font-display text-4xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-6xl">{g.title}</h2>
        </Reveal>

        {/* Escritorio: tres columnas con parallax */}
        <div className="mt-14 hidden grid-cols-3 gap-6 lg:grid">
          {cols.map((col, c) => (
            <m.div key={c} style={reduce ? undefined : { y: ys[c] }} className={`flex flex-col gap-6 ${c === 1 ? 'pt-16' : ''}`}>
              {col.map(({ img, i }) => (
                <Tile key={img} img={img} alt={g.alts[i]} zoom={g.zoom} onOpen={open(i)} ratio={RATIOS[i % RATIOS.length]} />
              ))}
            </m.div>
          ))}
        </div>

        {/* Móvil y tableta: dos columnas */}
        <div className="mt-10 columns-2 gap-4 lg:hidden">
          {tiles.map(({ img, i }) => (
            <Reveal key={img} delay={(i % 2) * 0.05} className="mb-4 break-inside-avoid">
              <Tile img={img} alt={g.alts[i]} zoom={g.zoom} onOpen={open(i)} ratio={RATIOS[i % RATIOS.length]} />
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox g={g} index={index} setIndex={setIdx} />
    </section>
  );
}
