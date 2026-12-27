import { useId, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { formatDate, seventhDay } from '../dates.js';
import { useSelection } from '../selection.jsx';
import { Icon, Reveal } from './ui.jsx';

/** Calculadora del séptimo día: del nacimiento a la fecha del Sabe3, que pasa al presupuesto. */
export default function SeventhDay({ lang, tx }) {
  const t = tx.seventh;
  const id = useId();
  const [born, setBorn] = useState('');
  const { setDay } = useSelection();
  const day = /^2\d{3}-/.test(born) ? seventhDay(born) : '';

  return (
    <Reveal className="mx-auto mt-12 max-w-3xl rounded-[2.5rem] border border-cream/25 bg-ink/45 p-6 text-center backdrop-blur-sm sm:p-10">
      <label htmlFor={id} className="block font-display text-3xl font-medium leading-tight sm:text-4xl">{t.ask}</label>
      <input
        id={id} type="date" value={born} min="2020-01-01" max="2099-12-31" onChange={(e) => setBorn(e.target.value)}
        className="mt-6 rounded-full border border-gold/60 bg-cream px-6 py-3.5 text-lg font-medium text-espresso focus:outline-none focus:ring-4 focus:ring-gold/50"
      />
      {/* Los siete días: se van encendiendo al elegir la fecha */}
      <ol aria-hidden="true" className="mt-8 flex justify-center gap-2 sm:gap-4">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <li key={n}
            className={`flex h-9 w-9 items-center justify-center rounded-full border font-display text-lg font-semibold transition-all duration-500 sm:h-12 sm:w-12 sm:text-2xl ${day ? (n === 7 ? 'ms-2 scale-125 border-gold bg-gold text-ink shadow-[0_0_40px_rgb(227_184_115/0.7)]' : 'border-gold bg-gold/25') : 'border-cream/35'}`}
            style={{ transitionDelay: day ? `${n * 90}ms` : '0ms' }}>
            {n}
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {day && (
            <m.div key={day} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.5 } }} exit={{ opacity: 0 }}>
              <p className="mt-9 text-cream/90">{t.result}</p>
              <p className="mt-1 font-display text-4xl font-medium leading-tight text-gold first-letter:uppercase sm:text-5xl">{formatDate(day, lang, true)}</p>
              <a href="#presupuesto" onClick={() => setDay(day)} className="btn-gold mt-7 inline-flex">
                {t.cta}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold rtl:-scale-x-100"><Icon name="arrow" className="h-4 w-4" /></span>
              </a>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-6 text-sm text-cream/90">{t.note}</p>
    </Reveal>
  );
}
