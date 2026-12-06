import { useEffect, useRef } from 'react';
import { business, video } from '../content.js';
import { useMusic, SpeakerIcon } from '../music.jsx';
import { Icon, Sprig, Stars } from './ui.jsx';

// Trazos de papel que barren la portada (como el fondo de sus catálogos)
const STROKES = Array.from({ length: 13 }, (_, i) => {
  const y = 6 + i * 7.5;
  const w = 1.2 + ((i * 37) % 27) / 10;
  const o = 0.35 + ((i * 53) % 40) / 100;
  return { d: `M-5 ${y + 18} C 25 ${y + 4}, 45 ${y + 30}, 70 ${y + 8} S 100 ${y - 10}, 110 ${y - 4}`, w, o };
});

const EASE = ['cubic-bezier(.5,0,.3,1)', 'cubic-bezier(.45,0,.3,1)', 'cubic-bezier(.4,0,.2,1)'];

/**
 * Animación de apertura: una línea fina entre «SA» y «BE3» se abre en una rendija,
 * un círculo y por fin una píldora con el vídeo del salón. Estado final visible
 * por defecto (si el JS falla o se pide reducir movimiento, se ve todo).
 */
function useReveal(refs) {
  useEffect(() => {
    const { pill, hairline, bg, footer, eyebrow, left, right } = refs;
    if (!pill.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const animations = [];
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      const mobile = window.matchMedia('(max-width: 720px)').matches;
      const fs = parseFloat(getComputedStyle(left.current).fontSize);
      const T = { duration: 2100, fill: 'backwards' };
      const add = (el, keyframes, opts = {}) => el && animations.push(el.animate(keyframes, { ...T, ...opts }));

      // La píldora mantiene su tamaño final (sin saltos de diseño): se abre con un recorte
      // y las dos mitades de la palabra se desplazan con transform para «abrirle paso».
      const box = pill.current.getBoundingClientRect();
      const stages = [0, 0.14, 0.3, 0.58, 1];
      const ease = [EASE[0], EASE[0], EASE[1], EASE[2], undefined];
      if (mobile) {
        const H = box.height;
        const hs = [1.5, 1.5, H * 0.1, H * 0.55, H];
        const sides = ['50%', '0px', '0px', '0px', '0px'];
        add(pill.current, hs.map((h, i) => ({ clipPath: `inset(${(H - h) / 2}px ${sides[i]} round 999px)`, offset: stages[i], easing: ease[i] })));
        add(left.current, hs.map((h, i) => ({ transform: `translateY(${(H - h) / 2}px)`, offset: stages[i], easing: ease[i] })));
        add(right.current, hs.map((h, i) => ({ transform: `translateY(${-(H - h) / 2}px)`, offset: stages[i], easing: ease[i] })));
      } else {
        const W = box.width;
        const H = box.height;
        const ws = [fs * 0.012, fs * 0.012, fs * 0.16, fs * 1.81, W];
        const tops = [H / 2, 0, 0, 0, 0];
        add(pill.current, ws.map((w, i) => ({ clipPath: `inset(${tops[i]}px ${(W - w) / 2}px round 999px)`, offset: stages[i], easing: ease[i] })));
        add(left.current, ws.map((w, i) => ({ transform: `translateX(${(W - w) / 2}px)`, offset: stages[i], easing: ease[i] })));
        add(right.current, ws.map((w, i) => ({ transform: `translateX(${-(W - w) / 2}px)`, offset: stages[i], easing: ease[i] })));
      }
      add(hairline.current, [{ opacity: 1, offset: 0 }, { opacity: 1, offset: 0.14 }, { opacity: 0, offset: 0.3 }, { opacity: 0, offset: 1 }], { fill: 'both' });
      add(bg.current, [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1, offset: 0.78 }, { opacity: 1, offset: 1 }]);
      add(eyebrow.current, [{ opacity: 0, transform: 'translateY(-12px)', offset: 0 }, { opacity: 0, transform: 'translateY(-12px)', offset: 0.5 }, { opacity: 1, transform: 'none', offset: 0.86 }, { opacity: 1, transform: 'none', offset: 1 }]);
      // El titular y los botones suben a su sitio, visibles desde el principio (no retrasan el LCP)
      add(footer.current, [{ transform: 'translateY(28px)', offset: 0 }, { transform: 'translateY(28px)', offset: 0.4 }, { transform: 'none', offset: 0.85, easing: 'cubic-bezier(.2,.8,.2,1)' }, { transform: 'none', offset: 1 }]);
    };

    // Empieza en cuanto están las fuentes (máximo 600 ms de espera)
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 600))]).then(run);
    const onResize = () => animations.forEach((a) => a.finish());
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
      animations.forEach((a) => a.cancel());
    };
  }, [refs]);
}

export function Hero({ lang, tx }) {
  const h = tx.hero;
  const { available, playing, toggle } = useMusic();
  const refs = useRef({ pill: { current: null }, hairline: { current: null }, bg: { current: null }, footer: { current: null }, eyebrow: { current: null }, left: { current: null }, right: { current: null } }).current;
  const set = (k) => (el) => { refs[k].current = el; };
  const videoRef = useRef(null);
  useReveal(refs);

  // El vídeo se descarga cuando la página ya ha cargado (antes se ve su fotograma fijo),
  // para no competir con lo importante. Con «reducir movimiento» no se reproduce.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    const start = () => { timer = setTimeout(() => { v.src = video.loop; v.play().catch(() => {}); }, 1200); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener('load', start); };
  }, []);

  const rating = lang === 'ar' ? business.rating.valueAr : business.rating.value;

  return (
    <section id="top" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-paper lg:min-h-[calc(100svh-5rem)]">
      {/* Fondo de papel con trazos melocotón */}
      <div ref={set('bg')} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          {STROKES.map((s, i) => (
            <path key={i} d={s.d} fill="none" stroke="#fbf6ef" strokeWidth={s.w} strokeOpacity={s.o} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <Sprig className="absolute -start-10 bottom-[18%] w-56 -rotate-12 text-peach/70" />
        <Sprig className="absolute -end-12 top-[12%] w-60 rotate-[200deg] text-peach/60" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-20 pt-6 sm:px-8 lg:pb-20">
        <div ref={set('eyebrow')} className="flex items-center justify-between gap-4">
          <p className="tracking-eyebrow text-[11px] font-medium uppercase text-terracotta sm:text-xs">{h.eyebrow}</p>
          <a href="#opiniones" className="hidden items-center gap-2 text-sm text-cocoa transition-colors hover:text-espresso sm:flex">
            <Stars className="[&_svg]:h-3.5 [&_svg]:w-3.5" />
            <span className="font-medium text-espresso">{rating}</span>
            <span>· {business.rating.count} {h.reviews}</span>
          </a>
        </div>

        {/* La palabra con la píldora de vídeo */}
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="hero-word font-display font-semibold text-espresso" dir="ltr" lang="es">
            <div className="hero-row">
              <span ref={set('left')} className="hero-half" aria-hidden="true">SA</span>
              <span ref={set('pill')} className="hero-pill shadow-[0_30px_60px_-30px_rgb(28_18_12/0.55)]">
                <video
                  ref={videoRef}
                  poster={video.loopPoster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={h.videoLabel}
                />
                <span ref={set('hairline')} className="hero-hairline" />
                <Sprig className="pointer-events-none absolute start-[5%] top-1/2 h-[0.09em] w-[0.36em] -translate-y-1/2 text-white/85" />
                {available && (
                  <button
                    type="button"
                    onClick={toggle}
                    aria-pressed={playing}
                    aria-label={playing ? tx.music.off : tx.music.on}
                    className="absolute end-[4%] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 text-white/90 backdrop-blur-sm transition hover:bg-black/35"
                  >
                    <SpeakerIcon on={playing} className="h-5 w-5" />
                  </button>
                )}
              </span>
              <span ref={set('right')} className="hero-half" aria-hidden="true">BE3</span>
            </div>
          </div>
        </div>

        {/* Pie de la portada */}
        <div ref={set('footer')} className="grid gap-6 lg:grid-cols-[minmax(0,30rem)_1fr_auto] lg:items-end lg:gap-10">
          <div>
            <h1 className="font-display text-[1.9rem] font-medium leading-[1.05] tracking-[-0.01em] text-espresso sm:text-[2.4rem]">
              <span className="sr-only">{h.srTitle}. </span>
              {h.claim}
            </h1>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-cocoa">{h.lead}</p>
          </div>
          <span className="hidden h-px origin-center bg-espresso/25 lg:mb-6 lg:block" aria-hidden="true" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#presupuesto"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-espresso py-2 pe-2 ps-6 font-medium text-cream transition-colors duration-300 hover:bg-terracotta"
            >
              {h.ctaQuote}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso transition-transform duration-300 motion-safe:group-hover:-rotate-45 rtl:-scale-x-100">
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </a>
            <a href="#video" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium text-espresso underline-offset-4 hover:underline">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/25">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 rtl:-scale-x-100" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
              {h.ctaFilm}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
