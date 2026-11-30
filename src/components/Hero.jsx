import { business, images } from '../content.js';
import { Eyebrow, Icon, Photo, Sprig, Stars } from './ui.jsx';

export function Hero({ lang, tx }) {
  const h = tx.hero;
  const rating = lang === 'ar' ? business.rating.valueAr : business.rating.value;
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ramitas decorativas en melocotón, como el fondo de sus catálogos */}
      <Sprig className="pointer-events-none absolute -start-24 bottom-8 hidden w-64 -rotate-12 text-peach/70 lg:block" />
      <Sprig className="pointer-events-none absolute -end-16 bottom-10 w-56 rotate-[200deg] text-peach/60" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="relative lg:col-span-6 xl:col-span-6">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.02] text-espresso sm:text-6xl lg:text-[4.6rem]">
            {h.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cocoa">{h.lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#presupuesto"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 font-medium text-cream shadow-[0_10px_30px_-12px_rgb(46_29_20/0.6)] transition-colors hover:bg-terracotta"
            >
              {h.ctaQuote}
              <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" />
            </a>
            <a
              href="#catering"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/25 px-7 py-4 font-medium text-espresso transition-colors hover:border-espresso"
            >
              {h.ctaGallery}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-cocoa">
            <span className="flex items-center gap-2">
              <span className="font-display text-3xl font-semibold leading-none text-espresso">{rating}</span>
              <span className="flex flex-col">
                <Stars />
                <span>{business.rating.count} {h.reviews} {h.rating}</span>
              </span>
            </span>
            <span className="max-w-xs">{h.also}</span>
          </div>
        </div>

        {/* Composición de fotos con arco, guiño a la arquitectura marroquí */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
          <div className="relative ms-auto w-[82%] lg:w-[78%]">
            <div className="arch aspect-[4/5] overflow-hidden bg-paper ring-1 ring-line">
              <Photo name={images.hero} alt={tx.catering.kindAlts[2]} eager sizes="(min-width: 1024px) 36vw, 82vw" />
            </div>
            <div className="absolute -bottom-6 -start-[22%] w-[48%] rotate-[-4deg] overflow-hidden rounded-[1.25rem] border-[6px] border-cream shadow-xl sm:-start-[26%]">
              <div className="aspect-square">
                <Photo name={images.hero2} alt={tx.catering.alts[5]} sizes="(min-width: 1024px) 18vw, 40vw" width={800} height={800} />
              </div>
            </div>
            <div className="absolute -top-4 end-2 flex h-24 w-24 rotate-6 flex-col items-center justify-center rounded-full bg-peach text-center font-display leading-tight text-espresso shadow-md sm:h-28 sm:w-28">
              <span className="text-xs tracking-eyebrow uppercase">{tx.catering.eyebrow}</span>
              <Sprig className="mt-1 h-3 w-12 text-terracotta" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Facts({ tx }) {
  const items = tx.catering.kinds.map(([k]) => k);
  return (
    <div className="border-y border-line bg-paper">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-3 px-4 py-5 text-sm text-cocoa sm:px-6 lg:px-8">
        {items.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Icon name="check" className="h-4 w-4 text-terracotta" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
