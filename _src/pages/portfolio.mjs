import { SITE } from '../site.mjs';
import { ICON, featureLupalines, workCard, pic, mockup, todo, PROJECTS, clientVideosBlock } from '../layout.mjs';

const browser = (img, alt, caption) => `<figure class="reveal" style="margin:0">
  <div class="mock-laptop full"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="screen">${pic(img, alt, { sizes: '(min-width: 1200px) 1100px, 94vw' })}</div></div>
  ${caption ? `<figcaption class="small" style="margin-top:14px">${caption}</figcaption>` : ''}
</figure>`;
const phone = (img, alt) => `<div class="mock-phone">${''}<div class="screen">${pic(img, alt, { sizes: '240px' })}</div></div>`;

const lup = PROJECTS.lupalines;
const ecl = PROJECTS.leclatdesoi;

export default [
// =====================================================================
{
  path: '/realisations.html',
  title: 'Réalisations — Sites internet créés à Rouen | Loyb',
  description: 'Portfolio Loyb : boutique en ligne Les Lupalines, sites vitrines et contenus réseaux sociaux créés pour des entreprises de Rouen et de Normandie.',
  crumbs: [['Réalisations']],
  hero: {
    eyebrow: 'Portfolio',
    h1: 'Des projets qui <em>travaillent</em>',
    lede: 'Chaque site est conçu pour un métier, une clientèle et un marché précis. Voici une sélection de projets réels, en ligne aujourd’hui.',
    ctas: false,
  },
  schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Réalisations Loyb', url: SITE.url + '/realisations.html', hasPart: [{ '@type': 'CreativeWork', name: 'Les Lupalines', url: SITE.url + '/realisations/les-lupalines.html' }, { '@type': 'CreativeWork', name: 'L’éclat de soi', url: SITE.url + '/realisations/leclat-de-soi.html' }] }],
  body: `
<section>
  <div class="wrap">
    ${featureLupalines({ heading: 'h2', eager: true })}
    <div class="grid g2 mt-l">
      ${workCard('greginstall', { lvl: 'h2' })}
      ${workCard('leclatdesoi', { lvl: 'h2' })}
      ${workCard('lavandcaux', { lvl: 'h2' })}
      ${workCard('eclatsocial', { lvl: 'h2' })}
    </div>
  </div>
</section>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce', 'Service'],
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
  ],
  cta: { title: 'Votre projet, la prochaine <em>réalisation</em> ?' },
},
// =====================================================================
{
  path: '/realisations/les-lupalines.html',
  title: 'Site e-commerce bijoux Normandie : Les Lupalines | Loyb',
  description: 'Étude de cas : création du site e-commerce Les Lupalines, bijoux en cuir recyclé faits main près de Rouen. Boutique sur mesure et référencement naturel.',
  crumbs: [['Réalisations', '/realisations.html'], ['Les Lupalines']],
  ogType: 'article',
  hero: {
    eyebrow: 'Étude de cas',
    h1: 'Création d’un site e-commerce de bijoux en <em>Normandie</em> : Les Lupalines',
    lede: 'Une boutique en ligne sur mesure pour une créatrice de bijoux en cuir recyclé, faits main près de Rouen : vendre en ligne, être trouvée sur Google, et garder l’âme artisanale de ses créations.',
    ctas: false,
    meta: `<span><b>Client</b> Les Lupalines</span><span><b>Secteur</b> bijoux faits main</span><span><b>Prestation</b> e-commerce sur mesure + SEO</span><span><a href="${lup.url}" target="_blank" rel="noopener" style="color:var(--blue-l)">${lup.display}<span class="sr-only"> (nouvel onglet)</span></a></span>`,
    extra: `<div style="margin-top:clamp(40px,6vw,80px)">${mockup({ desk: lup.desk, phone: lup.phone, alt: lup.alt, eager: true, sizes: '(min-width: 1200px) 1000px, 92vw' })}</div>`,
  },
  preload: `<link rel="preload" as="image" href="/img/w/lupalines-desktop-1440.webp" imagesrcset="/img/w/lupalines-desktop-720.webp 720w, /img/w/lupalines-desktop-1440.webp 1440w" imagesizes="(min-width: 1200px) 1000px, 92vw" fetchpriority="high">`,
  schema: [{
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: 'Les Lupalines — création du site e-commerce',
    headline: 'Création d’un site e-commerce de bijoux en Normandie : Les Lupalines',
    description: 'Étude de cas : boutique en ligne sur mesure et référencement naturel pour une créatrice de bijoux en cuir recyclé près de Rouen.',
    url: SITE.url + '/realisations/les-lupalines.html',
    image: SITE.url + '/img/w/lupalines-desktop-1440.webp',
    inLanguage: 'fr-FR', dateCreated: '2026-12-14',
    creator: { '@type': 'Organization', '@id': SITE.url + '/#loyb', name: 'Loyb' },
    author: { '@type': 'Person', name: SITE.owner },
    about: { '@type': 'WebSite', name: 'Les Lupalines', url: lup.url },
    keywords: 'création site e-commerce bijoux Normandie, boutique en ligne, référencement naturel',
  }],
  body: `
<section>
  <div class="wrap layout-aside">
    <div class="prose">
      <h2>1. La cliente et son projet</h2>
      <p>Les Lupalines, c'est l'atelier d'une créatrice installée près de Rouen, en Normandie. Elle fabrique à la main des bijoux en cuir recyclé : des chutes de cuir français récupérées auprès d'ateliers de maroquinerie, découpées et assemblées une à une en boucles d'oreilles, bracelets, bagues et colliers. Chaque pièce est unique, et les séries restent courtes.</p>
      <p>L'objectif : une boutique en ligne à son nom, qui lui permette de vendre ses créations partout en France tout en restant identifiée comme une créatrice normande.</p>
      <h2>2. Ses besoins</h2>
      <ul>
        <li><strong>Vendre en ligne</strong>, simplement : un catalogue facile à parcourir, un panier, un paiement par carte fiable, des commandes faciles à suivre.</li>
        <li><strong>Être trouvée sur Google</strong> par des personnes qui ne la connaissent pas encore et qui cherchent « boucles d'oreilles en cuir », « bijoux faits main » ou « cadeau de Noël femme ».</li>
        <li><strong>Refléter l'univers artisanal</strong> de ses créations : des tons chauds, une typographie élégante, de grandes photos, un ton personnel. Tout sauf une boutique qui ressemble à toutes les autres.</li>
      </ul>
    </div>
    <aside>
      <div class="aside-card">
        <h3>Le projet en bref</h3>
        <ul>
          <li><span>Client</span><b>Les Lupalines</b></li>
          <li><span>Lieu</span><b>Près de Rouen</b></li>
          <li><span>Type</span><b>E-commerce sur mesure</b></li>
          <li><span>Inclus</span><b>Référencement naturel</b></li>
        </ul>
        <a class="btn btn-ghost" href="${lup.url}" target="_blank" rel="noopener">Voir le site en ligne<span class="sr-only"> (nouvel onglet)</span></a>
      </div>
    </aside>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">En images</span><h2>Une boutique à l'image de ses <em>créations</em></h2></div>
    ${browser('lup-categorie', 'Page catégorie « Boucles d’oreilles en cuir » du site Les Lupalines, avec fil d’Ariane et texte de présentation', 'Une page par catégorie, avec un vrai texte de présentation : elle répond à une recherche précise sur Google.')}
    <div class="split mt-l" style="align-items:start">
      ${browser('lup-produit', 'Fiche produit « Boucles d’oreilles Maxi Léopard » du site Les Lupalines : photo, prix, informations de livraison et de paiement', 'La fiche produit lève les doutes avant l’achat : délai d’expédition, paiement sécurisé, écrin cadeau, retours.')}
      ${browser('lup-noel', 'Page « Cadeau de Noël femme » du site Les Lupalines, avec date limite de commande et sélections par destinataire', 'Une page saisonnière pour capter les recherches de cadeaux au bon moment.')}
    </div>
    <div class="phones mt-l">
      ${phone('lupalines-mobile', 'Accueil du site Les Lupalines sur téléphone')}
      ${phone('lup-categorie-mobile', 'Page catégorie du site Les Lupalines sur téléphone')}
      ${phone('lup-produit-mobile', 'Fiche produit du site Les Lupalines sur téléphone')}
    </div>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>3. Ce qui a été fait</h2>
    <h3>Une boutique e-commerce sur mesure</h3>
    <p>Le site a été développé sur mesure, sans modèle préexistant. Le design reprend les codes de l'atelier : fond crème, typographie à empattements, grandes photos des bijoux portés, et un ton à la première personne qui fait entendre la voix de la créatrice.</p>
    <h3>Des pages catégories pensées pour Google</h3>
    <p>Le catalogue est organisé en catégories qui correspondent chacune à une recherche réelle : boucles d'oreilles en cuir, bracelets, bagues, colliers, parures, puces d'oreilles, boucles pendantes, bijoux léopard, bijoux holographiques, bijoux dorés… Chaque catégorie a son titre, sa description et un texte de présentation rédigé, plutôt qu'une simple grille de produits.</p>
    <h3>Des fiches produits complètes</h3>
    <p>Chaque bijou a sa fiche : photos, prix, description de la pièce, et toutes les informations qui rassurent au moment d'acheter : expédition sous 48 heures en point relais avec colis suivi, écrin inclus et petit mot possible, retours sous 14 jours. Quand une pièce est épuisée, la cliente peut demander à être prévenue de son retour.</p>
    <h3>Le paiement sécurisé</h3>
    <p>Le paiement se fait par carte bancaire, via le prestataire SumUp. Le panier et la commande sont pensés pour aller vite sur téléphone, là où se font une grande partie des achats de bijoux.</p>
    <h3>Une page cadeaux de Noël, et des pages d'idées cadeaux</h3>
    <p>Les bijoux sont souvent achetés pour être offerts. Une page dédiée aux cadeaux de Noël met en avant la date limite de commande et propose des sélections par destinataire (une collègue, une sœur, une maman…). D'autres pages couvrent les idées cadeaux toute l'année, les petits budgets et les bijoux de mariage sur mesure.</p>
    <h3>Un journal (blog)</h3>
    <p>Le journal publie des articles utiles autour des bijoux : comment choisir des boucles légères, ce qu'il faut savoir sur l'acier inoxydable, des idées de cadeaux selon les occasions. Ces articles répondent à de vraies questions, et renvoient vers les catégories et les produits concernés.</p>
    <h3>Le référencement naturel</h3>
    <ul>
      <li><strong>Balises</strong> : un H1 unique par page, un titre et une meta description rédigés pour chaque page, catégorie et produit.</li>
      <li><strong>Données structurées</strong> : la boutique est décrite à Google comme une bijouterie (JewelryStore), avec sa créatrice, sa zone, ses moyens de paiement, et un fil d'Ariane sur chaque page.</li>
      <li><strong>Maillage interne</strong> : les articles du journal renvoient vers les catégories, les catégories vers les produits, les produits vers leur catégorie via le fil d'Ariane.</li>
      <li><strong>Technique</strong> : plan du site déclaré à Google, pages rapides, version mobile soignée, et une FAQ qui répond aux questions fréquentes.</li>
    </ul>
  </div>
</section>

<section class="white">
  <div class="wrap">
    ${browser('lup-journal', 'Page « Journal » du site Les Lupalines : liste d’articles sur les bijoux en cuir', 'Le journal : des articles qui répondent aux questions des clientes et renforcent le référencement des catégories.')}
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>4. Une base pour durer</h2>
    ${todo('Résultats Les Lupalines', 'À compléter avec l’accord de la cliente : positions Google obtenues (par exemple sur « boucles d’oreilles en cuir » ou « bijoux cuir Rouen »), évolution des visites et des ventes. Aucun chiffre n’est affiché tant qu’il n’est pas confirmé.')}
    <blockquote>« Maxence a su saisir mon univers pour le mettre en valeur sur mon site internet. »</blockquote>
    <p class="small">Maryline V., créatrice des Lupalines, dans son <a href="${SITE.googleReviewsPageUrl}" target="_blank" rel="noopener">avis Google<span class="sr-only"> (nouvel onglet)</span></a> (5 étoiles).</p>
    <p>Chaque catégorie, chaque fiche produit et chaque article répond à une recherche précise, avec ses propres titre, description et contenu. C'est la base d'un référencement qui progresse dans la durée.</p>
    <p>Vous êtes créateur ou artisan d'art ? La page <a href="/creation-boutique-en-ligne-createur-artisan.html">création de boutique en ligne pour créateur et artisan</a> reprend cette approche pour votre activité. La page <a href="/creation-site-e-commerce-rouen.html">création de site e-commerce à Rouen</a> détaille la méthode, et le <a href="/referencement-naturel-rouen.html">référencement naturel</a> prend le relais après la mise en ligne.</p>
  </div>
</section>`,
  seeAlso: [
    ['/creation-boutique-en-ligne-createur-artisan.html', 'Création de boutique en ligne pour créateur et artisan', 'Par métier'],
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce à Rouen', 'Service'],
    ['/site-vitrine-ou-boutique-en-ligne-rouen.html', 'Site vitrine ou boutique en ligne ?', 'Article'],
  ],
  cta: { title: 'Vous avez un projet de boutique en ligne ? <em>Parlons-en</em>', text: 'Racontez-moi ce que vous vendez et à qui. Je vous réponds sous 24 h avec une première approche et un devis gratuit.', btn: 'Parlons-en' },
},
// =====================================================================  étude de cas L'éclat de soi
{
  path: '/realisations/leclat-de-soi.html',
  title: 'Site d’un institut à Montville : L’éclat de soi | Loyb',
  description: 'Étude de cas : site vitrine, prise de rendez-vous en ligne et vidéos pour L’éclat de soi, cabinet de nutrition et de bien-être à Montville, près de Rouen.',
  crumbs: [['Réalisations', '/realisations.html'], ['L’éclat de soi']],
  ogType: 'article',
  hero: {
    eyebrow: 'Étude de cas',
    h1: 'Site internet et vidéos pour un institut près de <em>Rouen</em> : L’éclat de soi',
    lede: 'Un cabinet de nutrition et de bien-être à Montville, et un même objectif pour le site et les réseaux : donner envie de prendre rendez-vous.',
    ctas: false,
    meta: `<span><b>Client</b> L’éclat de soi</span><span><b>Lieu</b> Montville (76)</span><span><b>Prestation</b> site vitrine + vidéos</span><span><a href="${ecl.url}" target="_blank" rel="noopener" style="color:var(--blue-l)">${ecl.display}<span class="sr-only"> (nouvel onglet)</span></a></span>`,
    extra: `<div style="margin-top:clamp(40px,6vw,80px)">${mockup({ desk: ecl.desk, phone: 'eclat-mobile', alt: ecl.alt, eager: true, sizes: '(min-width: 1200px) 1000px, 92vw' })}</div>`,
  },
  schema: [{
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: 'L’éclat de soi — site vitrine et vidéos',
    headline: 'Site internet et vidéos pour un institut près de Rouen : L’éclat de soi',
    description: 'Étude de cas : site vitrine et vidéos pour les réseaux sociaux d’un cabinet de nutrition et de bien-être à Montville.',
    url: SITE.url + '/realisations/leclat-de-soi.html', image: SITE.url + '/img/w/leclatdesoi-desktop-1440.webp',
    inLanguage: 'fr-FR', dateCreated: '2026-12-31',
    creator: { '@type': 'Organization', '@id': SITE.url + '/#loyb', name: 'Loyb' },
    author: { '@type': 'Person', name: SITE.owner },
    about: { '@type': 'WebSite', name: 'L’éclat de soi', url: ecl.url },
  }],
  body: `
<section>
  <div class="wrap layout-aside">
    <div class="prose">
      <h2>1. La cliente et son activité</h2>
      <p>Annie est esthéticienne et nutritionniste. À Montville, dans la vallée du Cailly, elle a créé L’éclat de soi, un lieu qui réunit accompagnement nutritionnel, amincissement et soins de bien-être.</p>
      <p>C’est une activité où tout repose sur la confiance. Avant de réserver, une cliente veut savoir qui va la recevoir, comment se passe un premier rendez-vous et combien il coûte.</p>
      <h2>2. Ce qu’il fallait résoudre</h2>
      <ul>
        <li><strong>Trois activités à rendre claires</strong> : nutrition, amincissement et bien-être ne s’adressent pas aux mêmes besoins.</li>
        <li><strong>Une petite commune</strong> : il faut être trouvé à Montville, mais aussi par les habitants de Rouen, de Malaunay ou de Clères.</li>
        <li><strong>Un agenda à remplir</strong> sans passer la journée au téléphone, entre deux soins.</li>
      </ul>
    </div>
    <aside>
      <div class="aside-card">
        <h3>Le projet en bref</h3>
        <ul>
          <li><span>Client</span><b>L’éclat de soi</b></li>
          <li><span>Lieu</span><b>Montville (76)</b></li>
          <li><span>Site</span><b>Vitrine</b></li>
          <li><span>Réseaux</span><b>Vidéos courtes</b></li>
        </ul>
        <a class="btn btn-ghost" href="${ecl.url}" target="_blank" rel="noopener">Voir le site en ligne<span class="sr-only"> (nouvel onglet)</span></a>
      </div>
    </aside>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">En images</span><h2>Une page par <em>besoin</em></h2></div>
    ${browser('eclat-nutrition', 'Page « bilan nutritionnel à Montville » du site L’éclat de soi, avec les tarifs et la durée des rendez-vous', 'La page nutrition : à qui elle s’adresse, le déroulé, la durée et le prix de chaque rendez-vous.')}
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>3. Ce qui a été fait</h2>
    <h3>Un site organisé par besoin</h3>
    <p>La nutrition, l’amincissement et le bien-être ont chacun leur page. Une personne qui cherche un bilan nutritionnel n’a pas à parcourir la liste des massages, et Google comprend le sujet de chaque page.</p>
    <h3>Des prix et des durées affichés</h3>
    <p>Bilan initial, entretien de suivi, séances : le prix et la durée sont écrits noir sur blanc. Pour un cabinet, c’est l’une des informations les plus attendues, et cela évite des appels qui n’aboutissent pas.</p>
    <h3>Un rendez-vous toujours à portée de main</h3>
    <p>Le bouton « Rendez-vous » reste dans le menu, sur toutes les pages. Il mène à la réservation en ligne, sur Planity : la cliente choisit son créneau, même le soir ou le week-end.</p>
    <h3>Un ancrage local assumé</h3>
    <p>Les textes parlent de Montville et citent les communes d’où viennent les clientes, simplement, sans liste artificielle. C’est la base du <a href="/referencement-naturel-rouen.html">référencement local</a> : dire clairement où l’on est et qui l’on reçoit.</p>
    <h3>Des vidéos tournées sur place</h3>
    <p>Pour les réseaux sociaux, je filme de courtes vidéos avec Annie : conseils du quotidien, coulisses, parcours de clientes. On la voit, on l’entend, et le premier rendez-vous intimide moins. Une vidéo sur un <a href="https://www.instagram.com/p/DW9Q1mKAEBA/" target="_blank" rel="noopener">repas simple et équilibré<span class="sr-only"> (Instagram, nouvel onglet)</span></a> en est un bon exemple.</p>
    <h2>4. Ce qu’elle en dit</h2>
    <blockquote>« Grace à votre professionnalisme, grâce a vos vidéos de qualités, et du site internet, mon institut l’ éclat de soi à Montville fonctionne à merveille »</blockquote>
    <p class="small">Annie L., fondatrice de L’éclat de soi, dans son <a href="${SITE.googleReviewsPageUrl}" target="_blank" rel="noopener">avis Google<span class="sr-only"> (nouvel onglet)</span></a> (5 étoiles).</p>
    ${todo('Résultats L’éclat de soi', 'À compléter avec l’accord de la cliente : rendez-vous pris en ligne, visites, positions Google. Aucun chiffre affiché tant qu’il n’est pas confirmé.')}
  </div>
</section>
${clientVideosBlock({ invite: false })}
<section>
  <div class="wrap prose">
    <h2>Ce que cela change pour un cabinet ou un institut</h2>
    <ul>
      <li><strong>Montrez qui reçoit</strong> : une photo et quelques lignes sincères valent mieux qu’un long discours.</li>
      <li><strong>Donnez une page à chaque activité</strong>, avec le déroulé, la durée et le prix.</li>
      <li><strong>Gardez le bouton de rendez-vous visible partout</strong>, surtout sur téléphone.</li>
      <li><strong>Réutilisez vos vidéos</strong> sur le site : elles y restent utiles longtemps après leur publication.</li>
    </ul>
    <p>Pour votre activité, voyez la page <a href="/site-internet-coiffeur-institut-beaute-rouen.html">site internet pour coiffeur et institut de beauté</a>, celle pour les <a href="/site-internet-therapeute-praticien-rouen.html">thérapeutes et praticiens</a>, ou l’accompagnement <a href="/community-manager-rouen.html">community manager à Rouen</a>.</p>
  </div>
</section>`,
  seeAlso: [
    ['/site-internet-coiffeur-institut-beaute-rouen.html', 'Site internet pour coiffeur et institut de beauté', 'Par métier'],
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
    ['/realisations/les-lupalines.html', 'Étude de cas : Les Lupalines', 'Réalisation'],
  ],
  cta: { title: 'Un cabinet, un institut ? <em>Parlons-en</em>' },
},
];
