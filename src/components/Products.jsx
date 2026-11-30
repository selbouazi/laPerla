import { business, images } from '../content.js';
import { Eyebrow, Photo, Reveal } from './ui.jsx';

function Price({ value, label, unit }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-line py-3">
      <span className="text-cocoa">{label}</span>
      <span className="font-display text-2xl font-semibold text-espresso tabular">
        {value} <span className="text-base font-normal text-cocoa">{unit}</span>
      </span>
    </div>
  );
}

export function Pastry({ tx }) {
  const p = tx.pastry;
  return (
    <section id="pasteleria" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal className="max-w-2xl">
        <Eyebrow>{tx.shop.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{tx.shop.title}</h2>
        <p className="mt-4 text-lg text-cocoa">{tx.shop.body}</p>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <h3 className="font-display text-3xl font-medium">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-cocoa">{p.body}</p>
          <div className="mt-6">
            <Price value={business.prices.classic} label={p.classic} unit={p.perKg} />
            <Price value={business.prices.special} label={p.special} unit={p.perKg} />
          </div>
        </Reveal>
        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
          {[...images.classic.slice(0, 2), ...images.special, ...images.classic.slice(2)].slice(0, 6).map((img, i) => {
            const special = images.special.includes(img);
            const alt = special ? p.specialAlts[images.special.indexOf(img)] : p.alts[images.classic.indexOf(img)];
            return (
              <Reveal key={img} delay={(i % 3) * 0.05} className="group relative overflow-hidden rounded-2xl ring-1 ring-line transition duration-500 hover:shadow-[0_18px_34px_-20px_rgb(46_29_20/0.55)]">
                <div className="aspect-[4/5]">
                  <Photo name={img} alt={alt} sizes="(min-width: 1024px) 18vw, 31vw" className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
                </div>
                <span className="absolute bottom-2 start-2 rounded-full bg-cream/90 px-2.5 py-1 text-xs font-medium text-espresso tabular">
                  {special ? business.prices.special : business.prices.classic} {p.perKg}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Bread({ tx }) {
  const b = tx.bread;
  return (
    <section id="panaderia" aria-labelledby="pan-titulo" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="grid items-center gap-10 rounded-[2rem] bg-paper p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:order-2 lg:col-span-7">
          {images.bread.map((img, i) => (
            <Reveal key={img} delay={i * 0.05} className={`group overflow-hidden ring-1 ring-line ${i === 1 ? 'arch' : 'rounded-2xl'}`}>
              <div className="aspect-[3/4]">
                <Photo name={img} alt={b.alts[i]} sizes="(min-width: 1024px) 18vw, 31vw" className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:order-1 lg:col-span-5">
          <h3 id="pan-titulo" className="font-display text-3xl font-medium">{b.title}</h3>
          <p className="mt-3 leading-relaxed text-cocoa">{b.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
