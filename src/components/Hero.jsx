import { useEffect, useRef } from 'react';
import { business, video } from '../content.js';
import { Icon, Stars } from './ui.jsx';

const MOBILE = '(max-width: 767px)';

/**
 * Portada: un arco (como los paneles de su decoración) con el vídeo del salón,
 * que al bajar se abre hasta llenar la pantalla. El avance del scroll va en la
 * variable CSS --p (0 → 1) y toda la geometría está en index.css (.portal).
 */
export function Hero({ lang, tx }) {
  const h = tx.hero;
  const section = useRef(null);
  const vid = useRef(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = el.offsetHeight - window.innerHeight;
      const t = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (max * 0.8)));
      el.style.setProperty('--p', (t * t * (3 - 2 * t)).toFixed(4));
    };
    const on = () => { raf ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  // Con ratón: una luz enciende el mosaico alrededor del cursor y el conjunto se mueve un poco
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const st = section.current.style;
    st.setProperty('--mx', `${e.clientX}px`);
    st.setProperty('--my', `${e.clientY}px`);
    st.setProperty('--dx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    st.setProperty('--on', 1);
  };

  // El vídeo se descarga cuando la página ya ha cargado; antes se ve su primer fotograma
  useEffect(() => {
    const v = vid.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    const start = () => {
      timer = setTimeout(() => {
        v.src = window.matchMedia(MOBILE).matches ? video.tall : video.wide;
        v.play().then(() => { v.style.opacity = 1; }).catch(() => {});
      }, 1200);
    };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener('load', start); };
  }, []);

  const rating = lang === 'ar' ? business.rating.valueAr : business.rating.value;

  return (
    <section id="top" ref={section} onPointerMove={onMove} className="portal on-dark bg-ink text-cream">
      <div className="portal-stage">
        <div aria-hidden="true" className="portal-glow" />
        <div aria-hidden="true" className="zellige portal-tiles text-gold" />
        <div aria-hidden="true" className="portal-spot"><div className="zellige absolute inset-0 text-gold" /></div>
        {[1, 2, 3, 4].map((i) => <span key={i} aria-hidden="true" className="portal-ring" style={{ '--i': i }} />)}

        <div className="portal-window">
          <picture>
            <source media={MOBILE} srcSet={video.tallPoster} />
            <img src={video.widePoster} alt={h.videoLabel} width="1080" height="700" fetchpriority="high" className="portal-media" />
          </picture>
          <video ref={vid} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="portal-media opacity-0 transition-opacity duration-700" />
          <div aria-hidden="true" className="portal-shade" />
        </div>

        <p aria-hidden="true" dir="ltr" lang="es" className="portal-word font-display font-semibold">
          {'SABE3'.split('').map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}
        </p>

        <div className="portal-intro">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-5 text-center sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:text-start">
            <div className="max-w-xl">
              <p className="tracking-eyebrow text-[11px] font-medium uppercase text-gold sm:text-xs">{h.eyebrow}</p>
              <h1 className="mt-3 font-display text-[1.95rem] font-medium leading-[1.05] tracking-[-0.01em] sm:text-[2.6rem]">
                <span className="sr-only">{h.srTitle}. </span>{h.claim}
              </h1>
              <p className="portal-lead-static mt-3 text-cream/80">{h.lead}</p>
            </div>
            <div className="flex flex-col items-center gap-4 lg:items-end">
              <a href="#opiniones" className="hidden items-center gap-2 text-sm text-cream/80 hover:text-cream lg:flex">
                <Stars className="!text-gold" /><span className="font-medium text-cream">{rating}</span> · {business.rating.count} {h.reviews}
              </a>
              <div className="flex items-center gap-2">
                <a href="#presupuesto" className="btn-gold group hidden md:inline-flex">
                  {h.ctaQuote}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 motion-safe:group-hover:-rotate-45 rtl:-scale-x-100"><Icon name="arrow" className="h-4 w-4" /></span>
                </a>
                <a href="#video" className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-5 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-cream/20">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 rtl:-scale-x-100" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                  {h.ctaFilm}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="portal-outro">
          <p className="mx-auto max-w-5xl px-6 text-center font-display text-[1.9rem] font-medium leading-[1.15] tracking-[-0.01em] sm:text-5xl lg:text-6xl">{h.lead}</p>
        </div>
      </div>
    </section>
  );
}
