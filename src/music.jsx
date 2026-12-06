import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { business } from './content.js';

// Música opcional: el audio no se descarga hasta que alguien pulsa play,
// así que no afecta a la velocidad de carga. Nunca suena sola.
const MusicContext = createContext({ available: false, playing: false, toggle: () => {} });

export function MusicProvider({ children }) {
  const src = business.music?.src;
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    if (!src) return;
    if (!audio.current) {
      audio.current = new Audio(src);
      audio.current.loop = true;
      audio.current.volume = 0.5;
      audio.current.addEventListener('pause', () => setPlaying(false));
      audio.current.addEventListener('play', () => setPlaying(true));
    }
    if (audio.current.paused) audio.current.play().catch(() => setPlaying(false));
    else audio.current.pause();
  }, [src]);

  useEffect(() => () => audio.current?.pause(), []);

  return <MusicContext.Provider value={{ available: Boolean(src), playing, toggle }}>{children}</MusicContext.Provider>;
}

export const useMusic = () => useContext(MusicContext);

export function SpeakerIcon({ on, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" stroke="none" />
      {on ? (
        <>
          <path d="M15.5 9a4.2 4.2 0 010 6" />
          <path d="M18.2 6.5a8 8 0 010 11" />
        </>
      ) : (
        <path d="M16 9.5l5 5m0-5l-5 5" />
      )}
    </svg>
  );
}

/** Botón flotante para poner o quitar la música. */
export function MusicButton({ tx }) {
  const { available, playing, toggle } = useMusic();
  if (!available) return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? tx.music.off : tx.music.on}
      title={playing ? tx.music.off : tx.music.on}
      className="fixed bottom-6 end-6 z-50 hidden h-12 items-center gap-2 md:flex rounded-full border border-espresso/10 bg-cream/85 px-4 text-sm font-medium text-espresso shadow-[0_8px_24px_-10px_rgb(28_18_12/0.45)] backdrop-blur-md transition duration-300 hover:bg-cream"
    >
      <SpeakerIcon on={playing} />
      <span className="hidden sm:inline">{tx.music.label}</span>
      {playing && (
        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-[3px] rounded-full bg-terracotta motion-safe:animate-pulse" style={{ height: `${6 + i * 3}px`, animationDelay: `${i * 150}ms` }} />
          ))}
        </span>
      )}
    </button>
  );
}
