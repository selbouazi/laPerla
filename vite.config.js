import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Precarga las fuentes latinas de la portada (Cormorant y Jost) para que el titular
// no se recoloque cuando llegan, lo que movía los botones (CLS).
const PRELOAD = [/cormorant-latin-wght-normal-.*\.woff2$/, /jost-latin-wght-normal-.*\.woff2$/];

function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const files = Object.keys(ctx.bundle || {}).filter((f) => PRELOAD.some((re) => re.test(f)));
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
        injectTo: 'head',
      }));
    },
  };
}

// Dirección pública de la web. Vercel la da sola al publicar (también con dominio propio);
// fuera de Vercel se puede fijar con SITE_URL. Se usa en canónica, idiomas, imagen para
// redes, datos para Google, sitemap y robots.
const PLACEHOLDER = 'https://laperla-elvendrell.vercel.app';
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = host ? `https://${host.replace(/^https?:\/\//, '').replace(/\/+$/, '')}` : PLACEHOLDER;

function siteUrl() {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll(PLACEHOLDER, SITE),
    closeBundle() {
      for (const f of ['dist/sitemap.xml', 'dist/robots.txt']) writeFileSync(f, readFileSync(f, 'utf8').replaceAll(PLACEHOLDER, SITE));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts(), siteUrl()],
  build: { cssCodeSplit: false },
});
