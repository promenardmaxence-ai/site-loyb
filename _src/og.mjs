// Images de partage (Open Graph / X) : une par page, 1200x630, dans img/og/
// Usage : node _src/og.mjs   (après node _src/build.mjs)
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const pages = JSON.parse(fs.readFileSync(path.join(ROOT, '_src/pages.json'), 'utf8'));
const url = (p) => 'file:///' + path.join(ROOT, p).replace(/\\/g, '/');
fs.mkdirSync(path.join(ROOT, 'img/og'), { recursive: true });

const visualFor = (p) => {
  if (/lupalines|e-commerce|index|realisations\.html/.test(p)) return 'img/w/lupalines-desktop-1440.webp';
  if (/artisan|elbeuf/.test(p)) return 'img/w/greginstall-desktop-1440.webp';
  if (/leclat-de-soi/.test(p)) return 'img/w/leclatdesoi-desktop-1440.webp';
  if (/community/.test(p)) return 'img/w/eclat-video-610.webp';
  return null;
};

const html = (pg) => {
  const title = (pg.h1 || pg.title.replace(/\s*\|\s*Loyb$/, '')).replace(/<(?!\/?em>)[^>]+>/g, '');
  const vis = visualFor(pg.path);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:IS;src:url("${url('fonts/fraunces.woff2')}");font-weight:300 700}
@font-face{font-family:IS;font-style:italic;src:url("${url('fonts/fraunces-italic.woff2')}");font-weight:300 700}
@font-face{font-family:Inter;src:url("${url('fonts/inter.woff2')}");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0B1020;color:#F4F2EC;font-family:Inter;position:relative}
.glow{position:absolute;right:-200px;top:-300px;width:900px;height:900px;background:radial-gradient(closest-side,rgba(36,95,231,.45),transparent 70%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:60px 60px}
.wrap{position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column}
.k{font-size:20px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#C9A66B;display:flex;align-items:center;gap:14px}
.k:before{content:"";width:30px;height:1px;background:#C9A66B}
h1{font-family:IS;font-weight:500;letter-spacing:-.02em;font-size:${vis ? (title.length > 50 ? 54 : 64) : (title.length > 70 ? 60 : title.length > 45 ? 70 : 84)}px;line-height:1.02;margin-top:28px;max-width:${vis ? 560 : 1000}px}
h1 em{color:#C9A66B}
.f{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:22px;color:#AEB4C6}
.f img{height:34px}
.vis{position:absolute;right:-60px;top:130px;width:540px;border-radius:14px;padding:12px 12px 0;background:#1B2138;box-shadow:0 40px 80px rgba(0,0,0,.5)}
.vis img{display:block;width:100%;border-radius:6px 6px 0 0;${/eclat-video/.test(vis || '') ? 'height:440px;object-fit:cover;' : ''}}
</style></head><body><div class="glow"></div><div class="grid"></div>
${vis ? `<div class="vis"><img src="${url(vis)}"></div>` : ''}
<div class="wrap"><div class="k">${pg.kicker || 'Loyb'}</div><h1>${title}</h1>
<div class="f"><img src="${url('img/logo-loyb.png')}"><span>loyb.fr · Rouen</span></div></div></body></html>`;
};

const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 1200, height: 630 } });
const page = await ctx.newPage();
for (const pg of pages) {
  if (process.argv.length > 2 && !process.argv.includes(pg.path)) continue; // node _src/og.mjs /page.html : seulement cette page
  if (pg.og) continue; // réutilise l'image d'une autre page
  const name = pg.path.replace(/^\//, '').replace(/\//g, '-').replace(/\.html$/, '');
  const tmp = path.join(ROOT, '_src/og-tmp.html');
  fs.writeFileSync(tmp, html(pg));
  await page.goto(url('_src/og-tmp.html'));
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot();
  await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'img/og', name + '.jpg'));
  console.log('og', name);
}
fs.unlinkSync(path.join(ROOT, '_src/og-tmp.html'));
await b.close();
