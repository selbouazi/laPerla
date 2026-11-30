// Convierte las fotos extraídas de los catálogos a WebP responsive.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = 'source/catalogo';
const OUT = 'public/img';
const PICKS = {
  // portada (catering)
  'hero': 'cat_p06_4', 'hero-2': 'cat_p08_6',
  // tipos de catering
  'kind-1': 'cat_p07_3', 'kind-2': 'cat_p09_6', 'kind-3': 'cat_p02_6', 'kind-4': 'cat_p05_3', 'kind-5': 'cat_p06_6',
  // galería de catering
  'cat-1': 'cat_p02_1', 'cat-2': 'cat_p01_4', 'cat-3': 'cat_p05_6', 'cat-4': 'cat_p03_2',
  'cat-5': 'cat_p09_2', 'cat-6': 'cat_p08_4', 'cat-7': 'cat_p04_4', 'cat-8': 'cat_p06_5',
  // pastelería 13 €/kg y 18 €/kg
  'pas-1': 'pas_p07_2', 'pas-2': 'pas_p05_6', 'pas-3': 'pas_p03_2', 'pas-4': 'pas_p05_2',
  'pre-1': 'pas_p09_4', 'pre-2': 'pas_p09_3',
  // panadería (PENDIENTE: verificar que las fotos de pan son propias)
  'pan-1': 'pan_p02_4', 'pan-2': 'pan_p03_4', 'pan-3': 'pan_p03_5',
};
const WIDTHS = [400, 800];

await mkdir(OUT, { recursive: true });
for (const [name, file] of Object.entries(PICKS)) {
  const img = sharp(`${SRC}/${file}.png`);
  const { width } = await img.metadata();
  // Las fotos de la galería de catering también en 1200 px, para verlas ampliadas.
  const widths = name.startsWith('cat-') ? [...WIDTHS, 1200] : WIDTHS;
  for (const w of widths) {
    await sharp(`${SRC}/${file}.png`).resize({ width: Math.min(w, width) })
      .webp({ quality: 70 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
}
// Imagen para redes (Open Graph) 1200x630
await sharp(`${SRC}/cat_p06_4.png`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toFile('public/og.jpg');
console.log('ok', Object.keys(PICKS).length, 'imágenes');
