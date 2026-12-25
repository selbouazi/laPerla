import { business } from '../content.js';
import { Eyebrow, Icon, Reveal } from './ui.jsx';

export function SocialIcon({ network, className = 'h-5 w-5' }) {
  if (network === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.78.12V9.75a5.7 5.7 0 0 0-.78-.05A5.69 5.69 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Solo las redes con enlace configurado en content.js */
export const activeSocial = () => business.social.filter((s) => s.url);

export default function Social({ tx }) {
  const s = tx.social;
  const items = activeSocial();
  if (!items.length) return null;
  return (
    <section id="redes" aria-labelledby="redes-titulo" className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
      <div className="on-dark relative grid gap-8 overflow-hidden rounded-[2.5rem] bg-[#28492f] p-6 text-cream sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div aria-hidden="true" className="zellige absolute inset-0 text-cream/[0.08]" />
        <Reveal className="relative lg:col-span-5">
          <p className="tracking-eyebrow text-xs font-medium uppercase text-cream">{s.eyebrow}</p>
          <h2 id="redes-titulo" className="mt-4 font-display text-4xl font-medium sm:text-7xl">{s.title}</h2>
          <p className="mt-3 leading-relaxed text-cream/80">{s.body}</p>
        </Reveal>
        <ul className="relative grid gap-4 lg:col-span-7">
          {items.map((it, i) => (
            <Reveal as="li" key={it.key} delay={i * 0.06}>
              <a
                href={it.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-[1.25rem] border border-cream/15 bg-cream/5 p-5 transition-colors hover:border-peach/60 hover:bg-cream/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach text-espresso">
                  <SocialIcon network={it.network} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-medium">{s.labels[it.key]}</span>
                  <span className="block truncate text-sm text-cream/75" dir="ltr">{it.handle}</span>
                </span>
                <span className="hidden items-center gap-1 text-sm font-medium text-peach sm:inline-flex">
                  {s.follow}
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
