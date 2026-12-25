// Material del rediseño: pósters de portada, platos recortados en círculo y vitrina de pastas.
import sharp from 'sharp';
const C = 'source/catalogo', E = 'source/eventos', OUT = 'public/img';

// Platos: elipse del plato (fracciones de ancho/alto) → se endereza a un círculo con fondo transparente
const PLATES = {
  'plate-pollo': [`${C}/cat_p09_4.png`, 0.487, 0.553, 0.482, 0.425],
  'plate-pastela': [`${E}/5.jpg`, 0.4835, 0.837, 0.273, 0.1335],
  'plate-fideos': [`${C}/cat_p09_2.png`, 0.5, 0.485, 0.485, 0.45],
  'plate-gambas': [`${C}/cat_p01_1.png`, 0.49, 0.575, 0.463, 0.322],
};
for (const [name, [file, cx, cy, rx, ry]] of Object.entries(PLATES)) {
  const { width: W, height: H } = await sharp(file).metadata();
  const left = Math.max(0, Math.round((cx - rx) * W)), top = Math.max(0, Math.round((cy - ry) * H));
  const width = Math.min(W - left, Math.round(2 * rx * W)), height = Math.min(H - top, Math.round(2 * ry * H));
  const D = 900;
  const mask = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2 - 3}" fill="#fff"/></svg>`);
  const big = await sharp(file).extract({ left, top, width, height }).resize(D, D, { fit: 'fill' }).ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  for (const w of [500, 900]) await sharp(big).resize(w).webp({ quality: 76, alphaQuality: 90 }).toFile(`${OUT}/${name}-${w}.webp`);
}

// Vitrina: 14 pastas de la tienda
const WALL = ['pas_p01_3', 'pas_p02_4', 'pas_p03_2', 'pas_p05_6', 'pas_p07_1', 'pas_p07_2', 'pas_p07_4', 'pas_p07_6', 'pas_p08_2', 'pas_p08_3', 'pas_p09_1', 'pas_p09_3', 'pas_p09_4', 'pas_p10_5'];
let i = 1;
for (const f of WALL) await sharp(`${C}/${f}.png`).resize(420, 525, { fit: 'cover' }).webp({ quality: 68 }).toFile(`${OUT}/wall-${i++}.webp`);
console.log('ok');
