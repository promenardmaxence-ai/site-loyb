// Captures d'écran des sites clients (ordinateur + mobile) pour les mockups.
import { chromium } from 'playwright-core';
const sites = [
  ['lupalines', 'https://www.leslupalines.fr/'],
  ['leclatdesoi', 'https://www.leclatdesoi.fr/'],
  ['greginstall', 'https://greginstall.com/'],
];
const browser = await chromium.launch({ channel: 'chrome' });
for (const [name, url] of sites) {
  for (const [kind, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, locale: 'fr-FR' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => console.log('goto', name, e.message));
    // fermer les bandeaux cookies courants
    for (const t of ['Tout accepter', 'Accepter', "J'accepte", 'Accepter tout', 'OK', 'Fermer']) {
      const b = page.getByRole('button', { name: t, exact: true }); if (await b.count()) { await b.first().click().catch(()=>{}); break; }
    }
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `../img/raw/${name}-${kind}.png` });
    console.log('ok', name, kind, await page.title());
    await ctx.close();
  }
}
await browser.close();
