import { useRef, useState } from 'react';
import { video } from '../content.js';
import { useMusic } from '../music.jsx';
import { Reveal, Sprig } from './ui.jsx';

/** El vídeo completo del Sabe3. No se descarga hasta que alguien le da al play. */
export default function Film({ tx }) {
  const f = tx.film;
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const { playing: musicOn, toggle: toggleMusic } = useMusic();

  const play = () => {
    if (musicOn) toggleMusic(); // que no suenen la música y el vídeo a la vez
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <section id="video" className="on-dark sheet overflow-hidden bg-ink py-24 text-cream lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6 xl:col-span-5">
          <p className="tracking-eyebrow text-xs font-medium uppercase text-peach">{f.eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl font-medium leading-[0.98] tracking-[-0.025em] sm:text-6xl lg:text-7xl">{f.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/75">{f.text}</p>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
            {f.facts.map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-5xl font-light leading-none text-peach">{n}</dd>
                <dd className="mt-2 text-sm leading-snug text-cream/70">{label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="relative lg:col-span-6 xl:col-span-7" delay={0.1}>
          <Sprig className="pointer-events-none absolute -top-10 start-1/2 w-48 -translate-x-1/2 text-peach/25 rtl:translate-x-1/2" />
          <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[2.5rem] border border-cream/15 bg-espresso p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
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
              {!started && (
                <button type="button" onClick={play} className="group absolute inset-0 flex flex-col items-center justify-end gap-4 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 text-cream">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cream text-espresso shadow-xl transition-transform duration-300 motion-safe:group-hover:scale-105">
                    <svg viewBox="0 0 24 24" className="ms-1 h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </span>
                  <span className="font-medium">{f.play}</span>
                </button>
              )}
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-cream/60">{f.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
