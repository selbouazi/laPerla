// Convierte las fotos del cliente a WebP responsive (400, 800 y 1200 px).
// Fuentes: source/eventos (fotos de eventos del cliente) y source/catalogo (catálogos PDF).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const OUT = 'public/img';

// [archivo de origen, recorte opcional {top, height} en proporción de la altura]
const EVENT = 'source/eventos';
const EVENTS = {
  'ev-salados': ['1.jpg'],
  'ev-pastas': ['2.jpg'],
  'ev-fruta': ['3.jpg'],
  'ev-zumos': ['4.jpg'],
  // 5.jpg es un collage de tres fotos apiladas: se separa en tres
  'ev-mesa-fruta': ['5.jpg', { top: 1 / 3, height: 1 / 3 }],
  // recortada al centro para que no salgan las botellas con marca
  'ev-pastela': ['5.jpg', { top: 0.695, height: 0.3, left: 0.19, width: 0.62 }],
  'ev-deco': ['6.jpg'],
  'ev-salon': ['7.jpg'],
  'ev-mesadulce': ['8.jpg'],
  'ev-trono': ['9.jpg'],
  'ev-detalle': ['10.jpg'],
  'ev-mesa': ['11.jpg'],
};

const CATALOG = 'source/catalogo';
const PICKS = {
  // pastelería 13 €/kg y 18 €/kg
  'pas-1': 'pas_p07_2', 'pas-2': 'pas_p05_6', 'pas-3': 'pas_p03_2', 'pas-4': 'pas_p05_2',
  'pre-1': 'pas_p09_4', 'pre-2': 'pas_p09_3',
  // panadería (PENDIENTE: verificar que las fotos de pan son propias)
  'pan-1': 'pan_p02_4', 'pan-2': 'pan_p03_4', 'pan-3': 'pan_p03_5',
  // catering del catálogo que se mantienen en la galería
  'plato-1': 'cat_p09_6', 'plato-2': 'cat_p09_2',
  // salados del catálogo para «Monta tu Sabe3»
  'sal-2': 'cat_p07_3', 'sal-3': 'cat_p01_4',
  'cat-1': 'cat_p02_1', 'cat-3': 'cat_p05_6', 'cat-6': 'cat_p08_4', 'cat-8': 'cat_p06_5',
};

await mkdir(OUT, { recursive: true });

async function write(input, name, widths, region) {
  const meta = await sharp(input).metadata();
  for (const w of widths) {
    let img = sharp(input);
    if (region) {
      const top = Math.round(meta.height * region.top);
      const height = Math.round(meta.height * region.height);
      const left = Math.round(meta.width * (region.left ?? 0));
      const width = Math.round(meta.width * (region.width ?? 1));
      img = img.extract({ left, top, width, height });
    }
    await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
}

for (const [name, [file, region]] of Object.entries(EVENTS)) {
  await write(`${EVENT}/${file}`, name, [400, 800, 1200], region);
}
for (const [name, file] of Object.entries(PICKS)) {
  await write(`${CATALOG}/${file}.png`, name, /^(cat|sal|plato)-/.test(name) ? [400, 800, 1200] : [400, 800]);
}

// Imagen para redes (Open Graph) 1200x630
await sharp(`${EVENT}/7.jpg`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toFile('public/og.jpg');
console.log('ok', Object.keys(EVENTS).length + Object.keys(PICKS).length, 'imágenes');
