// Contrôle qualité : H1, images, JSON-LD, mots par page, canonical, longueurs.
import fs from 'fs'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const pages = JSON.parse(fs.readFileSync(path.join(ROOT, '_src/pages.json'), 'utf8'));
let issues = 0; const warn = (p, m) => { issues++; console.log('⚠', p, '—', m); };
const rows = [];
for (const { path: p } of pages) {
  const s = fs.readFileSync(path.join(ROOT, p), 'utf8');
  const h1 = (s.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) warn(p, `${h1} H1`);
  for (const m of s.matchAll(/<img [^>]*>/g)) {
    const t = m[0];
    if (!/ alt="[^"]+"/.test(t)) warn(p, 'image sans alt : ' + t.slice(0, 90));
    if (!/ width="\d+"/.test(t) || !/ height="\d+"/.test(t)) warn(p, 'image sans dimensions : ' + t.slice(0, 90));
  }
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { warn(p, 'JSON-LD invalide'); } }
  if (!/<link rel="canonical" href="https:\/\/loyb\.fr[^"]*">/.test(s)) warn(p, 'canonical manquant');
  const main = s.split('<main id="contenu">')[1].split('</main>')[0];
  const words = main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter((w) => /[a-zà-ÿ0-9]/i.test(w)).length;
  const types = [...s.matchAll(/"@type":"(\w+)"/g)].map((m) => m[1]).filter((t, i, a) => a.indexOf(t) === i && /FAQPage|BreadcrumbList|Article|CreativeWork|ProfessionalService|Service|Blog|CollectionPage|ContactPage|AboutPage/.test(t));
  rows.push([p, words, types.join(',')]);
}
console.table(rows.map(([p, w, t]) => ({ page: p, mots: w, schemas: t })));
console.log(issues ? `${issues} problème(s)` : 'Aucun problème');
