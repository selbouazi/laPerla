import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import { t, languages } from './content.js';
import Header from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Footer, MobileBar } from './components/Visit.jsx';
import { LEGAL_PATHS } from './legalPaths.js';

// Lo que está por debajo de la primera pantalla se descarga aparte, justo después,
// para que la portada aparezca antes en móvil.
const Below = lazy(() => import('./components/Below.jsx'));
const Legal = lazy(() => import('./components/Legal.jsx'));
// Las funciones de animación de Motion se cargan aparte, sin bloquear la primera pantalla
const loadMotionFeatures = () => import('./motionFeatures.js').then((m) => m.default);
import { ConsentProvider, CookieBanner } from './consent.jsx';
import { MusicProvider, MusicButton } from './music.jsx';

const legalPage = () => {
  const p = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return LEGAL_PATHS.includes(p) ? p : null;
};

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
  const page = legalPage();

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = page ? `${tx.legal[{ 'aviso-legal': 'notice', privacidad: 'privacy', cookies: 'cookies' }[page]]} · La Perla` : tx.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', tx.meta.description);
    try {
      localStorage.setItem('laperla-lang', lang);
      const url = new URL(window.location.href);
      if (lang === 'es') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    } catch { /* ignorar */ }
  }, [lang, tx, page]);

  const ctx = useMemo(() => ({ lang, tx }), [lang, tx]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
       <ConsentProvider>
       <MusicProvider>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream">
          {tx.skip}
        </a>
        <Header {...ctx} setLang={setLang} />
        {page ? (
          <main id="contenido"><Suspense fallback={null}><Legal page={page} tx={tx} /></Suspense></main>
        ) : (
        <main id="contenido">
          <Hero {...ctx} />
          <Suspense fallback={<div className="min-h-screen" />}>
            <Below {...ctx} />
          </Suspense>
        </main>
        )}
        <Footer {...ctx} />
        <MobileBar {...ctx} />
        <MusicButton tx={tx} />
        <CookieBanner tx={tx} />
       </MusicProvider>
       </ConsentProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
