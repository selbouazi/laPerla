// Capturas de página completa a 1440 y 390 px (castellano y árabe).
// Uso: npm run preview (en otra terminal) y luego: npm run shots
process.env.PLAYWRIGHT_BROWSERS_PATH = '0';
const { chromium } = await import('playwright');
import { mkdir } from 'node:fs/promises';

const BASE = process.env.URL || 'http://localhost:4173';
const runs = [
  { name: 'desktop-1440', width: 1440, height: 900, lang: 'es' },
  { name: 'mobile-390', width: 390, height: 844, lang: 'es', mobile: true },
  { name: 'mobile-390-ar', width: 390, height: 844, lang: 'ar', mobile: true },
  { name: 'desktop-1440-ca', width: 1440, height: 900, lang: 'ca', top: true },
];
await mkdir('shots', { recursive: true });
const browser = await chromium.launch();
for (const r of runs) {
  const page = await browser.newPage({ viewport: { width: r.width, height: r.height }, deviceScaleFactor: 1, isMobile: !!r.mobile, hasTouch: !!r.mobile });
  await page.addInitScript(() => { try { localStorage.setItem('laperla-cookies', 'rejected'); } catch {} });
  await page.goto(`${BASE}/?lang=${r.lang}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600); // fin de la animación de portada
  if (!r.top) {
    // Recorre la página para disparar las animaciones de aparición y la carga diferida
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += Math.round(r.height * 0.6)) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForLoadState('networkidle'); await page.waitForTimeout(900);
  }
  await page.screenshot({ path: `shots/${r.name}.png`, fullPage: !r.top });
  console.log('shots/' + r.name + '.png');
  await page.close();
}
await browser.close();
