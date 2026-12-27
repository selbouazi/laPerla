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

// Nombres de personas que se leen en carteles y tarjetas: se difuminan [x, y, ancho, alto] en proporción
const PRIVATE = {
  '6.jpg': [[0.245, 0.395, 0.145, 0.095], [0.725, 0.485, 0.095, 0.045], [0.725, 0.545, 0.075, 0.045]],
  '7.jpg': [[0.725, 0.425, 0.095, 0.09]],
  '9.jpg': [[0.875, 0.435, 0.085, 0.055]],
  '10.jpg': [[0.59, 0.722, 0.25, 0.09]],
  '11.jpg': [[0.535, 0.713, 0.075, 0.055], [0.785, 0.688, 0.09, 0.035], [0.115, 0.7, 0.09, 0.035]],
};
const loaded = {};
async function load(file) {
  if (loaded[file]) return loaded[file];
  const src = `${EVENT}/${file}`;
  const { width: W, height: H } = await sharp(src).metadata();
  const patches = await Promise.all((PRIVATE[file] || []).map(async ([x, y, w, h]) => {
    const box = { left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) };
    const f = Math.round(box.height * 0.16); // borde suave para que no se note el parche
    const mask = Buffer.from(`<svg width="${box.width}" height="${box.height}"><defs><filter id="b"><feGaussianBlur stdDeviation="${f / 2}"/></filter></defs><rect x="${f}" y="${f}" width="${box.width - 2 * f}" height="${box.height - 2 * f}" rx="${f}" fill="#fff" filter="url(#b)"/></svg>`);
    const blurred = await sharp(src).extract(box).blur(box.height * 0.22).ensureAlpha().toBuffer();
    const input = await sharp(blurred).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    return { input, left: box.left, top: box.top };
  }));
  loaded[file] = await sharp(src).composite(patches).png().toBuffer();
  return loaded[file];
}

const CATALOG = 'source/catalogo';
const PICKS = {
  // pastelería 13 €/kg y 18 €/kg
  'pas-1': 'pas_p07_2', 'pas-2': 'pas_p05_6', 'pas-3': 'pas_p03_2', 'pas-4': 'pas_p05_2',
  'pre-1': 'pas_p09_4', 'pre-2': 'pas_p09_3',
  // panadería: sin usar en la web hasta confirmar que son fotos propias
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
  await write(await load(file), name, [400, 800, 1200], region);
}
for (const [name, file] of Object.entries(PICKS)) {
  await write(`${CATALOG}/${file}.png`, name, /^(cat|sal|plato)-/.test(name) ? [400, 800, 1200] : [400, 800]);
}

// Imagen para redes (Open Graph) 1200x630
await sharp(await load('7.jpg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toFile('public/og.jpg');
console.log('ok', Object.keys(EVENTS).length + Object.keys(PICKS).length, 'imágenes');
