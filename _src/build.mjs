// Génère toutes les pages HTML, le sitemap et robots.txt.
// Usage : node _src/build.mjs
import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { pathToFileURL } from 'url';
import { SITE } from './site.mjs';
import { renderPage, TODAY } from './layout.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const dir = path.join(ROOT, '_src/pages');
const pages = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.mjs') && f !== 'posts-index.mjs').sort()) {
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  pages.push(...mod.default);
}

const seen = new Set();
for (const pg of pages) {
  if (seen.has(pg.path)) throw new Error('page en double : ' + pg.path);
  seen.add(pg.path);
  const out = path.join(ROOT, pg.path);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // typographie française : espaces insécables dans les guillemets « … »
  // et avant : ; ? ! (texte visible uniquement : ni balises, ni <script>, ni <style>)
  const html = frenchSpaces(renderPage(pg).replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»'));
  fs.writeFileSync(out, html);
  pg._hash = contentHash(html);
}

function frenchSpaces(html) {
  // les blocs <script>/<style> sont gardés tels quels ; ailleurs, seul le texte entre les balises change
  return html.split(/(<(?:script|style)\b[\s\S]*?<\/(?:script|style)>)/i).map((chunk, i) => i % 2 ? chunk
    : chunk.split(/(<[^>]*>)/).map((part) => part.startsWith('<') ? part : part.replace(/ ([:;?!])(?=[\s<]|$)/g, '\u00A0$1')).join('')).join('');
}

// lastmod réel : la date ne change que si le contenu de la page (titre, description, <main>) a changé.
// Mémorisé dans _src/lastmod.json (versionné).
function contentHash(html) {
  const pick = (re) => (html.match(re) || [''])[0];
  return crypto.createHash('sha1').update(pick(/<title>[\s\S]*?<\/title>/) + pick(/<meta name="description"[^>]*>/) + pick(/<main[\s\S]*<\/main>/)).digest('hex').slice(0, 16);
}
const LM_FILE = path.join(ROOT, '_src/lastmod.json');
const lmOld = fs.existsSync(LM_FILE) ? JSON.parse(fs.readFileSync(LM_FILE, 'utf8')) : {};
const NOW = new Date().toISOString().slice(0, 10);
const lmNew = {};
for (const p of pages) {
  const prev = lmOld[p.path];
  lmNew[p.path] = { hash: p._hash, date: prev && prev.hash === p._hash ? prev.date : NOW };
}
fs.writeFileSync(LM_FILE, JSON.stringify(lmNew, null, 1) + '\n');
const changed = pages.filter((p) => lmNew[p.path].date === NOW && (!lmOld[p.path] || lmOld[p.path].hash !== p._hash));
if (changed.length) console.log(`contenu modifié : ${changed.map((p) => p.path).join(', ')}`);
console.log(`${pages.length} pages générées`);

// vérif. titres / descriptions uniques
for (const k of ['title', 'description']) {
  const m = new Map();
  for (const p of pages) { if (m.has(p[k])) console.warn(`⚠ ${k} identique : ${p.path} / ${m.get(p[k])}`); m.set(p[k], p.path); }
}

// sitemap (pages indexables uniquement)
const urls = pages.filter((p) => !p.noindex && p.path !== '/404.html').map((p) => {
  const loc = SITE.url + (p.path === '/index.html' ? '/' : p.path);
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${p.lastmod || lmNew[p.path].date}</lastmod>\n  </url>`;
});
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
// robots.txt : tout le monde est autorisé ; les robots des moteurs et des assistants IA sont nommés pour lever toute ambiguïté
const AI_BOTS = ['Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended', 'DuckAssistBot', 'MistralAI-User'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\n# moteurs de recherche et assistants IA (ChatGPT, Claude, Gemini, Perplexity, Copilot…)\n${AI_BOTS.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`sitemap : ${urls.length} URL`);

// llms.txt : résumé du site pour les assistants IA (ChatGPT, Perplexity…), généré depuis les pages
{
  const idx = pages.filter((p) => !p.noindex && !['/404.html', '/merci.html', '/mentions-legales.html', '/politique-confidentialite.html'].includes(p.path));
  const strip = (t) => String(t || '').replace(/\s*\|\s*Loyb.*$/, '').replace(/<[^>]+>/g, '');
  const line = (p) => `- [${strip(p.title)}](${SITE.url}${p.path === '/index.html' ? '/' : p.path}): ${p.description}`;
  const grp = (re) => idx.filter((p) => re.test(p.path)).map(line).join('\n');
  const blog = new Set((await import(pathToFileURL(path.join(dir, 'posts-index.mjs')).href)).POSTS.map((p) => p.href));
  const isCity = (p) => /^\/creation-site-internet-(?!rouen)/.test(p.path) || p.path === '/zones-intervention.html';
  const services = idx.filter((p) => !blog.has(p.path) && !isCity(p) && p.path !== '/actualites.html').map(line).join('\n');
  const txt = `# Loyb\n\n> Loyb est l'activité de ${SITE.owner}, créateur de sites internet et référenceur indépendant à Rouen (Normandie) : sites vitrines sur mesure dès ${SITE.prices.vitrine} €, boutiques en ligne, refonte, référencement naturel (SEO local), community management et formation. Devis gratuit sous 24 h.\n\nTéléphone : ${SITE.phone}. Zone : Rouen, la métropole rouennaise et la Normandie ; projets à distance partout en France.\n\n## Services et pages principales\n\n${services}\n\n## Zones d'intervention\n\n${idx.filter(isCity).map(line).join('\n')}\n\n## Blog\n\n${idx.filter((p) => blog.has(p.path)).map(line).join('\n')}\n`;
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), txt);
}

// liste pour les images de partage
fs.writeFileSync(path.join(ROOT, '_src/pages.json'), JSON.stringify(pages.map((p) => ({ path: p.path, og: p.og, title: p.ogTitle || p.title, kicker: p.ogKicker || (p.hero && p.hero.eyebrow) || 'Loyb', h1: p.hero && p.hero.h1 })), null, 1));

// ------------------------------------------------------------------ redirections 301
// Anciennes adresses -> nouvelles. Les deux mécanismes coexistent :
// .htaccess (vraie 301) + page de secours qui redirige si le .htaccess n'est pas lu.
const REDIRECTS = {
  '/creation-site-web-rouen.html': '/creation-site-internet-rouen.html',
  '/community-management-rouen.html': '/community-manager-rouen.html',
};
for (const [from, to] of Object.entries(REDIRECTS)) {
  fs.writeFileSync(path.join(ROOT, from), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | Loyb</title>
<link rel="canonical" href="${SITE.url}${to}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)})</script></head>
<body><p>Cette page a déménagé : <a href="${to}">${SITE.url}${to}</a></p></body></html>
`);
}

fs.writeFileSync(path.join(ROOT, '.htaccess'), `# loyb.fr — généré par _src/build.mjs
Options -Indexes
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On

# HTTPS + domaine sans www
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^(.*)$ https://loyb.fr/$1 [R=301,L]

# outils internes non publics
RewriteRule ^(_src|node_modules)(/|$) - [F,L]

# une seule adresse par page : /index.html -> /, adresse sans .html -> .html
RewriteCond %{THE_REQUEST} \\s/+index\\.html[\\s?] [NC]
RewriteRule ^index\\.html$ ${SITE.url}/ [R=301,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+?)/?$ ${SITE.url}/$1.html [R=301,L]
RewriteRule (^|/)(CLAUDE\\.md|package(-lock)?\\.json|\\.deploy-webhook)$ - [F,L]
</IfModule>

# anciennes adresses (redirections permanentes)
${Object.entries(REDIRECTS).map(([f, t]) => `Redirect 301 ${f} ${SITE.url}${t}`).join('\n')}

# compression
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml application/xml text/plain
</IfModule>

# cache navigateur
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 year"
ExpiresByType text/javascript "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType image/webp "access plus 30 days"
ExpiresByType image/png "access plus 30 days"
ExpiresByType image/jpeg "access plus 30 days"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
<IfModule mod_headers.c>
<FilesMatch "\\.(css|js|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\\.(webp|png|jpe?g)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`);
console.log('redirections + .htaccess écrits');

// contact.php : envoi du formulaire de devis (mail() Hostinger) vers SITE.email
fs.writeFileSync(path.join(ROOT, 'contact.php'), fs.readFileSync(path.join(ROOT, '_src/contact.php.tpl'), 'utf8').replace('__EMAIL__', SITE.email));
console.log('contact.php écrit');
