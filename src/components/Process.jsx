import { useEffect, useId, useRef, useState } from 'react';
import { m, useScroll } from 'motion/react';
import { business, waLink } from '../content.js';
import { Icon, Reveal, WhatsAppIcon } from './ui.jsx';
import { formatDate } from '../dates.js';
import { pickNames, useSelection } from '../selection.jsx';

function QuoteForm({ lang, tx }) {
  const f = tx.process.form;
  const id = useId();
  const [data, setData] = useState({ name: '', date: '', guests: '', message: '' });
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const { picks, remove, day } = useSelection();
  useEffect(() => { if (day) setData((d) => ({ ...d, date: day })); }, [day]);
  const names = pickNames(tx);
  const chosen = picks.filter((id) => names[id]);

  const onSubmit = (e) => {
    e.preventDefault();
    // Lo elegido en «Monta tu Sabe3» va delante de lo que escriba la persona
    const intro = chosen.length ? `${f.picksIntro} ${chosen.map((id) => names[id]).join(', ')}.` : '';
    const message = [intro, data.message.trim()].filter(Boolean).join(' ');
    const text = f.build({ ...data, name: data.name.trim(), message, date: formatDate(data.date, lang) });
    window.open(waLink(text), '_blank', 'noopener');
  };

  const field = 'mt-1.5 block w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25';
  const label = 'text-sm font-medium text-espresso';

  return (
    <form id="presupuesto" onSubmit={onSubmit} className="scroll-mt-24 rounded-[2rem] bg-cream p-6 text-espresso shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:p-9">
      <h3 className="font-display text-4xl font-medium tracking-[-0.01em]">{f.title}</h3>
      <p className="mt-2 text-cocoa">{f.intro}</p>

      {chosen.length > 0 && (
        <div className="mt-6 rounded-2xl bg-paper p-4">
          <p className="text-sm font-medium text-espresso">{f.picksTitle}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {chosen.map((id) => (
              <li key={id} className="inline-flex items-center gap-1 rounded-full bg-cream py-1 pe-1 ps-3 text-sm text-espresso ring-1 ring-line">
                {names[id]}
                <button type="button" onClick={() => remove(id)} aria-label={`${f.remove}: ${names[id]}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa transition hover:bg-paper hover:text-terracotta">
                  <Icon name="close" className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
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
          <label htmlFor={`${id}-msg`} className={label}>{f.message}</label>
          <textarea id={`${id}-msg`} name="message" rows={3} placeholder={f.placeholder} value={data.message} onChange={set('message')} className={field} />
        </div>
      </div>

      <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f6b47] px-6 py-4 font-medium text-white transition duration-300 hover:bg-[#17553a] active:scale-[0.98]">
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

/** Cómo funciona + formulario de presupuesto (WhatsApp). */
export default function Process({ lang, tx }) {
  const p = tx.process;
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.75', 'end 0.55'] });
  return (
    <section id="como-funciona" className="on-dark sheet relative overflow-hidden bg-espresso py-24 text-cream lg:py-32">
      <img src="/img/ev-salon-1200.webp" alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/75 to-espresso" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="tracking-eyebrow text-xs font-medium uppercase text-peach">{p.eyebrow}</p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1] tracking-[-0.02em] sm:text-6xl lg:text-7xl">{p.title}</h2>
          </Reveal>
          <ol ref={list} className="relative mt-12 ps-10 sm:ps-14">
            {/* Línea que se va llenando al bajar */}
            <li aria-hidden="true" className="absolute inset-y-4 start-2 w-0.5 list-none rounded-full bg-cream/20 sm:start-4">
              <m.span style={{ scaleY: scrollYProgress }} className="block h-full w-full origin-top rounded-full bg-gold shadow-[0_0_18px_rgb(227_184_115/0.8)]" />
            </li>
            {p.steps.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 0.08} className="grid grid-cols-[auto_1fr] gap-6 py-7">
                <span className="font-display text-6xl font-light leading-none text-gold tabular" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[1.7rem] font-medium leading-tight">{title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/90">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <a href={`tel:${business.phoneMain.tel}`} className="mt-6 inline-flex items-center gap-2 text-cream/90 underline-offset-4 hover:underline">
            <Icon name="phone" className="h-4 w-4 text-peach" />
            <span dir="ltr" className="tabular">{business.phoneMain.display}</span>
          </a>
        </div>
        <Reveal className="lg:col-span-6" delay={0.1}>
          <QuoteForm lang={lang} tx={tx} />
        </Reveal>
      </div>
    </section>
  );
}
