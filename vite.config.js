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

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
  build: { cssCodeSplit: false },
});
