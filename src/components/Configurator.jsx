import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { useSelection } from '../selection.jsx';
import { Eyebrow, Icon, Photo, Reveal } from './ui.jsx';

/** Distancia con signo de j a i en un anillo de n elementos (-n/2 … n/2). */
function ringOffset(j, i, n) {
  let d = (j - i + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

const glass = 'border border-white/20 bg-white/10 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.7)] backdrop-blur-md';

/**
 * «Monta tu Sabe3» (adaptación de la plantilla Virtual Fitting de MotionSites):
 * pestañas por categoría, carrusel 3D de tarjetas de cristal alrededor de la foto
 * central y una barra para añadir cada opción al presupuesto.
 */
export default function Configurator({ lang, tx }) {
  const mt = tx.monta;
  const wide = useWide();
  const rtl = lang === 'ar';
  const dir = rtl ? -1 : 1;
  const { toggle, has, picks } = useSelection();
  const [cat, setCat] = useState(0);
  const [idx, setIdx] = useState(0);
  const drag = useRef(null);

  const [, , items] = mt.categories[cat];
  const n = items.length;
  const current = items[idx % n];
  const [curId, curName, curText] = current;
  const go = (d) => setIdx((i) => (i + d + n) % n);
  const selectCat = (c) => { setCat(c); setIdx(0); };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(dir); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-dir); }
  };
  const onPointerDown = (e) => { drag.current = e.clientX; };
  const onPointerUp = (e) => {
    if (drag.current === null) return;
    const dx = e.clientX - drag.current;
    drag.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? dir : -dir);
  };

  // Posición de cada tarjeta en el arco, según lo lejos que esté de la del centro
  const place = (d) => {
    const a = Math.abs(d);
    const s = Math.sign(d) * dir;
    if (a === 0) return null;
    if (!wide && a > 1) return { x: s * 120, rotateY: -s * 40, scale: 0.6, opacity: 0, zIndex: 0 };
    const x = wide ? (a === 1 ? 300 : 510) : 150;
    return {
      x: s * x,
      rotateY: -s * (a === 1 ? 22 : 34),
      scale: a === 1 ? 0.92 : 0.78,
      opacity: a <= 2 ? 1 : 0,
      zIndex: 20 - a,
    };
  };

  const picked = has(curId);

  return (
    <section id="preparamos" className="on-dark sheet relative overflow-hidden bg-ink pb-28 pt-20 text-cream lg:pb-36 lg:pt-28">
      {/* Ambiente: la foto elegida, desenfocada, tiñe toda la sección */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence initial={false}>
          <m.img key={curId} src={`/img/${curId}-400.webp`} alt="" loading="lazy"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
            className="absolute inset-0 h-full w-full scale-125 object-cover blur-[60px] saturate-200" />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/50 to-ink/85" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="!text-gold">{mt.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-6xl">{mt.title}</h2>
          <p className="mt-4 text-cream/85">{mt.body}</p>
        </Reveal>

        {/* Pestañas */}
        <div role="group" aria-label={mt.tabsLabel} className="mt-10 flex justify-start overflow-x-auto pb-2 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
          <div className={`flex shrink-0 gap-1 rounded-full p-1 ${glass}`}>
            {mt.categories.map(([key, label], c) => (
              <button
                key={key}
                type="button"
                aria-pressed={c === cat}
                onClick={() => selectCat(c)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  c === cat ? 'bg-gold text-ink' : 'text-cream hover:bg-white/15'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Escenario */}
        <div
          role="group"
          aria-roledescription="carrusel"
          aria-label={`${mt.categories[cat][1]} · ${mt.hint}`}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { drag.current = null; }}
          className="relative mt-6 flex h-[460px] touch-pan-y select-none items-center justify-center rounded-[2rem] focus-visible:outline-offset-8 md:h-[580px]"
          style={{ perspective: '1400px' }}
        >
          {/* Palabra fantasma detrás */}
          <span aria-hidden="true" dir="ltr" lang="es" className="pointer-events-none absolute inset-x-0 top-[6%] text-center font-display text-[30vw] font-semibold leading-none tracking-[-0.04em] text-cream/[0.13] md:top-[4%] md:text-[13rem] lg:text-[17rem]">
            SABE3
          </span>

          {/* Tarjetas de cristal alrededor */}
          {items.map(([id, name], j) => {
            const d = ringOffset(j, idx % n, n);
            const pos = place(d);
            if (!pos) return null;
            const hiddenCard = pos.opacity === 0;
            return (
              <m.button
                key={`${cat}-${id}`}
                type="button"
                tabIndex={hiddenCard ? -1 : 0}
                aria-hidden={hiddenCard || undefined}
                aria-label={`${mt.choose}: ${name}`}
                onClick={() => setIdx(j)}
                initial={false}
                animate={{ x: pos.x, rotateY: pos.rotateY, scale: pos.scale, opacity: pos.opacity }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                style={{ zIndex: pos.zIndex, pointerEvents: hiddenCard ? 'none' : 'auto' }}
                className={`group absolute w-[120px] rounded-[1.4rem] p-2 text-start md:w-[190px] ${glass}`}
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[1rem]">
                  <Photo name={id} alt="" sizes="190px" width={400} height={500} className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-cream/95 text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                      {mt.choose}
                    </span>
                  </span>
                </span>
                <span className="mt-2 block truncate px-1 font-display text-base font-medium leading-tight md:text-lg">{name}</span>
              </m.button>
            );
          })}

          {/* Foto central */}
          <div className="relative z-30 aspect-[3/4] w-[58vw] max-w-[340px] md:w-[300px] lg:w-[340px]">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div
                key={`${cat}-${curId}`}
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="arch absolute inset-0 overflow-hidden shadow-[0_40px_70px_-30px_rgb(28_18_12/0.6)] ring-1 ring-gold/70 ring-offset-8 ring-offset-transparent"
              >
                <Photo name={curId} alt={`${curName}: ${curText}`} sizes="(min-width: 1024px) 340px, 58vw" width={800} height={1067} />
              </m.div>
            </AnimatePresence>
          </div>

          {/* Flechas */}
          <button type="button" onClick={() => go(-dir)} aria-label={mt.prev}
            className={`absolute start-0 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-white/25 md:start-4 ${glass}`}>
            <Icon name="chevron" className="h-5 w-5 -scale-x-100 rtl:scale-x-100" />
          </button>
          <button type="button" onClick={() => go(dir)} aria-label={mt.next}
            className={`absolute end-0 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-white/25 md:end-4 ${glass}`}>
            <Icon name="chevron" className="h-5 w-5 rtl:-scale-x-100" />
          </button>

          {/* Puntos de posición */}
          <div aria-hidden="true" className="absolute bottom-2 left-1/2 z-40 flex -translate-x-1/2 gap-1.5">
            {items.map(([id], j) => (
              <span key={id} className={`h-1.5 rounded-full transition-all duration-300 ${j === idx % n ? 'w-5 bg-gold' : 'w-1.5 bg-cream/35'}`} />
            ))}
          </div>
        </div>

        <p aria-live="polite" className="sr-only">{curName}</p>

        {/* Barra de cristal: la opción del centro y la selección */}
        <div className={`relative z-40 mx-auto mt-6 flex max-w-3xl flex-col gap-4 rounded-[1.75rem] p-3 sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pe-2 sm:ps-2 ${glass}`}>
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70">
              <Photo name={curId} alt="" sizes="56px" width={400} height={400} />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-xl font-medium leading-tight">{curName}</span>
              <span className="block truncate text-sm text-cream/85">{curText}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => toggle(curId)}
            aria-pressed={picked}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition duration-300 active:scale-[0.97] ${
              picked ? 'bg-[#e3efe6] text-[#1f5a3b] ring-1 ring-[#1f5a3b]/25' : 'bg-gold text-ink hover:bg-cream'
            }`}
          >
            {picked ? <Icon name="check" className="h-4 w-4" /> : <span aria-hidden="true" className="text-base leading-none">+</span>}
            {picked ? mt.added : mt.add}
          </button>
        </div>

        <AnimatePresence>
          {picks.length > 0 && (
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-4 flex justify-center"
            >
              <a href="#presupuesto" className="group inline-flex items-center gap-3 rounded-full py-2 pe-2 ps-5 text-sm font-medium text-cream underline-offset-4 hover:underline">
                {mt.selection}
                <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-terracotta px-2 text-xs font-semibold text-cream tabular">{picks.length}</span>
                · {mt.cta}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
