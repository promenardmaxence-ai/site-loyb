// Pages « par métier » + page qui les regroupe.
import { SITE } from '../site.mjs';
import { ICON, VITRINE, SEO, METIERS, serviceSchema, featureLupalines, metierLink, cityLink } from '../layout.mjs';

const card = (icon, title, text) => `<div class="card reveal"><span class="ico">${ICON[icon]}</span><h3>${title}</h3><p>${text}</p></div>`;
const offer = { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: SITE.prices.vitrine, priceCurrency: 'EUR' } };
const area = (names) => names.map((name) => ({ '@type': 'City', name }));
const metroArea = area(['Rouen', 'Sotteville-lès-Rouen', 'Mont-Saint-Aignan', 'Bois-Guillaume', 'Le Grand-Quevilly', 'Darnétal', 'Elbeuf', 'Le Havre']);
const crumbs = (label) => [['Par métier', '/site-internet-par-metier.html'], [label]];
const prix = (extra = '') => `<h2>Prix et délais</h2>
    <p>Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, avec les bases du référencement comprises. Il est livré en 2 à 4 semaines à partir du moment où les textes et les photos sont disponibles. ${extra}Vous recevez un devis détaillé, gratuit, sous 24 h. Le détail de ce qui est inclus est sur la page <a href="/article-prix-site-web-rouen.html">prix d'un site vitrine à Rouen</a>.</p>`;

export default [
// =====================================================================  créateurs & artisans d'art (portée nationale)
{
  path: '/creation-boutique-en-ligne-createur-artisan.html',
  title: 'Création boutique en ligne créateur & artisan | Loyb',
  description: 'Création de boutique en ligne pour créateur et artisan d’art : site e-commerce sur mesure, trouvé sur Google, partout en France. Devis gratuit sous 24 h.',
  crumbs: crumbs('Boutique en ligne pour créateurs et artisans'),
  hero: {
    eyebrow: 'Créateurs & artisans d’art — partout en France',
    h1: 'Création de boutique en ligne pour <em>créateur et artisan</em>',
    lede: 'Bijoux, céramique, maroquinerie, textile, papeterie, bois : une boutique en ligne qui raconte votre savoir-faire, vend sans intermédiaire et se trouve sur Google, où que soient vos clients.',
    meta: '<span><b>Sur devis</b> selon le catalogue</span><span><b>Partout en France</b>, à distance</span><span><b>Référencement</b> intégré</span>',
    secondary: ['/realisations/les-lupalines.html', 'Voir l’exemple Les Lupalines'],
  },
  schema: [serviceSchema('Création de boutique en ligne pour créateur et artisan', '/creation-boutique-en-ligne-createur-artisan.html', 'Création de sites e-commerce sur mesure pour créateurs et artisans d’art, partout en France.', { areaServed: { '@type': 'Country', name: 'France' }, audience: { '@type': 'BusinessAudience', name: 'Créateurs et artisans d’art' } })],
  reviews: true,
  body: `
<section>
  <div class="wrap prose">
    <h2>Vendre ses créations sans dépendre des places de marché</h2>
    <p>Beaucoup de créateurs commencent sur les marchés, les salons ou les grandes plateformes de vente entre particuliers. C'est un bon départ, mais vite limité : commissions sur chaque vente, centaines de boutiques concurrentes sur la même page, et aucune relation directe avec vos clientes. Un site e-commerce d'artisan d'art vous rend propriétaire de votre vitrine, de vos fichiers clients et de votre image.</p>
    <p>Mon rôle est de traduire votre univers en une boutique qui donne envie, rassure au moment de payer et se trouve sur Google. Je travaille à distance avec des créateurs de toute la France, avec un premier rendez-vous en visio ou dans votre atelier si vous êtes en Normandie.</p>
    <h2>Les vrais besoins d'un créateur qui vend en ligne</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('camera', 'Des photos qui vendent', 'Vos pièces sont uniques : il faut les montrer de près, portées, en situation. La mise en page laisse toute la place à l’image.')}
      ${card('pen', 'Raconter la fabrication', 'Matières, gestes, origine des matériaux : c’est ce qui justifie votre prix face à un produit industriel. Chaque fiche le dit simplement.')}
      ${card('gift', 'Pièces uniques et sur mesure', 'Stock à une pièce, personnalisation, commandes spéciales pour un mariage ou un cadeau : la boutique s’adapte à votre façon de créer.')}
      ${card('card', 'Paiement simple et sûr', 'Paiement par carte via un prestataire reconnu, confirmation automatique, suivi des commandes que vous gérez vous-même.')}
      ${card('search', 'Être trouvé sur Google', 'Une catégorie par type de création, des fiches produits rédigées pour les recherches de vos clientes, un journal qui renforce le tout.')}
      ${card('chat', 'Le lien avec vos réseaux', 'Vos publications Instagram ou Facebook mènent vers des pages précises de la boutique, pas seulement vers l’accueil.')}
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Réalisation phare</span><h2>Les Lupalines, bijoux en cuir <em>recyclé</em></h2>
      <p class="lede">Une créatrice de bijoux faits main près de Rouen, qui vend en ligne dans toute la France.</p></div>
    ${featureLupalines()}
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>Ce que comprend la boutique</h2>
    <ul>
      <li>un design sur mesure, construit autour de vos photos et de votre identité ;</li>
      <li>un catalogue organisé par catégories et par occasions (cadeaux, mariage, fêtes) ;</li>
      <li>des fiches produits détaillées : matières, dimensions, entretien, délais de fabrication ;</li>
      <li>le paiement en ligne sécurisé et les e-mails de confirmation ;</li>
      <li>les pages qui rassurent : livraison, retours, à propos, FAQ ;</li>
      <li>un journal pour raconter vos coulisses et travailler le référencement ;</li>
      <li>une prise en main pour ajouter vos nouvelles créations en autonomie.</li>
    </ul>
    <h2>Les erreurs fréquentes des boutiques de créateurs</h2>
    <ul>
      <li><strong>Des fiches produits copiées d'un modèle</strong> à l'autre : Google ne sait plus laquelle montrer.</li>
      <li><strong>Une seule page « Boutique »</strong> avec tout le catalogue, sans catégories qui correspondent aux recherches.</li>
      <li><strong>Des frais de livraison découverts au dernier moment</strong> : c'est la première cause d'abandon de panier.</li>
      <li><strong>Aucune page sur vous</strong> : on achète une création artisanale aussi pour la personne qui la fabrique.</li>
    </ul>
    <h2>Prix et délais</h2>
    <p>Une boutique en ligne est toujours sur devis, car tout dépend du nombre de produits, des options de livraison et des contenus à rédiger. Vous recevez un devis détaillé, gratuit, sous 24 h. Si vous voulez d'abord vous lancer avec quelques pièces, un site vitrine avec une petite sélection démarre à ${VITRINE}. Pour un projet de boutique plus large, voyez aussi la page <a href="/creation-site-e-commerce-rouen.html">création de site e-commerce à Rouen</a>.</p>
    <p>Vous êtes créateur dans la métropole ? Je peux venir à votre atelier, que vous soyez à <a href="/creation-site-internet-darnetal.html">Darnétal</a> ou à <a href="/creation-site-internet-elbeuf.html">Elbeuf</a>.</p>
  </div>
</section>`,
  steps: [
    ['Échange sur votre univers', 'Vos créations, vos clientes, vos canaux de vente actuels. Je vous envoie un devis précis sous 24 h.'],
    ['Catalogue et maquette', 'Nous organisons les catégories ensemble, puis je dessine la boutique. Vous validez avant tout développement.'],
    ['Construction et fiches produits', 'Mise en place du paiement, de la livraison et des premières fiches, rédigées pour être trouvées.'],
    ['Lancement et autonomie', 'Mise en ligne, déclaration à Google et prise en main pour ajouter vos nouveautés vous-même.'],
  ],
  faq: [
    ['Je vends déjà sur une plateforme, dois-je arrêter ?', 'Non. Beaucoup de créateurs gardent les deux au début. La boutique en propre devient peu à peu le canal principal, sans commission sur chaque vente.'],
    ['Travaillez-vous avec des créateurs hors de Normandie ?', 'Oui. Tout le projet peut se faire à distance, en visio et par téléphone, partout en France.'],
    ['Je n’ai que des pièces uniques, est-ce adapté ?', 'Oui. La boutique gère les stocks à une pièce : une création vendue disparaît automatiquement ou passe en « sur commande ».'],
    ['Pourrai-je ajouter mes nouvelles créations moi-même ?', 'Oui, c’est prévu dès le départ : une prise en main vous montre comment ajouter une fiche, des photos et un prix en quelques minutes.'],
    ['Combien coûte une boutique en ligne pour un artisan d’art ?', `Une boutique est sur devis selon le catalogue et les options. Pour démarrer avec une petite sélection, un site vitrine sur mesure commence à ${VITRINE}.`],
  ],
  seeAlso: [
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce à Rouen', 'Service'],
    metierLink('/site-internet-artisan-commercant-rouen.html'),
    cityLink('/creation-site-internet-darnetal.html'),
  ],
  cta: { title: 'Parlons de votre <em>boutique</em>', text: 'Racontez-moi ce que vous créez et à qui vous vendez. Réponse et devis gratuit sous 24 h.' },
},
// =====================================================================  bâtiment
{
  path: '/site-internet-entreprise-batiment-rouen.html',
  title: 'Site internet entreprise BTP Rouen dès 800 € | Loyb',
  description: `Site internet pour entreprise BTP à Rouen : plombier, électricien, menuisier, enseigniste. Chantiers en photo. Dès ${VITRINE}, devis gratuit 24 h.`,
  crumbs: crumbs('Site internet pour entreprise du bâtiment'),
  hero: {
    eyebrow: 'Bâtiment & BTP — Rouen et métropole',
    h1: 'Site internet pour entreprise <em>BTP</em> à Rouen',
    lede: 'Plombiers, électriciens, chauffagistes, menuisiers, couvreurs, enseignistes : un site qui montre vos chantiers, rassure sur votre sérieux et transforme les recherches Google en demandes de devis.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Demande de devis</b> avec photo</span><span><b>Une page</b> par prestation</span>`,
  },
  schema: [serviceSchema('Site internet pour entreprise du bâtiment', '/site-internet-entreprise-batiment-rouen.html', 'Création de sites internet pour artisans et entreprises du bâtiment à Rouen.', { areaServed: metroArea, offers: offer, audience: { '@type': 'BusinessAudience', name: 'Entreprises du bâtiment' } })],
  related: 'greginstall',
  reviews: true,
  body: `
<section>
  <div class="wrap prose">
    <h2>Vos clients vous cherchent au moment où ils ont un problème</h2>
    <p>Une fuite, un tableau électrique qui disjoncte, une porte à changer, une enseigne à poser pour une ouverture : la plupart des recherches dans le bâtiment sont urgentes ou liées à un projet précis. La personne tape « plombier Rouen rive gauche » ou « électricien Bois-Guillaume », compare deux ou trois sites sur son téléphone et appelle celui qui inspire le plus confiance.</p>
    <p>Votre site doit gagner cette comparaison en quelques secondes : votre métier, votre secteur, vos garanties et un numéro qu'on peut toucher pour appeler. Le reste — vos chantiers, vos certifications, votre façon de travailler — finit de convaincre ceux qui préparent un projet plus important.</p>
    <h2>Ce qui fait la différence pour une entreprise du bâtiment</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('phone', 'Appel en un geste', 'Le numéro reste visible en permanence sur mobile. Pour un dépannage, c’est ce qui décide.')}
      ${card('camera', 'Vos chantiers en photo', 'Avant, après, en cours : classés par type de travaux. C’est la meilleure preuve de votre savoir-faire.')}
      ${card('pen', 'Devis avec photo', 'Un formulaire court où le client peut joindre une photo du problème : vous chiffrez plus vite, sans déplacement inutile.')}
      ${card('search', 'Une page par prestation', 'Dépannage, rénovation de salle de bain, mise aux normes : chaque prestation a sa page et peut se positionner sur sa recherche.')}
      ${card('pin', 'Votre zone d’intervention', 'Les communes où vous intervenez, citées naturellement, et une fiche Google cohérente pour apparaître sur la carte.')}
      ${card('shield', 'Garanties et assurances', 'Assurance décennale, qualifications, délais d’intervention : affichés clairement, ils lèvent les derniers doutes.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Un exemple : Greg Install, fabrication et pose d'enseignes</h2>
    <p>Greg Install fabrique et installe des enseignes. Son site vitrine met en avant ce qui convainc le plus dans ce métier : les réalisations. Enseignes posées, véhicules habillés, signalétique : chaque photo sert de preuve, et le visiteur peut demander un devis directement en ligne. <a href="https://greginstall.com/" target="_blank" rel="noopener">Voir le site Greg Install<span class="sr-only"> (nouvel onglet)</span></a>.</p>
    <h2>Les erreurs que je vois le plus souvent</h2>
    <ul>
      <li><strong>Un site d'une seule page</strong> qui liste tous les travaux sans en détailler aucun.</li>
      <li><strong>Des photos de banque d'images</strong> à la place de vos vrais chantiers.</li>
      <li><strong>Aucune zone d'intervention</strong> mentionnée : Google ne sait pas où vous proposer.</li>
      <li><strong>Un formulaire de dix champs</strong> que personne ne remplit sur un téléphone.</li>
    </ul>
    ${prix('Si vous n’avez pas le temps d’écrire, je rédige les textes à partir d’un échange d’une heure. ')}
    <p>J'interviens dans toute la métropole, par exemple pour les entreprises de <a href="/creation-site-internet-le-grand-quevilly.html">Grand-Quevilly</a> ou de <a href="/creation-site-internet-bois-guillaume.html">Bois-Guillaume</a>.</p>
  </div>
</section>`,
  steps: [
    ['Visite ou appel', 'Je découvre vos métiers, votre zone et le type de chantiers que vous voulez davantage. Devis sous 24 h.'],
    ['Tri des photos et des prestations', 'Nous choisissons vos meilleurs chantiers et les prestations qui méritent chacune leur page.'],
    ['Construction du site', 'Textes, pages par prestation, formulaire de devis et fiche Google harmonisée.'],
    ['Mise en ligne', 'Déclaration à Google, prise en main pour ajouter vos nouveaux chantiers, 30 jours de garantie.'],
  ],
  faq: [
    ['Je suis débordé, ai-je vraiment besoin de plus de demandes ?', 'Un site ne sert pas qu’à en avoir plus : il permet de choisir les chantiers qui vous intéressent, dans votre secteur, et d’éviter les déplacements pour des devis qui n’aboutissent pas.'],
    ['Je n’ai pas de photos de chantiers, comment faire ?', 'Prenez l’habitude de photographier vos chantiers avec votre téléphone, avant et après. Pour le lancement, quelques photos suffisent : le site s’enrichit ensuite.'],
    ['Pourrai-je ajouter mes nouveaux chantiers moi-même ?', 'Oui. Ajouter une réalisation avec ses photos prend quelques minutes, et je vous montre comment faire à la livraison.'],
    ['Faut-il une page par commune où j’interviens ?', 'Pas forcément. Mieux vaut une vraie page par prestation et une zone d’intervention claire que des dizaines de pages presque identiques.'],
    ['Combien coûte un site pour une entreprise du bâtiment ?', `À partir de ${VITRINE} pour un site vitrine sur mesure, bases du référencement local comprises. Le devis précise le nombre de pages par prestation.`],
  ],
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    metierLink('/site-internet-artisan-commercant-rouen.html'),
    cityLink('/creation-site-internet-le-grand-quevilly.html'),
  ],
},
// =====================================================================  restaurant
{
  path: '/site-internet-restaurant-rouen.html',
  title: 'Site internet restaurant Rouen dès 800 € — Freelance | Loyb',
  description: `Site internet pour restaurant à Rouen : carte lisible sur mobile, réservation, fiche Google à jour. Dès ${VITRINE}. Devis gratuit sous 24 h.`,
  crumbs: crumbs('Site internet pour restaurant'),
  hero: {
    eyebrow: 'Restaurants, bistrots, cafés, traiteurs',
    h1: 'Site internet pour <em>restaurant</em> à Rouen',
    lede: 'Une carte qu’on lit facilement sur téléphone, la réservation en un geste, des photos qui donnent faim et des informations toujours à jour : le site que vos clients consultent avant de choisir où manger.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Carte</b> modifiable par vous</span><span><b>Réservation</b> en un geste</span>`,
  },
  schema: [serviceSchema('Site internet pour restaurant', '/site-internet-restaurant-rouen.html', 'Création de sites internet pour restaurants, bistrots et cafés à Rouen.', { areaServed: metroArea, offers: offer, audience: { '@type': 'BusinessAudience', name: 'Restaurants' } })],
  related: 'leclatdesoi',
  reviews: true,
  body: `
<section>
  <div class="wrap prose">
    <h2>Le choix d'un restaurant se fait sur un téléphone</h2>
    <p>Vieux-Marché, rue du Gros-Horloge, quais de Seine, Saint-Sever : à Rouen, l'offre est dense. Avant de réserver, vos futurs clients tapent « restaurant Rouen centre » ou « brunch Rouen », regardent la carte Google, puis ouvrent votre site pour vérifier trois choses : la carte, les prix et la façon de réserver. S'ils ne les trouvent pas en quelques secondes, ils passent au restaurant suivant.</p>
    <p>Un site de restaurant n'a pas besoin d'être grand. Il doit être rapide, beau en photo et toujours exact : un horaire faux ou une carte d'il y a deux ans coûtent plus de couverts qu'un site absent.</p>
    <h2>Ce dont un restaurant a vraiment besoin</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('book', 'Une vraie carte en texte', 'Pas un PDF à télécharger ni une photo du menu : une carte lisible sur mobile, que Google peut lire, et que vous modifiez vous-même.')}
      ${card('phone', 'Réserver en un geste', 'Bouton d’appel, lien vers votre outil de réservation ou formulaire simple, selon votre façon de travailler.')}
      ${card('camera', 'Des photos qui donnent faim', 'La salle, la terrasse, les plats, l’équipe. Des images réelles, qui correspondent à ce que le client trouvera sur place.')}
      ${card('pin', 'Fiche Google cohérente', 'Horaires, jours de fermeture, lien vers la carte et la réservation : identiques sur le site et sur Google Maps.')}
      ${card('gift', 'Événements et privatisation', 'Une page pour les groupes, les repas d’entreprise et les fêtes de fin d’année : souvent les demandes les plus rentables.')}
      ${card('star', 'Les avis mis en valeur', 'Un lien pour laisser un avis Google et une invitation à le faire : c’est ce qui pèse le plus sur la carte.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Les erreurs que je vois le plus souvent</h2>
    <ul>
      <li><strong>La carte en PDF</strong> : illisible sur téléphone et invisible pour Google.</li>
      <li><strong>Des horaires différents</strong> sur le site, la fiche Google et les plateformes de réservation.</li>
      <li><strong>Une page d'accueil en vidéo plein écran</strong> qui met dix secondes à charger en 4G.</li>
      <li><strong>Aucune page pour les groupes</strong> : les demandes de privatisation partent chez le voisin.</li>
    </ul>
    <h2>Référencement : être trouvé au bon moment</h2>
    <p>Pour un restaurant, la fiche Google fait l'essentiel du travail sur les recherches « près de moi ». Le site la renforce et capte les recherches plus précises : un type de cuisine, un quartier, une occasion. Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a> explique comment la remplir correctement.</p>
    ${prix('Si votre carte change souvent, je vous montre comment la mettre à jour en quelques minutes. ')}
    <p>Votre restaurant est hors du centre ? Je travaille aussi avec les établissements de <a href="/creation-site-internet-mont-saint-aignan.html">Mont-Saint-Aignan</a> et du <a href="/creation-site-internet-le-havre.html">Havre</a>.</p>
    <!-- TODO — Réalisation restaurant : aucune réalisation dans la restauration pour l'instant. Ajouter un projet dès qu'il existe (avec l'accord du client). -->
  </div>
</section>`,
  steps: [
    ['Rendez-vous au restaurant', 'Hors service, pour voir la salle, comprendre votre clientèle et votre façon de prendre les réservations. Devis sous 24 h.'],
    ['Carte, photos et textes', 'Nous mettons la carte au propre, je rédige les textes et nous organisons les photos de la salle et des plats.'],
    ['Construction du site', 'Site rapide sur mobile, réservation branchée sur votre outil, fiche Google harmonisée.'],
    ['Mise en ligne et autonomie', 'Je vous montre comment changer la carte, les horaires et annoncer une fermeture exceptionnelle.'],
  ],
  faq: [
    ['J’ai déjà une page sur une plateforme de réservation, pourquoi un site ?', 'La plateforme vous met à côté de tous vos concurrents et ne vous appartient pas. Votre site présente votre restaurant seul, et peut renvoyer vers la plateforme pour la réservation si vous le souhaitez.'],
    ['Pourrai-je modifier la carte moi-même ?', 'Oui. La carte est du texte simple que vous modifiez depuis un ordinateur ou un téléphone, sans passer par moi.'],
    ['Pouvez-vous brancher mon outil de réservation ?', 'Oui, dans la plupart des cas : un bouton ou un module intégré mène directement à votre outil actuel.'],
    ['Faut-il traduire le site en anglais ?', 'Si vous accueillez beaucoup de touristes, c’est utile. C’est une option chiffrée dans le devis.'],
    ['Combien coûte un site pour un restaurant à Rouen ?', `À partir de ${VITRINE} pour un site vitrine sur mesure avec la carte et la réservation. Le devis précise les options.`],
  ],
  seeAlso: [
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
    metierLink('/site-internet-coiffeur-institut-beaute-rouen.html'),
    cityLink('/creation-site-internet-mont-saint-aignan.html'),
  ],
},
// =====================================================================  coiffeur & institut
{
  path: '/site-internet-coiffeur-institut-beaute-rouen.html',
  title: 'Site internet coiffeur Rouen dès 800 € — Instituts | Loyb',
  description: `Site internet pour coiffeur et institut de beauté à Rouen : prestations, tarifs, prise de rendez-vous en ligne. Dès ${VITRINE}. Devis gratuit sous 24 h.`,
  crumbs: crumbs('Site internet pour coiffeur et institut de beauté'),
  hero: {
    eyebrow: 'Coiffeurs, barbiers, instituts, ongleries',
    h1: 'Site internet pour <em>coiffeur</em> et institut de beauté à Rouen',
    lede: 'Vos prestations et vos tarifs clairs, la prise de rendez-vous en un geste, des photos de vos réalisations : un site qui remplit l’agenda et donne envie de pousser la porte du salon.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Rendez-vous</b> en ligne</span><span><b>Tarifs</b> à jour</span>`,
  },
  schema: [serviceSchema('Site internet pour coiffeur et institut de beauté', '/site-internet-coiffeur-institut-beaute-rouen.html', 'Création de sites internet pour salons de coiffure et instituts de beauté à Rouen.', { areaServed: metroArea, offers: offer, audience: { '@type': 'BusinessAudience', name: 'Coiffeurs et instituts de beauté' } })],
  related: 'leclatdesoi',
  reviews: true,
  body: `
<section>
  <div class="wrap prose">
    <h2>Un salon se choisit sur des photos</h2>
    <p>Pour une coupe, une couleur, un soin ou une épilation, la cliente compare. Elle cherche « coiffeur Rouen rive droite » ou « institut de beauté Bois-Guillaume », regarde les avis, puis veut voir trois choses : <strong>le style du salon</strong>, <strong>les tarifs</strong> et <strong>la disponibilité</strong>. Le site qui les montre le plus vite remporte le rendez-vous.</p>
    <p>Beaucoup de salons se reposent uniquement sur une application de réservation ou un compte Instagram. Ce sont de bons outils, mais ils ne vous appartiennent pas, et ils vous placent à côté de tous vos concurrents. Votre site, lui, présente votre salon seul et renvoie vers votre outil de rendez-vous.</p>
    <h2>Ce qui compte pour un salon ou un institut</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('book', 'Prestations et tarifs', 'Une grille claire, par catégorie, que vous modifiez vous-même. Les clientes détestent découvrir le prix sur place.')}
      ${card('phone', 'Rendez-vous en un geste', 'Lien direct vers votre outil de réservation, bouton d’appel, ou demande de rendez-vous simple.')}
      ${card('camera', 'Vos réalisations', 'Coupes, couleurs, mises en beauté : une galerie qui reflète votre style, alimentée au fil des semaines.')}
      ${card('user', 'L’équipe', 'Présenter chaque coiffeuse ou esthéticienne, ses spécialités : on revient souvent pour une personne.')}
      ${card('gift', 'Cartes cadeaux et forfaits', 'Une page pour les bons cadeaux et les forfaits mariage, qui se vendent bien avant les fêtes.')}
      ${card('pin', 'Accès et stationnement', 'Adresse, plan, parking le plus proche, horaires : la fiche Google et le site disent la même chose.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Un exemple proche : L'éclat de soi</h2>
    <p>Je n'ai pas encore réalisé de site pour un salon de coiffure. Le projet le plus proche est celui de L'éclat de soi, un cabinet de nutrition et de bien-être à Montville : un site vitrine qui présente l'accompagnement et mène à la prise de rendez-vous, complété par des vidéos courtes pour les réseaux sociaux. Les enjeux sont les mêmes : inspirer confiance, montrer l'expérience, remplir l'agenda. <a href="https://www.leclatdesoi.fr/" target="_blank" rel="noopener">Voir le site L'éclat de soi<span class="sr-only"> (nouvel onglet)</span></a>.</p>
    <!-- TODO — Réalisation coiffure / institut : remplacer par un vrai projet du secteur dès qu'il existe. -->
    <h2>Les erreurs que je vois le plus souvent</h2>
    <ul>
      <li><strong>Aucun tarif affiché</strong>, ce qui fait fuir les nouvelles clientes.</li>
      <li><strong>Un site qui renvoie seulement vers Instagram</strong> : impossible à trouver sur Google.</li>
      <li><strong>Des photos trop retouchées</strong> qui ne correspondent pas au salon réel.</li>
      <li><strong>Des horaires différents</strong> entre le site, Google et l'application de réservation.</li>
    </ul>
    ${prix()}
    <p>J'accompagne les salons de toute la métropole, notamment à <a href="/creation-site-internet-bois-guillaume.html">Bois-Guillaume</a> et à <a href="/creation-site-internet-sotteville-les-rouen.html">Sotteville-lès-Rouen</a>.</p>
  </div>
</section>`,
  steps: [
    ['Visite du salon', 'Je viens découvrir votre ambiance, vos prestations phares et votre outil de rendez-vous actuel. Devis sous 24 h.'],
    ['Tarifs, textes et photos', 'Nous mettons la grille de prix au propre et sélectionnons les photos qui reflètent votre style.'],
    ['Construction du site', 'Galerie, page équipe, réservation branchée, fiche Google harmonisée.'],
    ['Mise en ligne', 'Je vous montre comment changer vos tarifs et ajouter vos réalisations. 30 jours de garantie.'],
  ],
  faq: [
    ['J’ai déjà un outil de réservation en ligne, à quoi sert un site ?', 'L’outil gère l’agenda ; le site donne envie de réserver. Il vous fait apparaître sur Google, présente votre salon seul, et mène directement vers votre outil.'],
    ['Faut-il afficher mes tarifs ?', 'Oui, au moins les prestations principales ou des prix « à partir de ». C’est l’une des informations les plus recherchées avant de prendre rendez-vous.'],
    ['Pourrai-je ajouter des photos de mes réalisations ?', 'Oui, en quelques minutes depuis votre téléphone. Une galerie à jour est un excellent argument.'],
    ['Pouvez-vous vendre des cartes cadeaux sur le site ?', 'Oui, c’est une option : un formulaire de demande ou un paiement en ligne, selon votre organisation.'],
    ['Combien coûte un site pour un salon de coiffure ?', `À partir de ${VITRINE} pour un site vitrine sur mesure, avec prestations, tarifs et lien de rendez-vous. Le devis précise les options.`],
  ],
  seeAlso: [
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
    metierLink('/site-internet-therapeute-praticien-rouen.html'),
    cityLink('/creation-site-internet-bois-guillaume.html'),
  ],
},
// =====================================================================  thérapeutes & praticiens
{
  path: '/site-internet-therapeute-praticien-rouen.html',
  title: 'Site internet thérapeute Rouen dès 800 € — Praticiens | Loyb',
  description: `Site internet pour thérapeute à Rouen : ostéopathe, naturopathe, coach, psychologue. Confiance et prise de rendez-vous. Dès ${VITRINE}, devis gratuit 24 h.`,
  crumbs: crumbs('Site internet pour thérapeute et praticien'),
  hero: {
    eyebrow: 'Ostéopathes, naturopathes, coachs, psychologues',
    h1: 'Site internet pour <em>thérapeute</em> à Rouen',
    lede: 'Un site sobre et chaleureux qui explique votre approche, rassure avant le premier rendez-vous et permet de réserver facilement, dans le respect des règles de votre profession.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Prise de rendez-vous</b> en ligne</span><span><b>Ton</b> juste et rassurant</span>`,
  },
  schema: [serviceSchema('Site internet pour thérapeute et praticien', '/site-internet-therapeute-praticien-rouen.html', 'Création de sites internet pour thérapeutes, praticiens et coachs à Rouen.', { areaServed: metroArea, offers: offer, audience: { '@type': 'BusinessAudience', name: 'Thérapeutes et praticiens' } })],
  related: 'leclatdesoi',
  reviews: true,
  body: `
<section>
  <div class="wrap prose">
    <h2>Avant de prendre rendez-vous, on cherche à vous faire confiance</h2>
    <p>Consulter un ostéopathe, une naturopathe, un coach ou une psychologue, c'est confier quelque chose de personnel. Avant d'appeler, la personne veut comprendre qui vous êtes, comment se passe une séance, combien elle coûte et si vous êtes la bonne personne pour sa situation. Elle cherche « ostéopathe Rouen », « sophrologue Mont-Saint-Aignan » ou « psychologue Rouen rive gauche », et lit attentivement.</p>
    <p>Votre site doit donc être plus explicatif que commercial : un ton juste, des réponses claires, des photos du cabinet et une prise de rendez-vous simple. C'est aussi le meilleur moyen de recevoir des personnes qui correspondent vraiment à votre pratique.</p>
    <h2>Ce qui compte pour un praticien</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('user', 'Votre parcours', 'Formation, spécialités, pour qui vous travaillez : présentés simplement, sans jargon, pour que chacun s’y retrouve.')}
      ${card('book', 'Le déroulé d’une séance', 'Durée, tarif, ce qu’il faut apporter, ce qui se passe : la page qui lève le plus d’appréhensions.')}
      ${card('phone', 'Rendez-vous facile', 'Lien vers votre agenda en ligne, téléphone cliquable ou formulaire, selon votre façon de travailler.')}
      ${card('camera', 'Le cabinet en photo', 'L’accueil, la salle, l’accès : on se sent déjà plus à l’aise en sachant où l’on va.')}
      ${card('pen', 'Des articles utiles', 'Répondre aux questions de vos patients ou clients renforce la confiance et le référencement.')}
      ${card('shield', 'Le cadre de votre métier', 'Mentions obligatoires, pas de promesse de guérison, respect de la confidentialité : le site reste dans les règles de votre profession.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Un exemple : L'éclat de soi</h2>
    <p>L'éclat de soi est un cabinet de nutrition et de bien-être à Montville, près de Rouen. Le site vitrine présente l'accompagnement proposé et mène directement à la prise de rendez-vous. Il est complété par des vidéos courtes tournées en cabine pour les réseaux sociaux — conseils, coulisses, parcours — qui ramènent vers le site. <a href="https://www.leclatdesoi.fr/" target="_blank" rel="noopener">Voir le site L'éclat de soi<span class="sr-only"> (nouvel onglet)</span></a>.</p>
    <h2>Les erreurs que je vois le plus souvent</h2>
    <ul>
      <li><strong>Un texte d'accueil trop technique</strong>, écrit pour des confrères plutôt que pour les patients.</li>
      <li><strong>Aucun tarif ni durée de séance</strong> : la personne hésite et n'appelle pas.</li>
      <li><strong>Des promesses de résultat</strong>, à éviter à la fois pour la confiance et pour le cadre de votre profession.</li>
      <li><strong>Un agenda en ligne sans site autour</strong> : on vous réserve si l'on vous connaît déjà, rarement sinon.</li>
    </ul>
    ${prix()}
    <p>Je travaille avec des praticiens de toute la métropole, par exemple à <a href="/creation-site-internet-mont-saint-aignan.html">Mont-Saint-Aignan</a> ou à <a href="/creation-site-internet-darnetal.html">Darnétal</a>.</p>
  </div>
</section>`,
  steps: [
    ['Un premier échange', 'Votre pratique, votre patientèle, ce que vous voulez transmettre et ce que vous ne voulez pas dire. Devis sous 24 h.'],
    ['Les textes, ensemble', 'Je rédige à partir de nos échanges, avec un ton qui vous ressemble. Vous relisez chaque page.'],
    ['Construction du site', 'Pages simples et apaisantes, prise de rendez-vous branchée, fiche Google harmonisée.'],
    ['Mise en ligne', 'Déclaration à Google, prise en main pour publier un article ou changer un horaire.'],
  ],
  faq: [
    ['Ma profession encadre la communication, est-ce compatible ?', 'Oui. Le site informe sans promettre : il présente votre parcours, votre approche et vos modalités pratiques, en respectant les règles de votre profession. Vérifiez toujours les règles propres à votre ordre ou votre fédération.'],
    ['J’ai déjà un agenda en ligne, pourquoi un site ?', 'L’agenda sert à réserver ; le site sert à choisir. Il vous rend visible sur Google et rassure ceux qui ne vous connaissent pas encore.'],
    ['Faut-il écrire des articles ?', 'Ce n’est pas obligatoire, mais quelques articles qui répondent aux questions fréquentes de vos patients aident beaucoup le référencement.'],
    ['Je partage un cabinet avec d’autres praticiens, est-ce possible ?', 'Oui : un site par praticien, ou un site commun avec une page par personne. Nous choisissons la formule la plus claire pour vos patients.'],
    ['Combien coûte un site pour un thérapeute à Rouen ?', `À partir de ${VITRINE} pour un site vitrine sur mesure, avec la prise de rendez-vous. Le devis précise les options.`],
  ],
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    metierLink('/site-internet-coiffeur-institut-beaute-rouen.html'),
    cityLink('/creation-site-internet-mont-saint-aignan.html'),
  ],
},
// =====================================================================  page qui regroupe les métiers
{
  path: '/site-internet-par-metier.html',
  title: 'Site internet professionnel par métier à Rouen | Loyb',
  description: `Site internet professionnel adapté à votre métier à Rouen : restaurant, artisan, bâtiment, beauté, thérapeute. Dès ${VITRINE}, devis gratuit sous 24 h.`,
  crumbs: [['Par métier']],
  hero: {
    eyebrow: 'Par métier',
    h1: 'Un site internet professionnel adapté à votre <em>métier</em>',
    lede: 'Un restaurant n’a pas les mêmes besoins qu’un plombier ou qu’une naturopathe. Choisissez votre activité : chaque page détaille ce qui compte vraiment pour vos clients, les erreurs à éviter et les fonctionnalités utiles.',
  },
  schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Site internet professionnel par métier', url: SITE.url + '/site-internet-par-metier.html', hasPart: METIERS.map((m) => ({ '@type': 'WebPage', name: m.label, url: SITE.url + m.href })) },
    serviceSchema('Création de site internet professionnel par métier', '/site-internet-par-metier.html', 'Sites internet adaptés aux besoins de chaque métier, à Rouen et en Normandie.', { areaServed: metroArea, offers: offer })],
  body: `
<section>
  <div class="wrap">
    <div class="grid g3">
      ${METIERS.map((m) => `<a class="card reveal" href="${m.href}" style="text-decoration:none"><span class="ico">${ICON[m.icon]}</span><h2 style="font-size:28px">${m.label}</h2><p>${m.text}</p><span class="link">${m.kw.charAt(0).toUpperCase() + m.kw.slice(1)}</span></a>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="white">
  <div class="wrap prose">
    <h2>Pourquoi un site pensé pour votre métier</h2>
    <p>Un site générique présente une entreprise. Un site pensé pour un métier répond aux questions que se posent ses clients : la carte et la réservation pour un restaurant, les chantiers et le devis pour un artisan du bâtiment, les tarifs et le rendez-vous pour un salon, le déroulé d'une séance pour un praticien.</p>
    <p>C'est aussi ce qui fait la différence sur Google : vos clients ne tapent pas « site internet », ils tapent votre métier suivi de leur ville. Chaque page de votre site doit correspondre à l'une de ces recherches.</p>
    <p>Votre métier n'est pas dans la liste ? Ce n'est pas un problème : la méthode est la même, et je l'adapte à votre activité. Voyez la page <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a> ou <a href="/contact.html">décrivez-moi votre projet</a>.</p>
  </div>
</section>`,
  faq: [
    ['Mon métier n’est pas listé, pouvez-vous quand même m’aider ?', 'Oui. Les pages métiers donnent des exemples, mais chaque site est conçu sur mesure à partir de votre activité et de vos clients.'],
    ['Le prix change-t-il selon le métier ?', `Non. Un site vitrine sur mesure démarre à ${VITRINE} quel que soit le métier ; seuls le nombre de pages et les fonctionnalités font varier le devis.`],
    ['Intervenez-vous en dehors de Rouen ?', 'Oui, dans toute la métropole et en Normandie, et partout en France à distance pour les boutiques de créateurs.'],
    ['Combien de temps faut-il pour créer un site ?', 'Comptez 2 à 4 semaines pour un site vitrine, à partir du moment où les textes et les photos sont disponibles.'],
  ],
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/zones-intervention.html', 'Création de site internet à Rouen et alentours', 'Zones'],
    ['/realisations.html', 'Les réalisations', 'Portfolio'],
  ],
},
];
