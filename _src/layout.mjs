// Gabarit commun : <head>, en-tête, pied de page, blocs réutilisables, JSON-LD.
import fs from 'fs';
import path from 'path';
import { SITE, fmtPrice } from './site.mjs';
import { POSTS } from './pages/posts-index.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const SIZES = JSON.parse(fs.readFileSync(path.join(ROOT, '_src/image-sizes.json'), 'utf8'));
export const TODAY = '2026-12-15';
export const VERSION = Date.now().toString(36);

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const VITRINE = fmtPrice(SITE.prices.vitrine);
export const SEO = fmtPrice(SITE.prices.seo);

// ------------------------------------------------------------------ icônes (un seul style : trait 1,75)
const ic = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  arrow: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  chevron: ic('<path d="M6 9l6 6 6-6"/>'),
  phone: ic('<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/>'),
  monitor: ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  bag: ic('<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 016 0"/>'),
  search: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  refresh: ic('<path d="M20 11a8 8 0 00-14.8-4M4 4v4h4"/><path d="M4 13a8 8 0 0014.8 4M20 20v-4h-4"/>'),
  store: ic('<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0z"/><path d="M10 20v-5h4v5"/>'),
  chat: ic('<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>'),
  cap: ic('<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
  pin: ic('<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  mobile: ic('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  speed: ic('<path d="M12 14l4-4"/><path d="M3.5 18a9 9 0 1117 0"/>'),
  shield: ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>'),
  pen: ic('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>'),
  chart: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>'),
  link: ic('<path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>'),
  card: ic('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>'),
  gift: ic('<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s0 4 4 4zM12 8s1.5-5 4-4 0 4-4 4z"/>'),
  book: ic('<path d="M4 4h6a3 3 0 013 3v13a2.5 2.5 0 00-2.5-2.5H4V4zM20 4h-6a3 3 0 00-3 3"/><path d="M20 4v13.5h-6.5A2.5 2.5 0 0011 20"/>'),
  star: ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  camera: ic('<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>'),
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2.2L14.3 2C11 2 10.3 4.4 10.3 6v2.5H8V12h2.3v10H14V12h3.1l.4-3.5H14z"/></svg>',
  instagram: ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
};

// ------------------------------------------------------------------ navigation
export const SERVICES = [
  { href: '/creation-site-internet-rouen.html', label: 'Création de site internet', short: 'Site vitrine sur mesure', icon: 'monitor' },
  { href: '/creation-site-e-commerce-rouen.html', label: 'Boutique en ligne', short: 'Site e-commerce', icon: 'bag' },
  { href: '/refonte-site-internet-rouen.html', label: 'Refonte de site', short: 'Moderniser un site existant', icon: 'refresh' },
  { href: '/site-internet-artisan-commercant-rouen.html', label: 'Artisans & commerçants', short: 'Un site pensé pour votre métier', icon: 'store' },
  { href: '/referencement-naturel-rouen.html', label: 'Référencement naturel', short: 'Être trouvé sur Google', icon: 'search' },
  { href: '/community-manager-rouen.html', label: 'Community manager', short: 'Réseaux sociaux & contenus', icon: 'chat' },
];
export const CITIES = [
  { href: '/creation-site-internet-rouen.html', label: 'Rouen' },
  { href: '/creation-site-internet-elbeuf.html', label: 'Elbeuf' },
  { href: '/creation-site-internet-sotteville-les-rouen.html', label: 'Sotteville-lès-Rouen' },
  { href: '/creation-site-internet-mont-saint-aignan.html', label: 'Mont-Saint-Aignan' },
  { href: '/creation-site-internet-bois-guillaume.html', label: 'Bois-Guillaume' },
  { href: '/creation-site-internet-le-grand-quevilly.html', label: 'Le Grand-Quevilly' },
  { href: '/creation-site-internet-darnetal.html', label: 'Darnétal' },
  { href: '/creation-site-internet-le-petit-quevilly.html', label: 'Le Petit-Quevilly' },
  { href: '/creation-site-internet-saint-etienne-du-rouvray.html', label: 'Saint-Étienne-du-Rouvray' },
  { href: '/creation-site-internet-canteleu.html', label: 'Canteleu' },
  { href: '/creation-site-internet-maromme.html', label: 'Maromme' },
  { href: '/creation-site-internet-montville.html', label: 'Montville' },
  { href: '/creation-site-internet-oissel.html', label: 'Oissel' },
  { href: '/creation-site-internet-le-havre.html', label: 'Le Havre' },
];
export const METIERS = [
  { href: '/creation-boutique-en-ligne-createur-artisan.html', label: 'Créateurs & artisans d’art', kw: 'boutique en ligne pour créateur et artisan', icon: 'gift', text: 'Vendre vos créations en ligne, partout en France, sans ressembler à toutes les boutiques.' },
  { href: '/site-internet-artisan-commercant-rouen.html', label: 'Artisans & commerçants', kw: 'site internet pour artisan à Rouen', icon: 'store', text: 'Boulangers, fleuristes, garagistes, boutiques : être trouvé dans le quartier et faire venir en magasin.' },
  { href: '/site-internet-entreprise-batiment-rouen.html', label: 'Bâtiment & BTP', kw: 'site internet pour entreprise du bâtiment', icon: 'shield', text: 'Plombiers, électriciens, menuisiers, enseignistes : des chantiers en photo et des demandes de devis.' },
  { href: '/site-internet-restaurant-rouen.html', label: 'Restaurants', kw: 'site internet de restaurant à Rouen', icon: 'book', text: 'Une carte lisible sur téléphone, la réservation en un geste et une fiche Google à jour.' },
  { href: '/site-internet-coiffeur-institut-beaute-rouen.html', label: 'Coiffeurs & instituts', kw: 'site internet pour coiffeur à Rouen', icon: 'camera', text: 'Prestations, tarifs, prise de rendez-vous et photos qui donnent envie de pousser la porte.' },
  { href: '/site-internet-therapeute-praticien-rouen.html', label: 'Thérapeutes & praticiens', kw: 'site internet pour thérapeute à Rouen', icon: 'user', text: 'Ostéopathes, naturopathes, coachs, psychologues : inspirer confiance et remplir l’agenda.' },
];
// carte de lien vers un métier ou une ville (même style que « À voir aussi »)
export const metierLink = (href) => { const m = METIERS.find((x) => x.href === href); return [m.href, m.kw.charAt(0).toUpperCase() + m.kw.slice(1), 'Par métier']; };
export const cityLink = (href) => { const c = CITIES.find((x) => x.href === href); return [c.href, `Création de site internet à ${c.label}`, 'Ville']; };

// étapes de méthode propres à chaque page
export function stepsBlock(items, title = 'Comment se déroule le <em>projet</em>') {
  return `<section class="tight"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Méthode</span><h2>${title}</h2></div>
  <ol class="steps">${items.map(([t, d]) => `<li class="reveal"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>`;
}

// avis clients : SITE.reviews (avis Google recopiés) + SITE.reviewsSummary (note globale).
export function reviewsBlock() {
  const list = SITE.reviews || [];
  if (!list.length) return '<!-- TODO — Avis clients : renseigner des avis dans _src/site.mjs (reviews). -->';
  const stars = (n) => `<span class="rv-stars" aria-label="${n} sur 5">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>`;
  const initials = (name) => name.split(/[.\s]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  const text = (t) => esc(t).replace(/\n\n+/g, '<br><br>').replace(/\n/g, '<br>');
  const sub = (r) => r.company
    ? `${esc(r.company)}${r.url ? ` · <a href="${r.url}" target="_blank" rel="noopener">voir le site</a>` : ''}`
    : 'Avis Google';
  const s = SITE.reviewsSummary;
  // bouton « Laisser un avis » : lien Google officiel si renseigné, sinon recherche Google de la fiche (qui propose « Écrire un avis »)
  const reviewHref = SITE.googleReviewUrl || 'https://www.google.com/search?q=Loyb+Rouen+avis';
  const reviewBtn = `${SITE.googleReviewUrl ? '' : '<!-- TODO — remplacer par le lien « Demander des avis » de la fiche Google : googleReviewUrl dans _src/site.mjs -->'}<a class="btn btn-primary rv-btn" href="${reviewHref}" target="_blank" rel="noopener">Laisser un avis<span class="sr-only"> sur Google (nouvel onglet)</span></a>`;
  const score = s ? `<div class="rv-score reveal"><span class="rv-score-num">${Number(s.rating).toFixed(1).replace('.', ',')}</span><span class="rv-score-meta">${stars(Math.round(s.rating))}${SITE.googleReviewsPageUrl ? `<a class="rv-count" href="${SITE.googleReviewsPageUrl}" target="_blank" rel="noopener"><b>${s.count} avis</b> sur Google<span class="sr-only"> (nouvel onglet)</span></a>` : `<span><b>${s.count} avis</b> sur Google</span>`}</span>${reviewBtn}</div>` : '';
  // bande qui défile en continu : la liste est écrite deux fois (la 2e copie est masquée aux lecteurs d'écran)
  const card = (r, i, dup) => `<figure class="card rv-card"${dup ? ' aria-hidden="true"' : ''}>${r.rating ? stars(r.rating) : ''}<blockquote>${text(r.text)}</blockquote>${r.text.length > 170 ? `<button type="button" class="rv-more" aria-expanded="false"${dup ? ' tabindex="-1"' : ''}>Lire la suite</button>` : ''}<figcaption><span class="rv-ava t${i % 3}" aria-hidden="true">${initials(r.name)}</span><span class="rv-who"><b>${esc(r.name)}</b><span>${dup ? sub(r).replace('<a ', '<a tabindex="-1" ') : sub(r)}</span></span></figcaption></figure>`;
  return `<section class="alt rv"><div class="wrap">
  <div class="rv-head"><div class="sec-head"><span class="eyebrow">Avis clients</span><h2>Ce qu'en disent mes <em>clients</em></h2></div>${score}</div>
</div>
<div class="rv-marquee reveal"><div class="rv-track"><div class="rv-group">${list.map((r, i) => card(r, i)).join('')}</div><div class="rv-group" aria-hidden="true">${list.map((r, i) => card(r, i, true)).join('')}</div></div></div>
<div class="wrap"><p class="rv-foot">${SITE.googleReviewsPageUrl ? `<a class="link" href="${SITE.googleReviewsPageUrl}" target="_blank" rel="noopener">Voir mes avis Google</a>` : ''}</p></div></section>`;
}

// vidéos de clients (SITE.clientVideos) + invitation à envoyer la sienne
export function clientVideosBlock({ invite = true } = {}) {
  const list = SITE.clientVideos || [];
  if (!list.length) return '';
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('Ma vidéo pour Loyb')}&body=${encodeURIComponent('Bonjour Maxence,\n\nVoici ma vidéo (ou le lien vers ma publication) :\n\nNom de mon entreprise :\nJ’accepte que ma vidéo soit affichée sur loyb.fr : oui / non\n')}`;
  const item = (v) => `<article class="cv-item reveal">
      <div class="fb-card fb-video cv-video"><a class="fb-ph" href="${v.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${ICON.facebook}<span>${esc(v.name)}</span><em>Voir sur Facebook</em></a><iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false&width=267&height=476" width="267" height="476" loading="lazy" scrolling="no" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen title="Vidéo de ${esc(v.name)} à propos de Loyb"></iframe></div>
      <div class="cv-copy">
        <blockquote cite="${v.url}">« ${esc(v.quote)} »</blockquote>
        <p class="cv-who"><b>${esc(v.name)}</b><span>${esc(v.place)}</span></p>
        <p class="cv-links"><a class="link" href="${v.url}" target="_blank" rel="noopener">Voir sur Facebook<span class="sr-only"> la vidéo de ${esc(v.name)} (nouvel onglet)</span></a>${v.site ? `<a class="link" href="${v.site}" target="_blank" rel="noopener">Voir son site<span class="sr-only"> (nouvel onglet)</span></a>` : ''}</p>
      </div>
    </article>`;
  return `<section class="white cv" id="ils-parlent-de-nous"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Vidéos de clients</span><h2>Ils parlent de <em>nous</em></h2></div>
  <div class="${invite ? 'cv-grid' : 'cv-solo'}">
    <div class="cv-list">${list.map(item).join('')}</div>
    ${invite ? `<aside class="cv-invite reveal">
      <h3>Vous êtes client ? À vous de jouer</h3>
      <p>Racontez votre projet en vidéo : elle sera affichée ici, avec un lien vers votre site.</p>
      <ol>
        <li><b>Filmez-vous</b> au téléphone, à la verticale, 30 à 60 secondes.</li>
        <li><b>Dites</b> qui vous êtes, ce que nous avons fait ensemble et ce que ça a changé.</li>
        <li><b>Publiez-la</b> en identifiant Loyb, ou envoyez-la-moi par e-mail.</li>
      </ol>
      <a class="btn btn-primary" href="${mail}">Envoyer ma vidéo ${ICON.arrow}</a>
    </aside>` : ''}
  </div>
</div></section>`;
}

// ------------------------------------------------------------------ images
// <picture> WebP à partir de img/w/<nom>-<largeur>.webp
export function pic(name, alt, { widths, sizes = '100vw', eager = false, cls = '' } = {}) {
  const ws = widths || Object.keys(SIZES).filter((k) => k.startsWith(name + '-') && /^\d+$/.test(k.slice(name.length + 1))).map((k) => +k.slice(name.length + 1)).sort((a, b) => a - b);
  if (!ws.length) throw new Error('image inconnue : ' + name);
  const big = ws[ws.length - 1];
  const [w, h] = SIZES[`${name}-${big}`];
  const srcset = ws.map((x) => `/img/w/${name}-${x}.webp ${SIZES[`${name}-${x}`][0]}w`).join(', ');
  return `<img src="/img/w/${name}-${big}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

// mockup ordinateur (+ téléphone facultatif)
export function mockup({ desk, phone, alt, altPhone, eager = false, tag = '', sizes = '(min-width: 960px) 640px, 92vw' }) {
  return `<div class="mock">
  ${tag}
  <div class="mock-laptop"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="screen">${pic(desk, alt, { sizes, eager })}</div></div>
  <div class="mock-base" aria-hidden="true"></div>
  ${phone ? `<div class="mock-phone"><div class="screen">${pic(phone, altPhone || alt + ' — version mobile', { sizes: '180px', eager })}</div></div>` : ''}
</div>`;
}

// ------------------------------------------------------------------ projets (données réelles uniquement)
export const PROJECTS = {
  lupalines: {
    name: 'Les Lupalines', url: 'https://www.leslupalines.fr', display: 'leslupalines.fr',
    sector: 'Bijoux en cuir recyclé faits main, près de Rouen', type: 'Site e-commerce + référencement naturel',
    desk: 'lupalines-desktop', phone: 'lupalines-mobile',
    alt: "Page d'accueil du site e-commerce Les Lupalines, bijoux en cuir recyclé faits main près de Rouen",
    text: "Site e-commerce sur mesure pour une créatrice de bijoux en cuir recyclé près de Rouen : boutique, pages catégories, journal, paiement sécurisé et référencement naturel.",
    caseStudy: '/realisations/les-lupalines.html',
  },
  leclatdesoi: {
    name: "L'éclat de soi", url: 'https://www.leclatdesoi.fr/', display: 'leclatdesoi.fr',
    sector: 'Nutrition et bien-être, Montville (près de Rouen)', type: 'Site vitrine',
    desk: 'leclatdesoi-desktop',
    alt: "Site vitrine de L'éclat de soi, espace nutrition et bien-être à Montville près de Rouen",
    text: "Un site vitrine pour un cabinet de nutrition et de bien-être : présentation de l'accompagnement, prise de rendez-vous directe.",
    caseStudy: '/realisations/leclat-de-soi.html',
  },
  greginstall: {
    name: 'Greg Install', url: 'https://greginstall.com/', display: 'greginstall.com',
    sector: 'Fabrication et pose d’enseignes', type: 'Site vitrine',
    desk: 'greginstall-desktop', phone: 'greginstall-mobile',
    alt: "Site vitrine de Greg Install, fabricant et installateur d'enseignes",
    text: "Un site vitrine qui met en avant les réalisations d'un fabricant-installateur d'enseignes, avec une demande de devis en ligne.",
  },
  lavandcaux: {
    name: 'Lav and Caux', url: null, display: null,
    sector: 'Conciergerie haut de gamme, Seine-Maritime', type: 'Site vitrine',
    desk: 'lavandcaux-desktop',
    alt: 'Site vitrine de Lav and Caux, conciergerie haut de gamme en Seine-Maritime',
    text: "Un site vitrine pour une conciergerie haut de gamme : présentation des services et de la zone d'intervention.",
    todo: 'TODO — adresse en ligne du site Lav and Caux à fournir (l’ancienne adresse de test ne répond plus).',
  },
  eclatsocial: {
    name: "L'éclat de soi — réseaux sociaux", url: 'https://www.facebook.com/profile.php?id=61574748990851', display: 'Facebook',
    sector: 'Nutrition et bien-être', type: 'Community management & vidéo',
    img: 'eclat-video',
    alt: "Vidéo courte réalisée par Loyb pour les réseaux sociaux de L'éclat de soi",
    text: "Des vidéos courtes tournées en cabine pour les réseaux sociaux : conseils, coulisses et parcours de clientes.",
    linkLabel: 'Voir la page Facebook',
  },
};

export function workCard(key, { lvl = 'h3' } = {}) {
  const p = PROJECTS[key];
  const visual = p.desk
    ? `<div class="work-visual"><div class="mock-laptop"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="screen">${pic(p.desk, p.alt, { sizes: '(min-width:1100px) 360px, (min-width:720px) 45vw, 90vw', widths: [720] })}</div></div></div>`
    : `<div class="work-visual" style="padding:0">${pic(p.img, p.alt, { sizes: '(min-width:1100px) 380px, 90vw', widths: [400, 610], cls: 'cover' })}</div>`;
  const link = p.caseStudy
    ? `<a class="link" href="${p.caseStudy}">Lire l'étude de cas</a>`
    : p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">${p.linkLabel || 'Voir le projet'}<span class="sr-only"> ${esc(p.name)} (nouvel onglet)</span></a>`
    : '';
  return `<article class="work reveal">
  ${visual}
  <div class="work-body">
    <div class="work-meta"><span class="tag">${esc(p.type)}</span></div>
    <${lvl}>${esc(p.name)}</${lvl}>
    <p><b>${esc(p.sector)}</b>. ${esc(p.text)}</p>
    ${link}
  </div>
</article>`;
}

// carte « projet phare » Les Lupalines
export function featureLupalines({ heading = 'h3', eager = false } = {}) {
  const p = PROJECTS.lupalines;
  return `<article class="feature reveal">
  <div class="feature-visual">${mockup({ desk: p.desk, phone: p.phone, alt: p.alt, eager, sizes: '(min-width: 960px) 600px, 88vw' })}</div>
  <div class="feature-copy">
    <span class="badge">Projet phare</span>
    <${heading} class="display">Les Lupalines · Boutique en ligne</${heading}>
    <p>${esc(p.text)}</p>
    <div class="row"><a class="btn btn-primary" href="${p.caseStudy}">Voir l'étude de cas ${ICON.arrow}</a><a class="btn btn-ghost" href="${p.url}" target="_blank" rel="noopener">Voir leslupalines.fr<span class="sr-only"> (nouvel onglet)</span></a></div>
  </div>
</article>`;
}

// bloc « Réalisation liée »
export function relatedProject(key = 'greginstall') {
  const keys = [key, ...['greginstall', 'leclatdesoi', 'lupalines'].filter((k) => k !== key)].slice(0, 3);
  return `<section class="alt"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Réalisations</span><h2>Des exemples <em>concrets</em></h2></div>
  <div class="grid g3">${keys.map((k) => workCard(k)).join('')}</div>
</div></section>`;
}

// FAQ (HTML + JSON-LD)
export function faqBlock(faq, title = 'Questions fréquentes') {
  if (!faq || !faq.length) return '';
  return `<section><div class="wrap"><div class="split wide-right" style="align-items:start">
  <div class="sec-head" style="margin:0"><span class="eyebrow">FAQ</span><h2>${title}</h2></div>
  <div class="faq">${faq.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}</div>
</div></div></section>`;
}
const faqSchema = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });

// liens vers d'autres pages
// ------------------------------------------------------------------ articles conseillés (maillage vers le blog)
const READS = {
  '/creation-site-internet-rouen.html': ['/pages-indispensables-site-vitrine.html', '/creer-site-internet-entreprise-etapes.html', '/article-prix-site-web-rouen.html'],
  '/creation-site-e-commerce-rouen.html': ['/site-vitrine-ou-boutique-en-ligne-rouen.html', '/creer-site-internet-entreprise-etapes.html', '/site-internet-ou-page-facebook.html'],
  '/referencement-naturel-rouen.html': ['/prix-referencement-naturel-rouen.html', '/referencement-intelligence-artificielle-chatgpt.html', '/erreurs-petit-site-introuvable-google.html'],
  '/refonte-site-internet-rouen.html': ['/signes-refaire-site-internet.html', '/erreurs-petit-site-introuvable-google.html', '/test-5-secondes-site-internet.html'],
  '/site-internet-artisan-commercant-rouen.html': ['/test-5-secondes-site-internet.html', '/fiche-google-business-profile-commercants-rouen.html', '/site-internet-ou-page-facebook.html'],
  '/community-manager-rouen.html': ['/prix-community-manager-rouen.html', '/site-internet-ou-page-facebook.html', '/fiche-google-business-profile-commercants-rouen.html'],
  '/formateur-creation-site-web-rouen.html': ['/pages-indispensables-site-vitrine.html', '/creer-site-internet-entreprise-etapes.html', '/test-5-secondes-site-internet.html'],
  '/creation-boutique-en-ligne-createur-artisan.html': ['/site-vitrine-ou-boutique-en-ligne-rouen.html', '/site-internet-ou-page-facebook.html', '/referencement-intelligence-artificielle-chatgpt.html'],
  '/site-internet-entreprise-batiment-rouen.html': ['/fiche-google-business-profile-commercants-rouen.html', '/article-prix-site-web-rouen.html', '/prix-referencement-naturel-rouen.html'],
  '/site-internet-restaurant-rouen.html': ['/fiche-google-business-profile-commercants-rouen.html', '/prix-community-manager-rouen.html', '/article-prix-site-web-rouen.html'],
  '/site-internet-coiffeur-institut-beaute-rouen.html': ['/fiche-google-business-profile-commercants-rouen.html', '/prix-community-manager-rouen.html', '/creer-site-internet-entreprise-etapes.html'],
  '/site-internet-therapeute-praticien-rouen.html': ['/test-5-secondes-site-internet.html', '/creer-site-internet-entreprise-etapes.html', '/delai-apparaitre-google-nouveau-site.html'],
  '/site-internet-par-metier.html': ['/pages-indispensables-site-vitrine.html', '/site-internet-ou-page-facebook.html', '/article-prix-site-web-rouen.html'],
  '/zones-intervention.html': ['/agence-web-ou-freelance-rouen.html', '/article-prix-site-web-rouen.html', '/fiche-google-business-profile-commercants-rouen.html'],
};
const CITY_READS = ['/agence-web-ou-freelance-rouen.html', '/article-prix-site-web-rouen.html', '/creer-site-internet-entreprise-etapes.html'];
export function readsBlock(path) {
  const list = READS[path] || (/^\/creation-site-internet-(?!rouen)/.test(path) ? CITY_READS : null);
  if (!list) return '';
  const posts = list.map((h) => POSTS.find((p) => p.href === h)).filter(Boolean);
  return `<section class="tight"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Le blog</span><h2>À lire avant de vous <em>lancer</em></h2></div>
  <div class="related">${posts.map((p) => `<a href="${p.href}" class="reveal"><small>${p.cat} · ${p.read}</small><b>${p.title}</b><span>Lire l’article →</span></a>`).join('')}</div>
</div></section>`;
}

// ------------------------------------------------------------------ l'auteur (E-E-A-T)
export const PERSON_ID = SITE.url + '/#maxence';
export function personSchema() {
  return { '@type': 'Person', '@id': PERSON_ID, name: SITE.owner, jobTitle: 'Créateur de sites internet et référenceur', url: SITE.url + '/a-propos.html', image: SITE.url + '/img/w/maxence-900.webp', worksFor: { '@id': SITE.url + '/#loyb' }, knowsAbout: ['Création de sites internet', 'Référencement naturel', 'SEO local', 'Community management', 'E-commerce'], address: { '@type': 'PostalAddress', addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: 'FR' } };
}

export function seeAlso(items, title = 'À voir aussi') {
  if (!items || !items.length) return '';
  return `<section class="tight see-also"><div class="wrap">
  <h2 class="sr-only">${title}</h2>
  <div class="related">${items.map(([href, label, kicker]) => `<a href="${href}" class="reveal"><small>${kicker || 'À voir aussi'}</small><b>${label}</b><span>Découvrir →</span></a>`).join('')}</div>
</div></section>`;
}

export function ctaBand({ title = 'Parlons de votre <em>projet</em>', text = "Premier échange gratuit et sans engagement. Réponse sous 24 h.", btn = 'Demander un devis gratuit' } = {}) {
  return `<section><div class="wrap"><div class="cta-band reveal">
  <span class="eyebrow">Devis gratuit</span>
  <h2>${title}</h2>
  <p>${text}</p>
  <div class="row"><a class="btn btn-primary" href="/contact.html">${btn} ${ICON.arrow}</a><a class="btn btn-ghost" href="tel:${SITE.phoneIntl}">${ICON.phone} ${SITE.phone}</a></div>
</div></div></section>`;
}

export function todo(title, text) {
  return `<!-- TODO — ${title} : ${String(text).replace(/--/g, '—')} -->`;
}

// ------------------------------------------------------------------ en-tête / pied
function header(current) {
  const cur = (h) => (h === current ? ' aria-current="page"' : '');
  return `<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-head">
  <div class="wrap">
    <a class="logo" href="/" aria-label="Loyb — accueil"><img src="/img/logo-loyb.png" alt="Loyb" width="99" height="28" style="width:auto;height:24px;border-radius:0"></a>
    <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    <nav class="nav" id="menu" aria-label="Navigation principale">
      <ul>
        <li class="has-sub">
          <button class="nav-sub-btn" type="button" aria-expanded="false" aria-controls="sub-services">Services ${ICON.chevron}</button>
          <ul class="sub" id="sub-services">
            ${SERVICES.map((s) => `<li><a href="${s.href}"${cur(s.href)}>${s.label}<small>${s.short}</small></a></li>`).join('\n            ')}
            <li><a href="/site-internet-par-metier.html"${cur('/site-internet-par-metier.html')}>Par métier<small>Restaurant, artisan, bâtiment, beauté…</small></a></li>
            <li><a href="/zones-intervention.html"${cur('/zones-intervention.html')}>Zones d'intervention<small>Rouen et alentours</small></a></li>
          </ul>
        </li>
        <li><a href="/realisations.html"${cur('/realisations.html')}>Réalisations</a></li>
        <li><a href="/actualites.html"${cur('/actualites.html')}>Blog</a></li>
        <li><a href="/contact.html"${cur('/contact.html')}>Contact</a></li>
      </ul>
      <a class="btn btn-primary" href="/contact.html">Devis gratuit</a>
    </nav>
  </div>
</header>`;
}

function footer() {
  const a = SITE.address;
  return `<footer class="site-foot">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <a href="/" aria-label="Loyb — accueil"><img src="/img/logo-loyb.png" alt="Loyb" width="99" height="28" loading="lazy"></a>
        <p>Création de sites internet, référencement naturel, community management et formation, à Rouen et en Normandie.</p>
        <address>
          ${a.city}, Normandie<br>
          <a href="tel:${SITE.phoneIntl}">${SITE.phone}</a><br>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </address>
        <div class="socials">
          <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Loyb sur Facebook (nouvel onglet)">${ICON.facebook}</a>
          <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Loyb sur Instagram (nouvel onglet)">${ICON.instagram}</a>
        </div>
      </div>
      <div><p class="foot-h">Services</p><ul>${SERVICES.map((s) => `<li><a href="${s.href}">${s.label}</a></li>`).join('')}<li><a href="/formateur-creation-site-web-rouen.html">Formation</a></li></ul></div>
      <div><p class="foot-h">Métiers</p><ul>${METIERS.map((m) => `<li><a href="${m.href}">${m.label}</a></li>`).join('')}<li><a href="/site-internet-par-metier.html">Tous les métiers</a></li></ul></div>
      <div><p class="foot-h">Villes</p><ul>${CITIES.map((c) => `<li><a href="${c.href}">Site internet ${c.label}</a></li>`).join('')}<li><a href="/zones-intervention.html">Zones d'intervention</a></li></ul></div>
      <div><p class="foot-h">Loyb</p><ul><li><a href="/realisations.html">Réalisations</a></li><li><a href="/realisations/les-lupalines.html">Étude de cas Les Lupalines</a></li><li><a href="/realisations/leclat-de-soi.html">Étude de cas L’éclat de soi</a></li>${SITE.googleReviewsPageUrl ? `<li><a href="${SITE.googleReviewsPageUrl}" target="_blank" rel="noopener">Voir mes avis Google</a></li>` : ''}<li><a href="/actualites.html">Blog</a></li><li><a href="/article-prix-site-web-rouen.html">Prix d'un site vitrine</a></li><li><a href="/a-propos.html">À propos</a></li><li><a href="/contact.html">Contact & devis</a></li>${SITE.googleReviewUrl ? `<li><a href="${SITE.googleReviewUrl}" target="_blank" rel="noopener">Laisser un avis Google</a></li>` : '<!-- TODO — lien « Laisser un avis Google » : renseigner googleReviewUrl dans _src/site.mjs -->'}<li><a href="/mentions-legales.html">Mentions légales</a></li><li><a href="/politique-confidentialite.html">Confidentialité</a></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© 2026 Loyb — ${SITE.owner}, ${a.city} (Normandie)</span><span>Site conçu et référencé par Loyb</span></div>
  </div>
</footer>
<div class="mobile-bar" aria-label="Contact rapide">
  <a class="btn call" href="tel:${SITE.phoneIntl}">${ICON.phone} Appeler</a>
  <a class="btn btn-primary" href="/contact.html">Devis gratuit</a>
</div>`;
}

function breadcrumbs(crumbs) {
  return `<nav class="crumbs" aria-label="Fil d'Ariane"><ol>${crumbs.map(([label, href], i) => (i < crumbs.length - 1 && href ? `<li><a href="${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`)).join('')}</ol></nav>`;
}
const crumbSchema = (crumbs) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([label, href], i) => ({ '@type': 'ListItem', position: i + 1, name: strip(label), ...(href ? { item: SITE.url + href } : {}) })) });

// ------------------------------------------------------------------ hero de page
export function pageHero({ crumbs, eyebrow, h1, lede, ctas = true, meta = '', ctaLabel = 'Demander un devis gratuit', secondary = ['/realisations.html', 'Voir mes réalisations'], extra = '' }) {
  return `<header class="hero page-hero dark">
  <div class="wrap">
    ${breadcrumbs(crumbs)}
    <div style="margin-top:clamp(34px,5vw,64px)">
      ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
      <h1>${h1}</h1>
      ${lede ? `<p class="lede">${lede}</p>` : ''}
      ${ctas ? `<div class="row"><a class="btn btn-primary" href="/contact.html">${ctaLabel} ${ICON.arrow}</a>${secondary ? `<a class="btn btn-ghost" href="${secondary[0]}">${secondary[1]}</a>` : ''}<a class="hero-tel" href="tel:${SITE.phoneIntl}">${ICON.phone} ${SITE.phone}</a></div>` : ''}
      ${meta ? `<div class="hero-meta">${meta}</div>` : ''}
      ${extra}
    </div>
  </div>
</header>`;
}

// ------------------------------------------------------------------ page complète
export function renderPage(pg) {
  const url = SITE.url + (pg.path === '/index.html' ? '/' : pg.path);
  const crumbs = pg.crumbs ? [['Accueil', '/'], ...pg.crumbs] : null;
  const og = `${SITE.url}/img/og/${pg.og || pg.path.replace(/^\//, '').replace(/\//g, '-').replace(/\.html$/, '')}.jpg`;
  const schemas = [...(pg.schema || [])];
  if (crumbs) schemas.push(crumbSchema(crumbs.map(([l, h], i) => [l, i === crumbs.length - 1 ? pg.path : h])));
  if (pg.faq && pg.faq.length) schemas.push(faqSchema(pg.faq));

  if (pg.title.length > 60) console.warn(`⚠ title > 60 (${pg.title.length}) : ${pg.path}`);
  if (pg.description.length > 155) console.warn(`⚠ description > 155 (${pg.description.length}) : ${pg.path}`);

  const hero = pg.heroHtml || (pg.hero === false ? '' : pageHero({ crumbs, ...pg.hero }));
  const body = [hero, pg.body || '', pg.steps ? stepsBlock(pg.steps, pg.stepsTitle) : '', pg.related ? relatedProject(pg.related) : '', pg.reviews ? reviewsBlock() : '', faqBlock(pg.faq, pg.faqTitle), readsBlock(pg.path), seeAlso(pg.seeAlso), pg.cta === false ? '' : ctaBand(pg.cta || {})].join('\n');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${pg.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#0B1020">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${VERSION}">
${pg.preload || ''}
<meta property="og:type" content="${pg.ogType || 'website'}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Loyb">
<meta property="og:title" content="${esc(pg.ogTitle || pg.title)}">
<meta property="og:description" content="${esc(pg.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(pg.ogTitle || pg.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pg.ogTitle || pg.title)}">
<meta name="twitter:description" content="${esc(pg.description)}">
<meta name="twitter:image" content="${og}">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
<script>document.documentElement.classList.add('js')</script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');
(function(){var done=false,ev=['scroll','pointerdown','keydown','touchstart'];function go(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,go)});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}';document.head.appendChild(s)}ev.forEach(function(e){addEventListener(e,go,{passive:true,once:true})});addEventListener('load',function(){setTimeout(go,5000)})})();</script>
</head>
<body>
${header(pg.path)}
<main id="contenu">
${body}
</main>
${footer()}
<script src="/js/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;
}

// ------------------------------------------------------------------ schéma de l'entreprise (accueil)
export function businessSchema() {
  const a = SITE.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SITE.url + '/#loyb',
    name: 'Loyb',
    description: 'Création de sites internet, référencement naturel, community management et formation à Rouen et en Normandie.',
    url: SITE.url + '/',
    logo: SITE.url + '/img/logo-loyb.png',
    image: SITE.url + '/img/og/index.jpg',
    telephone: SITE.phoneIntl,
    email: SITE.email,
    founder: personSchema(),
    knowsAbout: ['Création de site internet', 'Site vitrine', 'Boutique en ligne', 'Refonte de site internet', 'Référencement naturel', 'Référencement local', 'Community management', 'Formation au web'],
    contactPoint: { '@type': 'ContactPoint', telephone: SITE.phoneIntl, email: SITE.email, contactType: 'customer service', areaServed: 'FR', availableLanguage: 'French' },
    address: { '@type': 'PostalAddress', postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    areaServed: SITE.areaServed.map((c) => ({ '@type': 'City', name: c })),
    priceRange: `À partir de ${SITE.prices.vitrine} €`,
    makesOffer: [
      { '@type': 'Offer', name: 'Création de site vitrine', price: SITE.prices.vitrine, priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', minPrice: SITE.prices.vitrine, priceCurrency: 'EUR' }, url: SITE.url + '/creation-site-internet-rouen.html' },
      { '@type': 'Offer', name: 'Référencement naturel (SEO)', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: SITE.prices.seo, priceCurrency: 'EUR', unitText: 'MON' }, url: SITE.url + '/referencement-naturel-rouen.html' },
    ],
    sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.pagesJaunes, SITE.googleReviewsPageUrl].filter(Boolean),
    ...(SITE.googleReviewsPageUrl ? { hasMap: SITE.googleReviewsPageUrl } : {}),
  };
}

export function serviceSchema(name, path, description, extra = {}) {
  return { '@context': 'https://schema.org', '@type': 'Service', name, serviceType: name, description, url: SITE.url + path, provider: { '@type': 'ProfessionalService', '@id': SITE.url + '/#loyb', name: 'Loyb', telephone: SITE.phoneIntl, address: { '@type': 'PostalAddress', postalCode: SITE.address.postalCode, addressLocality: SITE.address.city, addressCountry: 'FR' } }, ...extra };
}

export function articleSchema(pg, { published, modified, image }) {
  return { '@context': 'https://schema.org', '@type': 'Article', headline: strip(pg.hero.h1), description: pg.description, datePublished: published, dateModified: modified || published, inLanguage: 'fr-FR', mainEntityOfPage: SITE.url + pg.path, image: image || `${SITE.url}/img/og/${pg.path.replace(/^\//, '').replace(/\.html$/, '')}.jpg`, author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.owner, url: SITE.url + '/a-propos.html' }, publisher: { '@type': 'Organization', '@id': SITE.url + '/#loyb', name: 'Loyb', logo: { '@type': 'ImageObject', url: SITE.url + '/img/logo-loyb.png' } } };
}
