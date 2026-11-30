import { business, waLink } from '../content.js';
import { Eyebrow, Reveal, Sprig, WhatsAppIcon } from './ui.jsx';

export default function Cafe({ tx }) {
  const c = tx.cafe;
  return (
    <section id="cafeteria" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h3 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{c.title}</h3>
          <p className="mt-4 leading-relaxed text-cocoa">{c.body}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={waLink(c.waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-terracotta"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {c.order} · <span dir="ltr" className="tabular">{business.whatsapp.display}</span>
            </a>
            <a href={business.instagramCafe.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-terracotta underline underline-offset-4">
              {c.insta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="relative rounded-[2rem] border border-line bg-cream p-6 sm:p-10">
            <Sprig className="absolute -top-3 start-1/2 h-6 w-28 -translate-x-1/2 bg-cream px-2 text-terracotta rtl:translate-x-1/2" />
            <ul className="divide-y divide-line">
              {c.menu.map(([name, note]) => (
                <li key={name} className="flex flex-col gap-0.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="font-display text-2xl font-medium text-espresso">{name}</span>
                  <span className="text-sm text-cocoa sm:text-end">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
