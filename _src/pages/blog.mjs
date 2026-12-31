import { SITE } from '../site.mjs';
import { ICON, VITRINE, SEO, pic, articleSchema, todo, esc } from '../layout.mjs';
import { POSTS } from './posts-index.mjs';

// Passer DRAFT à false une fois les 4 nouveaux articles relus : ils seront indexés et ajoutés au sitemap.
const DRAFT = false;

const toc = (items) => `<nav class="toc" aria-label="Sommaire"><h2>Sommaire</h2><ol>${items.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>`;
const draftNote = DRAFT ? `<p class="draft" role="note"><b>Premier jet — en cours de relecture.</b> Cet article n’est pas encore définitif.</p>` : '';

function article({ path, cat, h1, lede, date, dateLabel, modified, read, tocItems, body, seeAlso, draft = DRAFT, description, title }) {
  const pg = {
    path, title, description, ogType: 'article', noindex: draft,
    crumbs: [['Blog', '/actualites.html'], [h1.replace(/<[^>]+>/g, '')]],
    hero: {
      eyebrow: cat, h1, lede, ctas: false,
      extra: `<div class="article-meta"><span>Par <b>${SITE.owner}</b></span><span>Publié le <time datetime="${date}">${dateLabel}</time></span>${modified ? `<span>Mis à jour le <time datetime="${modified}">${new Date(modified).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</time></span>` : ''}<span>${read} de lecture</span></div>`,
    },
    lastmod: modified || date,
    body: `<section><div class="wrap layout-aside">
  <article class="prose">
    ${draft ? draftNote : ''}
    ${body}
    <p style="margin-top:2.4em" class="small">Article rédigé par <a href="/a-propos.html">${SITE.owner}</a>, créateur de sites internet et référenceur à Rouen.</p>
  </article>
  <aside>${toc(tocItems)}
    <div class="aside-card" style="margin-top:18px"><h3>Un projet ?</h3><p>Devis gratuit sous 24 h, premier échange sans engagement.</p><a class="btn btn-primary" href="/contact.html">Demander un devis gratuit</a></div>
  </aside>
</div></section>`,
    seeAlso,
    cta: { title: 'Besoin d’un avis sur votre <em>site</em> ?' },
  };
  pg.schema = [articleSchema(pg, { published: date, modified })];
  return pg;
}

export default [
// =====================================================================  liste du blog
{
  path: '/actualites.html',
  title: 'Blog — Conseils site internet & SEO à Rouen | Loyb',
  description: 'Le blog de Loyb : conseils pour créer un site internet, apparaître sur Google et attirer des clients à Rouen et en Normandie. Articles et projets.',
  crumbs: [['Blog']],
  hero: {
    eyebrow: 'Blog',
    h1: 'Conseils pour être <em>trouvé</em> et choisi',
    lede: 'Création de site, référencement naturel, fiche Google, réseaux sociaux : des articles concrets pour les entreprises de Rouen et de Normandie, sans jargon.',
    ctas: false,
  },
  schema: [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog Loyb', url: SITE.url + '/actualites.html', inLanguage: 'fr-FR', publisher: { '@type': 'Organization', name: 'Loyb' }, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: SITE.url + p.href, datePublished: p.date, author: { '@type': 'Person', name: SITE.owner } })) }],
  body: `
<section>
  <div class="wrap">
    <div class="posts">
      ${POSTS.map((p, i) => `<a class="post reveal${i === 0 ? ' featured' : ''}" href="${p.href}"><span class="meta">${p.cat} · <time datetime="${p.date}">${p.dateLabel}</time> · ${p.read}</span><h2>${p.title}</h2><p>${p.excerpt}</p><span class="link">Lire l'article</span></a>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Sur les réseaux</span><h2>Projets & <em>publications</em></h2><p class="lede">Les dernières vidéos réalisées pour des clients, et les conseils publiés sur Instagram.</p></div>
    <div class="social-posts">
      <a class="social-post reveal" href="https://www.facebook.com/share/r/1ECQhCm1pM/" target="_blank" rel="noopener"><div><span class="small">Projet · 4 août 2026</span><h3>Nouveau client : Jean-Manuel Millin, gestion de patrimoine</h3><p>Première vidéo réalisée avec le directeur d’une agence Allianz spécialisée en gestion de patrimoine : l’épargne, une question de stratégie plus que de revenus.</p><span class="link">Voir la vidéo</span></div></a>
      <a class="social-post reveal" href="https://www.instagram.com/p/DXHj9Wbic8H/" target="_blank" rel="noopener">${pic('eclat-soda', "Vidéo réalisée pour L'éclat de soi sur les petites habitudes alimentaires", { sizes: '(min-width:760px) 33vw, 92vw' })}<div><span class="small">Projet · 15 avril 2026</span><h3>L’éclat de soi : les petites habitudes qui changent tout</h3><p>Une vidéo courte pour les réseaux de L’éclat de soi sur l’impact des habitudes répétées.</p><span class="link">Voir la vidéo</span></div></a>
      <a class="social-post reveal" href="https://www.instagram.com/p/DW9Q1mKAEBA/" target="_blank" rel="noopener">${pic('eclat-video', "Vidéo réalisée pour L'éclat de soi : un repas simple et équilibré", { sizes: '(min-width:760px) 33vw, 92vw' })}<div><span class="small">Projet · 10 avril 2026</span><h3>L’éclat de soi : un repas simple et équilibré</h3><p>Des produits bruts, une cuisson simple : une vidéo conseil tournée pour les réseaux sociaux du cabinet.</p><span class="link">Voir la vidéo</span></div></a>
      <a class="social-post reveal" href="${SITE.social.instagram}" target="_blank" rel="noopener">${pic('meilleur-commercial', 'Visuel Loyb : votre site web donne-t-il envie de vous contacter ?', { sizes: '(min-width:760px) 33vw, 92vw' })}<div><span class="small">Conseil · Juillet 2026</span><h3>Votre site donne-t-il envie de vous contacter ?</h3><p>En quelques secondes, un visiteur décide de rester ou de partir chez la concurrence.</p><span class="link">Voir sur Instagram</span></div></a>
      <a class="social-post reveal" href="${SITE.social.instagram}" target="_blank" rel="noopener">${pic('stat-81', 'Visuel Loyb : la plupart des clients cherchent une entreprise en ligne avant de la contacter', { sizes: '(min-width:760px) 33vw, 92vw' })}<div><span class="small">À la une · Juillet 2026</span><h3>Vos clients vous cherchent en ligne avant d’appeler</h3><p>Un site professionnel, rapide et bien référencé fait la différence avant même le premier contact.</p><span class="link">Voir sur Instagram</span></div></a>
      <a class="social-post reveal" href="${SITE.social.instagram}" target="_blank" rel="noopener">${pic('seo-vs-pub', 'Visuel Loyb : référencement naturel ou publicité payante', { sizes: '(min-width:760px) 33vw, 92vw' })}<div><span class="small">Conseil · Avril 2026</span><h3>Référencement naturel ou publicité ?</h3><p>La publicité, c’est louer une vitrine. Le référencement, c’est en être propriétaire.</p><span class="link">Voir sur Instagram</span></div></a>
    </div>
  </div>
</section>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/realisations/les-lupalines.html', 'Étude de cas : Les Lupalines', 'Réalisation'],
  ],
},
// =====================================================================  article existant : prix
article({
  path: '/article-prix-site-web-rouen.html', draft: false,
  title: 'Prix site vitrine Rouen : ce qui est inclus dès 800 € | Loyb',
  description: `Prix d'un site vitrine à Rouen : ce qui est inclus dès ${VITRINE}, les tarifs du marché, le vrai coût d'un site pas cher. Devis gratuit sous 24 h.`,
  cat: 'Création de site', h1: 'Prix d’un site vitrine à <em>Rouen</em> : combien prévoir en 2027 ?',
  lede: 'Un site vitrine peut coûter 300 € chez un freelance débutant ou 8 000 € dans une grande agence. Entre les deux, voici les prix du marché, ce qui justifie l’écart, et comment ne pas payer trop cher pour un résultat décevant.',
  date: '2026-04-15', dateLabel: '15 avril 2026', modified: '2026-12-31', read: '5 min',
  tocItems: [['inclus', 'Ce qui est inclus dès 800 €'], ['types', 'Les types de sites et leurs prix'], ['variations', 'Pourquoi les prix varient autant'], ['pas-cher', 'Un site pas cher, bonne idée ?'], ['prestataires', 'Freelance, agence ou studio'], ['retenir', 'À retenir avant de choisir']],
  body: `
<p>C'est souvent la première question, et elle mérite une réponse claire. Chez moi, un site vitrine sur mesure démarre à <strong>${VITRINE}</strong>. Voici exactement ce que ce prix comprend, puis les repères du marché rouennais pour comparer.</p>
<h2 id="inclus">Ce qui est inclus dans un site vitrine à partir de ${VITRINE}</h2>
<table class="inclus">
  <thead><tr><th>Élément</th><th>Ce que vous recevez</th><th>Inclus</th></tr></thead>
  <tbody>
    <tr><td><strong>Pages</strong></td><td>3 à 6 pages : accueil, prestations, réalisations ou équipe, contact, mentions légales</td><td>Oui</td></tr>
    <tr><td><strong>Design sur mesure</strong></td><td>Une maquette dessinée pour votre activité, validée avant le développement</td><td>Oui</td></tr>
    <tr><td><strong>Version mobile</strong></td><td>Vérifiée page par page sur téléphone</td><td>Oui</td></tr>
    <tr><td><strong>Bases du référencement</strong></td><td>Titres, descriptions, structure, vitesse, données structurées, plan du site déclaré à Google</td><td>Oui</td></tr>
    <tr><td><strong>Formulaire de contact</strong></td><td>Les demandes arrivent directement dans votre boîte mail</td><td>Oui</td></tr>
    <tr><td><strong>Mise en ligne</strong></td><td>Branchement du nom de domaine, hébergement, certificat de sécurité</td><td>Oui</td></tr>
    <tr><td><strong>Mesure des visites</strong></td><td>Savoir d'où viennent vos visiteurs</td><td>Oui</td></tr>
    <tr><td><strong>Prise en main</strong></td><td>Une session pour modifier vos textes et photos vous-même</td><td>Oui</td></tr>
    <tr><td><strong>Garantie</strong></td><td>30 jours après la mise en ligne</td><td>Oui</td></tr>
    <tr><td><strong>Hébergement et nom de domaine</strong></td><td>Frais annuels, présentés clairement dans le devis</td><td>En plus</td></tr>
  </tbody>
</table>
<!-- TODO — Formules supérieures : préciser le contenu et le prix de départ d'une formule « site vitrine étendu » (plus de pages, rédaction complète) et d'une formule avec prise de rendez-vous ou plusieurs langues. Ne rien afficher tant que ce n'est pas fixé. -->
<p>Le prix final dépend du nombre de pages, des textes à rédiger et des fonctionnalités particulières (prise de rendez-vous, espace client, plusieurs langues). Pour connaître le prix de votre projet, <a href="/contact.html">demandez un devis gratuit</a> : je vous réponds sous 24 h.</p>
<h2 id="types">Les différents types de sites et leurs prix</h2>
<table>
  <thead><tr><th>Type de site</th><th>Prix du marché</th><th>Chez Loyb</th></tr></thead>
  <tbody>
    <tr><td><strong>Site vitrine</strong><br><span class="small">3 à 6 pages, présentation de votre activité</span></td><td>700 € – 5 000 €</td><td><strong>dès ${VITRINE}</strong></td></tr>
    <tr><td><strong>Landing page</strong><br><span class="small">Page unique orientée conversion</span></td><td>500 € – 2 500 €</td><td>Sur devis</td></tr>
    <tr><td><strong>Site e-commerce</strong><br><span class="small">Boutique en ligne avec paiement</span></td><td>2 000 € – 15 000 €</td><td>Sur devis</td></tr>
    <tr><td><strong>Référencement SEO</strong><br><span class="small">Accompagnement sur plusieurs mois</span></td><td>500 € – 2 000 €/mois</td><td><strong>dès ${SEO}/mois</strong></td></tr>
  </tbody>
</table>
<p>Le détail de chaque offre est sur les pages <a href="/creation-site-internet-rouen.html">création de site internet</a>, <a href="/creation-site-e-commerce-rouen.html">création de site e-commerce</a> et <a href="/referencement-naturel-rouen.html">référencement naturel</a>. Pour les frais qui reviennent chaque année, lisez <a href="/cout-annuel-site-internet.html">combien coûte un site internet par an</a>. Pour le budget du référencement lui-même, voyez l’article <a href="/prix-referencement-naturel-rouen.html">combien coûte le référencement naturel à Rouen</a>.</p>
<h2 id="variations">Pourquoi les prix varient autant</h2>
<p>Un site web, ce n'est pas qu'une page sur internet. Derrière le prix, il y a du temps de travail, des compétences techniques et une stratégie. Voici ce qui fait monter ou baisser la facture.</p>
<h3>Ce qui coûte (et qui vaut son prix)</h3>
<ul>
  <li>Un design sur mesure, adapté à votre image de marque.</li>
  <li>Une optimisation pour Google intégrée dès la conception.</li>
  <li>Un site rapide, sécurisé et adapté au téléphone.</li>
  <li>Un accompagnement personnalisé tout au long du projet.</li>
  <li>Des fonctionnalités spécifiques : réservation, paiement, espace client…</li>
</ul>
<h3>Ce qui fait baisser le prix (et pourquoi c'est risqué)</h3>
<ul>
  <li>Des modèles génériques achetés quelques dizaines d'euros et à peine modifiés.</li>
  <li>Aucune optimisation pour Google : le site n'apparaît pas dans les résultats.</li>
  <li>Pas de suivi après la livraison : vous êtes seul en cas de problème.</li>
  <li>Un site mal adapté au mobile, alors que la majorité des visites se font sur téléphone.</li>
</ul>
<blockquote>Un site à 300 € qui n'apparaît pas sur Google et fait fuir les visiteurs sur mobile coûte en réalité bien plus cher qu'un site un peu plus cher qui ramène des clients.</blockquote>
<h2 id="pas-cher">Un site internet pas cher à Rouen : bonne ou mauvaise idée ?</h2>
<p>Chercher un site internet pas cher à Rouen est légitime, surtout au lancement d'une activité. Le tout est de savoir ce qu'on économise. Un site à petit prix peut suffire pour exister en ligne ; il devient coûteux s'il faut le refaire au bout d'un an parce qu'il n'apparaît pas sur Google ou qu'il s'affiche mal sur téléphone.</p>
<p>Pour garder un budget serré sans mauvaise surprise : limitez le nombre de pages au départ, préparez vos textes et vos photos, et vérifiez que le référencement de base est bien compris dans le prix. Un site bien construit pourra s'agrandir plus tard, sans tout recommencer.</p>
<h2 id="prestataires">Freelance, agence ou studio : quelles différences ?</h2>
<p><strong>La grande agence</strong> apporte une équipe pluridisciplinaire et un processus structuré, mais avec un budget souvent élevé, plusieurs interlocuteurs et des délais de plusieurs mois.</p>
<p><strong>Le freelance débutant</strong> propose des prix bas, avec une qualité et un suivi plus aléatoires, et rarement un vrai travail de référencement.</p>
<p><strong>Un studio indépendant comme Loyb</strong> se situe entre les deux : un seul interlocuteur qui conçoit, développe et référence, avec une méthode claire et des délais courts (2 à 4 semaines pour un site vitrine).</p>
<h2 id="retenir">À retenir avant de choisir</h2>
<ul>
  <li><strong>Le prix seul ne dit rien</strong> : regardez les réalisations, les avis clients et le suivi proposé.</li>
  <li><strong>Un site sans référencement est invisible</strong> : vérifiez qu'il est inclus ou proposé.</li>
  <li><strong>Méfiez-vous des prix anormalement bas</strong> : un site bâclé coûte plus cher à refaire.</li>
  <li><strong>Un prestataire local</strong> connaît votre marché et vos concurrents, et vous pouvez le rencontrer.</li>
</ul>
<p>Pour voir à quoi ressemble un projet concret, parcourez <a href="/realisations.html">mes réalisations</a> ou découvrez la <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a> en détail.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce', 'Service'],
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
  ],
}),
// =====================================================================  nouvel article 1
article({
  path: '/delai-apparaitre-google-nouveau-site.html',
  title: 'Combien de temps pour apparaître sur Google ? | Loyb',
  description: "Nouveau site : combien de temps avant d'apparaître sur Google ? Indexation, premières positions, résultats durables, et ce qui accélère vraiment.",
  cat: 'Référencement', h1: 'Combien de temps pour apparaître sur Google avec un <em>nouveau site</em> ?',
  lede: 'Votre site est en ligne, mais personne ne le trouve encore. C’est normal. Voici ce qui se passe vraiment pendant les premiers mois, et ce que vous pouvez faire pour accélérer sans prendre de risques.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '7 min',
  tocItems: [['indexer', 'Être indexé n’est pas être visible'], ['etapes', 'Les étapes, mois par mois'], ['facteurs', 'Ce qui fait varier le délai'], ['accelerer', 'Ce qui accélère vraiment'], ['eviter', 'Ce qu’il faut éviter']],
  body: `
<p>C'est la question qu'on me pose le plus souvent juste après une mise en ligne : « Quand est-ce que je vais apparaître sur Google ? » La réponse honnête tient en deux temps. Votre site peut être <strong>connu</strong> de Google en quelques jours. Il lui faudra en revanche plusieurs mois pour être <strong>bien placé</strong> sur les recherches qui comptent pour vous.</p>

<h2 id="indexer">Être indexé n'est pas être visible</h2>
<p>Pour apparaître dans les résultats, une page doit d'abord être découverte par Google, puis ajoutée à son index. C'est l'<strong>indexation</strong>. Pour un site neuf et correctement déclaré, elle prend généralement de quelques jours à quelques semaines.</p>
<p>Mais être indexé ne veut pas dire être trouvé. Tapez le nom exact de votre entreprise : vous apparaîtrez sans doute assez vite. Tapez « plombier Rouen » : c'est une autre histoire. Sur ces recherches, Google compare votre site à ceux qui sont en place depuis des années, et il lui faut du temps et des signaux pour vous faire confiance.</p>

<h2 id="etapes">Les étapes, mois par mois</h2>
<h3>Semaines 1 à 4 : la découverte</h3>
<p>Google découvre le site, indexe les pages, et commence à les tester sur quelques recherches. Vous apparaissez sur votre nom, parfois sur des recherches très précises. Les positions bougent beaucoup : c'est normal.</p>
<h3>Mois 2 et 3 : les premières positions</h3>
<p>Les premières positions stables apparaissent sur les recherches longues et peu disputées, comme « électricien rénovation maison ancienne Bois-Guillaume ». Ce sont souvent elles qui amènent les premiers contacts.</p>
<h3>Mois 3 à 6 : la consolidation</h3>
<p>Si le site est bien construit et que la fiche Google est active, les positions se consolident sur les recherches principales. C'est aussi à ce moment qu'on peut mesurer ce qui fonctionne et renforcer les pages qui en ont besoin.</p>
<h3>Au-delà de 6 mois</h3>
<p>Sur les marchés concurrentiels, le travail continue : nouveaux contenus, liens depuis des sites locaux, avis clients. L'acquis se maintient avec un entretien régulier.</p>

<h2 id="facteurs">Ce qui fait varier le délai</h2>
<ul>
  <li><strong>La concurrence</strong> : être premier sur « avocat Rouen » prend plus de temps que sur « restauration de meubles anciens Elbeuf ».</li>
  <li><strong>La qualité technique</strong> : un site lent, mal structuré ou bloqué par erreur avance beaucoup moins vite.</li>
  <li><strong>Le contenu</strong> : une page par service, qui répond vraiment aux questions de vos clients, se positionne plus vite qu'une page fourre-tout.</li>
  <li><strong>L'historique du domaine</strong> : un nom de domaine qui existe déjà, avec des liens, part avec une longueur d'avance sur un domaine neuf.</li>
  <li><strong>La présence locale</strong> : une fiche Google Business Profile complète accélère fortement la visibilité sur les recherches « près de moi ».</li>
</ul>

<h2 id="accelerer">Ce qui accélère vraiment</h2>
<ol>
  <li><strong>Déclarer le site dans la Google Search Console</strong>, et y envoyer le plan du site (sitemap). Vous verrez aussi quelles pages sont indexées et sur quelles recherches vous apparaissez.</li>
  <li><strong>Créer ou mettre à jour votre fiche Google Business Profile</strong>, avec le lien vers le site. Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google</a> détaille chaque étape.</li>
  <li><strong>Avoir une page par service</strong>, avec un titre et une description propres à chacune.</li>
  <li><strong>Obtenir quelques liens locaux</strong> : annuaires sérieux, partenaires, fournisseurs, associations de commerçants.</li>
  <li><strong>Demander des avis</strong> à vos clients satisfaits, régulièrement.</li>
</ol>

<h2 id="eviter">Ce qu'il faut éviter</h2>
<ul>
  <li>Acheter des liens en masse ou des « packs SEO » à bas prix : au mieux inutiles, au pire pénalisants.</li>
  <li>Changer toute la structure du site tous les mois : laissez à Google le temps de comprendre vos pages.</li>
  <li>Oublier une consigne de non-indexation laissée pendant le développement : c'est plus fréquent qu'on ne le croit. J'en parle dans l'article sur <a href="/erreurs-petit-site-introuvable-google.html">les erreurs qui empêchent un site d'être trouvé</a>.</li>
</ul>
<p>En résumé : quelques jours pour exister, quelques semaines pour les premières apparitions, trois à six mois pour des positions solides sur des recherches locales. Si vous voulez qu'on regarde où en est votre site, l'audit proposé avec l'<a href="/referencement-naturel-rouen.html">accompagnement en référencement naturel</a> est gratuit. Pour savoir quel budget prévoir, lisez <a href="/prix-referencement-naturel-rouen.html">le prix du référencement naturel</a> ; et pour aller au-delà de Google, voyez comment <a href="/referencement-intelligence-artificielle-chatgpt.html">être trouvé par ChatGPT et l’IA</a>.</p>`,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/fiche-google-business-profile-commercants-rouen.html', 'Guide de la fiche Google Business Profile', 'Article'],
  ],
}),
// =====================================================================  nouvel article 2
article({
  path: '/site-vitrine-ou-boutique-en-ligne-rouen.html',
  title: 'Site vitrine ou boutique en ligne : que choisir ? | Loyb',
  description: 'Commerce à Rouen : faut-il un site vitrine ou une boutique en ligne ? Les questions à se poser, les coûts cachés et des exemples concrets pour trancher.',
  cat: 'Création de site', h1: 'Site vitrine ou boutique en ligne : que choisir pour un <em>commerce</em> à Rouen ?',
  lede: 'Vendre en ligne fait envie, mais ce n’est pas toujours la bonne réponse. Voici les questions à se poser avant de choisir, et les solutions intermédiaires auxquelles on pense rarement.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '7 min',
  tocItems: [['difference', 'La vraie différence'], ['questions', 'Cinq questions pour trancher'], ['intermediaires', 'Les solutions intermédiaires'], ['exemples', 'Trois cas concrets'], ['decider', 'Comment décider']],
  body: `
<p>Un fleuriste de la rive gauche, une boutique de déco du Vieux-Marché, une créatrice de bijoux près de Rouen : tous se posent un jour la même question. Faut-il un simple site pour se présenter, ou une vraie boutique en ligne pour vendre ? La réponse dépend moins de la technique que de votre façon de travailler.</p>

<h2 id="difference">La vraie différence</h2>
<p>Un <strong>site vitrine</strong> présente votre activité et pousse le visiteur à vous contacter ou à venir en magasin. Son but est de générer des appels, des visites, des demandes de devis.</p>
<p>Une <strong>boutique en ligne</strong> vend directement : catalogue, panier, paiement, livraison. Elle ouvre votre commerce à des clients qui ne passeront jamais devant votre vitrine, mais elle ajoute un second métier : préparer, expédier, gérer les retours et le service après-vente.</p>

<h2 id="questions">Cinq questions pour trancher</h2>
<h3>1. Vos produits voyagent-ils bien ?</h3>
<p>Un bijou, un livre ou un objet de déco s'expédient facilement. Un bouquet frais, un gâteau ou un meuble volumineux beaucoup moins. Si la livraison est compliquée ou chère, la vente en ligne sera difficile à rentabiliser.</p>
<h3>2. Combien de produits, et avec quel stock ?</h3>
<p>Une boutique en ligne doit être à jour. Si vous avez des centaines de références qui changent chaque semaine, prévoyez du temps pour les photos, les descriptions et le suivi du stock.</p>
<h3>3. Qui va préparer les commandes ?</h3>
<p>Emballer, expédier, répondre aux questions, gérer un retour : comptez ce temps honnêtement. Une boutique en ligne qui répond lentement abîme votre réputation plus vite qu'une absence de boutique.</p>
<h3>4. Votre clientèle est-elle locale ou nationale ?</h3>
<p>Si vos clients viennent essentiellement de la métropole rouennaise, un site vitrine bien référencé localement, relié à une <a href="/fiche-google-business-profile-commercants-rouen.html">fiche Google Business Profile</a> soignée, peut suffire à remplir votre magasin.</p>
<h3>5. Votre marge supporte-t-elle les frais ?</h3>
<p>Frais de paiement, emballage, livraison offerte au-delà d'un montant, photos, retours : ces coûts s'ajoutent à la création du site. Faites le calcul sur un panier type avant de vous lancer.</p>

<h2 id="intermediaires">Les solutions intermédiaires</h2>
<ul>
  <li><strong>Le catalogue sans paiement</strong> : vos produits sont présentés en ligne, et le client réserve ou demande la disponibilité.</li>
  <li><strong>Le retrait en magasin</strong> : le client commande et paie en ligne, puis vient chercher sa commande. Pas d'expédition à gérer.</li>
  <li><strong>La prise de rendez-vous</strong> : pour les métiers de service, c'est souvent plus utile qu'une boutique.</li>
  <li><strong>Une petite sélection en ligne</strong> : quelques produits phares ou des cartes cadeaux, plutôt que tout le catalogue.</li>
</ul>

<h2 id="exemples">Trois cas concrets</h2>
<p><strong>Une créatrice de bijoux</strong> : produits légers, faciles à expédier, clientèle qui dépasse largement la Normandie. La boutique en ligne a tout son sens. C'est le cas des <a href="/realisations/les-lupalines.html">Lupalines</a>, dont l'étude de cas détaille la démarche.</p>
<p><strong>Un artisan du bâtiment</strong> : il ne vend pas de produits, il vend des interventions. Un site vitrine avec des pages par prestation et un formulaire de devis est la bonne réponse.</p>
<p><strong>Une boulangerie</strong> : produits frais, clientèle de quartier. Un site vitrine avec horaires, produits du moment et commande à retirer pour les fêtes est plus utile qu'une boutique complète.</p>

<h2 id="decider">Comment décider</h2>
<p>Si vous avez répondu « oui » aux questions sur la livraison, le temps et la clientèle élargie, une boutique en ligne peut devenir un vrai relais de croissance. Sinon, commencez par un site vitrine solide, bien référencé, et ajoutez la vente en ligne plus tard si la demande se confirme : un site bien conçu peut évoluer.</p>
<p>Pour en savoir plus : <a href="/creation-site-internet-rouen.html">création de site vitrine</a> et <a href="/creation-site-e-commerce-rouen.html">création de boutique en ligne</a>.</p>`,
  seeAlso: [
    ['/creation-site-e-commerce-rouen.html', 'Création de site e-commerce', 'Service'],
    ['/site-internet-artisan-commercant-rouen.html', 'Site internet pour artisans et commerçants', 'Service'],
    ['/realisations/les-lupalines.html', 'Étude de cas : Les Lupalines', 'Réalisation'],
  ],
}),
// =====================================================================  nouvel article 3
article({
  path: '/fiche-google-business-profile-commercants-rouen.html',
  title: 'Fiche Google Business Profile : guide commerçants | Loyb',
  description: 'Le guide de la fiche Google Business Profile pour les commerçants de Rouen : création, catégories, photos, horaires, avis et publications, pas à pas.',
  cat: 'Référencement local', h1: 'Fiche Google Business Profile : le guide pour les <em>commerçants</em> rouennais',
  lede: 'Quand on cherche « fleuriste Rouen » ou « coiffeur près de moi », la carte Google s’affiche avant les sites. Votre fiche Google est souvent la première chose que voit un client. Voici comment la rendre efficace.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '8 min',
  tocItems: [['pourquoi', 'Pourquoi la fiche compte autant'], ['creer', 'Créer ou récupérer sa fiche'], ['remplir', 'Les informations à soigner'], ['photos', 'Photos et publications'], ['avis', 'Les avis clients'], ['site', 'Fiche et site : le duo']],
  body: `
<p>Pour une recherche locale, Google affiche souvent en haut de page une carte avec trois établissements. Être dans ce trio peut valoir plus qu'une première place dans les résultats classiques. Ce qui décide de votre présence dans ce bloc, c'est en grande partie votre <strong>fiche Google Business Profile</strong>.</p>

<h2 id="pourquoi">Pourquoi la fiche compte autant</h2>
<p>La fiche regroupe en un seul endroit ce que cherche un client pressé : adresse, horaires, téléphone, itinéraire, photos, avis. Sur téléphone, il peut vous appeler ou lancer le GPS sans même passer par votre site. Pour un commerce de proximité, c'est un outil gratuit et puissant, à condition de bien le remplir et de le faire vivre.</p>

<h2 id="creer">Créer ou récupérer sa fiche</h2>
<ol>
  <li>Cherchez votre établissement sur Google Maps : une fiche existe peut-être déjà, créée automatiquement ou par un client.</li>
  <li>Si elle existe, revendiquez-la. Sinon, créez-la depuis l'espace Google Business Profile, avec un compte Google que vous gardez pour l'entreprise.</li>
  <li>Validez la fiche : Google propose plusieurs méthodes de validation selon les cas. Tant qu'elle n'est pas validée, vos modifications n'apparaissent pas.</li>
</ol>
<p>Conseil : utilisez une adresse e-mail professionnelle que vous contrôlez, et non celle d'un ancien prestataire ou d'un salarié.</p>

<h2 id="remplir">Les informations à soigner</h2>
<h3>Le nom</h3>
<p>Indiquez le nom réel de votre commerce, tel qu'il figure sur votre devanture. Ajouter des mots-clés (« Boulangerie Dupont meilleur pain Rouen ») est contraire aux règles de Google et peut entraîner la suspension de la fiche.</p>
<h3>La catégorie principale</h3>
<p>C'est l'un des réglages les plus importants. Choisissez la catégorie la plus précise possible (« fleuriste » plutôt que « magasin »), puis ajoutez quelques catégories secondaires pertinentes.</p>
<h3>L'adresse ou la zone desservie</h3>
<p>Si vous recevez des clients, indiquez votre adresse exacte. Si vous vous déplacez chez eux (artisan, dépanneur), vous pouvez masquer l'adresse et indiquer les communes desservies.</p>
<h3>Les horaires</h3>
<p>Des horaires faux font perdre des clients et génèrent des avis négatifs. Pensez aux horaires exceptionnels : jours fériés, vacances, ouvertures du dimanche avant Noël.</p>
<h3>La description, les produits et les services</h3>
<p>Décrivez votre activité simplement, comme vous la présenteriez à un client. Ajoutez vos principaux produits ou services, avec des photos et, si possible, des prix indicatifs.</p>
<h3>Le lien vers votre site</h3>
<p>Renseignez l'adresse de votre site, et vérifiez que les coordonnées (nom, adresse, téléphone) y sont <strong>exactement les mêmes</strong> que sur la fiche.</p>

<h2 id="photos">Photos et publications</h2>
<ul>
  <li>Une photo de la devanture, pour être reconnu dans la rue.</li>
  <li>Des photos de l'intérieur, de l'équipe et des produits, récentes et lumineuses.</li>
  <li>Des publications régulières : nouveautés, événements, offres de saison. Elles montrent que le commerce est actif.</li>
</ul>

<h2 id="avis">Les avis clients</h2>
<p>Les avis rassurent les futurs clients et comptent dans la visibilité locale. Quelques règles simples :</p>
<ul>
  <li><strong>Demandez-les</strong> à vos clients satisfaits, au bon moment : en caisse, par un petit carton avec un QR code, ou dans un e-mail de remerciement.</li>
  <li><strong>Répondez à tous</strong>, les positifs comme les négatifs, calmement et de façon personnalisée.</li>
  <li><strong>N'achetez jamais d'avis</strong> et ne conditionnez pas une remise à un avis positif : c'est interdit et sanctionné.</li>
</ul>

<h2 id="site">Fiche et site : le duo</h2>
<p>La fiche fait apparaître votre commerce sur la carte ; le site convainc ceux qui veulent en savoir plus, et renforce la fiche aux yeux de Google. Un site avec une page par service et des coordonnées cohérentes rend la fiche plus solide.</p>
<p>Pour aller plus loin : la page <a href="/site-internet-artisan-commercant-rouen.html">site internet pour artisans et commerçants</a> et l'accompagnement en <a href="/referencement-naturel-rouen.html">référencement naturel local</a>, qui inclut l'optimisation de la fiche (budget détaillé dans <a href="/prix-referencement-naturel-rouen.html">le prix du référencement naturel à Rouen</a>).</p>`,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/site-internet-artisan-commercant-rouen.html', 'Site internet pour artisans et commerçants', 'Service'],
    ['/delai-apparaitre-google-nouveau-site.html', 'Combien de temps pour apparaître sur Google ?', 'Article'],
  ],
}),
// =====================================================================  nouvel article 4
article({
  path: '/erreurs-petit-site-introuvable-google.html',
  title: 'Les erreurs qui rendent un petit site introuvable | Loyb',
  description: "Pages non indexées, titres identiques, site lent : les erreurs qui empêchent un petit site d'être trouvé sur Google, et comment les corriger.",
  cat: 'Référencement', h1: 'Les erreurs qui empêchent un petit site d’être <em>trouvé</em> sur Google',
  lede: 'Beaucoup de petites entreprises ont un site correct en apparence, mais invisible sur Google. Le plus souvent, la cause tient en quelques erreurs simples à repérer et à corriger.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '7 min',
  tocItems: [['technique', 'Les erreurs techniques'], ['contenu', 'Les erreurs de contenu'], ['local', 'Les erreurs de présence locale'], ['verifier', 'Comment vérifier votre site']],
  body: `
<p>Quand un site n'apparaît pas sur Google, on pense souvent qu'il faut « faire du SEO », comme si c'était une couche à ajouter. En réalité, la plupart des petits sites sont pénalisés par des erreurs de base. Voici les plus fréquentes, classées par type.</p>

<h2 id="technique">Les erreurs techniques</h2>
<h3>1. Le site demande à Google de ne pas l'indexer</h3>
<p>Pendant la construction, beaucoup d'outils cochent une option « ne pas indexer ». Si personne ne la retire à la mise en ligne, Google respecte la consigne : le site reste invisible. C'est l'erreur la plus simple à corriger, et l'une des plus coûteuses.</p>
<h3>2. Le site est lent, surtout sur téléphone</h3>
<p>Des photos de plusieurs mégaoctets, des animations lourdes, trop de modules : la page met longtemps à s'afficher. Les visiteurs partent, et Google le remarque. Compresser les images et alléger le site suffit souvent à changer la donne.</p>
<h3>3. Le site n'est pas pensé pour le mobile</h3>
<p>Google évalue d'abord la version mobile de votre site. Un texte minuscule, des boutons trop proches ou un menu illisible sur téléphone pèsent sur votre visibilité.</p>
<h3>4. Des pages changent d'adresse sans redirection</h3>
<p>Lors d'une refonte, les anciennes adresses disparaissent. Sans redirection vers les nouvelles, les positions acquises sont perdues. La page <a href="/refonte-site-internet-rouen.html">refonte de site internet</a> explique comment l'éviter.</p>

<h2 id="contenu">Les erreurs de contenu</h2>
<h3>5. Une seule page pour tous les services</h3>
<p>Un électricien qui fait du dépannage, de la rénovation et des bornes de recharge a tout intérêt à avoir trois pages. Une page fourre-tout ne peut pas bien se positionner sur trois recherches différentes.</p>
<h3>6. Des titres de page identiques ou vides</h3>
<p>« Accueil », « Page 1 », ou le même titre sur toutes les pages : Google ne sait pas de quoi parle chaque page. Chaque page doit avoir un titre unique qui décrit son sujet et, si c'est pertinent, votre ville.</p>
<h3>7. Le texte est dans les images</h3>
<p>Un joli visuel avec vos services écrits dessus est illisible pour Google. Le texte important doit être du vrai texte, dans la page.</p>
<h3>8. Trop peu de contenu utile</h3>
<p>Trois lignes par service ne répondent pas aux questions de vos clients. Expliquez ce que vous faites, pour qui, comment, dans quels délais, avec quelles garanties.</p>
<h3>9. Aucun lien entre les pages</h3>
<p>Les liens internes aident les visiteurs et Google à comprendre quelles pages sont importantes. Une page de service qui n'est liée depuis nulle part est difficile à trouver.</p>

<h2 id="local">Les erreurs de présence locale</h2>
<h3>10. Pas de fiche Google, ou une fiche à l'abandon</h3>
<p>Pour une recherche locale, la carte Google passe souvent avant les sites. Le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a> explique comment la remplir.</p>
<h3>11. Des coordonnées différentes partout</h3>
<p>Une adresse écrite de trois façons, un ancien numéro sur un annuaire, un nom différent sur Facebook : ces incohérences brouillent les signaux envoyés à Google. Harmonisez nom, adresse et téléphone partout.</p>
<h3>12. Votre ville n'apparaît nulle part</h3>
<p>Si votre site ne mentionne jamais Rouen ni les communes où vous intervenez, Google a du mal à vous associer à une recherche locale. Mentionnez-les naturellement, là où c'est utile.</p>

<h2 id="verifier">Comment vérifier votre site</h2>
<ul>
  <li>Tapez <code>site:votresite.fr</code> dans Google pour voir combien de pages sont indexées.</li>
  <li>Déclarez votre site dans la Google Search Console : elle signale les pages exclues et les problèmes d'affichage mobile.</li>
  <li>Testez la vitesse de votre site sur téléphone avec l'outil PageSpeed Insights de Google.</li>
  <li>Vérifiez que chaque page a un titre différent en regardant l'onglet de votre navigateur.</li>
</ul>
<p>Si vous préférez un regard extérieur, l'audit proposé avec l'<a href="/referencement-naturel-rouen.html">accompagnement en référencement naturel</a> est gratuit. Et si les problèmes viennent de la structure même du site, une <a href="/creation-site-internet-rouen.html">nouvelle version bien construite</a> est parfois plus rentable que des corrections au cas par cas : l’article <a href="/signes-refaire-site-internet.html">4 signes qu’il est temps de refaire son site</a> aide à trancher.</p>`,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/refonte-site-internet-rouen.html', 'Refonte de site internet', 'Service'],
    ['/delai-apparaitre-google-nouveau-site.html', 'Combien de temps pour apparaître sur Google ?', 'Article'],
  ],
}),
// =====================================================================  agence ou freelance
article({
  path: '/agence-web-ou-freelance-rouen.html',
  title: 'Agence web ou freelance à Rouen : comment choisir ? | Loyb',
  description: 'Agence web, freelance ou plateforme : comment choisir le bon prestataire pour votre site à Rouen ? Les critères qui comptent et les questions à poser.',
  cat: 'Création de site', h1: 'Agence web ou freelance à Rouen : comment <em>choisir</em> ?',
  lede: 'Agences, indépendants, plateformes de mise en relation : les offres ne manquent pas à Rouen. Voici comment comparer ce qui est comparable, et éviter les mauvaises surprises après la signature.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '6 min',
  tocItems: [['options', 'Les trois grandes options'], ['criteres', 'Les critères qui comptent vraiment'], ['questions', 'Les questions à poser avant de signer'], ['signaux', 'Les signaux d’alerte'], ['local', 'Pourquoi choisir un prestataire local']],
  body: `
<p>Quand on cherche quelqu'un pour créer son site à Rouen, on tombe vite sur trois types de résultats : des agences web, des indépendants, et des plateformes qui listent des dizaines de profils. Tous promettent un beau site bien référencé. La différence se joue ailleurs : dans la méthode, l'interlocuteur et ce qui se passe après la mise en ligne.</p>

<h2 id="options">Les trois grandes options</h2>
<h3>L'agence web</h3>
<p>Une équipe avec des rôles séparés : commercial, chef de projet, graphiste, développeur, parfois rédacteur. C'est rassurant pour les gros projets qui demandent beaucoup de compétences en même temps. En contrepartie, le prix intègre cette organisation, et vous parlez rarement à la personne qui construit réellement votre site.</p>
<h3>Le freelance</h3>
<p>Un indépendant qui gère le projet de bout en bout. L'échange est direct et le tarif souvent plus accessible. Le risque : un profil très bon en graphisme mais faible en référencement, ou l'inverse. Il faut vérifier qu'il couvre bien tout ce dont vous avez besoin.</p>
<h3>Les plateformes et les outils à faire soi-même</h3>
<p>Les plateformes de mise en relation permettent de comparer des profils et des tarifs horaires. Les outils de création en ligne permettent de tout faire seul. Ces solutions conviennent pour tester une idée, beaucoup moins quand le site doit ramener des clients durablement. Si vous tenez à le faire vous-même, une <a href="/formateur-creation-site-web-rouen.html">formation à la création de site</a> évite les erreurs les plus coûteuses.</p>

<h2 id="criteres">Les critères qui comptent vraiment</h2>
<ul>
  <li><strong>Les réalisations</strong> : ouvrez les sites en ligne, sur votre téléphone. Sont-ils rapides, clairs, faciles à utiliser ?</li>
  <li><strong>Le référencement intégré dès le départ</strong> : structure des pages, titres, vitesse, version mobile. Un site joli mais invisible ne sert à rien.</li>
  <li><strong>L'interlocuteur</strong> : qui répond quand vous avez une question, six mois après la livraison ?</li>
  <li><strong>La propriété</strong> : le nom de domaine et le site doivent être à votre nom, pas à celui du prestataire.</li>
  <li><strong>L'autonomie</strong> : pourrez-vous modifier un texte ou une photo sans payer une intervention ?</li>
</ul>

<h2 id="questions">Les questions à poser avant de signer</h2>
<ol>
  <li>Qu'est-ce qui est inclus dans le prix, et qu'est-ce qui sera facturé en plus ?</li>
  <li>Combien coûtent l'hébergement et le nom de domaine chaque année ?</li>
  <li>Le site est-il construit pour Google dès la première version ?</li>
  <li>Verrai-je une maquette avant le développement ?</li>
  <li>Que se passe-t-il si je veux changer de prestataire plus tard ?</li>
</ol>
<p>Pour avoir des repères de prix, l'article <a href="/article-prix-site-web-rouen.html">combien coûte un site web à Rouen</a> détaille ce qui fait varier un devis.</p>

<h2 id="signaux">Les signaux d'alerte</h2>
<ul>
  <li>Une promesse de « première page Google garantie » : personne ne peut garantir une position.</li>
  <li>Un abonnement mensuel obligatoire sans lequel le site disparaît.</li>
  <li>Aucune réalisation consultable en ligne.</li>
  <li>Un devis sans détail des pages et des fonctionnalités.</li>
</ul>

<h2 id="local">Pourquoi choisir un prestataire local</h2>
<p>Travailler avec quelqu'un basé à Rouen n'est pas obligatoire, mais c'est un vrai plus : un rendez-vous sur place pour comprendre votre activité, une connaissance des quartiers et des communes de la métropole, et un référencement local pensé pour les recherches que font vos clients.</p>
<p>C'est l'approche de Loyb : un seul interlocuteur, du devis au suivi, avec le design et le référencement menés ensemble. Découvrez la <a href="/creation-site-internet-rouen.html">création de site internet à Rouen</a> ou parcourez <a href="/realisations.html">les réalisations</a>.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/article-prix-site-web-rouen.html', 'Combien coûte un site web à Rouen ?', 'Article'],
    ['/realisations.html', 'Les réalisations', 'Portfolio'],
  ],
}),
// =====================================================================  référencement et IA
article({
  path: '/referencement-intelligence-artificielle-chatgpt.html',
  title: 'Être trouvé par ChatGPT et l’IA de Google | Loyb',
  description: 'ChatGPT, réponses IA de Google : comment une entreprise locale peut-elle y apparaître ? Ce qui change pour le référencement, et ce qui ne change pas.',
  cat: 'Référencement', h1: 'Être trouvé par <em>ChatGPT</em> et l’IA de Google',
  lede: 'De plus en plus de personnes posent leurs questions à une intelligence artificielle plutôt qu’à un moteur de recherche. Pour une entreprise locale, faut-il tout changer ? Non. Mais certaines choses comptent davantage.',
  date: '2026-12-14', dateLabel: '14 décembre 2026', read: '6 min',
  tocItems: [['change', 'Ce qui change'], ['sources', 'Où les IA trouvent leurs réponses'], ['actions', 'Ce que vous pouvez faire'], ['pieges', 'Les pièges à éviter']],
  body: `
<p>« Quel est un bon plombier à Rouen ? », « Qui peut créer un site pour mon restaurant ? » : ces questions sont aujourd'hui posées à Google, mais aussi à ChatGPT ou aux réponses générées par l'IA en haut des résultats Google. On parle parfois de <strong>GEO</strong> (optimisation pour les moteurs génératifs). Derrière le nouveau sigle, les fondamentaux restent les mêmes.</p>

<h2 id="change">Ce qui change</h2>
<p>Au lieu d'une liste de liens, l'utilisateur reçoit une réponse rédigée, qui cite parfois quelques entreprises ou quelques sources. Il y a donc moins de places, et chacune compte davantage. Être cité suppose que l'IA ait trouvé des informations claires, cohérentes et fiables sur vous.</p>

<h2 id="sources">Où les IA trouvent leurs réponses</h2>
<p>Les assistants s'appuient sur ce qui est publié en ligne : votre site, votre fiche Google, les annuaires, les avis, les articles qui parlent de vous. Plus ces sources sont complètes et concordantes, plus il est simple de vous recommander avec confiance.</p>

<h2 id="actions">Ce que vous pouvez faire</h2>
<ul>
  <li><strong>Une page par service</strong>, qui dit clairement ce que vous faites, pour qui et où. Une IA reprend plus facilement une information explicite qu'une formule vague.</li>
  <li><strong>Des réponses aux vraies questions</strong> de vos clients : prix, délais, zone d'intervention. Une FAQ bien écrite est idéale.</li>
  <li><strong>Des données structurées</strong> : ce balisage invisible décrit votre entreprise, votre adresse et vos services dans un format que les machines lisent directement.</li>
  <li><strong>Une fiche Google soignée</strong> et des avis réguliers : voyez le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a>.</li>
  <li><strong>Les mêmes coordonnées partout</strong> : nom, adresse et téléphone identiques sur le site, la fiche Google et les annuaires.</li>
  <li><strong>Un site rapide et accessible</strong>, dont le texte important n'est pas enfermé dans des images.</li>
</ul>

<h2 id="pieges">Les pièges à éviter</h2>
<p>Inutile de publier des dizaines de pages générées automatiquement : elles diluent votre message et n'inspirent confiance ni aux visiteurs ni aux moteurs. Méfiez-vous aussi des offres qui promettent d'« apparaître dans ChatGPT » en quelques jours : personne ne contrôle ces réponses.</p>
<p>La bonne nouvelle, c'est qu'un site bien construit pour Google l'est aussi, en grande partie, pour les IA. C'est ce que nous travaillons dans l'<a href="/referencement-naturel-rouen.html">accompagnement en référencement naturel</a>, et les sites que je livre en intègrent les bases dès la <a href="/creation-site-internet-rouen.html">création</a>.</p>`,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui rendent un site introuvable', 'Article'],
    ['/fiche-google-business-profile-commercants-rouen.html', 'Guide de la fiche Google Business Profile', 'Article'],
  ],
}),
// =====================================================================  prix du référencement
article({
  path: '/prix-referencement-naturel-rouen.html',
  title: 'Prix du référencement naturel à Rouen | Loyb',
  description: 'Prix du référencement naturel à Rouen : ce que comprend un accompagnement dès 300 €/mois, pourquoi 3 mois minimum, et les offres à fuir.',
  cat: 'Référencement', h1: 'Prix du référencement naturel à Rouen : ce que vous <em>payez</em> vraiment',
  lede: 'Le référencement naturel a la réputation d’être flou : on paie chaque mois sans toujours savoir pour quoi. Voici comment se construit un prix honnête, ce qu’il doit contenir, et comment repérer les offres qui ne vous rapporteront rien.',
  date: '2026-12-15', dateLabel: '15 décembre 2026', read: '7 min',
  tocItems: [['formules', 'Les trois façons de payer le SEO'], ['contenu', 'Ce que comprend un accompagnement'], ['duree', 'Pourquoi un engagement de 3 mois'], ['fuir', 'Les offres à fuir'], ['pub', 'Référencement ou publicité Google ?'], ['rentable', 'Comment savoir si c’est rentable']],
  body: `
<p>Quand un chef d'entreprise me demande combien coûte le référencement, il veut surtout savoir une chose : est-ce que l'argent dépensé reviendra sous forme de clients ? Pour y répondre, il faut d'abord comprendre ce que l'on achète. Le référencement naturel (on dit aussi SEO) regroupe tout le travail qui permet à votre site de monter dans les résultats gratuits de Google, ceux qui ne sont pas marqués « Sponsorisé ».</p>

<h2 id="formules">Les trois façons de payer le SEO</h2>
<h3>L'audit ponctuel</h3>
<p>Un état des lieux de votre site : ce qui bloque, ce qui manque, ce que font les concurrents mieux placés. Utile pour savoir où vous en êtes, mais un audit seul ne fait rien bouger : il faut ensuite appliquer les corrections. Chez Loyb, l'audit initial est offert, parce qu'il sert à construire le plan de travail.</p>
<h3>La prestation à la tâche</h3>
<p>Une intervention précise : corriger les titres des pages, créer une page pour un service, optimiser la fiche Google. C'est adapté quand le besoin est clair et limité, par exemple au moment d'une <a href="/refonte-site-internet-rouen.html">refonte</a>.</p>
<h3>L'accompagnement mensuel</h3>
<p>C'est la formule la plus courante, et la plus efficace pour une entreprise qui veut des résultats durables. Chaque mois, une partie du travail est faite, mesurée, puis ajustée. Chez Loyb, cet accompagnement démarre à <strong>${SEO} par mois</strong>, avec un engagement de 3 mois.</p>

<h2 id="contenu">Ce que comprend un accompagnement</h2>
<p>Un bon accompagnement ne se résume pas à « on s'occupe de votre Google ». Vous devez savoir précisément ce qui est fait. Voici ce que je travaille dans un accompagnement à Rouen :</p>
<table class="inclus">
  <thead><tr><th>Ce qui est fait</th><th>Pourquoi c'est utile</th></tr></thead>
  <tbody>
    <tr><td><strong>Audit de départ</strong></td><td>Repérer ce qui empêche votre site de monter, classé par ordre d'importance</td></tr>
    <tr><td><strong>Choix des recherches à viser</strong></td><td>Se concentrer sur ce que tapent vos futurs clients, pas sur des mots qui ne rapportent rien</td></tr>
    <tr><td><strong>Corrections du site</strong></td><td>Titres, structure, vitesse, version mobile, liens entre les pages</td></tr>
    <tr><td><strong>Fiche Google Business Profile</strong></td><td>Apparaître sur la carte quand on cherche votre métier « à Rouen »</td></tr>
    <tr><td><strong>Contenus</strong></td><td>Pages de services, de villes ou articles qui répondent aux questions de vos clients</td></tr>
    <tr><td><strong>Rapport mensuel</strong></td><td>Vos positions et vos visites, expliquées sans jargon</td></tr>
  </tbody>
</table>
<p>La part de chaque tâche varie selon votre point de départ. Un site neuf demande surtout des contenus et une fiche Google solide. Un site ancien demande souvent d'abord des corrections techniques.</p>

<h2 id="duree">Pourquoi un engagement de 3 mois</h2>
<p>Google ne réagit pas du jour au lendemain. Le premier mois sert à l'audit et aux corrections. Les premiers mouvements apparaissent en général après 6 à 10 semaines, sur les recherches les plus précises. Il faut compter 3 à 6 mois pour des positions solides sur les recherches principales. J'explique ces étapes en détail dans l'article <a href="/delai-apparaitre-google-nouveau-site.html">combien de temps pour apparaître sur Google</a>.</p>
<p>Un engagement plus court ne permettrait pas de mesurer quoi que ce soit. Un engagement beaucoup plus long, en revanche, n'est pas nécessaire : au bout de 3 mois, vous voyez les premiers résultats et vous décidez de continuer ou non.</p>

<h2 id="fuir">Les offres à fuir</h2>
<ul>
  <li><strong>« Première page garantie »</strong> : personne ne contrôle Google. Une garantie de position est soit un mensonge, soit une position sur une recherche que personne ne fait.</li>
  <li><strong>Des centaines de liens pour quelques euros</strong> : les liens achetés en masse peuvent faire chuter votre site au lieu de le faire monter.</li>
  <li><strong>Aucun compte rendu</strong> : si vous ne savez pas ce qui a été fait ce mois-ci, c'est peut-être que rien n'a été fait.</li>
  <li><strong>Un engagement de 12 ou 24 mois dès le départ</strong>, sans possibilité d'arrêter si rien ne bouge.</li>
  <li><strong>Des pages générées automatiquement</strong> par dizaines, sans valeur pour vos clients.</li>
</ul>

<h2 id="pub">Référencement ou publicité Google ?</h2>
<p>La publicité Google (Google Ads) vous place en haut des résultats dès le premier jour, mais seulement tant que vous payez chaque clic. Le jour où vous arrêtez, vous disparaissez. Le référencement naturel est plus lent à démarrer, mais les positions gagnées restent et continuent d'amener des visites sans coût par clic.</p>
<p>Les deux ne s'opposent pas : la publicité peut servir à tester des recherches ou à démarrer vite, pendant que le référencement construit une visibilité durable. Pour une entreprise locale avec un budget limité, je conseille en général de commencer par le référencement et la fiche Google.</p>

<h2 id="rentable">Comment savoir si c'est rentable</h2>
<p>Faites un calcul simple : combien vous rapporte un nouveau client en moyenne ? Si un seul client par mois venu de Google couvre le coût de l'accompagnement, l'investissement est rentable. Pour un artisan, un thérapeute ou une entreprise du bâtiment, c'est souvent le cas dès quelques demandes par mois.</p>
<p>Si vous voulez savoir où en est votre site, l'audit est offert : <a href="/contact.html">demandez-le ici</a>. Vous pouvez aussi découvrir le détail de l'<a href="/referencement-naturel-rouen.html">accompagnement en référencement naturel à Rouen</a>.</p>`,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/delai-apparaitre-google-nouveau-site.html', 'Combien de temps pour apparaître sur Google ?', 'Article'],
    ['/fiche-google-business-profile-commercants-rouen.html', 'Guide de la fiche Google Business Profile', 'Article'],
  ],
}),
// =====================================================================  étapes création
article({
  path: '/creer-site-internet-entreprise-etapes.html',
  title: 'Créer le site de son entreprise : les 7 étapes | Loyb',
  description: 'Créer le site internet de votre entreprise, étape par étape : objectif, nom de domaine, textes, photos, maquette, mise en ligne et Google.',
  cat: 'Création de site', h1: 'Créer le site internet de son entreprise : les 7 <em>étapes</em>',
  lede: 'Un site qui ramène des clients ne commence pas par le choix des couleurs. Voici les sept étapes, dans l’ordre, pour qu’un site d’entreprise soit utile dès sa mise en ligne, et ce que vous devez préparer de votre côté.',
  date: '2026-12-15', dateLabel: '15 décembre 2026', read: '7 min',
  tocItems: [['objectif', '1. Fixer l’objectif'], ['domaine', '2. Choisir le nom de domaine'], ['pages', '3. Lister les pages'], ['contenus', '4. Préparer textes et photos'], ['maquette', '5. Valider la maquette'], ['mise-en-ligne', '6. Mettre en ligne'], ['google', '7. Se faire connaître de Google'], ['delais', 'Combien de temps au total ?']],
  body: `
<p>Beaucoup de sites d'entreprise sont beaux mais ne servent à rien : personne ne les trouve, ou les visiteurs repartent sans appeler. La plupart du temps, ce n'est pas un problème de design. C'est un problème d'ordre : on a choisi l'apparence avant de savoir à quoi le site devait servir. Voici la méthode que j'applique pour chaque projet à Rouen et ailleurs.</p>

<h2 id="objectif">1. Fixer l'objectif du site</h2>
<p>Que doit faire un visiteur en arrivant sur votre site ? Vous appeler, demander un devis, réserver, acheter, venir en boutique ? Un site d'entreprise a presque toujours un objectif principal. Tout le reste en découle : la page d'accueil, l'emplacement des boutons, les informations mises en avant.</p>
<p>Posez-vous aussi la question de vos clients : qui sont-ils, que cherchent-ils sur Google, qu'est-ce qui les fait hésiter ? Un bon site répond à ces hésitations avant même qu'ils ne vous appellent.</p>

<h2 id="domaine">2. Choisir le nom de domaine</h2>
<p>Le nom de domaine, c'est l'adresse de votre site (par exemple <em>votre-entreprise.fr</em>). Choisissez-le court, facile à dire au téléphone, sans tirets inutiles. Le « .fr » inspire confiance pour une clientèle française.</p>
<p>Point important : le nom de domaine doit être enregistré <strong>à votre nom</strong>, pas à celui de votre prestataire. C'est ce qui vous permettra de changer de prestataire un jour sans perdre votre adresse ni vos positions sur Google.</p>

<h2 id="pages">3. Lister les pages</h2>
<p>Pour une petite entreprise, une structure simple suffit souvent :</p>
<ul>
  <li>une page d'accueil qui dit clairement ce que vous faites, pour qui et où ;</li>
  <li>une page par service important, pour être trouvé sur chaque recherche ;</li>
  <li>une page de réalisations ou d'exemples ;</li>
  <li>une page « À propos » qui montre qui est derrière l'entreprise ;</li>
  <li>une page de contact avec votre téléphone, votre zone d'intervention et un formulaire simple.</li>
</ul>
<p>Une page par service compte beaucoup pour Google : une page qui parle de tout ne ressort sur rien.</p>

<h2 id="contenus">4. Préparer les textes et les photos</h2>
<p>C'est l'étape qui fait le plus souvent glisser les délais. Personne ne connaît votre métier mieux que vous : vos clients, vos questions fréquentes, ce qui vous différencie. Je vous accompagne pour transformer ces informations en textes clairs, mais la matière vient de vous.</p>
<p>Pour les photos, de vraies images de votre travail, de votre équipe et de vos locaux valent toujours mieux que des photos de banque d'images. Un téléphone récent et une belle lumière suffisent souvent pour commencer.</p>

<h2 id="maquette">5. Valider la maquette</h2>
<p>Avant de construire le site, vous devez voir à quoi il ressemblera. Une maquette permet de valider la structure, les couleurs et l'ordre des informations. C'est le moment de tout ajuster : une modification à ce stade ne coûte presque rien, alors qu'elle peut coûter cher une fois le site construit.</p>

<h2 id="mise-en-ligne">6. Mettre en ligne</h2>
<p>Une fois le site construit, il faut le tester sur téléphone, tablette et ordinateur, vérifier que le formulaire arrive bien, que les pages s'affichent vite, puis brancher le nom de domaine et le certificat de sécurité (le petit cadenas dans le navigateur). Prévoyez aussi une prise en main, pour savoir modifier vous-même un texte ou une photo.</p>

<h2 id="google">7. Se faire connaître de Google</h2>
<p>Un site en ligne n'est pas encore un site trouvé. Il faut déclarer le site à Google, créer ou mettre à jour votre <a href="/fiche-google-business-profile-commercants-rouen.html">fiche Google Business Profile</a>, et vérifier que vos coordonnées sont les mêmes partout. Les premiers résultats prennent ensuite quelques semaines : l'article <a href="/delai-apparaitre-google-nouveau-site.html">combien de temps pour apparaître sur Google</a> explique pourquoi.</p>

<h2 id="delais">Combien de temps au total ?</h2>
<p>Pour un site vitrine, comptez 2 à 4 semaines de réalisation à partir du moment où les textes et les photos sont prêts. Une boutique en ligne demande en général 6 à 10 semaines. Côté budget, un site vitrine chez Loyb démarre à ${VITRINE} : l'article <a href="/article-prix-site-web-rouen.html">prix d'un site vitrine à Rouen</a> détaille ce qui est inclus.</p>
<p>Vous avez un projet ? Je m'occupe de ces sept étapes avec vous, du premier échange au suivi après la mise en ligne. Découvrez la <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a> ou <a href="/contact.html">demandez un devis gratuit</a>.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/article-prix-site-web-rouen.html', 'Prix d’un site vitrine à Rouen', 'Article'],
    ['/agence-web-ou-freelance-rouen.html', 'Agence web ou freelance : comment choisir ?', 'Article'],
  ],
}),
// =====================================================================  site ou facebook
article({
  path: '/site-internet-ou-page-facebook.html',
  title: 'Site internet ou page Facebook : que choisir ? | Loyb',
  description: 'Une page Facebook ou Instagram suffit-elle pour une petite entreprise ? Ce que les réseaux sociaux ne font pas, et pourquoi un site reste utile.',
  cat: 'Création de site', h1: 'Site internet ou page Facebook : une entreprise a-t-elle encore besoin d’un <em>site</em> ?',
  lede: 'Beaucoup de commerçants et d’artisans se contentent d’une page Facebook ou d’un compte Instagram. C’est gratuit et rapide. Mais est-ce suffisant pour être trouvé par de nouveaux clients ? Voici une comparaison honnête.',
  date: '2026-12-15', dateLabel: '15 décembre 2026', read: '6 min',
  tocItems: [['reseaux', 'Ce que les réseaux sociaux font bien'], ['limites', 'Leurs limites'], ['site', 'Ce qu’un site fait en plus'], ['ensemble', 'Les faire travailler ensemble'], ['choisir', 'Que choisir selon votre situation']],
  body: `
<p>« Mes clients me trouvent sur Facebook, je n'ai pas besoin de site. » J'entends souvent cette phrase, et elle n'est pas fausse : pour certaines entreprises, les réseaux sociaux apportent de vrais clients. La question est plutôt : qui ne vous trouve pas aujourd'hui ?</p>

<h2 id="reseaux">Ce que les réseaux sociaux font bien</h2>
<ul>
  <li><strong>Garder le contact</strong> avec des clients qui vous connaissent déjà et vous suivent.</li>
  <li><strong>Montrer votre quotidien</strong> : nouveautés, coulisses, réalisations récentes.</li>
  <li><strong>Démarrer gratuitement</strong> et publier en quelques minutes depuis votre téléphone.</li>
  <li><strong>Créer de la proximité</strong> grâce aux commentaires et aux messages.</li>
</ul>

<h2 id="limites">Leurs limites</h2>
<h3>On ne vous y cherche pas</h3>
<p>Quand une personne a besoin d'un plombier, d'un restaurant ou d'un thérapeute à Rouen, elle tape sa recherche sur Google, pas sur Facebook. Les réseaux sociaux servent surtout à suivre des entreprises qu'on connaît déjà. Pour être trouvé par quelqu'un qui ne vous connaît pas encore, il faut être présent sur Google.</p>
<h3>Vous n'êtes pas chez vous</h3>
<p>Votre page appartient à la plateforme. Elle peut changer ses règles, réduire le nombre de personnes qui voient vos publications, ou suspendre un compte. Tout le travail accumulé dépend d'une entreprise sur laquelle vous n'avez aucune prise.</p>
<h3>L'information se perd</h3>
<p>Vos tarifs, vos services, vos horaires ou votre zone d'intervention sont noyés dans le fil des publications. Un client pressé ne fera pas défiler six mois de posts pour savoir si vous intervenez à Elbeuf.</p>

<h2 id="site">Ce qu'un site fait en plus</h2>
<ul>
  <li><strong>Il vous rend trouvable sur Google</strong>, sur les recherches qui comptent pour vous : votre métier, votre ville, vos services.</li>
  <li><strong>Il rassure</strong> : un client qui hésite entre deux entreprises choisit souvent celle qui a un site clair et professionnel.</li>
  <li><strong>Il donne les bonnes informations au bon endroit</strong> : une page par service, vos prix, vos réalisations, votre téléphone en un clic.</li>
  <li><strong>Il vous appartient</strong>, avec votre propre nom de domaine.</li>
  <li><strong>Il travaille pour vous en continu</strong>, même quand vous ne publiez rien.</li>
</ul>

<h2 id="ensemble">Les faire travailler ensemble</h2>
<p>Le plus efficace n'est pas de choisir l'un ou l'autre, mais de donner un rôle à chacun. Le site est la base : c'est là que les nouveaux clients arrivent depuis Google et trouvent toutes les informations. Les réseaux sociaux entretiennent la relation et renvoient vers le site pour demander un devis ou réserver. Votre <a href="/fiche-google-business-profile-commercants-rouen.html">fiche Google Business Profile</a> fait le lien entre les deux, sur la carte.</p>
<p>Si vous n'avez pas le temps d'animer vos réseaux, c'est un travail que je peux prendre en charge : voyez le <a href="/community-manager-rouen.html">community management à Rouen</a>.</p>

<h2 id="choisir">Que choisir selon votre situation</h2>
<ul>
  <li><strong>Vous démarrez avec un petit budget</strong> : une fiche Google bien remplie et un compte sur un réseau social, puis un site vitrine dès que possible.</li>
  <li><strong>Vous voulez de nouveaux clients</strong> qui ne vous connaissent pas : le site devient prioritaire, avec un vrai travail sur Google.</li>
  <li><strong>Vous vendez des produits</strong> : une <a href="/creation-site-e-commerce-rouen.html">boutique en ligne</a> vous évite de gérer chaque commande par message.</li>
</ul>
<p>Un site vitrine chez Loyb démarre à ${VITRINE}, avec les bases du référencement incluses. Découvrez la <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a> ou <a href="/contact.html">demandez un devis gratuit</a>.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
    ['/fiche-google-business-profile-commercants-rouen.html', 'Guide de la fiche Google Business Profile', 'Article'],
  ],
}),
// =====================================================================  5 pages indispensables
article({
  path: '/pages-indispensables-site-vitrine.html',
  title: 'Site vitrine : les 5 pages indispensables | Loyb',
  description: 'Accueil, services, à propos, réalisations et avis, contact : les 5 pages indispensables d’un site vitrine, le rôle de chacune et ce qu’elle doit contenir.',
  cat: 'Création de site', h1: 'Les 5 pages <em>indispensables</em> d’un site vitrine',
  lede: 'Un site vitrine efficace n’a pas besoin de trente pages. Il lui en faut cinq, bien pensées, qui ont chacune un rôle précis : transformer un visiteur en client.',
  date: '2026-12-17', dateLabel: '17 décembre 2026', read: '6 min',
  tocItems: [['accueil', 'La page d’accueil'], ['services', 'Une page par service'], ['a-propos', 'La page à propos'], ['realisations', 'Réalisations et avis'], ['contact', 'La page contact'], ['ensuite', 'Et ensuite ?']],
  body: `
<p>Quand on prépare son site, la tentation est de tout mettre sur une seule page, ou au contraire d’en multiplier sans savoir à quoi elles servent. Dans les deux cas, le visiteur se perd et Google comprend mal ce que vous proposez. Voici les cinq pages qui forment la base de presque tous les sites vitrines que je crée, et ce que chacune doit faire.</p>

<h2 id="accueil">1. La page d’accueil : dire qui vous êtes en quelques secondes</h2>
<p>C’est souvent la première page vue, et le visiteur décide très vite s’il reste. Elle doit répondre immédiatement à trois questions : ce que vous faites, où vous intervenez et comment vous contacter. C’est ce que j’appelle le <a href="/test-5-secondes-site-internet.html">test des 5 secondes</a>.</p>
<p>Ensuite, elle oriente : un résumé de vos services avec un lien vers chaque page détaillée, quelques preuves (réalisations, avis) et un bouton de contact bien visible. La page d’accueil n’a pas vocation à tout expliquer : elle donne envie d’aller plus loin.</p>

<h2 id="services">2. Une page par service : la page qui attire depuis Google</h2>
<p>C’est la règle la plus importante pour le référencement. Si vous êtes plombier et que vous faites du dépannage, de la rénovation de salle de bain et de l’entretien de chaudière, chaque prestation mérite sa propre page. Une personne qui cherche « rénovation salle de bain » arrivera directement sur la bonne page, avec un titre et un texte qui répondent exactement à sa recherche.</p>
<p>Chaque page service présente la prestation, pour qui elle est faite, comment elle se déroule, la zone couverte et, si possible, un ordre de prix. Une page fourre-tout « Nos services » avec cinq lignes par prestation ne peut pas se positionner sur cinq recherches différentes.</p>

<h2 id="a-propos">3. La page à propos : la confiance avant le premier appel</h2>
<p>Pour une petite entreprise, la personne compte autant que le service. La page à propos montre qui se cache derrière le site : votre parcours, votre façon de travailler, une vraie photo. C’est souvent l’une des pages les plus consultées avant une prise de contact, surtout dans les métiers où l’on vient chez le client ou où l’on travaille sur des sujets personnels.</p>
<p>Elle aide aussi Google : un nom, une activité et une localisation clairement associés renforcent la crédibilité de l’ensemble du site.</p>

<h2 id="realisations">4. Réalisations et avis : la preuve</h2>
<p>Dire que l’on fait du bon travail ne suffit pas ; il faut le montrer. Photos de chantiers, avant/après, projets terminés, accompagnés de quelques lignes de contexte : le besoin du client, ce qui a été fait, le résultat. Vous pouvez y ajouter les avis de vos clients, en renvoyant vers votre fiche Google pour qu’ils soient vérifiables.</p>
<p>Pas encore beaucoup de réalisations ? Deux ou trois projets bien présentés valent mieux qu’une galerie de vingt photos sans explication. Vous pouvez voir comment je présente <a href="/realisations.html">mes propres réalisations</a>.</p>

<h2 id="contact">5. La page contact : ne rien laisser au hasard</h2>
<p>Elle doit être la plus simple possible : un téléphone cliquable sur mobile, un formulaire court (nom, moyen de contact, message), votre zone d’intervention, vos horaires et, si vous recevez du public, l’adresse et un plan. Indiquez aussi le délai de réponse : « réponse sous 24 h » rassure plus qu’un formulaire sans promesse.</p>
<p>Le contact ne se limite pas à cette page : un bouton d’appel ou de devis visible sur toutes les pages évite au visiteur de le chercher.</p>

<h2 id="ensuite">Et ensuite ?</h2>
<p>Ces cinq pages sont le socle. Selon votre activité, on peut y ajouter une FAQ, des pages par ville si vous couvrez plusieurs secteurs, ou un blog pour répondre aux questions de vos clients. Mais mieux vaut cinq pages solides que quinze pages vides.</p>
<p>Il vous en manque une ? C’est exactement ce que l’on construit ensemble lors d’une <a href="/creation-site-internet-rouen.html">création de site vitrine à Rouen</a>. Pour la méthode complète, lisez aussi <a href="/creer-site-internet-entreprise-etapes.html">les 7 étapes pour créer le site de son entreprise</a>.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    ['/test-5-secondes-site-internet.html', 'Le test des 5 secondes', 'Article'],
    ['/article-prix-site-web-rouen.html', 'Prix d’un site vitrine à Rouen', 'Article'],
  ],
}),
// =====================================================================  4 signes refonte
article({
  path: '/signes-refaire-site-internet.html',
  title: 'Refaire son site internet : 4 signes qui alertent | Loyb',
  description: 'Site de plus de 5 ans, gêne à le montrer, aucun contact, impossible à modifier : 4 signes qu’il est temps de refaire votre site internet.',
  cat: 'Création de site', h1: '4 signes qu’il est temps de <em>refaire</em> votre site',
  lede: 'Un site peut vous desservir sans que vous le sachiez. Voici quatre signes simples pour savoir s’il est temps de le refaire, et ce qu’une refonte doit corriger.',
  date: '2026-12-17', dateLabel: '17 décembre 2026', read: '5 min',
  tocItems: [['age', 'Il a plus de 5 ans'], ['montrer', 'Vous évitez de le montrer'], ['contacts', 'Il ne vous apporte aucun contact'], ['modifier', 'Vous ne pouvez pas le modifier'], ['refonte', 'Refaire sans tout perdre']],
  body: `
<p>Beaucoup d’entreprises ont un site « qui existe », mis en ligne il y a quelques années et jamais retouché depuis. Il ne coûte pas grand-chose, alors on le garde. Le problème, c’est qu’un site daté ne se contente pas d’être inutile : il peut faire fuir des clients qui, sans lui, vous auraient appelé. Combien de ces quatre signes reconnaissez-vous ?</p>

<h2 id="age">1. Il a plus de 5 ans</h2>
<p>En cinq ans, les usages changent beaucoup : la majorité des visites se fait désormais sur téléphone, les attentes en matière de vitesse ont augmenté et Google tient compte de l’expérience sur mobile. Un site conçu avant ces évolutions s’affiche souvent mal sur smartphone, charge lentement ou repose sur des technologies qui ne sont plus mises à jour, avec des risques de sécurité.</p>
<p>L’âge n’est pas un problème en soi ; c’est un bon moment pour vérifier que le site tient toujours la route.</p>

<h2 id="montrer">2. Vous évitez de le montrer</h2>
<p>C’est le signe le plus révélateur. Quand un client vous demande votre site, vous répondez « il n’est pas à jour » ou vous préférez donner votre page Facebook ? Si vous n’êtes pas fier de votre site, vos prospects ne seront pas convaincus non plus. Votre site devrait être votre meilleur commercial, pas quelque chose que l’on cache.</p>

<h2 id="contacts">3. Il ne vous apporte aucun contact</h2>
<p>Un site vitrine a un objectif : générer des appels, des demandes de devis ou des visites. S’il ne vous apporte jamais de nouveaux clients, plusieurs causes sont possibles : il n’apparaît pas sur Google, le visiteur ne comprend pas tout de suite ce que vous faites, ou le moyen de vous contacter est difficile à trouver. Ces points se vérifient rapidement, par exemple avec le <a href="/test-5-secondes-site-internet.html">test des 5 secondes</a> et la liste des <a href="/erreurs-petit-site-introuvable-google.html">erreurs qui rendent un site introuvable</a>.</p>

<h2 id="modifier">4. Vous ne pouvez pas le modifier</h2>
<p>Changer un horaire, ajouter une photo ou une prestation ne devrait pas demander d’appeler un prestataire ni de payer à chaque fois. Si votre site est bloqué parce que vous n’avez pas les accès, que l’outil est trop compliqué ou que la personne qui l’a créé a disparu, il finit par se figer, et un site figé perd peu à peu en crédibilité comme en visibilité.</p>
<p>Vérifiez au passage que le nom de domaine est bien à votre nom : c’est votre adresse sur internet, elle doit vous appartenir.</p>

<h2 id="refonte">Refaire sans tout perdre</h2>
<p>Une refonte ne consiste pas à tout jeter. Si votre site actuel a des pages qui reçoivent des visites depuis Google, il faut les conserver ou les rediriger proprement vers les nouvelles adresses, sinon vous perdez ce qui a été acquis. On garde ce qui fonctionne, on corrige ce qui bloque et on repart sur une base rapide, claire et facile à mettre à jour.</p>
<p>Vous vous reconnaissez dans au moins un de ces signes ? Découvrez comment se déroule une <a href="/refonte-site-internet-rouen.html">refonte de site internet à Rouen</a>, ou <a href="/contact.html">demandez un avis gratuit</a> sur votre site actuel.</p>`,
  seeAlso: [
    ['/refonte-site-internet-rouen.html', 'Refonte de site internet à Rouen', 'Service'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui rendent un site introuvable', 'Article'],
    ['/test-5-secondes-site-internet.html', 'Le test des 5 secondes', 'Article'],
  ],
}),
// =====================================================================  test des 5 secondes
article({
  path: '/test-5-secondes-site-internet.html',
  title: 'Le test des 5 secondes : votre site est-il clair ? | Loyb',
  description: 'En arrivant sur votre site, un visiteur doit comprendre tout de suite ce que vous faites, où vous intervenez et comment vous contacter. Faites le test.',
  cat: 'Création de site', h1: 'Votre site passe-t-il le <em>test des 5 secondes</em> ?',
  lede: 'Un visiteur décide en quelques instants s’il reste sur votre site ou s’il retourne sur Google. Trois informations doivent sauter aux yeux. Voici comment vérifier les vôtres.',
  date: '2026-12-17', dateLabel: '17 décembre 2026', read: '5 min',
  tocItems: [['test', 'Le principe du test'], ['quoi', 'Ce que vous faites'], ['ou', 'Où vous intervenez'], ['contact', 'Comment vous contacter'], ['faire', 'Faire le test'], ['corriger', 'Si votre site échoue']],
  body: `
<p>Sur internet, personne ne lit une page de haut en bas avant de décider. Le visiteur balaye l’écran, cherche un signe qu’il est au bon endroit, et s’il ne le trouve pas, il revient en arrière et clique sur le concurrent suivant. Pour une entreprise locale, cela se joue dans le premier écran, celui que l’on voit sans faire défiler.</p>

<h2 id="test">Le principe du test</h2>
<p>Montrez la page d’accueil de votre site, sur un téléphone, à quelqu’un qui ne vous connaît pas. Laissez-lui cinq secondes, puis cachez l’écran et posez-lui trois questions. S’il ne sait pas répondre à l’une d’elles, votre site perd probablement des clients.</p>

<h2 id="quoi">1. Ce que vous faites</h2>
<p>Votre métier doit être écrit en gros, en haut de la page, avec des mots simples : « Électricien », « Salon de coiffure », « Création de sites internet ». Pas un slogan, pas une formule poétique : un visiteur qui lit « L’excellence à votre service » ne sait toujours pas ce que vous vendez.</p>
<p>C’est aussi ce titre que Google utilise pour comprendre votre page. Un titre clair aide donc à la fois le visiteur et votre <a href="/referencement-naturel-rouen.html">référencement naturel</a>.</p>

<h2 id="ou">2. Où vous intervenez</h2>
<p>Pour une entreprise locale, la zone est essentielle. Une personne à Rouen qui tombe sur un artisan sans savoir s’il se déplace chez elle hésitera. Indiquez votre ville ou votre secteur dès le haut de la page : « à Rouen et dans la métropole », « à Elbeuf et alentours ». Cette information compte aussi beaucoup pour apparaître sur les recherches du type « métier + ville ».</p>

<h2 id="contact">3. Comment vous contacter</h2>
<p>Le visiteur convaincu doit pouvoir agir tout de suite : un bouton « Appeler » ou « Demander un devis » visible sans chercher, cliquable sur mobile. Si le téléphone n’apparaît qu’en bas de page, dans le pied de page en petits caractères, une partie des visiteurs abandonne avant de le trouver.</p>

<h2 id="faire">Faire le test vous-même</h2>
<ul>
  <li>Ouvrez votre site sur votre téléphone, en navigation privée.</li>
  <li>Regardez uniquement le premier écran, sans faire défiler.</li>
  <li>Demandez-vous : mon métier est-il écrit clairement ? Ma ville ou ma zone apparaît-elle ? Puis-je appeler ou demander un devis en un geste ?</li>
  <li>Encore mieux : faites-le faire par un proche qui ne connaît pas votre activité.</li>
</ul>
<p>Un seul « non » suffit pour que le visiteur parte chez le concurrent.</p>

<h2 id="corriger">Si votre site échoue</h2>
<p>La bonne nouvelle, c’est que c’est souvent l’une des corrections les plus rapides : retravailler le titre principal, ajouter la zone d’intervention, placer un bouton de contact bien visible. Si le reste du site est daté ou ne s’affiche pas bien sur mobile, il est peut-être temps d’aller plus loin : voyez les <a href="/signes-refaire-site-internet.html">4 signes qu’il faut refaire son site</a>.</p>
<p>Tous les sites que je crée sont pensés pour passer ce test dès le premier écran. Découvrez la <a href="/creation-site-internet-rouen.html">création de site internet à Rouen</a>, ou envoyez-moi l’adresse de votre site pour un <a href="/contact.html">avis gratuit</a>.</p>`,
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/pages-indispensables-site-vitrine.html', 'Les 5 pages indispensables d’un site vitrine', 'Article'],
    ['/signes-refaire-site-internet.html', '4 signes qu’il est temps de refaire son site', 'Article'],
  ],
}),
// =====================================================================  coût annuel d'un site
article({
  path: '/cout-annuel-site-internet.html',
  title: 'Coût d’un site internet par an : frais à prévoir | Loyb',
  description: 'Nom de domaine, hébergement, e-mail, maintenance : combien coûte un site internet chaque année une fois en ligne, et les frais à éviter.',
  cat: 'Création de site', h1: 'Combien coûte un site internet <em>par an</em> ?',
  lede: 'Le prix de création n’est qu’une partie du budget. Une fois en ligne, un site a quelques frais réguliers : voici lesquels sont indispensables, lesquels sont facultatifs, et comment éviter les mauvaises surprises.',
  date: '2026-12-21', dateLabel: '21 décembre 2026', read: '6 min',
  tocItems: [['indispensables', 'Les frais indispensables'], ['facultatifs', 'Les frais facultatifs'], ['pieges', 'Les pièges à éviter'], ['budget', 'Un budget type'], ['loyb', 'Chez Loyb']],
  body: `
<p>Quand on demande un devis pour un site internet, on pense au prix de création. C’est normal : c’est la plus grosse dépense. Mais un site a aussi des frais qui reviennent chaque année. Bien les connaître évite deux erreurs : choisir une offre « pas chère » qui coûte cher sur la durée, ou payer un abonnement pour des services dont vous n’avez pas besoin.</p>
<p>Les montants ci-dessous sont des ordres de grandeur constatés en 2026 pour un site vitrine de petite entreprise. Ils varient selon les fournisseurs.</p>

<h2 id="indispensables">Les frais indispensables</h2>
<h3>Le nom de domaine</h3>
<p>C’est votre adresse sur internet, par exemple <em>votre-entreprise.fr</em>. Il se loue à l’année, en général pour une dizaine à une vingtaine d’euros par an pour un .fr ou un .com. Un point essentiel : <strong>il doit être enregistré à votre nom</strong>, pas à celui de votre prestataire. C’est ce qui vous permet de changer de prestataire sans perdre votre adresse, ni votre référencement.</p>
<h3>L’hébergement</h3>
<p>C’est l’espace où sont stockés les fichiers du site, sur un serveur allumé en permanence. Pour un site vitrine, un hébergement mutualisé suffit largement : comptez de quelques euros à une quinzaine d’euros par mois, souvent payés à l’année. Le certificat de sécurité (le cadenas dans le navigateur) est aujourd’hui inclus gratuitement chez la plupart des hébergeurs.</p>
<p>Un bon hébergement se juge sur trois points : la vitesse, les sauvegardes automatiques et un support joignable. Un site lent perd des visiteurs, et Google en tient compte.</p>

<h2 id="facultatifs">Les frais facultatifs</h2>
<h3>Les adresses e-mail professionnelles</h3>
<p>Une adresse <em>contact@votre-entreprise.fr</em> inspire plus confiance qu’une adresse gratuite. Certaines offres d’hébergement en incluent ; les messageries professionnelles les plus complètes coûtent quelques euros par mois et par adresse.</p>
<h3>La maintenance</h3>
<p>Selon la technologie du site, la maintenance consiste à appliquer les mises à jour de sécurité, vérifier les sauvegardes et corriger les petits problèmes. Un site construit avec un gestionnaire de contenu et de nombreuses extensions en a besoin régulièrement ; un site plus simple, beaucoup moins. Demandez toujours ce qui se passe si vous ne souscrivez pas de maintenance.</p>
<h3>Le référencement dans la durée</h3>
<p>Un site bien construit part avec de bonnes bases sur Google. Pour monter sur des recherches disputées, un travail régulier (contenus, fiche Google, suivi des positions) fait la différence. Ce n’est pas obligatoire, mais c’est souvent là que se joue le retour sur investissement : le détail est dans l’article sur <a href="/prix-referencement-naturel-rouen.html">le prix du référencement naturel</a>.</p>
<h3>Les modifications</h3>
<p>Ajouter une page, refaire une section, créer une offre saisonnière : ces évolutions se chiffrent au cas par cas. Si vous pouvez modifier vous-même vos textes, vos photos et vos horaires, vous n’en aurez besoin que pour les vrais changements.</p>

<h2 id="pieges">Les pièges à éviter</h2>
<ul>
  <li><strong>Le site « offert » avec abonnement</strong> : un site à 0 € contre un engagement de 24 ou 48 mois peut coûter plusieurs milliers d’euros au total, et le site n’est parfois jamais à vous à la fin du contrat.</li>
  <li><strong>Le nom de domaine au nom du prestataire</strong> : en cas de désaccord, vous risquez de perdre votre adresse et tout le référencement acquis.</li>
  <li><strong>Les frais cachés</strong> : extensions payantes, licences de thème, frais de « mise à jour » non annoncés. Un devis honnête liste les frais annuels dès le départ.</li>
  <li><strong>L’absence d’accès</strong> : vous devez pouvoir récupérer vos accès (nom de domaine, hébergement, administration du site) à tout moment.</li>
</ul>

<h2 id="budget">Un budget type</h2>
<p>Pour un site vitrine de petite entreprise, les frais indispensables (nom de domaine et hébergement) représentent en général <strong>entre une cinquantaine et deux cents euros par an</strong>. Tout le reste (e-mail, maintenance, référencement, évolutions) dépend de vos besoins et de vos objectifs.</p>
<p>Pour une boutique en ligne, ajoutez les frais de paiement prélevés sur chaque vente par la solution de paiement, et éventuellement l’abonnement à une plateforme e-commerce. L’article <a href="/site-vitrine-ou-boutique-en-ligne-rouen.html">site vitrine ou boutique en ligne</a> aide à choisir.</p>

<h2 id="loyb">Chez Loyb</h2>
<p>Il n’y a pas d’abonnement obligatoire pour le site lui-même. Seuls l’hébergement et le nom de domaine sont des frais annuels, présentés clairement dans le devis, et le nom de domaine est à votre nom. Chaque projet inclut 30 jours de garantie et une prise en main pour modifier vos contenus vous-même. Ensuite, maintenance et suivi du référencement (dès ${SEO} par mois) sont proposés, sans obligation.</p>
<p>Pour le prix de création, voyez l’article <a href="/article-prix-site-web-rouen.html">prix d’un site vitrine à Rouen</a> (dès ${VITRINE}), ou <a href="/contact.html">demandez un devis gratuit</a> : il détaille la création et les frais annuels, ligne par ligne.</p>`,
  seeAlso: [
    ['/article-prix-site-web-rouen.html', 'Prix d’un site vitrine à Rouen', 'Article'],
    ['/prix-referencement-naturel-rouen.html', 'Prix du référencement naturel à Rouen', 'Article'],
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
  ],
}),
// =====================================================================  prix community manager
article({
  path: '/prix-community-manager-rouen.html',
  title: 'Prix d’un community manager à Rouen par mois | Loyb',
  description: 'Combien coûte un community manager à Rouen ? Forfaits mensuels, tarif à la journée, vidéo : les prix du marché et les questions à poser avant de signer.',
  cat: 'Réseaux sociaux', h1: 'Prix d’un community manager à <em>Rouen</em> : combien prévoir ?',
  lede: 'De quelques centaines d’euros à plusieurs milliers par mois : les écarts sont énormes, parce que les prestations n’ont rien à voir entre elles. Voici les repères du marché, ce que chaque budget permet, et comment comparer deux devis.',
  date: '2026-12-27', dateLabel: '27 décembre 2026', read: '6 min',
  tocItems: [['reperes', 'Les prix du marché'], ['variations', 'Ce qui fait varier le prix'], ['compris', 'Ce qu’un forfait doit préciser'], ['choisir', 'Freelance, agence ou soi-même'], ['questions', 'Les questions à poser'], ['loyb', 'Chez Loyb']],
  body: `
<p>Pour une petite entreprise, la gestion des réseaux sociaux par un indépendant se situe le plus souvent <strong>entre 500 et 1 500 € par mois</strong>. On trouve moins cher, avec peu ou pas de création de contenu, et beaucoup plus cher dès qu’il y a plusieurs réseaux, des tournages fréquents ou de la publicité.</p>

<h2 id="reperes">Les prix du marché en 2026</h2>
<table>
  <thead><tr><th>Formule</th><th>Prix constaté</th><th>Pour qui</th></tr></thead>
  <tbody>
    <tr><td><strong>Freelance, au forfait</strong></td><td>500 € – 1 500 €/mois</td><td>Commerces, artisans, praticiens</td></tr>
    <tr><td><strong>Freelance, à la journée</strong></td><td>250 € – 600 €/jour</td><td>Besoin ponctuel : tournage, audit, lancement</td></tr>
    <tr><td><strong>Agence</strong></td><td>À partir de 800 € – 1 500 €/mois</td><td>Entreprises avec plusieurs réseaux ou plusieurs sites</td></tr>
  </tbody>
</table>
<p class="small">Ordres de grandeur relevés fin 2026 dans des grilles tarifaires publiées en ligne (<a href="https://copeps.fr/actualites/tarif-community-manager-freelance-par-mois/" target="_blank" rel="noopener">Copeps</a>, <a href="https://plateya.fr/blog/detail/tarif-community-manager-2026-grille-de-prix-freelance-agence" target="_blank" rel="noopener">Plateya</a>, <a href="https://wisestart.fr/guides/premiers-clients/combien-coute-strategie-reseaux-sociaux/" target="_blank" rel="noopener">Wisestart</a>). Ce sont des repères nationaux, pas les tarifs de Loyb.</p>

<h2 id="variations">Ce qui fait varier le prix</h2>
<h3>Le nombre de réseaux</h3>
<p>Chaque réseau ajoute du travail : un format, un ton, des messages à suivre. Pour la plupart des entreprises locales, un ou deux réseaux bien tenus suffisent.</p>
<h3>Qui crée les contenus</h3>
<p>C’est le premier facteur de prix. Publier des photos que vous envoyez prend peu de temps. Se déplacer, filmer, monter et sous-titrer une vidéo en demande beaucoup plus. Deux forfaits au même prix peuvent donc cacher deux prestations très différentes.</p>
<h3>Le rythme de publication</h3>
<p>Plus de publications, c’est plus d’heures. Mais publier davantage n’apporte pas toujours plus de clients : mieux vaut un rythme modeste, tenu toute l’année, qu’un mois intense suivi d’un silence.</p>
<h3>Les réponses aux messages</h3>
<p>Certains forfaits s’arrêtent à la publication. D’autres comprennent les réponses aux commentaires et aux messages privés. Pour un commerce, où une question peut devenir une vente, la différence compte.</p>
<h3>La publicité</h3>
<p>Le budget versé à Facebook ou Instagram pour des annonces s’ajoute presque toujours au forfait. Vérifiez que les deux montants sont séparés sur le devis.</p>

<h2 id="compris">Ce qu’un forfait doit préciser</h2>
<ul>
  <li>Les réseaux concernés et le nombre de publications par mois.</li>
  <li>Le nombre de vidéos et de tournages, avec ou sans déplacement.</li>
  <li>La validation : voyez-vous les contenus avant leur mise en ligne ?</li>
  <li>Les réponses aux commentaires et aux messages : comprises ou non.</li>
  <li>Le bilan mensuel et les chiffres suivis.</li>
  <li>La durée d’engagement et les conditions d’arrêt.</li>
</ul>

<h2 id="choisir">Freelance, agence ou faire soi-même ?</h2>
<p><strong>Faire soi-même</strong> ne coûte que du temps. C’est un bon choix si vous aimez cela et si vous pouvez y consacrer quelques heures chaque semaine. Une <a href="/formateur-creation-site-web-rouen.html">formation</a> peut suffire à prendre de bonnes habitudes.</p>
<p><strong>Un freelance</strong> convient bien aux petites entreprises : un seul interlocuteur, qui connaît votre activité et vient filmer chez vous.</p>
<p><strong>Une agence</strong> a du sens quand il faut plusieurs métiers en même temps, par exemple de grosses campagnes publicitaires. Les critères sont les mêmes que pour un site : ils sont détaillés dans <a href="/agence-web-ou-freelance-rouen.html">agence web ou freelance à Rouen</a>.</p>

<h2 id="questions">Les questions à poser avant de signer</h2>
<ul>
  <li><strong>Les comptes restent-ils à mon nom ?</strong> Vous devez rester administrateur de vos pages, sans exception.</li>
  <li><strong>À qui appartiennent les photos et les vidéos ?</strong> Demandez à pouvoir les réutiliser, par exemple sur votre site.</li>
  <li><strong>Quel objectif visons-nous ?</strong> Des appels, des rendez-vous ou des visites en boutique, plutôt qu’un nombre d’abonnés.</li>
  <li><strong>Puis-je voir des comptes que vous gérez ?</strong> Regardez la régularité et la qualité, pas seulement les vues.</li>
</ul>
<blockquote>Méfiez-vous des promesses de milliers d’abonnés en quelques semaines. Des abonnés achetés ne poussent jamais la porte d’un commerce.</blockquote>
<p>Si votre budget ne permet pas tout, commencez par ce qui dure : une <a href="/fiche-google-business-profile-commercants-rouen.html">fiche Google bien remplie</a> et un site clair. L’article <a href="/site-internet-ou-page-facebook.html">site internet ou page Facebook</a> aide à fixer les priorités.</p>

<h2 id="loyb">Chez Loyb</h2>
<p>Le forfait est mensuel et établi sur devis, selon le nombre de réseaux, le rythme et le volume de tournage. Je viens filmer dans vos locaux, à Rouen et en Seine-Maritime, puis je m’occupe du montage, des légendes et de la publication.</p>
<p>C’est ce que je fais pour L’éclat de soi, un cabinet de nutrition et de bien-être à Montville, qui a <a href="/#ils-parlent-de-nous">partagé son avis en vidéo</a>. Pour le détail de l’accompagnement, voyez la page <a href="/community-manager-rouen.html">community manager à Rouen</a>, ou <a href="/contact.html">demandez un devis gratuit</a> : réponse sous 24 h.</p>`,
  seeAlso: [
    ['/community-manager-rouen.html', 'Community manager à Rouen', 'Service'],
    ['/site-internet-ou-page-facebook.html', 'Site internet ou page Facebook ?', 'Article'],
    ['/prix-referencement-naturel-rouen.html', 'Prix du référencement naturel à Rouen', 'Article'],
  ],
}),
];
