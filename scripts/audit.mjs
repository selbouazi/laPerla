// Auditoría: axe (WCAG 2.2 AA) en es/ca/ar y Lighthouse móvil.
// Uso: npm run preview (en otra terminal) y luego: npm run audit
process.env.PLAYWRIGHT_BROWSERS_PATH = '0';
const { chromium } = await import('playwright');
const { AxeBuilder } = await import('@axe-core/playwright');
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = process.env.URL || 'http://localhost:4173';
await mkdir('reports', { recursive: true });

const browser = await chromium.launch();
for (const lang of ['es', 'ca', 'ar']) {
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/?lang=${lang}`, { waitUntil: 'networkidle' });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
    await page.waitForTimeout(800);
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    console.log(`axe ${lang} ${width}px: ${res.violations.length} violaciones`);
    for (const v of res.violations) console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
    await ctx.close();
  }
}
const chromePath = chromium.executablePath();
await browser.close();

const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox'] });
for (const [name, cfg] of [['mobile', undefined], ['desktop', { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttlingMethod: 'simulate', throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } }]]) {
  const r = await lighthouse(BASE + '/', { port: chrome.port, output: 'html', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, cfg);
  await writeFile(`reports/lighthouse-${name}.html`, r.report);
  const c = r.lhr.categories, a = r.lhr.audits;
  console.log(`Lighthouse ${name}: rendimiento ${Math.round(c.performance.score * 100)} · accesibilidad ${Math.round(c.accessibility.score * 100)} · buenas prácticas ${Math.round(c['best-practices'].score * 100)} · SEO ${Math.round(c.seo.score * 100)}`);
  console.log(`  LCP ${a['largest-contentful-paint'].displayValue} · CLS ${a['cumulative-layout-shift'].displayValue} · TBT ${a['total-blocking-time'].displayValue} · FCP ${a['first-contentful-paint'].displayValue}`);
  for (const k of ['accessibility', 'seo', 'best-practices']) for (const ref of c[k].auditRefs) { const au = a[ref.id]; if (au.score !== null && au.score < 1 && ref.weight > 0) console.log(`  ✗ ${k}: ${au.title}`); }
}
await chrome.kill();
