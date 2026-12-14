import { SITE } from '../site.mjs';
import { ICON, SERVICES, CITIES, mockup, featureLupalines, workCard, pic, todo, businessSchema, VITRINE, SEO, PROJECTS } from '../layout.mjs';
import { POSTS } from './posts-index.mjs';

const svcText = {
  '/creation-site-internet-rouen.html': `Un site vitrine dessiné pour votre activité, rapide sur mobile et prêt pour Google dès la mise en ligne. À partir de ${VITRINE}.`,
  '/creation-site-e-commerce-rouen.html': 'Une boutique en ligne sur mesure, pensée pour vendre : catalogue, paiement sécurisé, fiches produits qui se positionnent.',
  '/refonte-site-internet-rouen.html': 'Votre site a vieilli, ne ressort plus sur Google ou ne génère plus de demandes ? On le reconstruit sans perdre l’acquis.',
  '/site-internet-artisan-commercant-rouen.html': 'Un site simple et efficace pour être appelé, trouvé sur Google Maps et choisi face à la concurrence du quartier.',
  '/referencement-naturel-rouen.html': `Audit, SEO local, contenus et fiche Google pour monter dans les résultats, durablement. À partir de ${SEO}/mois.`,
  '/community-manager-rouen.html': 'Ligne éditoriale, photo et vidéo, publication : des réseaux sociaux qui ressemblent à votre métier et ramènent vers votre site.',
};

export default [{
  path: '/index.html',
  title: 'Loyb — Agence web à Rouen : sites internet & référencement',
  description: `Loyb crée des sites internet sur mesure et les fait remonter sur Google, à Rouen et en Normandie. Site vitrine dès ${VITRINE}, devis gratuit sous 24 h.`,
  ogTitle: 'Loyb — Création de site internet & référencement à Rouen',
  schema: [businessSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Loyb', url: SITE.url + '/', inLanguage: 'fr-FR' }],
  preload: `<link rel="preload" as="image" href="/img/w/portrait-530.webp" imagesrcset="/img/w/portrait-400.webp 400w, /img/w/portrait-530.webp 530w" imagesizes="(min-width: 960px) 440px, 80vw" fetchpriority="high">`,
  heroHtml: `<header class="hero hero-home dark">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">Agence web à Rouen — création de site & référencement</span>
        <h1>Votre site internet, votre meilleur <em>commercial.</em></h1>
        <p class="lede">Des sites sur mesure qui inspirent confiance, se trouvent sur Google et transforment les visites en demandes de devis, pour les entreprises de Rouen et de Normandie.</p>
        <div class="row">
          <a class="btn btn-primary" href="/contact.html">Demander un devis gratuit ${ICON.arrow}</a>
          <a class="btn btn-ghost" href="/realisations.html">Voir mes réalisations</a>
        </div>
      </div>
      <figure class="portrait">
        <div class="portrait-frame">${pic('portrait', 'Maxence Ménard, fondateur de Loyb, créateur de sites internet et référenceur à Rouen', { sizes: '(min-width: 960px) 440px, 80vw', eager: true })}</div>
        <figcaption class="portrait-card"><b>Maxence Ménard</b><span>Fondateur de Loyb · Rouen</span><small>Un seul interlocuteur, du devis au suivi</small></figcaption>
      </figure>
    </div>
    <div class="stats">
      <div><b>5 ans</b><span>d'expérience</span></div>
      <div><b>+40</b><span>projets livrés</span></div>
      <div><b>2–4 sem.</b><span>de réalisation</span></div>
      <div><b>Dès ${VITRINE}</b><span>pour un site vitrine</span></div>
    </div>
  </div>
</header>`,
  hero: false,
  faqTitle: 'Vos questions, nos <em>réponses</em>',
  faq: [
    ['Combien coûte un site internet avec Loyb ?', `Un site vitrine sur mesure démarre à ${VITRINE}, design, version mobile et bases du référencement comprises. Boutiques en ligne et refontes sont sur devis, gratuit et envoyé sous 24 h.`],
    ['Combien de temps faut-il pour créer un site ?', 'Comptez 2 à 4 semaines pour un site vitrine, à partir du moment où les textes et les photos sont disponibles.'],
    ['Mon site sera-t-il bien référencé sur Google ?', `Chaque site est livré avec les fondations du référencement : structure, titres, vitesse, données structurées et déclaration à Google. Pour viser les premières positions, un <a href="/referencement-naturel-rouen.html">accompagnement SEO</a> est proposé à partir de ${SEO}/mois.`],
    ['Travaillez-vous en dehors de Rouen ?', 'Oui : dans toute la métropole rouennaise, à Elbeuf, au Havre et partout en Normandie, avec un premier rendez-vous sur place puis un suivi à distance.'],
  ],
  body: `
<section>
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Services</span>
      <h2>Tout ce qu'il faut pour <em>réussir</em> en ligne</h2>
      <p class="lede">Design et référencement construits ensemble, dès la première maquette.</p>
    </div>
    <div class="svc reveal">
      ${SERVICES.map((s, i) => `<a href="${s.href}"><span class="n">0${i + 1}</span><h3>${s.label}</h3><p>${svcText[s.href]}</p><span class="go">En savoir plus <i>${'→'}</i></span></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Réalisations</span>
      <h2>Des projets qui <em>travaillent</em> pour leurs clients</h2>
    </div>
    <div class="grid g3">
      ${workCard('greginstall')}
      ${workCard('lupalines')}
      ${workCard('leclatdesoi')}
    </div>
    <div class="mt-l"><a class="btn btn-ghost" href="/realisations.html">Toutes les réalisations ${ICON.arrow}</a></div>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="split">
      <div class="sec-head" style="margin:0">
        <span class="eyebrow">Zones d'intervention</span>
        <h2>À Rouen, et partout où sont vos <em>clients</em></h2>
        <p class="lede">Basé ${SITE.address.street} à Rouen, je me déplace dans toute la métropole et en Seine-Maritime pour lancer les projets, puis nous avançons à distance.</p>
      </div>
      <ul class="grid g2" style="list-style:none">
        ${CITIES.map((c) => `<li><a class="card reveal" href="${c.href}" style="padding:24px 26px"><span class="ico">${ICON.pin}</span><h3>Site internet à ${c.label}</h3></a></li>`).join('\n        ')}
        <li><a class="card reveal" href="/referencement-naturel-rouen.html" style="padding:24px 26px"><span class="ico">${ICON.search}</span><h3>Référencement local en Normandie</h3></a></li>
      </ul>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Blog</span><h2>Conseils pour être <em>trouvé</em> et choisi</h2></div>
    <div class="posts">
      ${POSTS.slice(0, 3).map((p) => `<a class="post reveal" href="${p.href}"><span class="meta">${p.cat} · ${p.read} de lecture</span><h3>${p.title}</h3><p>${p.excerpt}</p><span class="link">Lire l'article</span></a>`).join('\n      ')}
    </div>
    <div class="mt-l"><a class="link" href="/actualites.html">Tous les articles</a></div>
  </div>
</section>
`,
}];
