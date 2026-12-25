import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { video } from '../content.js';
import { useMusic } from '../music.jsx';
import { Reveal } from './ui.jsx';

/** El vídeo completo del Sabe3. No se descarga hasta que alguien le da al play. */
export default function Film({ tx }) {
  const f = tx.film;
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const frame = useRef(null);
  const [near, setNear] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [-9, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);

  // La vista previa (sin sonido) solo se descarga al acercarse
  useEffect(() => {
    if (reduce || !frame.current) return undefined;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '200px' });
    io.observe(frame.current);
    return () => io.disconnect();
  }, [reduce]);
  const { playing: musicOn, toggle: toggleMusic } = useMusic();

  const play = () => {
    if (musicOn) toggleMusic(); // que no suenen la música y el vídeo a la vez
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <section id="video" className="on-dark sheet overflow-hidden relative bg-ink py-28 text-cream lg:py-40">
      <img src={video.filmPoster} alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-45 blur-[70px]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 to-ink/50 rtl:bg-gradient-to-l" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6 xl:col-span-5">
          <p className="tracking-eyebrow text-xs font-medium uppercase text-gold">{f.eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl font-medium leading-[0.98] tracking-[-0.025em] sm:text-7xl lg:text-[6rem]">{f.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/90">{f.text}</p>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
            {f.facts.map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-6xl font-light leading-none text-gold">{n}</dd>
                <dd className="mt-2 text-sm leading-snug text-cream/90">{label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="relative lg:col-span-6 xl:col-span-7" delay={0.1}>
          <div ref={frame} style={{ perspective: 1300 }}>
          <m.div style={reduce || started ? undefined : { rotateX, rotateZ, scale }} className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[2.5rem] border border-cream/15 bg-espresso p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-black">
              <video
                ref={ref}
                className="absolute inset-0 h-full w-full object-cover"
                preload="none"
                playsInline
                controls={started}
                aria-label={f.label}
              >
                {started && <source src={video.film} type="video/mp4" />}
              </video>
              {!started && (
                <img src={video.filmPoster} alt="" loading="lazy" decoding="async" width="600" height="1066" className="absolute inset-0 h-full w-full object-cover" />
              )}
              {!started && near && (
                <video src={video.preview} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover" />
              )}
              {!started && (
                <button type="button" onClick={play} className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-cream">
                  <span className="play-ring relative flex h-24 w-24 items-center justify-center rounded-full bg-gold text-ink shadow-xl transition-transform duration-300 motion-safe:group-hover:scale-105">
                    <svg viewBox="0 0 24 24" className="ms-1 h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </span>
                  <span className="font-medium">{f.play}</span>
                </button>
              )}
            </div>
          </m.div>
          </div>
          <p className="mt-4 text-center text-sm text-cream/85">{f.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
