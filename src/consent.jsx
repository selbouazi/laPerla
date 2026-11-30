import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// Consentimiento de cookies de terceros (solo Google Maps).
// Se guarda en localStorage, que es almacenamiento técnico y no necesita consentimiento.
const KEY = 'laperla-cookies';
const ConsentContext = createContext(null);

function readStored() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'accepted' || v === 'rejected' ? v : null;
  } catch {
    return null;
  }
}

export function ConsentProvider({ children }) {
  const [consent, setConsentState] = useState(readStored);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const setConsent = useCallback((value) => {
    setConsentState(value);
    setSettingsOpen(false);
    try { localStorage.setItem(KEY, value); } catch { /* sin almacenamiento */ }
  }, []);

  const openSettings = useCallback(() => setSettingsOpen(true), []);

  return (
    <ConsentContext.Provider value={{ consent, setConsent, openSettings, bannerOpen: consent === null || settingsOpen }}>
      {children}
    </ConsentContext.Provider>
  );
}

export const useConsent = () => useContext(ConsentContext);

export function CookieBanner({ tx }) {
  const { bannerOpen, setConsent } = useConsent();
  const ref = useRef(null);
  const c = tx.consent;

  useEffect(() => {
    if (bannerOpen) ref.current?.focus({ preventScroll: true });
  }, [bannerOpen]);

  if (!bannerOpen) return null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-titulo"
      className="fixed inset-x-3 bottom-[5.25rem] z-[55] mx-auto max-w-xl rounded-[1.5rem] border border-line bg-cream p-5 text-espresso shadow-[0_20px_50px_-20px_rgb(0_0_0/0.45)] focus:outline-none md:bottom-6 md:start-6 md:end-auto md:inset-x-auto md:w-[30rem]"
    >
      <h2 id="cookies-titulo" className="font-display text-2xl font-medium">{c.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-cocoa">
        {c.text}{' '}
        <a href="/cookies" className="font-medium text-terracotta underline underline-offset-4">{tx.legal.cookies}</a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => setConsent('rejected')}
          className="rounded-full border border-espresso/30 px-4 py-3 text-sm font-medium transition-colors hover:border-espresso">
          {c.reject}
        </button>
        <button type="button" onClick={() => setConsent('accepted')}
          className="rounded-full border border-espresso bg-espresso px-4 py-3 text-sm font-medium text-cream transition-colors hover:bg-terracotta hover:border-terracotta">
          {c.accept}
        </button>
      </div>
    </div>
  );
}
