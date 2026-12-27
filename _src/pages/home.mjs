import { SITE } from '../site.mjs';
import { ICON, SERVICES, CITIES, METIERS, reviewsBlock, clientVideosBlock, mockup, featureLupalines, workCard, pic, todo, businessSchema, VITRINE, SEO, PROJECTS } from '../layout.mjs';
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
  title: 'Freelance création site internet à Rouen dès 800 € | Loyb',
  description: `Création de site internet et référencement naturel à Rouen par un indépendant. Site vitrine dès ${VITRINE}, devis gratuit sous 24 h.`,
  ogTitle: 'Loyb — Création de site internet & référencement à Rouen',
  schema: [businessSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Loyb', url: SITE.url + '/', inLanguage: 'fr-FR' }],
  preload: `<link rel="preload" as="image" href="/img/w/portrait-530.webp" imagesrcset="/img/w/portrait-400.webp 400w, /img/w/portrait-530.webp 530w" imagesizes="(min-width: 960px) 440px, 80vw" fetchpriority="high">`,
  heroHtml: `<header class="hero hero-home dark">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <h1><span class="h1-kw">Freelance création de site internet à Rouen</span>Votre site internet, votre meilleur <em>commercial.</em></h1>
        <p class="lede">Je conçois des sites sur mesure qui inspirent confiance, se trouvent sur Google et transforment les visites en demandes de devis, pour les petites entreprises de Rouen et de Normandie.</p>
        <div class="row">
          <a class="btn btn-primary" href="/contact.html">Demander un devis gratuit ${ICON.arrow}</a>
          <a class="btn btn-ghost" href="/realisations.html">Voir mes réalisations</a>
          <a class="hero-tel" href="tel:${SITE.phoneIntl}">${ICON.phone} ${SITE.phone}</a>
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

<section class="white">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Freelance ou agence ?</span>
      <h2>Pourquoi un indépendant plutôt qu'une <em>agence</em> ?</h2>
      <p class="lede">Développeur web freelance et webdesigner à Rouen, je fais moi-même ce qu'une agence répartit entre plusieurs personnes.</p>
    </div>
    <div class="grid g4">
      <div class="card reveal"><span class="ico">${ICON.user}</span><h3>Un seul interlocuteur</h3><p>Celui qui vous répond est celui qui dessine, code et référence votre site. Rien ne se perd entre deux services.</p></div>
      <div class="card reveal"><span class="ico">${ICON.card}</span><h3>Un prix juste</h3><p>Pas de locaux ni d'équipe commerciale à financer : un site vitrine sur mesure dès ${VITRINE}, détaillé dans le devis.</p></div>
      <div class="card reveal"><span class="ico">${ICON.speed}</span><h3>De la réactivité</h3><p>Devis sous 24 h, site vitrine livré en 2 à 4 semaines, et une réponse rapide quand vous avez besoin d'une modification.</p></div>
      <div class="card reveal"><span class="ico">${ICON.pin}</span><h3>De la proximité</h3><p>Basé à Rouen, je viens vous rencontrer pour lancer le projet. Je connais vos quartiers, vos clients et vos concurrents.</p></div>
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
        <p class="lede">Basé à Rouen, je me déplace dans toute la métropole et en Seine-Maritime pour lancer les projets, puis nous avançons à distance.</p>
      </div>
      <div>
        <h3 class="foot-h" style="margin-bottom:14px">Villes</h3>
        <ul class="chips">${CITIES.map((c) => `<li><a class="tag" href="${c.href}">Site internet ${c.label}</a></li>`).join('')}<li><a class="tag" href="/zones-intervention.html">Toutes les zones →</a></li></ul>
        <h3 class="foot-h" style="margin:30px 0 14px">Par métier</h3>
        <ul class="chips">${METIERS.map((m) => `<li><a class="tag" href="${m.href}">${m.label}</a></li>`).join('')}<li><a class="tag" href="/site-internet-par-metier.html">Tous les métiers →</a></li></ul>
      </div>
    </div>
  </div>
</section>

${reviewsBlock()}

${clientVideosBlock()}

${SITE.socialPosts && SITE.socialPosts.length ? `<section class="alt social-band">
  <div class="wrap">
    <div class="social-head">
      <div class="sec-head"><span class="eyebrow">Réseaux sociaux</span><h2>Les dernières <em>publications</em></h2>
        <p class="lede">Conseils, coulisses et sites mis en ligne : l’actualité de Loyb sur Facebook et Instagram.</p></div>
      <div class="row">
        <a class="btn btn-primary" href="${SITE.social.facebook}" target="_blank" rel="noopener">${ICON.facebook} Suivre sur Facebook</a>
        <a class="btn btn-ghost" href="${SITE.social.instagram}" target="_blank" rel="noopener">${ICON.instagram} Instagram</a>
      </div>
    </div>
  </div>
  <div class="fb-posts">
    ${SITE.socialPosts.map((p) => p.type === 'video'
      ? `<div class="fb-card fb-video"><a class="fb-ph" href="${p.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${ICON.facebook}<span>${p.title}</span><em>Voir sur Facebook</em></a><iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(p.url)}&show_text=false&width=267&height=${p.h}" width="267" height="${p.h}" loading="lazy" scrolling="no" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen title="${p.title} — vidéo Facebook de Loyb"></iframe></div>`
      : `<div class="fb-card"><a class="fb-ph" href="${p.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${ICON.facebook}<span>${p.title}</span><em>Voir sur Facebook</em></a><iframe src="https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(p.url)}&show_text=true&width=350" width="350" height="${p.h}" loading="lazy" scrolling="no" allow="encrypted-media; picture-in-picture; web-share" title="${p.title} — publication Facebook de Loyb"></iframe></div>`).join('\n    ')}
  </div>
  <div class="wrap fb-nav" hidden><button type="button" class="fb-arrow" data-dir="-1" aria-label="Publications précédentes">←</button><button type="button" class="fb-arrow" data-dir="1" aria-label="Publications suivantes">→</button></div>
</section>
<script>(function(){var r=document.querySelector('.fb-posts'),n=document.querySelector('.fb-nav');if(!r||!n)return;function u(){n.hidden=r.scrollWidth<=r.clientWidth+4}u();addEventListener('resize',u);n.addEventListener('click',function(e){var b=e.target.closest('.fb-arrow');if(b)r.scrollBy({left:b.dataset.dir*380,behavior:'smooth'})})})();</script>` : ''}

<section class="dark blog-band">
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
