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
  title: 'Création de site internet & référencement à Rouen | Loyb',
  description: `Loyb crée des sites internet sur mesure et les fait remonter sur Google, à Rouen et en Normandie. Site vitrine dès ${VITRINE}, devis gratuit sous 24 h.`,
  ogTitle: 'Loyb — Création de site internet & référencement à Rouen',
  schema: [businessSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Loyb', url: SITE.url + '/', inLanguage: 'fr-FR' }],
  preload: `<link rel="preload" as="image" href="/img/w/lupalines-desktop-1440.webp" imagesrcset="/img/w/lupalines-desktop-720.webp 720w, /img/w/lupalines-desktop-1440.webp 1440w" imagesizes="(min-width: 960px) 600px, 92vw" fetchpriority="high">`,
  heroHtml: `<header class="hero hero-home dark">
  <div class="wrap">
    <div class="split wide-left">
      <div class="hero-copy">
        <span class="eyebrow">Création de site internet & référencement — Rouen</span>
        <h1>Votre site, votre meilleur <em>commercial.</em></h1>
        <p class="lede">Je conçois des sites sur mesure qui inspirent confiance, se trouvent sur Google et transforment les visites en demandes de devis, pour les entreprises de Rouen et de Normandie.</p>
        <div class="row">
          <a class="btn btn-primary" href="/contact.html">Demander un devis gratuit ${ICON.arrow}</a>
          <a class="btn btn-ghost" href="/realisations.html">Voir mes réalisations</a>
        </div>
        <div class="hero-meta"><span><b>Site vitrine</b> dès ${VITRINE}</span><span><b>Réponse</b> sous 24 h</span><span><b>Basé</b> à Rouen</span></div>
      </div>
      <div>${mockup({ desk: 'lupalines-desktop', phone: 'lupalines-mobile', alt: PROJECTS.lupalines.alt, eager: true, sizes: '(min-width: 960px) 600px, 92vw', tag: '<a class="mock-tag" href="/realisations/les-lupalines.html" style="text-decoration:none"><small>Réalisation récente</small><b>Les Lupalines →</b></a>' })}</div>
    </div>
  </div>
</header>
<section class="dark tight" style="padding-top:clamp(48px,6vw,80px)">
  <div class="wrap">
    <div class="stats">
      <div><b>5 ans</b><span>d'expérience</span></div>
      <div><b>+40</b><span>projets livrés</span></div>
      <div><b>2–4 sem.</b><span>pour un site vitrine</span></div>
      <div><b>1</b><span>seul interlocuteur, du devis au suivi</span></div>
    </div>
  </div>
</section>`,
  hero: false,
  body: `
<section>
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Services</span>
      <h2>Tout ce qu'il faut pour <em>réussir</em> en ligne</h2>
      <p class="lede">Le design et le référencement se construisent ensemble, dès la première maquette. Un beau site que personne ne trouve ne sert à rien ; un site trouvé qui n'inspire pas confiance ne convertit pas.</p>
    </div>
    <div class="svc reveal">
      ${SERVICES.map((s, i) => `<a href="${s.href}"><span class="n">0${i + 1}</span><h3>${s.label}</h3><p>${svcText[s.href]}</p><span class="go">En savoir plus <i>${'→'}</i></span></a>`).join('\n      ')}
    </div>
    <p class="mt-l">Vous voulez apprendre à le faire vous-même ? <a class="link" href="/formateur-creation-site-web-rouen.html">Formation à la création de site web</a></p>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Réalisations</span>
      <h2>Des projets qui <em>travaillent</em> pour leurs clients</h2>
    </div>
    ${featureLupalines({ heading: 'h3', eager: false })}
    <div class="grid g3 mt-l">
      ${workCard('greginstall')}
      ${workCard('leclatdesoi')}
      ${workCard('eclatsocial')}
    </div>
    <div class="mt-l"><a class="btn btn-ghost" href="/realisations.html">Toutes les réalisations ${ICON.arrow}</a></div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="split wide-right" style="align-items:start">
      <div class="sec-head" style="margin:0">
        <span class="eyebrow">La méthode</span>
        <h2>Du premier appel à la <em>mise en ligne</em></h2>
        <p class="lede">Quatre étapes, des livrables à chacune, aucune surprise sur la facture.</p>
      </div>
      <ol class="steps">
        <li class="reveal"><h3>Découverte</h3><p>Un appel de vingt minutes, gratuit : vos objectifs, votre clientèle, vos concurrents. Vous recevez un devis précis sous 24 h.</p></li>
        <li class="reveal"><h3>Conception</h3><p>Arborescence et maquettes validées avant toute ligne de code. C'est l'étape où les corrections ne coûtent rien.</p></li>
        <li class="reveal"><h3>Développement</h3><p>Intégration, vitesse, version mobile et référencement menés ensemble : structure des pages, balises, données structurées.</p></li>
        <li class="reveal"><h3>Lancement</h3><p>Mise en ligne, déclaration à Google, prise en main. Trente jours de garantie, puis un suivi si vous le souhaitez.</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap">
    <div class="split">
      <figure class="reveal" style="margin:0;border-radius:var(--r-l);overflow:hidden;max-width:520px">
        ${pic('maxence', 'Maxence Ménard, fondateur de Loyb, créateur de sites internet et référenceur à Rouen', { sizes: '(min-width: 960px) 520px, 92vw' })}
      </figure>
      <div class="sec-head reveal" style="margin:0">
        <span class="eyebrow">Le studio</span>
        <h2>Un interlocuteur, pas un <em>service client</em></h2>
        <p class="lede">Loyb, c'est Maxence Ménard. Vous parlez à celui qui conçoit, qui code et qui référence votre site : pas de chef de projet intermédiaire, pas de sous-traitance.</p>
        <p class="lede">Je travaille avec des artisans, des commerçants, des indépendants et des PME de la métropole rouennaise, et j'interviens aussi comme formateur auprès d'écoles et d'entreprises.</p>
        <div><a class="link" href="/a-propos.html">Mon parcours et ma méthode</a></div>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Avis clients</span><h2>Ce qu'en disent mes <em>clients</em></h2></div>
    ${todo('Avis clients', 'Emplacement réservé à 3 vrais avis : prénom, entreprise, texte de l’avis et lien vers l’avis Google. Rien n’est affiché ici tant qu’ils ne sont pas fournis.')}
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
