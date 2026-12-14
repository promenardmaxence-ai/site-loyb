// Captures des pages de leslupalines.fr pour l'étude de cas
import { chromium } from 'playwright-core';
const pages = [
  ['lup-categorie', 'https://www.leslupalines.fr/boucles-d-oreilles-cuir', 'desktop'],
  ['lup-produit', 'https://www.leslupalines.fr/bijoux/boucles-d-oreilles-maxi-leopard', 'desktop'],
  ['lup-noel', 'https://www.leslupalines.fr/cadeau-noel-femme-bijoux', 'desktop'],
  ['lup-journal', 'https://www.leslupalines.fr/journal', 'desktop'],
  ['lup-produit-mobile', 'https://www.leslupalines.fr/bijoux/boucles-d-oreilles-maxi-leopard', 'mobile'],
  ['lup-categorie-mobile', 'https://www.leslupalines.fr/boucles-d-oreilles-cuir', 'mobile'],
];
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, url, kind] of pages) {
  const m = kind === 'mobile';
  const ctx = await b.newContext({ viewport: m ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: m ? 2 : 1, isMobile: m, hasTouch: m, locale: 'fr-FR' });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('goto', e.message));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `../img/raw/${name}.png` });
  console.log('ok', name, await p.title());
  await ctx.close();
  await new Promise((r) => setTimeout(r, 1500));
}
await b.close();
