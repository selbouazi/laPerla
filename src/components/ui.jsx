import { m } from 'motion/react';

/** Aparición suave al hacer scroll (respeta "reducir movimiento" vía MotionConfig). */
export function Reveal({ children, className = '', delay = 0, as = 'div', ...rest }) {
  const Tag = m[as];
  return (
    <Tag
      {...rest}
      className={className}
      initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Imagen responsive WebP generada por scripts/images.mjs (400 y 800 px). */
export function Photo({ name, alt, sizes = '(min-width: 1024px) 30vw, 90vw', className = '', eager = false, width = 800, height = 1000 }) {
  return (
    <img
      src={`/img/${name}-800.webp`}
      srcSet={`/img/${name}-400.webp 400w, /img/${name}-800.webp 800w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      {...(eager ? { fetchpriority: 'high' } : {})}
      decoding={eager ? 'sync' : 'async'}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`tracking-eyebrow text-xs font-medium uppercase text-terracotta ${className}`}>{children}</p>
  );
}

/** Ramita del logo, dibujada en SVG para usarla como adorno. */
export function Sprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 40" fill="none" aria-hidden="true" className={className}>
      <path d="M4 20 H116" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      {[18, 36, 54, 72, 90].map((x) => (
        <g key={x}>
          <path d={`M${x} 20 C ${x + 6} 8, ${x + 16} 6, ${x + 20} 8 C ${x + 16} 14, ${x + 8} 18, ${x} 20Z`} fill="currentColor" opacity=".9" />
          <path d={`M${x} 20 C ${x + 6} 32, ${x + 16} 34, ${x + 20} 32 C ${x + 16} 26, ${x + 8} 22, ${x} 20Z`} fill="currentColor" opacity=".55" />
        </g>
      ))}
    </svg>
  );
}

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none text-espresso ${className}`} dir="ltr" lang="es">
      <span className="flex items-center gap-1.5 font-display text-[0.7rem] text-cocoa" aria-hidden="true">
        Z<Sprig className="h-2.5 w-7 text-cocoa" />S
      </span>
      <span className="mt-1 font-display text-[1.45rem] font-medium tracking-[0.14em]">LA PERLA</span>
    </span>
  );
}

export function Stars({ className = '' }) {
  return (
    <span className={`inline-flex gap-0.5 text-terracotta ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" /></svg>
      ))}
    </span>
  );
}

const icons = {
  phone: 'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z',
  pin: 'M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z',
  clock: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.4l3.2 1.9-.8 1.3L11 13V7h2z',
  arrow: 'M5 12h12.2l-4.6-4.6L14 6l7 7-7 7-1.4-1.4 4.6-4.6H5z',
  check: 'M9.5 16.2L5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z',
  menu: 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z',
  star: 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z',
  zoom: 'M10.5 3a7.5 7.5 0 015.9 12.13l4.24 4.23-1.42 1.42-4.23-4.24A7.5 7.5 0 1110.5 3zm0 2a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm1 2.5v2h2v2h-2v2h-2v-2h-2v-2h2v-2z',
  chevron: 'M9.3 5.3L15 11l-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3z',
  close: 'M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z',
};

export function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.78.97-.29.18-.54.06a6.7 6.7 0 01-3.33-2.9c-.25-.43.25-.4.72-1.34a.45.45 0 000-.43c-.06-.12-.56-1.34-.76-1.84s-.4-.42-.56-.43h-.48a.92.92 0 00-.66.31 2.8 2.8 0 00-.87 2.07 4.85 4.85 0 001 2.57 11.1 11.1 0 004.25 3.76c1.58.68 2.2.74 2.99.62a2.55 2.55 0 001.68-1.18 2.07 2.07 0 00.14-1.18c-.06-.1-.23-.16-.48-.28z" />
    </svg>
  );
}

/** Banderas pequeñas para el selector de idioma. */
export function Flag({ code, className = 'h-3.5 w-5' }) {
  if (code === 'es') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#AA151B" /><rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    );
  }
  if (code === 'ca') {
    return (
      <svg viewBox="0 0 27 18" className={className} aria-hidden="true">
        <rect width="27" height="18" fill="#FCDD09" />
        {[2, 6, 10, 14].map((y) => <rect key={y} y={y} width="27" height="2" fill="#DA121A" />)}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#C1272D" />
      <path d="M15 5.6l2.65 8.15-6.93-5.04h8.56l-6.93 5.04z" fill="none" stroke="#006233" strokeWidth=".9" strokeLinejoin="round" />
    </svg>
  );
}
