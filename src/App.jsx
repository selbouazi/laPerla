import { useEffect, useMemo, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { t, languages } from './content.js';
import Header from './components/Header.jsx';
import { Hero, Facts } from './components/Hero.jsx';
import { Pastry, Bread } from './components/Products.jsx';
import Cafe from './components/Cafe.jsx';
import Catering from './components/Catering.jsx';
import Social from './components/Social.jsx';
import { Reviews, Visit, Footer, MobileBar } from './components/Visit.jsx';

const CODES = languages.map((l) => l.code);

function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (CODES.includes(q)) return q;
    const saved = localStorage.getItem('laperla-lang');
    if (CODES.includes(saved)) return saved;
  } catch { /* sin almacenamiento: usamos el idioma por defecto */ }
  return 'es';
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const tx = t[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = tx.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', tx.meta.description);
    try {
      localStorage.setItem('laperla-lang', lang);
      const url = new URL(window.location.href);
      if (lang === 'es') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    } catch { /* ignorar */ }
  }, [lang, tx]);

  const ctx = useMemo(() => ({ lang, tx }), [lang, tx]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream">
          {tx.skip}
        </a>
        <Header {...ctx} setLang={setLang} />
        <main id="contenido">
          <Hero {...ctx} />
          <Facts {...ctx} />
          <Catering {...ctx} />
          <Reviews {...ctx} />
          <Pastry {...ctx} />
          <Bread {...ctx} />
          <Cafe {...ctx} />
          <Social {...ctx} />
          <Visit {...ctx} />
        </main>
        <Footer {...ctx} />
        <MobileBar {...ctx} />
      </MotionConfig>
    </LazyMotion>
  );
}
