// Vérifie que chaque lien interne (href/src) de chaque page HTML pointe vers un fichier existant.
import fs from 'fs'; import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const pages = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { if (e.name.startsWith('.')||e.name==='_src'||e.name==='node_modules') continue; const p=path.join(d,e.name); e.isDirectory()?walk(p):p.endsWith('.html')&&pages.push(p);} })(root);
let bad = 0, n = 0;
for (const p of pages) {
  const s = fs.readFileSync(p,'utf8').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
  for (const m of s.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(u)) continue;
    u = u.split('#')[0].split('?')[0]; if (!u) continue; n++;
    const t = u.startsWith('/') ? path.join(root, u) : path.join(path.dirname(p), u);
    const ok = fs.existsSync(t) && (fs.statSync(t).isFile() || fs.existsSync(path.join(t,'index.html')));
    if (!ok) { bad++; console.log('CASSÉ', path.relative(root,p), '->', m[1]); }
  }
}
console.log(`${pages.length} pages, ${n} liens internes vérifiés, ${bad} cassé(s)`);
process.exitCode = bad ? 1 : 0;
