// Junta las capturas largas en hojas para revisarlas (columnas de tramos).
import sharp from 'sharp';
const [,, file, out, chunk = '1800', cols = '1'] = process.argv;
const ch = +chunk, nc = +cols;
const { width: W, height: H } = await sharp(file).metadata();
const parts = Math.ceil(H / ch);
for (let s = 0; s * nc < parts; s++) {
  const comps = [];
  for (let j = 0; j < nc && s * nc + j < parts; j++) {
    const i = s * nc + j; const h = Math.min(ch, H - i * ch);
    comps.push({ input: await sharp(file).extract({ left: 0, top: i * ch, width: W, height: h }).toBuffer(), left: j * (W + 20), top: 0 });
  }
  await sharp({ create: { width: nc * (W + 20), height: ch, channels: 3, background: '#888' } }).composite(comps).png().toFile(`${out}_${s}.png`);
  console.log(`${out}_${s}.png`);
}
