import { business, images, waLink } from '../content.js';
import { Eyebrow, Photo, Reveal, WhatsAppIcon } from './ui.jsx';
import { OpenBadge } from './Visit.jsx';

function Thumb({ img, alt, className = 'aspect-[4/5]' }) {
  return (
    <div className={`group overflow-hidden rounded-2xl ${className}`}>
      <Photo name={img} alt={alt} sizes="(min-width: 1024px) 14vw, 30vw" className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
    </div>
  );
}

/** La tienda: pastelería, panadería y cafetería, en segundo plano respecto al Sabe3. */
export default function Shop({ tx }) {
  const s = tx.shop;
  return (
    <section id="tienda" className="sheet bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-6xl">{s.title}</h2>
          <p className="mt-4 text-lg text-cocoa">{s.body}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal as="article" id="pasteleria" className="flex flex-col rounded-[2rem] bg-cream p-6 sm:p-8">
            <div className="grid grid-cols-3 gap-2">
              {images.pastry.map((img, i) => <Thumb key={img} img={img} alt={s.pastry.alts[i]} />)}
            </div>
            <h3 className="mt-6 font-display text-3xl font-medium">{s.pastry.title}</h3>
            <p className="mt-2 leading-relaxed text-cocoa">{s.pastry.text}</p>
            <dl className="mt-auto pt-6">
              {[[s.pastry.classic, business.prices.classic], [s.pastry.special, business.prices.special]].map(([label, price]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-t border-dashed border-line py-3">
                  <dt className="text-cocoa">{label}</dt>
                  <dd className="font-display text-2xl font-semibold tabular">{price} <span className="text-base font-normal text-cocoa">{s.pastry.perKg}</span></dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal as="article" id="panaderia" delay={0.06} className="flex flex-col rounded-[2rem] bg-cream p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-2">
              {images.bread.map((img, i) => <Thumb key={img} img={img} alt={s.bread.alts[i]} className={i === 0 ? 'arch aspect-[4/5]' : 'aspect-[4/5]'} />)}
            </div>
            <h3 className="mt-6 font-display text-3xl font-medium">{s.bread.title}</h3>
            <p className="mt-2 leading-relaxed text-cocoa">{s.bread.text}</p>
          </Reveal>

          <Reveal as="article" id="cafeteria" delay={0.12} className="on-dark flex flex-col rounded-[2rem] bg-ink p-6 text-cream sm:p-8">
            <p className="font-display text-[5.5rem] font-light leading-none text-peach tabular" dir="ltr" aria-hidden="true">7:00</p>
            <OpenBadge hours={business.hoursCafe} status={tx.visit.status} className="mt-4 self-start" />
            <h3 className="mt-4 font-display text-3xl font-medium">{s.cafe.title}</h3>
            <p className="mt-2 leading-relaxed text-cream/75">{s.cafe.text}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
              <a href={waLink(s.cafe.waText)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-peach">
                <WhatsAppIcon className="h-4 w-4" />
                {s.cafe.order}
              </a>
              <a href={business.instagramCafe.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-peach underline underline-offset-4">
                {s.cafe.insta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
