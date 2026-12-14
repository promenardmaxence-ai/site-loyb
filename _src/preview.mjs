// Capture des pages locales (ordinateur + mobile). Usage : node _src/preview.mjs <dossier-sortie> /index.html /contact.html ...
import { chromium } from 'playwright-core';
const [out, ...paths] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
for (const p of paths) {
  for (const [k, vp, m] of [['d', { width: 1440, height: 900 }, false], ['m', { width: 390, height: 844 }, true]]) {
    const ctx = await b.newContext({ viewport: vp, isMobile: m, hasTouch: m, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    const errs = []; pg.on('console', (c) => c.type() === 'error' && errs.push(c.text())); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://localhost:8080' + p, { waitUntil: 'networkidle' });
    await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await pg.waitForTimeout(500);
    await pg.screenshot({ path: `${out}/${p.replace(/\W+/g, '_')}-${k}.png`, fullPage: true });
    if (errs.length) console.log(p, k, 'ERREURS :', errs.filter(e=>!/googletagmanager|gtag/.test(e)));
    await ctx.close();
  }
  console.log('ok', p);
}
await b.close();
