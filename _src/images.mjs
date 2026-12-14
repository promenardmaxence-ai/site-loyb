// Convertit les images sources en WebP aux tailles utiles (img/w/<nom>-<largeur>.webp)
// et prépare le logo + favicons. Usage : node _src/images.mjs
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const p = (...a) => path.join(ROOT, ...a);
fs.mkdirSync(p('img/w'), { recursive: true });

// nom de sortie, fichier source, largeurs, recadrage éventuel {w,h} (depuis le haut)
const JOBS = [
  ['lupalines-desktop', 'img/raw/lupalines-desktop.png', [720, 1440]],
  ['lupalines-mobile', 'img/raw/lupalines-mobile.png', [260, 520], { w: 780, h: 1647 }],
  ['greginstall-desktop', 'img/raw/greginstall-desktop.png', [720, 1440]],
  ['greginstall-mobile', 'img/raw/greginstall-mobile.png', [260, 520], { w: 780, h: 1647 }],
  ['leclatdesoi-desktop', 'img/capture_site_leclat_de_soi.jpeg', [720, 1440], { w: 1565, h: 978 }],
  ['lavandcaux-desktop', 'img/shot-lavandcaux.jpg', [720], { w: 800, h: 500 }],
  ['eclat-video', 'img/eclat-repas.png', [400, 610]],
  ['eclat-soda', 'img/eclat-soda.png', [400, 610]],
  ['stat-81', 'img/stat-81-pourcent.png', [480, 800]],
  ['meilleur-commercial', 'img/site-web-meilleur-commercial.png', [480, 800]],
  ['seo-vs-pub', 'img/seo-vs-pub.png', [480, 800]],
  ['lup-categorie', 'img/raw/lup-categorie.png', [720, 1440]],
  ['lup-produit', 'img/raw/lup-produit.png', [720, 1440]],
  ['lup-noel', 'img/raw/lup-noel.png', [720, 1440]],
  ['lup-journal', 'img/raw/lup-journal.png', [720, 1440]],
  ['lup-produit-mobile', 'img/raw/lup-produit-mobile.png', [260, 520], { w: 780, h: 1647 }],
  ['lup-categorie-mobile', 'img/raw/lup-categorie-mobile.png', [260, 520], { w: 780, h: 1647 }],
  ['maxence', 'img/Maxence_photo_film.jpeg', [480, 900]],
  ['portrait', 'img/loyb-creation-site-web-rouen.png', [400, 530]],
];

const sizes = {};
for (const [name, src, widths, crop] of JOBS) {
  if (!fs.existsSync(p(src))) { console.log('manquant', src); continue; }
  for (const w of widths) {
    let img = sharp(p(src));
    if (crop) img = img.extract({ left: 0, top: 0, width: crop.w, height: crop.h });
    const out = p('img/w', `${name}-${w}.webp`);
    const info = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(out);
    sizes[`${name}-${w}`] = [info.width, info.height];
    console.log(`${name}-${w}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} Ko`);
  }
}

// logo blanc recadré (en-tête et pied de page)
const logo = await sharp(p('img/Logo_transparent_loyb.png')).trim().resize({ height: 56 }).png({ compressionLevel: 9 }).toFile(p('img/logo-loyb.png'));
sizes['logo-loyb'] = [logo.width, logo.height];
console.log('logo-loyb.png', logo.width, 'x', logo.height);

// favicons depuis le « L. »
const L = sharp(p('Loyb_logo_L.png')).trim().resize(150, 150, { fit: 'contain', background: '#ffffff' }).extend({ top: 21, bottom: 21, left: 21, right: 21, background: '#ffffff' });
await L.clone().resize(32, 32).png().toFile(p('favicon-32.png'));
await L.clone().resize(180, 180).png().toFile(p('apple-touch-icon.png'));
await L.clone().resize(192, 192).png().toFile(p('icon-192.png'));

fs.writeFileSync(p('_src/image-sizes.json'), JSON.stringify(sizes, null, 1));
console.log('tailles enregistrées dans _src/image-sizes.json');
