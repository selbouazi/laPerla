import { useEffect, useState } from 'react';
import { business, languages } from '../content.js';
import { Flag, Icon, Logo } from './ui.jsx';

function LangSwitch({ lang, setLang, label, compact = false }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-full border border-line bg-cream p-0.5">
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

/** Sección visible ahora mismo (para marcarla en el menú). */
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    let observer;
    let tries = 0;
    let timer;
    const attach = () => {
      const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
      // Las secciones de abajo se cargan aparte: reintenta hasta que existan
      if (els.length < ids.length && tries++ < 20) { timer = setTimeout(attach, 300); return; }
      observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      els.forEach((el) => observer.observe(el));
    };
    attach();
    return () => { clearTimeout(timer); observer?.disconnect(); };
  }, [ids.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

export default function Header({ lang, tx, setLang, home }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(home); // sobre la portada oscura
  const [progress, setProgress] = useState(0);
  const active = useActiveSection(tx.nav.map(([id]) => id));

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      setDark(Boolean(hero) && hero.getBoundingClientRect().bottom > 90);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menú móvil: Esc y cambio de tamaño lo cierran; la página de fondo no se desplaza mientras está abierto
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-2 top-2 z-50 mx-auto max-w-7xl overflow-hidden rounded-[2rem] border backdrop-blur-xl transition-colors duration-500 sm:inset-x-4 sm:top-4 ${
        dark && !open ? 'on-dark border-cream/15 bg-ink/35 text-cream' : 'border-line bg-cream/90 text-espresso shadow-[0_20px_50px_-28px_rgb(28_18_12/0.6)]'
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-5 lg:h-[4.5rem] lg:ps-7">
        <a href="/#top" className="shrink-0 rounded-md" onClick={() => setOpen(false)}>
          <Logo className={dark && !open ? "[&_*]:!text-cream" : ""} />
        </a>

        <nav aria-label={tx.menu} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem] xl:gap-8">
            {tx.nav.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`relative rounded py-2 transition-opacity hover:opacity-100 ${active === id ? '' : 'opacity-85'}`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current transition-opacity duration-300 ${active === id ? 'opacity-100' : 'opacity-0'}`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="sm:hidden"><LangSwitch lang={lang} setLang={setLang} label={tx.langLabel} compact /></div>
          <div className="hidden sm:block"><LangSwitch lang={lang} setLang={setLang} label={tx.langLabel} /></div>
          <a
            href={`tel:${business.phoneMain.tel}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-opacity hover:opacity-80 xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span dir="ltr" className="tabular">{business.phoneMain.display}</span>
          </a>
          <a
            href="/#presupuesto"
            className={`hidden items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors md:inline-flex ${dark ? "bg-gold text-ink hover:bg-cream" : "bg-espresso text-cream hover:bg-terracotta"}`}
          >
            {tx.quote}
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? tx.close : tx.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {/* Barra fina de progreso de lectura */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold rtl:origin-right" style={{ transform: `scaleX(${progress})` }} />

      <div id="menu-movil" hidden={!open} className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line lg:hidden">
        <nav aria-label={tx.menu} className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6">
          <ul className="divide-y divide-line">
            {tx.nav.map(([id, label]) => (
              <li key={id}>
                <a href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} className={`flex items-center justify-between py-3.5 font-display text-2xl ${active === id ? 'text-terracotta' : 'text-espresso'}`}>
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
