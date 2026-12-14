import { ICON, VITRINE, serviceSchema } from '../layout.mjs';

const card = (icon, title, text) => `<div class="card reveal"><span class="ico">${ICON[icon]}</span><h3>${title}</h3><p>${text}</p></div>`;
const city = (name, path) => serviceSchema(`Création de site internet à ${name}`, path, `Création de sites internet et référencement local pour les entreprises de ${name}.`, { areaServed: { '@type': 'City', name } });

export default [
// =====================================================================
{
  path: '/creation-site-internet-elbeuf.html',
  title: 'Création site internet Elbeuf — Site vitrine & SEO | Loyb',
  description: `Création de site internet à Elbeuf et dans l'agglomération elbeuvienne : site vitrine sur mesure, référencement local. Dès ${VITRINE}, à 20 min de Rouen.`,
  crumbs: [['Création de site internet à Rouen', '/creation-site-internet-rouen.html'], ['Elbeuf']],
  hero: {
    eyebrow: 'Elbeuf & agglomération',
    h1: 'Création de site internet à <em>Elbeuf</em>',
    lede: 'Pour les commerces du centre-ville, les artisans et les entreprises de la boucle d’Elbeuf : un site sur mesure qui vous rend visible auprès des habitants de l’agglomération, sans se noyer dans les résultats de Rouen.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 20 km</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Elbeuf', '/creation-site-internet-elbeuf.html')],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Elbeuf, une ville qui a son <em>propre</em> bassin</h2>
    <p>Ancienne cité drapière, Elbeuf garde une identité forte au sein de la Métropole Rouen Normandie. Avec Caudebec-lès-Elbeuf, Saint-Pierre-lès-Elbeuf et Saint-Aubin-lès-Elbeuf, elle forme un bassin de vie à part, avec ses commerces, ses services, ses artisans, et à proximité immédiate le site industriel de Cléon.</p>
    <p>Pour une entreprise elbeuvienne, cela a une conséquence directe sur Google : vos clients cherchent « à Elbeuf » ou « près de chez moi », pas « à Rouen ». Un site pensé pour Rouen vous met en concurrence avec des dizaines d'entreprises de la métropole ; un site pensé pour votre secteur vous place face à une concurrence beaucoup plus réduite.</p>
    <h2>Les entreprises que j'accompagne autour d'Elbeuf</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('store', 'Commerces du centre-ville', 'Boutiques, restaurants, salons de coiffure ou de beauté : horaires, accès, produits et prise de contact, à jour et visibles sur Google Maps.')}
      ${card('pin', 'Artisans du bâtiment', 'Plombiers, électriciens, couvreurs, menuisiers qui interviennent dans toute la boucle : une page par prestation et par secteur d’intervention.')}
      ${card('user', 'Sous-traitants et services B2B', 'Entreprises qui travaillent pour l’industrie locale : un site sérieux qui présente vos savoir-faire, vos références et vos certifications.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé à Elbeuf plutôt qu'à Rouen</h2>
    <p>Le référencement local repose sur quelques principes simples, appliqués avec rigueur :</p>
    <ul>
      <li><strong>Nommer clairement votre zone</strong> : Elbeuf et les communes voisines que vous couvrez réellement, dans les titres et les textes, sans en faire une liste artificielle.</li>
      <li><strong>Soigner votre fiche Google Business Profile</strong> avec la bonne adresse, la bonne catégorie, des photos récentes et des avis : c'est elle qui vous place sur la carte.</li>
      <li><strong>Afficher les mêmes coordonnées partout</strong> : site, fiche Google, annuaires, réseaux sociaux.</li>
      <li><strong>Montrer des réalisations locales</strong> : un chantier à Saint-Pierre, une vitrine rue de la République… c'est concret, et c'est ce que vos futurs clients veulent voir.</li>
    </ul>
    <p>Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a> détaille ces étapes, et la page <a href="/referencement-naturel-rouen.html">référencement naturel</a> présente l'accompagnement dans la durée.</p>
    <h2>Comment on travaille ensemble</h2>
    <p>Elbeuf est à une vingtaine de kilomètres de mon bureau rouennais : je me déplace pour le premier rendez-vous, pour voir votre commerce ou vos chantiers, et pour faire des photos si besoin. La suite se fait à distance, par téléphone et visio, avec des points réguliers.</p>
    <p>Un site vitrine démarre à <strong>${VITRINE}</strong> et se réalise en 2 à 4 semaines. Le détail du contenu et de la méthode est sur la page <a href="/creation-site-internet-rouen.html">création de site internet</a>.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous à Elbeuf ?', 'Oui. Le premier rendez-vous peut se faire dans votre commerce ou votre entreprise à Elbeuf, Caudebec, Saint-Pierre ou Saint-Aubin. La suite du projet avance à distance.'],
    ['Mon entreprise est à Elbeuf, dois-je viser Rouen sur Google ?', 'Pas en priorité. Il est plus rentable d’être bien placé sur votre secteur, où la concurrence est plus faible, puis d’élargir si vous intervenez réellement plus loin.'],
    ['Combien coûte un site internet à Elbeuf ?', `Le tarif est le même qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
  ],
  seeAlso: [
    ['/site-internet-artisan-commercant-rouen.html', 'Site internet pour artisans et commerçants', 'Service'],
    ['/fiche-google-business-profile-commercants-rouen.html', 'Guide de la fiche Google Business Profile', 'Article'],
    ['/creation-site-internet-sotteville-les-rouen.html', 'Site internet à Sotteville-lès-Rouen', 'Ville voisine'],
  ],
},
// =====================================================================
{
  path: '/creation-site-internet-sotteville-les-rouen.html',
  title: 'Création site internet Sotteville-lès-Rouen | Loyb',
  description: `Création de site internet à Sotteville-lès-Rouen : sites vitrines pour commerces, artisans et indépendants de la rive gauche. Dès ${VITRINE}, devis 24 h.`,
  crumbs: [['Création de site internet à Rouen', '/creation-site-internet-rouen.html'], ['Sotteville-lès-Rouen']],
  hero: {
    eyebrow: 'Rive gauche',
    h1: 'Création de site internet à <em>Sotteville-lès-Rouen</em>',
    lede: 'Commerces de quartier, artisans, professions libérales et indépendants de la rive gauche : un site clair et rapide, qui vous fait apparaître quand on cherche votre métier à Sotteville et dans les communes voisines.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Quelques minutes</b> de Rouen</span><span><b>Rendez-vous</b> chez vous</span>`,
  },
  schema: [city('Sotteville-lès-Rouen', '/creation-site-internet-sotteville-les-rouen.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une ville de <em>proximité</em>, aux portes de Rouen</h2>
    <p>Sotteville-lès-Rouen, sur la rive gauche, est l'une des communes les plus peuplées de l'agglomération. Ville cheminote, marquée par les grands ateliers ferroviaires de Quatre-Mares, connue aussi pour son festival des arts de la rue Viva Cité, elle vit au rythme de ses quartiers, de ses commerces et de ses marchés, et reste reliée au centre de Rouen par le métro.</p>
    <p>Cette proximité est à double tranchant pour une entreprise locale. Vos clients sont tout près, mais vos concurrents rouennais aussi. Sur Google, la personne qui cherche un kiné, un serrurier ou un traiteur verra à la fois des résultats de Sotteville, de Saint-Étienne-du-Rouvray, du Petit-Quevilly et de Rouen. Pour être choisi, il faut apparaître dans ce mélange, et donner une bonne raison de vous appeler plutôt qu'un autre.</p>
    <h2>Les métiers que j'accompagne sur la rive gauche</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('store', 'Commerces de quartier', 'Boulangeries, fleuristes, épiceries fines, restaurants : un site qui donne envie de passer, avec horaires, accès et actualités faciles à mettre à jour.')}
      ${card('user', 'Santé et professions libérales', 'Kinés, ostéopathes, infirmiers, avocats, comptables : un site sobre et rassurant, avec prise de rendez-vous ou formulaire de contact.')}
      ${card('pin', 'Artisans et dépanneurs', 'Interventions rapides sur la rive gauche : numéro visible en permanence, pages par prestation, zone d’intervention claire.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Se démarquer dans une agglomération dense</h2>
    <p>Quand des dizaines d'entreprises proposent le même service dans un rayon de quelques kilomètres, ce n'est pas seulement le référencement qui fait la différence, c'est aussi ce que voit le client une fois sur votre site :</p>
    <ul>
      <li><strong>une promesse claire</strong> dès le haut de la page : ce que vous faites, pour qui, où ;</li>
      <li><strong>des preuves</strong> : photos de votre commerce ou de vos réalisations, avis, années d'expérience ;</li>
      <li><strong>un contact immédiat</strong> : appel en un geste sur mobile, formulaire court, adresse avec plan ;</li>
      <li><strong>une fiche Google cohérente</strong> avec le site, pour apparaître sur la carte des recherches « près de moi ».</li>
    </ul>
    <p>Pour les commerces qui hésitent à vendre en ligne, l'article <a href="/site-vitrine-ou-boutique-en-ligne-rouen.html">site vitrine ou boutique en ligne</a> aide à choisir. Pour les artisans, la page <a href="/site-internet-artisan-commercant-rouen.html">site internet pour artisan</a> détaille l'approche.</p>
    <h2>Comment on travaille ensemble</h2>
    <p>Sotteville est à quelques minutes de mon bureau : le premier rendez-vous se fait chez vous, ce qui me permet de voir votre lieu, votre clientèle et parfois de faire les photos du site sur place. Un site vitrine démarre à <strong>${VITRINE}</strong> et se réalise en 2 à 4 semaines.</p>
  </div>
</section>`,
  faq: [
    ['Intervenez-vous aussi à Saint-Étienne-du-Rouvray et au Petit-Quevilly ?', 'Oui, dans toutes les communes de la rive gauche et plus largement dans la métropole rouennaise.'],
    ['Comment me démarquer des entreprises de Rouen sur Google ?', 'En misant sur votre secteur réel : fiche Google soignée à la bonne adresse, pages qui mentionnent naturellement votre quartier et vos communes voisines, et avis clients réguliers.'],
    ['Pouvez-vous faire les photos de mon commerce ?', 'Pour des photos simples du lieu et de l’équipe, oui, lors du rendez-vous sur place. Pour un shooting produit plus poussé, je vous oriente vers un photographe.'],
  ],
  seeAlso: [
    ['/site-internet-artisan-commercant-rouen.html', 'Site internet pour artisans et commerçants', 'Service'],
    ['/creation-site-internet-elbeuf.html', 'Site internet à Elbeuf', 'Ville voisine'],
    ['/site-vitrine-ou-boutique-en-ligne-rouen.html', 'Site vitrine ou boutique en ligne ?', 'Article'],
  ],
},
// =====================================================================
{
  path: '/creation-site-internet-mont-saint-aignan.html',
  title: 'Création site internet Mont-Saint-Aignan | Loyb',
  description: `Création de site internet à Mont-Saint-Aignan : professions libérales, cabinets, jeunes entreprises et commerces du plateau nord. Dès ${VITRINE}.`,
  crumbs: [['Création de site internet à Rouen', '/creation-site-internet-rouen.html'], ['Mont-Saint-Aignan']],
  hero: {
    eyebrow: 'Plateau nord',
    h1: 'Création de site internet à <em>Mont-Saint-Aignan</em>',
    lede: 'Cabinets, professions libérales, jeunes entreprises issues du campus et commerces du plateau : un site sobre, crédible et bien référencé, à l’image d’une clientèle exigeante.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Juste au nord</b> de Rouen</span><span><b>Formations</b> pour écoles</span>`,
  },
  schema: [city('Mont-Saint-Aignan', '/creation-site-internet-mont-saint-aignan.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une ville <em>étudiante</em> et résidentielle</h2>
    <p>Sur le plateau au nord de Rouen, Mont-Saint-Aignan accueille le principal campus de l'université de Rouen Normandie et le campus rouennais de NEOMA Business School. C'est aussi une commune résidentielle, avec de nombreux cabinets médicaux et paramédicaux, des professions libérales, et des commerces de proximité tournés vers les familles comme vers les étudiants.</p>
    <p>Cette double population a des attentes différentes. Les habitants cherchent un professionnel de confiance près de chez eux et regardent attentivement le sérieux d'un site. Les étudiants et jeunes actifs comparent vite, sur téléphone, et partent au moindre ralentissement. Un bon site doit satisfaire les deux.</p>
    <h2>Pour qui je crée des sites à Mont-Saint-Aignan</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('user', 'Cabinets et libéraux', 'Médecins, kinés, psychologues, avocats, architectes : un site sobre, conforme aux règles de votre profession, avec prise de rendez-vous simple.')}
      ${card('speed', 'Jeunes entreprises', 'Projets nés sur le campus ou dans l’écosystème rouennais : un site rapide à lancer, crédible face aux investisseurs et aux premiers clients.')}
      ${card('store', 'Commerces et services', 'Restauration, salles de sport, auto-écoles, services aux étudiants : être visible au bon moment, à la rentrée comme le reste de l’année.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Ce qui fait la différence pour une clientèle exigeante</h2>
    <ul>
      <li><strong>La sobriété</strong> : un design soigné, sans effets inutiles, qui met en avant votre expertise et vos coordonnées.</li>
      <li><strong>La vitesse sur mobile</strong> : une page qui met plus de quelques secondes à s'afficher fait fuir une bonne partie des visiteurs.</li>
      <li><strong>Des informations pratiques</strong> : accès, stationnement, transports, horaires, tarifs quand c'est possible.</li>
      <li><strong>Une présence locale cohérente</strong> : votre fiche Google, votre site et les annuaires de votre profession doivent afficher exactement les mêmes informations.</li>
    </ul>
    <h2>Former plutôt que faire</h2>
    <p>Mont-Saint-Aignan concentre beaucoup d'étudiants en communication, en commerce et en marketing. J'interviens comme <a href="/formateur-creation-site-web-rouen.html">formateur en création de site web</a> auprès des écoles et des équipes : créer un site, le rendre visible sur Google, animer ses réseaux. Les dirigeants qui préfèrent garder la main peuvent aussi être formés plutôt que de tout déléguer.</p>
    <h2>Comment on travaille ensemble</h2>
    <p>Mont-Saint-Aignan est juste au-dessus de Rouen : le premier rendez-vous se fait à votre cabinet ou dans vos locaux. Un site vitrine démarre à <strong>${VITRINE}</strong>, réalisé en 2 à 4 semaines. Pour la suite, l'accompagnement en <a href="/referencement-naturel-rouen.html">référencement naturel</a> permet de viser les premières places sur votre spécialité.</p>
  </div>
</section>`,
  faq: [
    ['Je suis professionnel de santé, que puis-je mettre sur mon site ?', 'Un site informatif est tout à fait possible : présentation, spécialités, accès, horaires, prise de rendez-vous. Le contenu est rédigé dans le respect des règles de votre ordre professionnel, que vous validez avant publication.'],
    ['Intervenez-vous dans les écoles de Mont-Saint-Aignan ?', 'Oui, j’interviens comme formateur auprès des écoles et des équipes, sur la création de site, le référencement et les réseaux sociaux. Le programme est adapté à chaque public.'],
    ['Combien de temps pour créer le site d’un cabinet ?', 'Comptez 2 à 4 semaines pour un site vitrine, à partir du moment où les textes et les photos sont disponibles.'],
  ],
  seeAlso: [
    ['/formateur-creation-site-web-rouen.html', 'Formation création de site web', 'Service'],
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui empêchent d’être trouvé', 'Article'],
  ],
},
// =====================================================================
{
  path: '/creation-site-internet-le-havre.html',
  title: 'Création site internet Le Havre — Site vitrine & SEO | Loyb',
  description: `Création de site internet au Havre : sites vitrines et boutiques en ligne pour entreprises portuaires, commerces et indépendants. Dès ${VITRINE}.`,
  crumbs: [['Création de site internet à Rouen', '/creation-site-internet-rouen.html'], ['Le Havre']],
  hero: {
    eyebrow: 'Le Havre & estuaire',
    h1: 'Création de site internet au <em>Havre</em>',
    lede: 'Entreprises liées au port, commerces du centre reconstruit, hébergements et indépendants : un site sur mesure, conçu depuis Rouen, pour être trouvé au Havre et dans tout l’estuaire.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 1 h</b> de Rouen</span><span><b>Visio</b> + rendez-vous sur place</span>`,
  },
  schema: [city('Le Havre', '/creation-site-internet-le-havre.html')],
  related: 'lupalines',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une économie tournée vers le <em>port</em> et la mer</h2>
    <p>Le Havre vit au rythme de son port, l'un des plus importants de France, et de toute l'activité qui l'entoure : logistique, transport, industrie, services maritimes. La ville attire aussi de plus en plus de visiteurs grâce à son centre reconstruit par Auguste Perret, inscrit au patrimoine mondial de l'UNESCO, à son front de mer et à ses musées.</p>
    <p>Ces deux économies n'ont pas les mêmes besoins en ligne. Une entreprise de logistique ou un sous-traitant industriel cherche à rassurer des acheteurs professionnels ; un restaurant, une boutique ou un hébergement cherche à être trouvé par des visiteurs qui ne connaissent pas encore la ville.</p>
    <h2>Les projets que j'accompagne au Havre</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('user', 'Entreprises B2B et portuaires', 'Transitaires, transporteurs, sous-traitants industriels, services maritimes : un site sérieux, structuré par métier, avec vos références et une prise de contact claire. En anglais si besoin.')}
      ${card('store', 'Commerces et restaurants', 'Centre-ville, Saint-Vincent, Sainte-Adresse : un site qui donne envie de venir, relié à une fiche Google à jour pour apparaître sur la carte.')}
      ${card('bag', 'Hébergements et boutiques en ligne', 'Locations, chambres d’hôtes, créateurs : des pages pensées pour les visiteurs et, si vous vendez, une boutique en ligne comme celle des Lupalines.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé au Havre quand on n'y a pas son agence web</h2>
    <p>Mon bureau est à Rouen, à environ une heure du Havre par l'autoroute ou le train. Pour un site internet, la distance compte peu : ce qui compte, c'est la connaissance de votre marché et un interlocuteur disponible. Concrètement :</p>
    <ul>
      <li><strong>un premier échange en visio</strong> pour comprendre votre activité et chiffrer le projet ;</li>
      <li><strong>un déplacement au Havre</strong> quand c'est utile : visite de vos locaux, rencontre de l'équipe, photos ;</li>
      <li><strong>des points réguliers à distance</strong> pendant la conception, avec des maquettes à valider ;</li>
      <li><strong>un référencement local tourné vers Le Havre</strong>, pas vers Rouen : fiche Google à votre adresse havraise, pages qui parlent de votre secteur réel.</li>
    </ul>
    <h2>Site vitrine, boutique ou refonte ?</h2>
    <p>Un site vitrine démarre à <strong>${VITRINE}</strong> et se réalise en 2 à 4 semaines. Si vous vendez des produits, voyez la <a href="/creation-site-e-commerce-rouen.html">création de site e-commerce</a> et l'exemple <a href="/realisations/les-lupalines.html">Les Lupalines</a>. Si votre site existe déjà mais ne vous ramène plus rien, la <a href="/refonte-site-internet-rouen.html">refonte</a> est souvent la meilleure option.</p>
  </div>
</section>`,
  faq: [
    ['Vous êtes à Rouen : pouvez-vous vraiment travailler pour une entreprise du Havre ?', 'Oui. L’essentiel du projet se fait à distance, avec des points réguliers, et je me déplace au Havre pour les moments où la rencontre est utile : lancement, visite des locaux, photos.'],
    ['Le site peut-il être en anglais pour une clientèle internationale ?', 'Oui, une version anglaise peut être prévue, utile notamment pour les entreprises liées au port ou au tourisme. Elle est chiffrée dans le devis.'],
    ['Mon référencement visera-t-il Le Havre ou Rouen ?', 'Le Havre, et les communes où vous intervenez réellement. Votre fiche Google et vos pages sont construites autour de votre adresse et de votre secteur.'],
    ['Y a-t-il des frais de déplacement ?', 'Ils sont indiqués clairement dans le devis s’il y en a. Le premier échange en visio est gratuit.'],
  ],
  seeAlso: [
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce', 'Service'],
    ['/refonte-site-internet-rouen.html', 'Refonte de site internet', 'Service'],
    ['/realisations/les-lupalines.html', 'Étude de cas : Les Lupalines', 'Réalisation'],
  ],
},
];
