// Prévient Bing (et donc ChatGPT / Copilot), Yandex, Seznam… des pages du site via IndexNow.
// Usage : node _src/indexnow.mjs   (lancé automatiquement par deploy.sh après la mise en ligne)
import fs from 'fs';
import path from 'path';
import { SITE } from './site.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
// la clé est le nom du fichier .txt de 32 caractères hexadécimaux à la racine, qui contient la même valeur
const keyFile = fs.readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.log('IndexNow : pas de fichier clé, envoi ignoré'); process.exit(0); }
const key = keyFile.slice(0, -4);
const urlList = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE.url).host, key, keyLocation: `${SITE.url}/${keyFile}`, urlList }),
});
// 200 = reçu, 202 = reçu (clé en cours de vérification) ; 403 = clé introuvable en ligne ; 422 = URL hors du domaine
console.log(`IndexNow : ${urlList.length} URL envoyées → HTTP ${res.status}`);
