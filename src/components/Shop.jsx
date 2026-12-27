import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { business, images, waLink } from '../content.js';
import { Eyebrow, Reveal, WhatsAppIcon } from './ui.jsx';
import { OpenBadge } from './Visit.jsx';

/** Vitrina a todo el ancho: dos filas de pastas que se cruzan al hacer scroll. */
function Wall({ alt }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = useTransform(scrollYProgress, [0, 1], ['2%', '-28%']);
  const b = useTransform(scrollYProgress, [0, 1], ['-28%', '2%']);
  const rows = [images.wall.slice(0, 7), images.wall.slice(7)];
  return (
    <div ref={ref} role="img" aria-label={alt} dir="ltr" className="mt-14 space-y-4 overflow-hidden py-2 lg:space-y-6">
      {rows.map((row, r) => (
        <m.div key={r} style={reduce ? undefined : { x: r ? b : a }} className="flex w-max items-center gap-4 lg:gap-6">
          {[...row, ...row].map((img, i) => (
            <img key={i} src={`/img/${img}.webp`} alt="" width="420" height="525" loading="lazy" decoding="async"
              className={`w-40 shrink-0 object-cover lg:w-64 ${(i + r) % 2 ? 'aspect-square rounded-full' : 'arch aspect-[4/5]'}`} />
          ))}
        </m.div>
      ))}
    </div>
  );
}

/** La tienda: pastelería, panadería y cafetería. */
export default function Shop({ tx }) {
  const s = tx.shop;
  const prices = [[s.pastry.classic, business.prices.classic], [s.pastry.special, business.prices.special]];
  return (
    <section id="tienda" className="sheet overflow-hidden bg-paper py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-5xl font-medium leading-[0.98] tracking-[-0.025em] sm:text-7xl lg:text-[6rem]">{s.title}</h2>
          <p className="mt-5 text-lg text-cocoa">{s.body}</p>
        </Reveal>
      </div>

      <Wall alt={s.pastry.title} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="pasteleria" className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <h3 className="font-display text-4xl font-medium leading-tight sm:text-5xl">{s.pastry.title}</h3>
            <p className="mt-3 max-w-lg text-lg leading-relaxed text-cocoa">{s.pastry.text}</p>
          </Reveal>
          <dl className="grid grid-cols-2 gap-4">
            {prices.map(([label, price], i) => (
              <Reveal key={label} delay={i * 0.08} className={`flex flex-col-reverse justify-end rounded-[2rem] p-6 sm:p-8 ${i ? 'bg-[#87391b] text-cream' : 'bg-gold text-ink'}`}>
                <dt className="mt-2 font-medium">{label}</dt>
                <dd className="font-display text-7xl font-semibold leading-none sm:text-8xl">{price}<span className="ms-1 font-sans text-lg font-medium">{s.pastry.perKg}</span></dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal as="article" id="panaderia" className="on-dark relative flex min-h-[26rem] flex-col overflow-hidden rounded-[2.5rem] bg-[#7a4a0e] p-7 text-cream sm:p-10">
            <div aria-hidden="true" className="zellige absolute inset-0 text-cream/[0.1]" />
            <p className="relative font-display text-[8rem] font-medium leading-[0.8] text-gold sm:text-[10rem]" dir="ltr" aria-hidden="true">8:00</p>
            <OpenBadge hours={business.hoursBakery} status={tx.visit.status} className="relative mt-6 self-start" />
            <h3 className="relative mt-4 font-display text-4xl font-medium">{s.bread.title}</h3>
            <p className="relative mt-2 max-w-md leading-relaxed text-cream">{s.bread.text}</p>
          </Reveal>

          <Reveal as="article" id="cafeteria" delay={0.08} className="on-dark relative flex min-h-[26rem] flex-col overflow-hidden rounded-[2.5rem] bg-[#22305f] p-7 text-cream sm:p-10">
            <div aria-hidden="true" className="zellige absolute inset-0 text-cream/[0.1]" />
            <p className="relative font-display text-[8rem] font-medium leading-[0.8] text-gold sm:text-[10rem]" dir="ltr" aria-hidden="true">7:00</p>
            <OpenBadge hours={business.hoursCafe} status={tx.visit.status} className="relative mt-6 self-start" />
            <h3 className="relative mt-4 font-display text-4xl font-medium">{s.cafe.title}</h3>
            <p className="relative mt-2 max-w-md leading-relaxed text-cream/90">{s.cafe.text}</p>
            <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
              <a href={waLink(s.cafe.waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-gold">
                <WhatsAppIcon className="h-4 w-4" />{s.cafe.order}
              </a>
              <a href={business.instagramCafe.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gold underline underline-offset-4">{s.cafe.insta}</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
