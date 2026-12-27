// Material del rediseño: pósters de portada, platos recortados en círculo y vitrina de pastas.
import sharp from 'sharp';
const C = 'source/catalogo', OUT = 'public/img';

// Platos: fotos del catálogo mejoradas con ChatGPT (source/platos). Elipse del plato en
// fracciones de ancho/alto → se endereza a un círculo con fondo transparente
const PLATES = {
  pollo: [0.508, 0.497, 0.492, 0.478],
  pastela: [0.5, 0.4865, 0.49, 0.4775],
  fideos: [0.499, 0.488, 0.495, 0.475],
  gambas: [0.5035, 0.507, 0.4665, 0.4665],
};
for (const [name, [cx, cy, rx, ry]] of Object.entries(PLATES)) {
  const file = `source/platos/${name}.png`;
  const { width: W, height: H } = await sharp(file).metadata();
  const left = Math.max(0, Math.round((cx - rx) * W)), top = Math.max(0, Math.round((cy - ry) * H));
  const width = Math.min(W - left, Math.round(2 * rx * W)), height = Math.min(H - top, Math.round(2 * ry * H));
  const D = 1200;
  const mask = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2 - 3}" fill="#fff"/></svg>`);
  const big = await sharp(file).extract({ left, top, width, height }).resize(D, D, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  for (const w of [600, 900, 1200]) await sharp(big).resize(w).webp({ quality: 76, alphaQuality: 90, effort: 6 }).toFile(`${OUT}/plato-${name}-${w}.webp`);
}

// Vitrina: 14 pastas de la tienda
const WALL = ['pas_p01_3', 'pas_p02_4', 'pas_p03_2', 'pas_p05_6', 'pas_p07_1', 'pas_p07_2', 'pas_p07_4', 'pas_p07_6', 'pas_p08_2', 'pas_p08_3', 'pas_p09_1', 'pas_p09_3', 'pas_p09_4', 'pas_p10_5'];
let i = 1;
for (const f of WALL) await sharp(`${C}/${f}.png`).resize(420, 525, { fit: 'cover' }).webp({ quality: 68 }).toFile(`${OUT}/wall-${i++}.webp`);
console.log('ok');
