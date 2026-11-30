import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { business, images, waLink } from '../content.js';
import { Eyebrow, Icon, Photo, Reveal, Sprig, WhatsAppIcon } from './ui.jsx';

function Kinds({ tx }) {
  const c = tx.catering;
  return (
    <section id="catering" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">{c.title}</h2>
        </div>
        <p className="text-lg leading-relaxed text-cocoa lg:col-span-5">{c.body}</p>
      </Reveal>

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
        {c.kinds.map(([title, text], i) => (
          <Reveal as="li" key={title} delay={i * 0.06} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}>
            <a href="#presupuesto" className="group block rounded-[1.25rem]">
              <div
                className={`relative overflow-hidden bg-paper ring-1 ring-line transition duration-500 ease-out group-hover:shadow-[0_24px_40px_-22px_rgb(46_29_20/0.55)] motion-safe:group-hover:-translate-y-1.5 ${i % 2 === 0 ? 'arch' : 'rounded-[1.25rem]'}`}
              >
                <div className={i === 0 ? 'aspect-[16/10] lg:aspect-[3/4]' : 'aspect-[3/4]'}>
                  <Photo
                    name={images.kinds[i]}
                    alt={c.kindAlts[i]}
                    sizes="(min-width: 1024px) 19vw, (min-width: 640px) 45vw, 46vw"
                    className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.07]"
                  />
                </div>
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <h3 className="mt-4 inline-flex items-center gap-2 font-display text-2xl font-medium leading-tight transition-colors duration-300 group-hover:text-terracotta">
                {title}
                <Icon name="arrow" className="h-4 w-4 opacity-0 transition duration-300 group-hover:opacity-100 motion-safe:-translate-x-1 motion-safe:group-hover:translate-x-0 rtl:-scale-x-100" />
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-cocoa">{text}</p>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** Visor de fotos a pantalla completa (dialog nativo: Esc y foco atrapado de serie). */
function Lightbox({ tx, index, setIndex }) {
  const c = tx.catering;
  const ref = useRef(null);
  const touch = useRef(null);
  const total = images.catering.length;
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

  const img = open ? images.catering[index] : null;
  const closeOnBackdrop = (e) => { if (e.target === e.currentTarget) setIndex(null); };
  const roundBtn = 'z-10 flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-lg transition duration-300 hover:bg-cream';

  return (
    <dialog
      ref={ref}
      aria-label={c.galleryTitle}
      onClose={() => setIndex(null)}
      onClick={closeOnBackdrop}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-espresso/90 backdrop:backdrop-blur-sm"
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
          <button type="button" onClick={() => setIndex(null)} aria-label={c.close} className={`absolute end-4 top-4 ${roundBtn} motion-safe:hover:rotate-90`}>
            <Icon name="close" />
          </button>
          <button type="button" onClick={() => go(-1)} aria-label={c.prev} className={`absolute start-3 top-1/2 -translate-y-1/2 sm:start-6 ${roundBtn}`}>
            <Icon name="chevron" className="h-6 w-6 -scale-x-100 rtl:scale-x-100" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={c.next} className={`absolute end-3 top-1/2 -translate-y-1/2 sm:end-6 ${roundBtn}`}>
            <Icon name="chevron" className="h-6 w-6 rtl:-scale-x-100" />
          </button>
          <AnimatePresence mode="wait">
            <m.img
              key={img}
              src={`/img/${img}-1200.webp`}
              srcSet={`/img/${img}-800.webp 800w, /img/${img}-1200.webp 1200w`}
              sizes="(min-width: 1024px) 70vw, 100vw"
              alt={c.alts[index]}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </AnimatePresence>
          <p className="max-w-xl text-center text-sm text-cream/90">
            {c.alts[index]} <span className="tabular text-cream/70">· {index + 1} {c.of} {total}</span>
          </p>
        </div>
      )}
    </dialog>
  );
}

function Gallery({ tx }) {
  const c = tx.catering;
  const [index, setIndex] = useState(null);
  const lastTrigger = useRef(null);
  const setIdx = useCallback((v) => {
    setIndex(v);
    // Al cerrar, devolvemos el foco a la foto que se abrió
    if (v === null) requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  return (
    <section aria-labelledby="galeria-titulo" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-center gap-4">
          <Sprig className="h-4 w-16 text-terracotta" />
          <h2 id="galeria-titulo" className="font-display text-3xl font-medium sm:text-4xl">{c.galleryTitle}</h2>
        </Reveal>
        <div className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-4">
          {images.catering.map((img, i) => (
            <Reveal key={img} delay={(i % 4) * 0.05} className="mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={(e) => { lastTrigger.current = e.currentTarget; setIndex(i); }}
                aria-label={`${c.zoom}: ${c.alts[i]}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.25rem] ring-1 ring-line transition duration-500 ease-out hover:shadow-[0_24px_40px_-22px_rgb(46_29_20/0.6)] motion-safe:hover:-translate-y-1"
              >
                <div className={i % 3 === 0 ? 'aspect-[4/5]' : i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-square'}>
                  <Photo name={img} alt="" sizes="(min-width: 1024px) 23vw, 46vw" className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
                </div>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25">
                  <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-cream/95 text-espresso opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                    <Icon name="zoom" className="h-5 w-5" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox tx={tx} index={index} setIndex={setIdx} />
    </section>
  );
}

function formatDate(value, lang) {
  if (!value) return '';
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'ar' ? 'ar-MA' : `${lang}-ES`, { day: 'numeric', month: 'long', year: 'numeric' });
}

function QuoteForm({ lang, tx }) {
  const f = tx.catering.form;
  const id = useId();
  const [data, setData] = useState({ name: '', date: '', guests: '', type: '', message: '' });
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const text = f.build({ ...data, name: data.name.trim(), message: data.message.trim(), date: formatDate(data.date, lang) });
    window.open(waLink(text), '_blank', 'noopener');
  };

  const field = 'mt-1.5 block w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25';
  const label = 'text-sm font-medium text-espresso';

  return (
    <form id="presupuesto" onSubmit={onSubmit} className="scroll-mt-24 rounded-[1.75rem] bg-cream p-6 text-espresso shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:p-8">
      <h3 className="font-display text-3xl font-medium">{f.title}</h3>
      <p className="mt-2 text-cocoa">{f.intro}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-name`} className={label}>{f.name}</label>
          <input id={`${id}-name`} name="name" required autoComplete="name" value={data.name} onChange={set('name')} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-date`} className={label}>{f.date}</label>
          <input id={`${id}-date`} name="date" type="date" value={data.date} onChange={set('date')} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-guests`} className={label}>{f.guests}</label>
          <input id={`${id}-guests`} name="guests" type="number" inputMode="numeric" min="1" value={data.guests} onChange={set('guests')} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-type`} className={label}>{f.type}</label>
          <select id={`${id}-type`} name="type" value={data.type} onChange={set('type')} className={field}>
            <option value="">—</option>
            {f.types.map((tp) => <option key={tp} value={tp}>{tp}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-msg`} className={label}>{f.message}</label>
          <textarea id={`${id}-msg`} name="message" rows={3} placeholder={f.placeholder} value={data.message} onChange={set('message')} className={field} />
        </div>
      </div>

      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f6b47] px-6 py-4 font-medium text-white transition-colors hover:bg-[#17553a]">
        <WhatsAppIcon />
        {f.submit}
      </button>
      <p className="mt-3 text-center text-sm text-cocoa">
        {f.orCall}{' '}
        <a href={`tel:${business.phoneMain.tel}`} className="font-medium text-terracotta underline underline-offset-4" dir="ltr">{business.phoneMain.display}</a>
      </p>
      <p className="mt-4 border-t border-line pt-4 text-xs text-cocoa">
        {f.note}{' '}
        <a href="/privacidad" className="font-medium text-terracotta underline underline-offset-4">{f.privacyLink}</a>
      </p>
    </form>
  );
}

function Steps({ lang, tx }) {
  const c = tx.catering;
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-espresso py-20 text-cream lg:py-28">
      <Sprig className="pointer-events-none absolute -end-10 top-10 w-72 rotate-12 text-cream/10" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="tracking-eyebrow text-xs font-medium uppercase text-peach">{c.stepsEyebrow}</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{c.stepsTitle}</h2>
          </Reveal>
          <ol className="mt-10 space-y-8">
            {c.steps.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 0.08} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-peach/50 font-display text-2xl text-peach" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{title}</h3>
                  <p className="mt-1 leading-relaxed text-cream/80">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <a
            href={`tel:${business.phoneMain.tel}`}
            className="mt-10 inline-flex items-center gap-2 text-cream/90 underline-offset-4 hover:underline"
          >
            <Icon name="phone" className="h-4 w-4 text-peach" />
            <span dir="ltr" className="tabular">{business.phoneMain.display}</span>
          </a>
        </div>
        <Reveal className="lg:col-span-6">
          <QuoteForm lang={lang} tx={tx} />
        </Reveal>
      </div>
    </section>
  );
}

export default function Catering(props) {
  return (
    <>
      <Kinds {...props} />
      <Gallery {...props} />
      <Steps {...props} />
    </>
  );
}
