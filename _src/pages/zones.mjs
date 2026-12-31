// Nouvelles pages villes + page « zones d'intervention » avec carte SVG statique.
import { SITE } from '../site.mjs';
import { ICON, VITRINE, CITIES, METIERS, serviceSchema, metierLink, cityLink } from '../layout.mjs';

const card = (icon, title, text) => `<div class="card reveal"><span class="ico">${ICON[icon]}</span><h3>${title}</h3><p>${text}</p></div>`;
const offer = { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: SITE.prices.vitrine, priceCurrency: 'EUR' } };
const city = (name, path) => serviceSchema(`Création de site internet à ${name}`, path, `Création de sites internet et référencement local pour les entreprises ${/^[AEÉIOUY]/i.test(name) ? 'd’' : 'de '}${name}.`, { areaServed: { '@type': 'City', name }, offers: offer });
const crumbs = (label) => [['Zones d’intervention', '/zones-intervention.html'], [label]];

// ------------------------------------------------------------------ carte de l'agglomération (SVG, sans dépendance)
const PTS = [
  ['Rouen', 49.4432, 1.0993, '/creation-site-internet-rouen.html', 'b'],
  ['Mont-Saint-Aignan', 49.4636, 1.0889, '/creation-site-internet-mont-saint-aignan.html', 'a'],
  ['Bois-Guillaume', 49.4627, 1.1206, '/creation-site-internet-bois-guillaume.html', 'r'],
  ['Darnétal', 49.4447, 1.1508, '/creation-site-internet-darnetal.html', 'b'],
  ['Sotteville-lès-Rouen', 49.4100, 1.0900, '/creation-site-internet-sotteville-les-rouen.html', 'r'],
  ['Le Grand-Quevilly', 49.4097, 1.0403, '/creation-site-internet-le-grand-quevilly.html', 'b'],
  ['Le Petit-Quevilly', 49.4236, 1.0603, '/creation-site-internet-le-petit-quevilly.html', 'l'],
  ['Saint-Étienne-du-Rouvray', 49.3786, 1.1050, '/creation-site-internet-saint-etienne-du-rouvray.html', 'r'],
  ['Elbeuf', 49.2866, 1.0078, '/creation-site-internet-elbeuf.html', 'r'],
  ['Oissel', 49.3417, 1.0942, '/creation-site-internet-oissel.html', 'r'],
  ['Canteleu', 49.4406, 1.0244, '/creation-site-internet-canteleu.html', 'l'],
  ['Maromme', 49.4797, 1.0397, '/creation-site-internet-maromme.html', 'l'],
];
function zoneMap() {
  const W = 620, H = 820, lng0 = 0.975, lng1 = 1.19, lat0 = 49.27, lat1 = 49.485;
  const kx = Math.cos(49.4 * Math.PI / 180);
  const sx = (W - 60) / ((lng1 - lng0) * kx), sy = (H - 130) / (lat1 - lat0), s = Math.min(sx, sy);
  const X = (lng) => 30 + (lng - lng0) * kx * s, Y = (lat) => 40 + (lat1 - lat) * s;
  const [rx, ry] = [X(1.0993), Y(49.4432)];
  const rings = [5, 10, 20].map((km) => { const r = km / 111 * s; return `<circle cx="${rx}" cy="${ry}" r="${r.toFixed(1)}" fill="none" stroke="rgba(201,166,107,.35)" stroke-dasharray="4 6"/>${ry + r + 18 < H - 90 ? `<text x="${rx}" y="${(ry + r + 18).toFixed(1)}" text-anchor="middle" fill="rgba(201,166,107,.8)" font-size="13" font-family="Inter,Arial,sans-serif">${km} km</text>` : ''}`; }).join('');
  const dots = PTS.map(([n, lat, lng, href, side]) => {
    const x = X(lng), y = Y(lat), main = n === 'Rouen';
    const tx = side === 'l' ? x - 12 : side === 'r' ? x + 12 : x, anchor = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
    const ty = side === 'a' ? y - 14 : side === 'b' ? y + 26 : y + 5;
    return `<a href="${href}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${main ? 9 : 6}" fill="${main ? '#C9A66B' : '#245FE7'}" stroke="#0B1020" stroke-width="2"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" fill="#F7F5F0" font-size="${main ? 18 : 15}" font-weight="${main ? 600 : 500}" font-family="Inter,Arial,sans-serif">${n}</text></a>`;
  }).join('');
  return `<svg class="map-zones" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="map-t map-d" xmlns="http://www.w3.org/2000/svg">
  <title id="map-t">Carte des zones d’intervention de Loyb autour de Rouen</title>
  <desc id="map-d">Rouen au centre, entourée de Mont-Saint-Aignan, Bois-Guillaume, Darnétal, Sotteville-lès-Rouen, Le Petit-Quevilly, Le Grand-Quevilly, Saint-Étienne-du-Rouvray, Oissel, Elbeuf, Canteleu et Maromme, avec des cercles à 5, 10 et 20 km. Montville est au nord, hors de la carte. Le Havre et Caen sont accompagnés à distance.</desc>
  <rect width="${W}" height="${H}" fill="#0B1020"/>
  ${rings}${dots}
  <text x="30" y="${H - 58}" fill="rgba(247,245,240,.7)" font-size="15" font-family="Inter,Arial,sans-serif">↑ Montville (environ 20 min) · ← Le Havre (environ 1 h) · Caen (environ 1 h 30)</text>
  <text x="30" y="${H - 28}" fill="rgba(247,245,240,.45)" font-size="12" font-family="Inter,Arial,sans-serif">Carte schématique — distances à vol d’oiseau depuis Rouen</text>
</svg>`;
}

const CITY_INFO = [
  ['Rouen', '/creation-site-internet-rouen.html', 'Basé à Rouen, rendez-vous dans tout le centre et sur les deux rives.'],
  ['Mont-Saint-Aignan', '/creation-site-internet-mont-saint-aignan.html', 'Juste au nord de Rouen : professions libérales, cabinets, campus.'],
  ['Bois-Guillaume', '/creation-site-internet-bois-guillaume.html', 'Sur le plateau nord, à environ 10 à 15 minutes : commerces et praticiens.'],
  ['Darnétal', '/creation-site-internet-darnetal.html', 'À l’est, dans la vallée du Robec : artisans et commerces de centre-ville.'],
  ['Sotteville-lès-Rouen', '/creation-site-internet-sotteville-les-rouen.html', 'Rive gauche, à quelques minutes : commerces de proximité et artisans.'],
  ['Le Grand-Quevilly', '/creation-site-internet-le-grand-quevilly.html', 'Rive gauche, côté Seine : entreprises de services, bâtiment, commerces.'],
  ['Le Petit-Quevilly', '/creation-site-internet-le-petit-quevilly.html', 'Rive gauche, collée à Rouen : commerces de quartier, praticiens, artisans.'],
  ['Saint-Étienne-du-Rouvray', '/creation-site-internet-saint-etienne-du-rouvray.html', 'Au sud, du centre-ville au Technopôle du Madrillet : artisans, commerces, entreprises.'],
  ['Canteleu', '/creation-site-internet-canteleu.html', 'À l’ouest, entre Seine et forêt de Roumare : artisans, commerces et praticiens.'],
  ['Maromme', '/creation-site-internet-maromme.html', 'Au nord-ouest, dans la vallée du Cailly : commerces, praticiens et artisans.'],
  ['Montville', '/creation-site-internet-montville.html', 'Au nord, dans la vallée du Cailly : praticiens, commerces, artisans. Un client déjà accompagné sur place.'],
  ['Oissel', '/creation-site-internet-oissel.html', 'Au sud, au bord de la Seine : artisans, commerces et entreprises, entre Rouen et Elbeuf.'],
  ['Elbeuf', '/creation-site-internet-elbeuf.html', 'À environ 20 km : un bassin de vie à part, avec ses propres recherches Google.'],
  ['Le Havre', '/creation-site-internet-le-havre.html', 'À environ 1 h : premier rendez-vous sur place, puis suivi en visio.'],
];

export default [
// =====================================================================  Bois-Guillaume
{
  path: '/creation-site-internet-bois-guillaume.html',
  title: 'Création site internet Bois-Guillaume dès 800 € | Loyb',
  description: `Création de site internet à Bois-Guillaume : site vitrine sur mesure pour commerces et praticiens du plateau nord. Dès ${VITRINE}, devis gratuit sous 24 h.`,
  crumbs: crumbs('Bois-Guillaume'),
  hero: {
    eyebrow: 'Bois-Guillaume & plateau nord',
    h1: 'Création de site internet à <em>Bois-Guillaume</em>',
    lede: 'Pour les commerces, les professions libérales et les entreprises du plateau nord de Rouen : un site sur mesure qui vous fait trouver par les habitants du secteur, pas seulement par ceux du centre-ville.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>10 à 15 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Bois-Guillaume', '/creation-site-internet-bois-guillaume.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une commune résidentielle aux portes de <em>Rouen</em></h2>
    <p>Bois-Guillaume s'étend sur le plateau nord, entre Mont-Saint-Aignan, Isneauville et les hauteurs de Rouen. C'est une commune résidentielle et familiale, où l'on trouve beaucoup de professions libérales, de cabinets de santé, de commerces de proximité et de petites entreprises de services. Les clients y sont souvent fidèles, mais exigeants : ils comparent avant de choisir, et ils le font sur Google.</p>
    <p>Depuis mon bureau rouennais, Bois-Guillaume est à une dizaine de minutes en voiture selon la circulation. Je viens donc volontiers vous rencontrer sur place pour le premier rendez-vous, voir votre cabinet ou votre boutique, et parfois faire quelques photos.</p>
    <h2>Les activités que j'accompagne sur le plateau nord</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('user', 'Praticiens et cabinets', 'Kinés, ostéopathes, psychologues, coachs : un site qui rassure, explique votre approche et mène à la prise de rendez-vous.')}
      ${card('store', 'Commerces de proximité', 'Boulangeries, fleuristes, instituts : horaires, produits du moment et accès, à jour sur le site et sur Google Maps.')}
      ${card('shield', 'Artisans et services', 'Rénovation, jardinage, dépannage : une page par prestation, vos chantiers en photo et une demande de devis simple.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé à Bois-Guillaume, pas noyé dans Rouen</h2>
    <p>Quand un habitant cherche « kiné Bois-Guillaume » ou « fleuriste près de chez moi », Google privilégie les entreprises proches et clairement associées à la commune. Pour en profiter :</p>
    <ul>
      <li><strong>mentionnez votre commune et vos voisines</strong> (Mont-Saint-Aignan, Isneauville, Bihorel) là où c'est utile, sans les répéter artificiellement ;</li>
      <li><strong>soignez votre fiche Google</strong> : bonne catégorie, horaires exacts, photos récentes, avis réguliers ;</li>
      <li><strong>affichez les mêmes coordonnées partout</strong> : site, fiche Google, annuaires professionnels ;</li>
      <li><strong>donnez les informations pratiques</strong> : stationnement, accès en bus, accessibilité du cabinet.</li>
    </ul>
    <p>Pour un cabinet, la page <a href="/site-internet-therapeute-praticien-rouen.html">site internet pour thérapeute</a> détaille ce qui inspire confiance avant un premier rendez-vous. Pour un salon, voyez le <a href="/site-internet-coiffeur-institut-beaute-rouen.html">site internet pour coiffeur et institut de beauté</a>.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, bases du référencement local comprises, et se réalise en 2 à 4 semaines. Premier rendez-vous chez vous, maquette validée avant le développement, mise en ligne et prise en main : le détail est sur la page <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a>. Votre voisine directe, <a href="/creation-site-internet-mont-saint-aignan.html">Mont-Saint-Aignan</a>, a aussi sa page.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous à Bois-Guillaume ?', 'Oui. Le premier rendez-vous se fait dans votre cabinet, votre boutique ou vos locaux. La suite avance par téléphone et visio, avec un nouveau rendez-vous si besoin.'],
    ['Combien coûte un site internet à Bois-Guillaume ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
    ['Mon cabinet est à Bois-Guillaume mais mes patients viennent de tout le plateau, comment le gérer ?', 'Votre site indique votre adresse et cite naturellement les communes d’où viennent vos patients. Votre fiche Google fait le reste pour les recherches « près de moi ».'],
    ['Pouvez-vous aussi gérer ma fiche Google ?', 'Oui, sa mise en place et son harmonisation avec le site font partie du lancement. Un suivi régulier est possible avec l’accompagnement en référencement.'],
  ],
  seeAlso: [metierLink('/site-internet-therapeute-praticien-rouen.html'), metierLink('/site-internet-coiffeur-institut-beaute-rouen.html'), cityLink('/creation-site-internet-montville.html')],
},
// =====================================================================  Le Grand-Quevilly
{
  path: '/creation-site-internet-le-grand-quevilly.html',
  title: 'Création site internet Grand-Quevilly dès 800 € | Loyb',
  description: `Création de site internet au Grand-Quevilly : site vitrine sur mesure pour artisans et commerces de la rive gauche. Dès ${VITRINE}, devis gratuit sous 24 h.`,
  crumbs: crumbs('Le Grand-Quevilly'),
  hero: {
    eyebrow: 'Le Grand-Quevilly & rive gauche',
    h1: 'Création de site internet au <em>Grand-Quevilly</em>',
    lede: 'Pour les artisans, les commerces et les entreprises de services du Grand-Quevilly et de la rive gauche : un site sur mesure, rapide sur mobile, qui vous rend visible auprès des clients du secteur.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 15 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Le Grand-Quevilly', '/creation-site-internet-le-grand-quevilly.html')],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une ville de la rive gauche tournée vers la <em>Seine</em></h2>
    <p>Le Grand-Quevilly se trouve au sud-ouest de Rouen, dans une boucle de la Seine, à côté du Petit-Quevilly et de Petit-Couronne. Son histoire est liée au port et à l'industrie ; la ville accueille aussi des équipements connus de toute la métropole comme le Zénith et le Parc des expositions. On y trouve des quartiers résidentiels, des commerces, et beaucoup d'entreprises de services et du bâtiment qui travaillent dans toute l'agglomération.</p>
    <p>Depuis mon bureau rouennais, comptez environ un quart d'heure en voiture ou en métro selon l'heure. Je me déplace pour le premier rendez-vous, dans vos locaux ou sur un chantier.</p>
    <h2>Les entreprises que j'accompagne sur la rive gauche</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('shield', 'Bâtiment et dépannage', 'Plombiers, électriciens, menuisiers, enseignistes : vos chantiers en photo, une page par prestation et une demande de devis rapide.')}
      ${card('store', 'Commerces et restauration', 'Horaires, produits, carte, accès : des informations exactes sur le site et sur Google Maps pour faire venir les clients du quartier.')}
      ${card('user', 'Services aux entreprises', 'Nettoyage, logistique, maintenance, sous-traitance : un site sérieux qui présente vos savoir-faire et vos références.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé au Grand-Quevilly et dans les communes voisines</h2>
    <p>Beaucoup d'entreprises de la rive gauche interviennent bien au-delà de leur commune. Votre site doit donc dire clairement où vous êtes, et jusqu'où vous allez :</p>
    <ul>
      <li><strong>une zone d'intervention explicite</strong> : Grand-Quevilly, <a href="/creation-site-internet-le-petit-quevilly.html">Petit-Quevilly</a>, Sotteville, <a href="/creation-site-internet-saint-etienne-du-rouvray.html">Saint-Étienne-du-Rouvray</a>, Petit-Couronne… ;</li>
      <li><strong>une page par prestation</strong>, plutôt qu'une longue liste sur une seule page ;</li>
      <li><strong>des réalisations locales</strong>, avec le type de travaux et la commune quand le client est d'accord ;</li>
      <li><strong>une fiche Google cohérente</strong> avec le site, à la bonne adresse et dans la bonne catégorie.</li>
    </ul>
    <p>Pour les artisans, la page <a href="/site-internet-entreprise-batiment-rouen.html">site internet pour entreprise du bâtiment</a> détaille ce qui fait sonner le téléphone ; pour les commerçants, voyez le <a href="/site-internet-artisan-commercant-rouen.html">site internet pour artisan et commerçant</a>.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, bases du référencement local comprises, et se réalise en 2 à 4 semaines. La méthode complète est sur la page <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a>. Votre entreprise est de l'autre côté du boulevard ? Voyez aussi <a href="/creation-site-internet-sotteville-les-rouen.html">Sotteville-lès-Rouen</a>.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous au Grand-Quevilly ?', 'Oui, pour le premier rendez-vous dans vos locaux ou sur un chantier. La suite se fait par téléphone et visio.'],
    ['J’interviens dans toute la métropole, dois-je mettre en avant le Grand-Quevilly ?', 'Votre adresse reste la base pour Google. Le site présente ensuite votre zone d’intervention réelle, sans créer des dizaines de pages identiques.'],
    ['Combien coûte un site internet au Grand-Quevilly ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
    ['Pouvez-vous reprendre mon ancien site ?', 'Oui. Une refonte conserve ce qui fonctionne déjà sur Google et redirige les anciennes pages, pour ne pas perdre votre visibilité.'],
  ],
  seeAlso: [metierLink('/site-internet-entreprise-batiment-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-le-petit-quevilly.html')],
},
// =====================================================================  Darnétal
{
  path: '/creation-site-internet-darnetal.html',
  title: 'Création site internet Darnétal dès 800 € — Freelance | Loyb',
  description: `Création de site internet à Darnétal : site vitrine ou boutique pour artisans, créateurs et commerces de la vallée du Robec. Dès ${VITRINE}, devis gratuit 24 h.`,
  crumbs: crumbs('Darnétal'),
  hero: {
    eyebrow: 'Darnétal & est de la métropole',
    h1: 'Création de site internet à <em>Darnétal</em>',
    lede: 'Pour les artisans, les créateurs et les commerces de Darnétal et des communes voisines : un site sur mesure qui met en valeur votre savoir-faire et vous fait trouver par les clients de l’est rouennais.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 10 min</b> de Rouen</span><span><b>Rendez-vous</b> à l’atelier</span>`,
  },
  schema: [city('Darnétal', '/creation-site-internet-darnetal.html')],
  related: 'lupalines',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une ville d'artisans, dans la vallée du <em>Robec</em></h2>
    <p>Darnétal s'étire dans la vallée du Robec et de l'Aubette, juste à l'est de Rouen. Ancienne ville drapière, elle a gardé un centre commerçant, une tradition d'ateliers et d'artisans, et des repères comme la Tour Carrée. Avec Saint-Léger-du-Bourg-Denis, Roncherolles et Saint-Jacques-sur-Darnétal, elle forme un secteur où les clients aiment acheter près de chez eux.</p>
    <p>Depuis mon bureau rouennais, Darnétal est à une dizaine de minutes. Je viens volontiers à votre atelier ou dans votre boutique pour le premier rendez-vous : voir comment vous travaillez est la meilleure façon de le raconter sur un site.</p>
    <h2>Les activités que j'accompagne à Darnétal</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('gift', 'Créateurs et artisans d’art', 'Bijoux, céramique, bois, textile : une vitrine ou une boutique en ligne qui vend vos créations au-delà du marché local.')}
      ${card('store', 'Commerces du centre', 'Horaires, produits, services, accès : des informations à jour pour faire venir les clients du secteur.')}
      ${card('shield', 'Artisans du bâtiment', 'Une page par prestation, vos chantiers en photo et une zone d’intervention claire sur tout l’est de la métropole.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé dans l'est rouennais</h2>
    <p>Sur Google, une entreprise de Darnétal a un avantage : la concurrence y est bien plus faible qu'en plein centre de Rouen. Encore faut-il que Google sache où vous êtes et ce que vous faites :</p>
    <ul>
      <li><strong>votre métier et votre commune dans les titres de pages</strong>, écrits naturellement ;</li>
      <li><strong>une fiche Google complète</strong>, avec des photos de l'atelier ou de la boutique ;</li>
      <li><strong>des contenus qui racontent votre savoir-faire</strong> : c'est ce qui vous distingue d'une enseigne ;</li>
      <li><strong>des coordonnées identiques partout</strong>, du site aux annuaires.</li>
    </ul>
    <p>Vous vendez vos créations ? La page <a href="/creation-boutique-en-ligne-createur-artisan.html">boutique en ligne pour créateur et artisan</a> présente l'exemple des Lupalines, créatrice de bijoux près de Rouen. Pour un commerce, voyez le <a href="/site-internet-artisan-commercant-rouen.html">site internet pour artisan et commerçant</a>.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, bases du référencement local comprises, et se réalise en 2 à 4 semaines ; une boutique en ligne est sur devis. Le détail est sur la page <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a>. Plus au nord, <a href="/creation-site-internet-bois-guillaume.html">Bois-Guillaume</a> a aussi sa page.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous à Darnétal ?', 'Oui, à votre atelier ou dans votre boutique pour le premier rendez-vous. La suite avance par téléphone et visio.'],
    ['Je suis créateur à Darnétal, puis-je vendre dans toute la France ?', 'Oui. Une boutique en ligne bien référencée touche des clients partout en France, tout en restant visible localement.'],
    ['Combien coûte un site internet à Darnétal ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure ; une boutique en ligne est sur devis.`],
    ['Pouvez-vous faire les photos de mon atelier ?', 'Pour des photos simples du lieu et du travail en cours, oui, lors du rendez-vous. Pour un shooting produit poussé, je vous oriente vers un photographe.'],
  ],
  seeAlso: [metierLink('/creation-boutique-en-ligne-createur-artisan.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-bois-guillaume.html')],
},
// =====================================================================  Saint-Étienne-du-Rouvray
{
  path: '/creation-site-internet-saint-etienne-du-rouvray.html',
  title: 'Création site internet Saint-Étienne-du-Rouvray | Loyb',
  description: `Création de site internet à Saint-Étienne-du-Rouvray : site vitrine sur mesure pour artisans, commerces et entreprises du Madrillet. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Saint-Étienne-du-Rouvray'),
  hero: {
    eyebrow: 'Saint-Étienne-du-Rouvray & sud de la métropole',
    h1: 'Création de site internet à <em>Saint-Étienne-du-Rouvray</em>',
    lede: 'Pour les artisans, les commerces et les entreprises de Saint-Étienne-du-Rouvray, du Madrillet au centre-ville : un site sur mesure, rapide sur mobile, qui vous fait trouver par les clients du sud de la métropole.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 15 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Saint-Étienne-du-Rouvray', '/creation-site-internet-saint-etienne-du-rouvray.html')],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une grande commune de la rive gauche, entre <em>forêt</em> et technopôle</h2>
    <p>Au sud de Rouen, sur la rive gauche, Saint-Étienne-du-Rouvray est l'une des communes les plus peuplées de la métropole. Elle a plusieurs visages : un centre-ville avec ses commerces, des quartiers résidentiels, la forêt du Rouvray, et le Technopôle du Madrillet, qui réunit des écoles d'ingénieurs comme l'INSA Rouen Normandie et l'ESIGELEC, des laboratoires et des entreprises innovantes. Le métro la relie directement au centre de Rouen.</p>
    <p>Cette diversité se retrouve dans les recherches Google : on y cherche aussi bien un plombier ou un coiffeur « à Saint-Étienne-du-Rouvray » qu'un prestataire sérieux pour une entreprise du parc d'activités. Votre site doit parler à la bonne clientèle, sans se perdre dans les résultats de Rouen.</p>
    <h2>Les entreprises que j'accompagne à Saint-Étienne-du-Rouvray</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('shield', 'Artisans et dépannage', 'Plombiers, électriciens, chauffagistes, menuisiers : une page par prestation, vos chantiers en photo et un numéro qui se compose en un geste sur mobile.')}
      ${card('store', 'Commerces de proximité', 'Boulangeries, salons, restaurants, boutiques : horaires, accès et services toujours à jour, sur le site comme sur Google Maps.')}
      ${card('user', 'Entreprises et startups du Madrillet', 'Bureaux d’études, sociétés de services, jeunes entreprises : un site clair et crédible qui présente vos compétences à vos clients et à vos futurs collaborateurs.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé dans le sud de la métropole</h2>
    <p>Une entreprise stéphanaise travaille souvent avec les communes voisines : Sotteville-lès-Rouen, <a href="/creation-site-internet-oissel.html">Oissel</a>, Petit-Couronne, Le Madrillet, et parfois toute l'agglomération. Pour que Google vous propose aux bonnes personnes :</p>
    <ul>
      <li><strong>dites où vous êtes et jusqu'où vous allez</strong>, naturellement, dans les textes et les titres de pages ;</li>
      <li><strong>reliez votre site à une fiche Google Business Profile</strong> complète, à la bonne adresse et dans la bonne catégorie ;</li>
      <li><strong>montrez des réalisations locales</strong> : un chantier, une vitrine, un client du quartier, avec son accord ;</li>
      <li><strong>soignez la version mobile</strong> : la majorité des recherches « près de chez moi » se font sur téléphone.</li>
    </ul>
    <p>Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a> détaille ces étapes, et la page <a href="/referencement-naturel-rouen.html">référencement naturel</a> présente l'accompagnement dans la durée.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Je viens vous rencontrer pour le premier rendez-vous, dans vos locaux, votre boutique ou sur un chantier. La suite avance à distance, avec des points réguliers par téléphone ou en visio. Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, bases du référencement local comprises, et se réalise en 2 à 4 semaines. Tout le détail est sur la page <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a>. Vous êtes juste à côté ? Voyez aussi <a href="/creation-site-internet-sotteville-les-rouen.html">Sotteville-lès-Rouen</a>.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous à Saint-Étienne-du-Rouvray ?', 'Oui. Le premier rendez-vous se fait chez vous, au centre-ville comme au Technopôle du Madrillet. La suite du projet avance par téléphone et visio.'],
    ['Mon entreprise est au Madrillet et travaille surtout avec d’autres entreprises : un site est-il utile ?', 'Oui. Avant de vous contacter, un client ou un partenaire vérifie presque toujours votre site. Il doit présenter clairement vos savoir-faire, vos références et la manière de vous joindre.'],
    ['Combien coûte un site internet à Saint-Étienne-du-Rouvray ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
  ],
  seeAlso: [metierLink('/site-internet-entreprise-batiment-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-elbeuf.html')],
},
// =====================================================================  Le Petit-Quevilly
{
  path: '/creation-site-internet-le-petit-quevilly.html',
  title: 'Création site internet Petit-Quevilly dès 800 € | Loyb',
  description: `Création de site internet au Petit-Quevilly : site vitrine sur mesure pour commerces, praticiens et artisans, aux portes de Rouen. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Le Petit-Quevilly'),
  hero: {
    eyebrow: 'Le Petit-Quevilly & rive gauche',
    h1: 'Création de site internet au <em>Petit-Quevilly</em>',
    lede: 'Pour les commerces, les praticiens et les artisans du Petit-Quevilly : un site sur mesure qui vous rend visible auprès des habitants du quartier, sans vous noyer parmi les entreprises du centre de Rouen.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 10 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Le Petit-Quevilly', '/creation-site-internet-le-petit-quevilly.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Aux portes de Rouen, une ville de <em>quartier</em></h2>
    <p>Le Petit-Quevilly touche directement Rouen, sur la rive gauche, entre la Seine et Le Grand-Quevilly. C'est une ville dense, desservie par le métro, où l'on fait volontiers ses courses, son coiffeur ou sa séance de kiné à pied. Elle garde aussi un patrimoine discret, comme la chapelle Saint-Julien et ses peintures médiévales.</p>
    <p>Pour une entreprise du Petit-Quevilly, la proximité de Rouen est à double tranchant : beaucoup de clients potentiels, mais aussi beaucoup de concurrents dans les résultats Google. L'enjeu est d'être le premier choix des habitants du secteur, ceux qui cherchent « près de chez moi ».</p>
    <h2>Les activités que j'accompagne au Petit-Quevilly</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('store', 'Commerces et restaurants', 'Une carte lisible sur mobile, des horaires exacts, l’itinéraire en un geste : ce qu’il faut pour transformer une recherche en visite.')}
      ${card('user', 'Praticiens et instituts', 'Kinés, ostéopathes, coiffeurs, esthéticiennes : présenter vos soins, rassurer et proposer la prise de rendez-vous en ligne.')}
      ${card('shield', 'Artisans du bâtiment', 'Une page par prestation, vos réalisations en photo et une demande de devis simple, pour toute la rive gauche.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Sortir du lot face aux entreprises rouennaises</h2>
    <p>Quand on est à deux stations de métro du centre de Rouen, il faut donner à Google des raisons claires de vous montrer aux habitants du Petit-Quevilly :</p>
    <ul>
      <li><strong>nommer votre commune et votre quartier</strong> dans les titres et les textes, sans liste artificielle de villes ;</li>
      <li><strong>une fiche Google Business Profile soignée</strong>, avec des photos récentes et des réponses aux avis ;</li>
      <li><strong>des pages précises</strong> pour vos services principaux, plutôt qu'une page fourre-tout ;</li>
      <li><strong>un site rapide</strong>, car Google favorise les pages qui s'affichent vite sur téléphone.</li>
    </ul>
    <p>Pour les praticiens et instituts, la page <a href="/site-internet-coiffeur-institut-beaute-rouen.html">site internet pour coiffeur et institut de beauté</a> donne des exemples concrets ; pour les commerces, voyez le <a href="/site-internet-artisan-commercant-rouen.html">site internet pour artisan et commerçant</a>.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Le Petit-Quevilly est à une dizaine de minutes de mon bureau rouennais : je viens vous voir pour le premier rendez-vous, puis le projet avance à distance. Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong> et se réalise en 2 à 4 semaines, référencement local de base compris. Votre entreprise est de l'autre côté du boulevard ? Voyez aussi <a href="/creation-site-internet-le-grand-quevilly.html">Le Grand-Quevilly</a>.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous au Petit-Quevilly ?', 'Oui, pour le premier rendez-vous dans votre commerce, votre cabinet ou vos locaux. La suite se fait par téléphone et visio.'],
    ['Je suis tout près de Rouen : dois-je viser « Rouen » sur Google ?', 'Commencez par votre commune et votre quartier, où la concurrence est plus faible et les clients plus proches. On élargit ensuite si vous servez réellement toute la métropole.'],
    ['Combien coûte un site internet au Petit-Quevilly ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
  ],
  seeAlso: [metierLink('/site-internet-coiffeur-institut-beaute-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-le-grand-quevilly.html')],
},
// =====================================================================  Montville
{
  path: '/creation-site-internet-montville.html',
  title: 'Création site internet Montville dès 800 € | Loyb',
  description: `Création de site internet à Montville et dans la vallée du Cailly : site vitrine sur mesure pour commerces, praticiens et artisans. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Montville'),
  hero: {
    eyebrow: 'Montville & vallée du Cailly',
    h1: 'Création de site internet à <em>Montville</em>',
    lede: 'Pour les commerces, les praticiens et les artisans de Montville et des communes voisines : un site sur mesure qui vous fait trouver par les habitants de la vallée du Cailly, pas seulement par ceux de Rouen.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 20 min</b> de Rouen</span><span><b>Un client</b> déjà accompagné sur place</span>`,
  },
  schema: [city('Montville', '/creation-site-internet-montville.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Un bourg <em>vivant</em>, au nord de la métropole</h2>
    <p>Dans la vallée du Cailly, au nord de Rouen, Montville fait partie de la Métropole Rouen Normandie tout en gardant l'allure d'un bourg à taille humaine. On y vient pour ses commerces, ses praticiens et le musée des Sapeurs-Pompiers de France. La gare la relie directement à Rouen.</p>
    <p>Ses habitants, comme ceux de Malaunay, du Houlme, d'Houppeville ou de Clères, cherchent d'abord un professionnel « près de chez eux ». Pour une entreprise montvillaise, c'est une chance : la concurrence sur Google est bien plus faible qu'en centre-ville de Rouen, à condition d'avoir un site qui dit clairement où vous êtes et ce que vous faites.</p>
    <h2>Un exemple concret à Montville : L'éclat de soi</h2>
    <p>J'ai créé le site vitrine de L'éclat de soi, un cabinet de nutrition et de bien-être installé à Montville, et réalisé ses vidéos pour les réseaux sociaux. Le site présente l'accompagnement proposé et mène directement à la prise de rendez-vous. Dans son avis Google, sa fondatrice explique que, grâce au site et aux vidéos, son institut à Montville « fonctionne à merveille ». Le projet est détaillé dans <a href="/realisations/leclat-de-soi.html">l’étude de cas L’éclat de soi</a>.</p>
    <h2>Les activités que j'accompagne dans la vallée du Cailly</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('user', 'Praticiens et bien-être', 'Nutrition, ostéopathie, sophrologie, esthétique : un site rassurant qui présente vos soins et remplit l’agenda, comme pour L’éclat de soi.')}
      ${card('store', 'Commerces du bourg', 'Boulangerie, fleuriste, restaurant, salon de coiffure : horaires, accès, actualités et fiche Google toujours à jour.')}
      ${card('shield', 'Artisans du secteur', 'Plombiers, électriciens, paysagistes qui interviennent entre Rouen et le pays de Caux : une page par prestation et une zone d’intervention claire.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Être trouvé à Montville et alentour</h2>
    <ul>
      <li><strong>Nommer votre commune et votre secteur</strong> : Montville et les communes voisines que vous servez vraiment, sans longue liste artificielle.</li>
      <li><strong>Relier le site à une fiche Google Business Profile</strong> complète : bonne catégorie, horaires exacts, photos récentes, réponses aux avis.</li>
      <li><strong>Des avis réguliers</strong> : dans une petite commune, quelques avis détaillés font déjà la différence.</li>
      <li><strong>Un site rapide sur mobile</strong> : la plupart des recherches « près de moi » se font sur téléphone.</li>
    </ul>
    <p>Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a> détaille ces étapes. Pour les praticiens, la page <a href="/site-internet-therapeute-praticien-rouen.html">site internet pour thérapeute</a> donne des exemples de contenu.</p>
    <h2>Prix, délais et déroulé</h2>
    <p>Je viens vous voir pour le premier rendez-vous, dans votre commerce ou votre cabinet, puis le projet avance à distance avec des points réguliers. Un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, bases du référencement local comprises, et se réalise en 2 à 4 semaines. Le détail est sur la page <a href="/creation-site-internet-rouen.html">création de site vitrine</a>. Plus bas dans la vallée ? Voyez <a href="/creation-site-internet-maromme.html">Maromme</a>. Plus près de Rouen : <a href="/creation-site-internet-bois-guillaume.html">Bois-Guillaume</a> et <a href="/creation-site-internet-mont-saint-aignan.html">Mont-Saint-Aignan</a>.</p>
  </div>
</section>`,
  faq: [
    ['Vous déplacez-vous à Montville ?', 'Oui, pour le premier rendez-vous à Montville comme à Malaunay, au Houlme, à Houppeville ou à Clères. La suite se fait par téléphone et visio.'],
    ['Avez-vous déjà travaillé pour une entreprise de Montville ?', 'Oui : le site vitrine et les vidéos de L’éclat de soi, cabinet de nutrition et de bien-être à Montville.'],
    ['Combien coûte un site internet à Montville ?', `Le même prix qu’à Rouen : à partir de ${VITRINE} pour un site vitrine sur mesure, sans frais de déplacement pour le premier rendez-vous.`],
  ],
  seeAlso: [metierLink('/site-internet-therapeute-praticien-rouen.html'), metierLink('/site-internet-coiffeur-institut-beaute-rouen.html'), cityLink('/creation-site-internet-bois-guillaume.html')],
},
// =====================================================================  Oissel
{
  path: '/creation-site-internet-oissel.html',
  title: 'Création site internet Oissel dès 800 € | Loyb',
  description: `Création de site internet à Oissel : site vitrine sur mesure pour artisans, commerces et entreprises au sud de Rouen. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Oissel'),
  hero: {
    eyebrow: 'Oissel & sud de la métropole',
    h1: 'Création de site internet à <em>Oissel</em>',
    lede: 'Pour les artisans, les commerces et les entreprises d’Oissel, entre Seine et forêt du Rouvray : un site sur mesure qui vous fait trouver par les clients du sud de la métropole, de Saint-Étienne-du-Rouvray à la boucle d’Elbeuf.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 20 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Oissel', '/creation-site-internet-oissel.html')],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une ville au bord de la <em>Seine</em>, entre Rouen et Elbeuf</h2>
    <p>Au sud de Rouen, Oissel s'étire le long de la Seine, au pied de la forêt du Rouvray. Membre de la Métropole Rouen Normandie, la ville a un centre commerçant, des quartiers résidentiels, des zones d'activité et une gare bien desservie. Elle vit en lien étroit avec ses voisines : Saint-Étienne-du-Rouvray, Tourville-la-Rivière et sa zone commerciale, Cléon, Orival et Saint-Aubin-lès-Elbeuf.</p>
    <p>Pour une entreprise osselienne, la zone de chalandise est donc large, mais les recherches Google restent très locales : « plombier Oissel », « coiffeur près de moi », « garage Saint-Étienne-du-Rouvray ». Votre site doit répondre à ces recherches précises, plutôt que de se battre sur « Rouen ».</p>
    <h2>Les entreprises que j'accompagne à Oissel</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('shield', 'Artisans et bâtiment', 'Plombiers, électriciens, couvreurs, menuisiers : vos chantiers en photo, une page par prestation et un numéro qui se compose en un geste.')}
      ${card('store', 'Commerces de centre-ville', 'Boulangeries, restaurants, salons, boutiques : horaires, accès et services à jour sur le site comme sur Google Maps.')}
      ${card('user', 'Entreprises et services B2B', 'Logistique, maintenance, sous-traitance industrielle : un site sérieux qui présente vos savoir-faire et rassure vos clients professionnels.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Exemple : le site d'un artisan osselien, page par page</h2>
    <p>Prenons un plombier installé à Oissel, qui travaille aussi à Saint-Étienne-du-Rouvray et vers Elbeuf. Cinq ou six pages suffisent, si chacune a un rôle :</p>
    <table>
      <thead><tr><th>Page</th><th>Ce qu'elle doit dire</th></tr></thead>
      <tbody>
        <tr><td><strong>Accueil</strong></td><td>Le métier, la ville, le numéro de téléphone. Tout se comprend sans faire défiler.</td></tr>
        <tr><td><strong>Dépannage</strong></td><td>Les urgences prises en charge, les horaires réels, le délai habituel.</td></tr>
        <tr><td><strong>Salle de bains</strong></td><td>Des photos avant et après, les étapes, une idée du budget.</td></tr>
        <tr><td><strong>Chantiers</strong></td><td>Quelques réalisations avec la commune et le type de travaux.</td></tr>
        <tr><td><strong>Contact</strong></td><td>Un formulaire court et la zone de déplacement.</td></tr>
      </tbody>
    </table>
    <p>Le dépannage et la rénovation ont chacun leur page parce que ce sont deux clients différents : l'un appelle dans la minute, l'autre compare des devis pendant des semaines. D'autres exemples sont sur la page <a href="/site-internet-entreprise-batiment-rouen.html">site internet pour le bâtiment</a>.</p>
    <h2>Et si vos clients sont des entreprises ?</h2>
    <p>Un acheteur ne cherche pas « près de moi » : il vérifie qui vous êtes après un appel ou une recommandation. Le site doit alors montrer vos moyens, vos certifications, vos secteurs et un contact direct. Une présentation claire, à jour, pèse plus qu'une longue liste de services.</p>
    <h2>Le budget</h2>
    <p>Comptez à partir de <strong>${VITRINE}</strong> pour un site vitrine, livré en 2 à 4 semaines. Je viens à Oissel pour le premier rendez-vous. Vous êtes juste à côté ? Voyez <a href="/creation-site-internet-saint-etienne-du-rouvray.html">Saint-Étienne-du-Rouvray</a> et <a href="/creation-site-internet-elbeuf.html">Elbeuf</a>.</p>
  </div>
</section>`,
  faq: [
    ['Faut-il une page pour Oissel et une autre pour Elbeuf ?', 'Seulement si vous avez des choses différentes à y dire : des chantiers, une équipe, des délais propres à chaque secteur. Deux pages identiques où seul le nom de la ville change n’apportent rien.'],
    ['Je n’ai pas de belles photos de chantiers, est-ce bloquant ?', 'Non. Des photos prises au téléphone, nettes et bien éclairées, conviennent très bien. Je vous indique lesquelles prendre, et je peux venir en faire si besoin.'],
    ['Combien coûte un site internet à Oissel ?', `À partir de ${VITRINE} pour un site vitrine sur mesure. Le premier rendez-vous sur place est gratuit, sans frais de déplacement.`],
  ],
  seeAlso: [metierLink('/site-internet-entreprise-batiment-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-saint-etienne-du-rouvray.html')],
},
// =====================================================================  Canteleu
{
  path: '/creation-site-internet-canteleu.html',
  title: 'Création site internet Canteleu dès 800 € | Loyb',
  description: `Création de site internet à Canteleu : site vitrine sur mesure pour artisans, commerces et praticiens de l’ouest de Rouen. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Canteleu'),
  hero: {
    eyebrow: 'Canteleu & ouest de la métropole',
    h1: 'Création de site internet à <em>Canteleu</em>',
    lede: 'Pour les artisans, les commerces et les praticiens de Canteleu, des bords de Seine au plateau : un site sur mesure qui vous fait trouver par les habitants de l’ouest rouennais, de Croisset à la vallée du Cailly.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 15 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Canteleu', '/creation-site-internet-canteleu.html')],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Une commune entre <em>Seine</em> et forêt de Roumare</h2>
    <p>À l'ouest de Rouen, sur la rive droite, Canteleu réunit des quartiers très différents : Croisset et Dieppedalle le long de la Seine, Bapeaume, et le plateau en lisière de la forêt de Roumare. Membre de la Métropole Rouen Normandie, la commune vit au rythme de ses voisines : Déville-lès-Rouen, Maromme et les quartiers ouest de Rouen.</p>
    <p>Pour une entreprise cantilienne, les clients sont proches, mais ils cherchent sur Google avec des mots très précis : « électricien Canteleu », « coiffeur près de moi », « kiné Déville-lès-Rouen ». Votre site doit répondre à ces recherches de quartier, plutôt que de viser d'emblée « Rouen », où la concurrence est bien plus forte.</p>
    <h2>Les entreprises que j'accompagne à Canteleu</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('shield', 'Artisans et bâtiment', 'Plombiers, électriciens, peintres, menuisiers : vos chantiers en photo, une page par prestation et un formulaire de devis simple.')}
      ${card('store', 'Commerces de proximité', 'Boulangeries, restaurants, salons, boutiques : horaires, accès et services à jour sur le site comme sur Google Maps.')}
      ${card('user', 'Praticiens et indépendants', 'Kinés, ostéopathes, coachs, thérapeutes : une présentation rassurante et la prise de rendez-vous en un clic.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Vous travaillez chez vous ou chez vos clients ?</h2>
    <p>Beaucoup d'indépendants n'ont pas de vitrine : ils exercent à domicile, ou se déplacent. Sur Google, la règle n'est pas la même dans les deux cas.</p>
    <ul>
      <li><strong>Vous recevez du public à une adresse fixe</strong> : affichez-la partout de la même façon, avec l'étage, le parking et l'arrêt de bus le plus proche.</li>
      <li><strong>Vous vous déplacez uniquement</strong> : Google demande de masquer votre adresse sur la fiche et d'indiquer à la place une zone desservie. Votre domicile reste privé.</li>
      <li><strong>Vous faites les deux</strong> : l'adresse et la zone desservie peuvent être affichées ensemble.</li>
    </ul>
    <p>Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google</a> explique où régler cela.</p>
    <h2>Haut ou bas de Canteleu : aidez vos clients à venir</h2>
    <p>Entre les bords de Seine et le plateau, le dénivelé compte. Un client qui vient de Rouen ne sait pas toujours où se trouve votre rue. Une page d'accès simple, avec un repère connu, un plan et une photo de l'entrée, évite les retards et les appels de dernière minute. C'est aussi un texte que vos concurrents n'ont pas.</p>
    <h2>Par quoi commencer avec un petit budget</h2>
    <ol>
      <li>Une fiche Google complète, gratuite, avec de vraies photos.</li>
      <li>Un site de quelques pages, à partir de <strong>${VITRINE}</strong>, qui répond aux questions qu'on vous pose toujours.</li>
      <li>Un avis demandé à chaque client satisfait, avec un lien direct.</li>
    </ol>
    <p>Le reste peut attendre. Voisins de Canteleu : <a href="/creation-site-internet-maromme.html">Maromme</a> et <a href="/creation-site-internet-mont-saint-aignan.html">Mont-Saint-Aignan</a>.</p>
  </div>
</section>`,
  faq: [
    ['J’exerce à domicile à Canteleu : mon adresse sera-t-elle visible ?', 'Sur votre fiche Google, elle peut être masquée si vous ne recevez pas de clients. En revanche, les mentions légales d’un site professionnel doivent comporter une adresse : une domiciliation permet d’éviter d’y mettre votre logement.'],
    ['Un site est-il utile si je travaille déjà par le bouche-à-oreille ?', 'Oui, parce que la personne à qui l’on vous recommande va souvent chercher votre nom avant d’appeler. Le site confirme la recommandation et donne votre numéro.'],
    ['Combien coûte un site internet à Canteleu ?', `Un site vitrine sur mesure démarre à ${VITRINE}. Je me déplace à Canteleu pour en parler, sans frais.`],
  ],
  seeAlso: [metierLink('/site-internet-entreprise-batiment-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-maromme.html')],
},
// =====================================================================  Maromme
{
  path: '/creation-site-internet-maromme.html',
  title: 'Création site internet Maromme dès 800 € | Loyb',
  description: `Création de site internet à Maromme et dans la vallée du Cailly : site vitrine sur mesure pour commerces, artisans et praticiens. Dès ${VITRINE}, devis 24 h.`,
  crumbs: crumbs('Maromme'),
  hero: {
    eyebrow: 'Maromme & vallée du Cailly',
    h1: 'Création de site internet à <em>Maromme</em>',
    lede: 'Pour les commerces, les artisans et les praticiens de Maromme et des communes voisines : un site sur mesure qui vous fait trouver par les habitants de la vallée du Cailly, de Déville-lès-Rouen au Houlme.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Environ 15 min</b> de Rouen</span><span><b>Rendez-vous</b> sur place</span>`,
  },
  schema: [city('Maromme', '/creation-site-internet-maromme.html')],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap prose">
    <h2>Le cœur de la <em>vallée du Cailly</em>, aux portes de Rouen</h2>
    <p>Au nord-ouest de Rouen, Maromme s'étend dans la vallée du Cailly, entre Déville-lès-Rouen et Notre-Dame-de-Bondeville, et monte jusqu'au plateau de la Maine. Membre de la Métropole Rouen Normandie, la commune a ses commerces, ses services et ses artisans, et partage son bassin de vie avec Canteleu, Le Houlme et Malaunay.</p>
    <p>Dans la vallée, on cherche un professionnel « près de chez soi » : « boulangerie Maromme », « plombier vallée du Cailly », « ostéopathe Déville-lès-Rouen ». Pour une entreprise marommaise, c'est une chance : la concurrence sur Google y est bien plus faible qu'en centre-ville de Rouen, à condition d'avoir un site qui parle clairement de votre secteur.</p>
    <h2>Les activités que j'accompagne à Maromme</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('store', 'Commerces et restaurants', 'Horaires, carte, accès et services à jour sur le site comme sur Google Maps, pour faire venir les clients de la vallée.')}
      ${card('user', 'Praticiens et bien-être', 'Kinés, ostéopathes, esthéticiennes, thérapeutes : une présentation rassurante et la prise de rendez-vous en un clic.')}
      ${card('shield', 'Artisans et bâtiment', 'Vos chantiers en photo, une page par prestation et un numéro qui se compose en un geste depuis le téléphone.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Quelle page répond à quelle recherche ?</h2>
    <p>Un bon site local ne répète pas « Maromme » partout. Il donne une réponse nette à chaque question que se posent vos clients. Pour un salon de coiffure, par exemple :</p>
    <table>
      <thead><tr><th>Ce que la personne cherche</th><th>Ce qui doit répondre</th></tr></thead>
      <tbody>
        <tr><td>« coiffeur Maromme »</td><td>La fiche Google et la page d'accueil</td></tr>
        <tr><td>« prix balayage »</td><td>Une page de tarifs lisible, pas une photo de la carte</td></tr>
        <tr><td>« coiffeur ouvert lundi »</td><td>Des horaires exacts, sur le site et sur la fiche</td></tr>
        <tr><td>Le nom du salon</td><td>Le site, avec le bouton de rendez-vous en haut</td></tr>
      </tbody>
    </table>
    <p>Le même tableau se construit pour un restaurant, un garage ou un cabinet. C'est par là que je commence, avant toute maquette.</p>
    <h2>Trois contrôles à faire aujourd'hui</h2>
    <ol>
      <li><strong>Cherchez votre nom sur Google</strong> depuis un téléphone. Le numéro affiché est-il le bon ?</li>
      <li><strong>Regardez vos horaires</strong>, jours fériés compris. Une porte fermée coûte un client, et parfois un mauvais avis.</li>
      <li><strong>Lisez vos trois derniers avis.</strong> Y avez-vous répondu ? Les futurs clients lisent aussi les réponses.</li>
    </ol>
    <p>Si l'un des trois coince, corrigez-le avant de penser à un nouveau site : c'est gratuit et l'effet est immédiat. Le <a href="/test-5-secondes-site-internet.html">test des 5 secondes</a> complète ce contrôle pour un site déjà en ligne.</p>
    <h2>Pour aller plus loin</h2>
    <p>Un site vitrine démarre à <strong>${VITRINE}</strong> et demande 2 à 4 semaines. Un peu plus haut dans la vallée, à <a href="/creation-site-internet-montville.html">Montville</a>, vous pouvez voir un exemple réel : <a href="/realisations/leclat-de-soi.html">L’éclat de soi</a>. Côté Seine, voyez <a href="/creation-site-internet-canteleu.html">Canteleu</a>.</p>
  </div>
</section>`,
  faq: [
    ['J’ai déjà un site, faut-il tout refaire ?', 'Pas forcément. Si la structure est saine, corriger les titres, les textes et la vitesse peut suffire. Je regarde votre site et je vous dis franchement si une refonte se justifie.'],
    ['Pouvez-vous reprendre ma fiche Google en même temps ?', 'Oui. Catégories, horaires, photos et description peuvent être revus avec le site, pour que les deux disent la même chose. Vous restez propriétaire de la fiche.'],
    ['Combien coûte un site internet à Maromme ?', `Le tarif de départ est de ${VITRINE} pour un site vitrine sur mesure, rendez-vous sur place compris.`],
  ],
  seeAlso: [metierLink('/site-internet-therapeute-praticien-rouen.html'), metierLink('/site-internet-artisan-commercant-rouen.html'), cityLink('/creation-site-internet-montville.html')],
},
// =====================================================================  page des zones
{
  path: '/zones-intervention.html',
  title: 'Création site internet Rouen et alentours dès 800 € | Loyb',
  description: `Création de site internet à Rouen et alentours : Mont-Saint-Aignan, Bois-Guillaume, Darnétal, Sotteville, Elbeuf, Le Havre. Dès ${VITRINE}, devis 24 h.`,
  crumbs: [['Zones d’intervention']],
  hero: {
    eyebrow: 'Zones d’intervention',
    h1: 'Création de site internet à Rouen et <em>alentours</em>',
    lede: 'Basé à Rouen, je me déplace dans toute la métropole pour le premier rendez-vous, puis nous avançons à distance. Plus loin, au Havre ou à Caen, le projet se mène en visio avec un rendez-vous sur place.',
  },
  schema: [serviceSchema('Création de site internet à Rouen et alentours', '/zones-intervention.html', 'Création de sites internet et référencement local à Rouen, dans la métropole et en Normandie.', { areaServed: SITE.areaServed.map((name) => ({ '@type': 'City', name })), offers: offer })],
  body: `
<section>
  <div class="wrap">
    <div class="split" style="align-items:start">
      <figure style="margin:0;position:sticky;top:110px">${zoneMap()}</figure>
      <ul class="grid" style="list-style:none;gap:14px">
        ${CITY_INFO.map(([n, href, t]) => `<li><a class="card reveal" href="${href}" style="display:block;padding:20px 24px;text-decoration:none"><h2 style="font-size:24px;display:flex;gap:10px;align-items:center"><span class="ico" style="margin:0">${ICON.pin}</span>Site internet à ${n}</h2><p style="margin-top:6px">${t}</p></a></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>
<section class="white">
  <div class="wrap prose">
    <h2>Comment je travaille selon la distance</h2>
    <p><strong>Dans la métropole rouennaise</strong> (Rouen, Mont-Saint-Aignan, Bois-Guillaume, Darnétal, Sotteville-lès-Rouen, Le Grand-Quevilly, Saint-Étienne-du-Rouvray, Oissel, Canteleu, Maromme, Montville, Elbeuf), le premier rendez-vous se fait chez vous. Je découvre votre lieu, votre clientèle, et je fais parfois quelques photos. La suite avance par téléphone et visio, avec un rendez-vous de présentation de la maquette si vous le souhaitez.</p>
    <p><strong>Au Havre, à Caen et ailleurs en Normandie</strong>, nous faisons le premier échange en visio, puis je me déplace quand c'est utile. Pour les boutiques de créateurs, tout peut se faire à distance, partout en France.</p>
    <p>Le prix ne change pas selon la ville : un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>, et le premier rendez-vous est gratuit. Votre commune n'est pas listée ? <a href="/contact.html">Écrivez-moi</a>, j'interviens bien au-delà de ces villes.</p>
    <p>Pour trouver la page la plus proche de votre activité, voyez aussi les <a href="/site-internet-par-metier.html">sites internet par métier</a>.</p>
  </div>
</section>`,
  faq: [
    ['Facturez-vous les déplacements ?', 'Non pour le premier rendez-vous dans la métropole rouennaise. Pour un déplacement plus lointain, c’est indiqué clairement dans le devis.'],
    ['Peut-on tout faire à distance ?', 'Oui. Beaucoup de projets avancent par téléphone et visio après un premier rendez-vous, et certains se font entièrement à distance.'],
    ['Intervenez-vous à Caen ?', 'Oui, avec un premier échange en visio puis un rendez-vous sur place si besoin.'],
    ['Le prix change-t-il selon la ville ?', `Non : un site vitrine sur mesure démarre à ${VITRINE} partout.`],
  ],
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/site-internet-par-metier.html', 'Site internet professionnel par métier', 'Par métier'],
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
  ],
},
];
