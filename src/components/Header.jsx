import { useEffect, useState } from 'react';
import { business, languages } from '../content.js';
import { Flag, Icon, Logo } from './ui.jsx';

function LangSwitch({ lang, setLang, label, compact = false }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-full border border-line bg-cream/70 p-0.5">
      {languages.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            title={l.name}
            onClick={() => setLang(l.code)}
            className={`flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-medium transition-colors ${
              active ? 'bg-espresso text-cream' : 'text-cocoa hover:bg-paper'
            }`}
          >
            <Flag code={l.flag} className="h-3 w-[1.15rem] rounded-[2px] ring-1 ring-black/10" />
            {!compact && <span>{l.label}</span>}
            <span className="sr-only" style={{ fontFamily: 'system-ui, sans-serif' }}>{compact ? l.name : ` ${l.name}`}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Header({ lang, tx, setLang }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-cream/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-paper'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href="/#top" className="shrink-0 rounded-md" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label={tx.menu} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] text-cocoa">
            {tx.nav.map(([id, label]) => (
              <li key={id}>
                <a href={`/#${id}`} className="rounded py-2 transition-colors hover:text-terracotta">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="sm:hidden"><LangSwitch lang={lang} setLang={setLang} label={tx.langLabel} compact /></div>
          <div className="hidden sm:block"><LangSwitch lang={lang} setLang={setLang} label={tx.langLabel} /></div>
          <a
            href={`tel:${business.phoneMain.tel}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span dir="ltr" className="tabular">{business.phoneMain.display}</span>
          </a>
          <a
            href="/#presupuesto"
            className="hidden items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-terracotta md:inline-flex"
          >
            {tx.quote}
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-espresso lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? tx.close : tx.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="border-t border-line bg-cream lg:hidden">
        <nav aria-label={tx.menu} className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6">
          <ul className="divide-y divide-line">
            {tx.nav.map(([id, label]) => (
              <li key={id}>
                <a href={`/#${id}`} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 font-display text-2xl text-espresso">
                  {label}
                  <Icon name="arrow" className="h-5 w-5 text-terracotta rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${business.phoneMain.tel}`}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3.5 font-medium text-cream"
          >
            <Icon name="phone" className="h-4 w-4" />
            {tx.call} · <span dir="ltr" className="tabular">{business.phoneMain.display}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
