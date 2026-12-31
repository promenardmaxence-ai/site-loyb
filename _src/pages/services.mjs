import { SITE } from '../site.mjs';
import { ICON, VITRINE, SEO, serviceSchema, todo, metierLink, cityLink, clientVideosBlock } from '../layout.mjs';

const card = (icon, title, text) => `<div class="card reveal"><span class="ico">${ICON[icon]}</span><h3>${title}</h3><p>${text}</p></div>`;
const crumbsSvc = (label) => [[label]];

export default [
// =====================================================================
{
  path: '/creation-site-internet-rouen.html',
  title: 'Création site vitrine Rouen dès 800 € — Freelance | Loyb',
  description: `Création de site vitrine à Rouen pour petite entreprise : sur mesure, rapide, visible sur Google. Dès ${VITRINE}. Devis gratuit sous 24 h.`,
  crumbs: crumbsSvc('Création de site vitrine à Rouen'),
  hero: {
    eyebrow: 'Création de site internet pour petite entreprise',
    h1: 'Création de site vitrine à <em>Rouen</em>',
    lede: 'Un site vitrine dessiné pour votre activité, rapide sur téléphone et construit pour être trouvé sur Google, par un freelance rouennais qui reste votre seul interlocuteur.',
    meta: `<span><b>Dès ${VITRINE}</b> — site vitrine</span><span><b>2 à 4 semaines</b> de réalisation</span><span><b>30 jours</b> de garantie</span>`,
  },
  schema: [serviceSchema('Création de site internet', '/creation-site-internet-rouen.html', 'Création de sites vitrines sur mesure à Rouen et en Normandie.', { areaServed: 'Rouen', offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: SITE.prices.vitrine, priceCurrency: 'EUR' } } })],
  related: 'leclatdesoi',
  body: `
<section>
  <div class="wrap layout-aside">
    <div class="prose">
      <h2>Un site qui travaille pour <em>vous</em></h2>
      <p>Avant d'appeler une entreprise, la plupart des gens regardent son site. En quelques secondes, ils se font une idée : sérieux ou amateur, à jour ou abandonné, rassurant ou confus. Un site vitrine bien conçu répond à cette question à votre place, à toute heure, y compris quand vous êtes sur un chantier ou en rendez-vous.</p>
      <p>La création de site internet pour une petite entreprise à Rouen, c'est mon quotidien : je crée des sites vitrines pour des artisans, des commerces, des cabinets, des indépendants et des PME. Chaque projet part d'une page blanche : pas de modèle acheté en ligne et à peine retouché, mais une structure pensée pour votre métier, vos clients et les recherches qu'ils tapent sur Google.</p>
      <h2>Ce que comprend un site vitrine</h2>
      <p>Un site vitrine compte en général de 3 à 6 pages : l'accueil, vos prestations, vos réalisations ou votre équipe, une page de contact, et les mentions légales. Le tarif de départ, <strong>${VITRINE}</strong>, couvre :</p>
      <ul>
        <li><strong>un design sur mesure</strong>, aligné sur votre image et différent de celui de vos concurrents ;</li>
        <li><strong>une version mobile soignée</strong>, vérifiée page par page sur petit écran ;</li>
        <li><strong>les fondations du référencement</strong> : titres, descriptions, structure des pages, vitesse, données structurées et plan du site déclaré à Google ;</li>
        <li><strong>un formulaire de contact</strong> qui arrive directement dans votre boîte mail ;</li>
        <li><strong>la mise en ligne</strong> : nom de domaine, hébergement, certificat de sécurité ;</li>
        <li><strong>le suivi des visites</strong> pour savoir d'où viennent vos visiteurs ;</li>
        <li><strong>une prise en main</strong> pour modifier vos textes et vos photos en autonomie.</li>
      </ul>
      <p>Le prix final dépend du nombre de pages, des contenus à rédiger et des fonctionnalités particulières (prise de rendez-vous, espace client, plusieurs langues). Vous recevez un devis détaillé après un premier échange gratuit. Pour comparer avec le marché, j'ai détaillé <a href="/article-prix-site-web-rouen.html">les prix d'un site web à Rouen</a>.</p>
      <h2>Comment se déroule le projet</h2>
    </div>
    <aside>
      <div class="aside-card">
        <h3>En bref</h3>
        <ul>
          <li><span>Site vitrine</span><b>dès ${VITRINE}</b></li>
          <li><span>Délai</span><b>2 à 4 semaines</b></li>
          <li><span>Garantie</span><b>30 jours</b></li>
          <li><span>Référencement de base</span><b>inclus</b></li>
        </ul>
        <p>Le délai court à partir du moment où les textes et les photos sont disponibles.</p>
        <a class="btn btn-primary" href="/contact.html">Demander un devis gratuit</a>
      </div>
    </aside>
  </div>
  <div class="wrap" style="margin-top:28px">
    <ol class="steps">
      <li class="reveal"><h3>Découverte</h3><p>Un appel de vingt minutes pour comprendre votre activité, vos clients et vos concurrents. Je vous envoie un devis précis sous 24 heures.</p></li>
      <li class="reveal"><h3>Maquette</h3><p>Je dessine les pages principales. Vous validez la maquette avant qu'une seule ligne de code ne soit écrite : vous savez exactement ce que vous allez recevoir.</p></li>
      <li class="reveal"><h3>Développement</h3><p>Intégration, contenus, vitesse et référencement, vérifiés sur téléphone, tablette et ordinateur.</p></li>
      <li class="reveal"><h3>Mise en ligne</h3><p>Publication, déclaration à Google, installation du suivi et session de prise en main. Trente jours de garantie ensuite.</p></li>
    </ol>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>Et après la mise en ligne ?</h2>
    <p>Un site n'est pas un objet figé. Après la livraison, vous pouvez le faire vivre vous-même grâce à la prise en main, ou me confier les mises à jour. Pour aller chercher les premières positions sur des recherches disputées comme « plombier Rouen » ou « restaurant Rouen centre », un <a href="/referencement-naturel-rouen.html">accompagnement en référencement naturel</a> prend le relais.</p>
    <p>Vous avez déjà un site qui ne vous ramène plus rien ? Lisez plutôt la page consacrée à la <a href="/refonte-site-internet-rouen.html">refonte de site internet</a>. Et si vous vendez des produits, la <a href="/creation-site-e-commerce-rouen.html">création de boutique en ligne</a> répond mieux à votre besoin.</p>
  </div>
</section>`,
  faq: [
    ['Combien coûte la création d’un site internet à Rouen ?', `Un site vitrine de 3 à 6 pages démarre à ${VITRINE}, design sur mesure et fondations du référencement comprises. Le devis final dépend du nombre de pages, des contenus à rédiger et des fonctionnalités particulières.`],
    ['Combien de temps faut-il pour créer un site vitrine ?', 'Comptez 2 à 4 semaines à partir du moment où les textes et les photos sont disponibles. Le planning est fixé ensemble dès le devis.'],
    ['Pourrai-je modifier mon site moi-même ?', 'Oui. Une session de prise en main est prévue à la livraison pour que vous puissiez changer vos textes, vos photos ou vos horaires sans dépendre de personne.'],
    ['Mon site sera-t-il visible sur Google ?', 'Il est livré avec les fondations du référencement : structure, balises, vitesse, version mobile, données structurées et plan du site déclaré à Google. Pour des recherches très disputées, un accompagnement SEO dans la durée est recommandé.'],
    ['Faut-il prévoir un abonnement ?', 'Il n’y a pas d’abonnement obligatoire pour le site lui-même. Seuls l’hébergement et le nom de domaine sont des frais annuels, présentés clairement dans le devis. Le détail est dans l’article <a href="/cout-annuel-site-internet.html">combien coûte un site internet par an</a>.'],
  ],
  reviews: true,
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    metierLink('/site-internet-artisan-commercant-rouen.html'),
    cityLink('/creation-site-internet-sotteville-les-rouen.html'),
  ],
},
// =====================================================================
{
  path: '/creation-site-e-commerce-rouen.html',
  title: 'Création site e-commerce Rouen — Boutique sur mesure | Loyb',
  description: 'Création de site e-commerce à Rouen : boutique en ligne sur mesure, paiement sécurisé, fiches produits optimisées pour Google. Exemple : Les Lupalines.',
  crumbs: crumbsSvc('Création de site e-commerce à Rouen'),
  hero: {
    eyebrow: 'Boutique en ligne',
    h1: 'Création de site e-commerce à <em>Rouen</em>',
    lede: 'Une boutique en ligne construite pour vendre : un catalogue clair, un paiement sécurisé, et des pages produits pensées pour être trouvées sur Google, pas seulement pour être jolies.',
    meta: '<span><b>Sur devis</b> selon le catalogue</span><span><b>Paiement</b> sécurisé</span><span><b>Référencement</b> intégré</span>',
    secondary: ['/realisations/les-lupalines.html', 'Voir l’exemple Les Lupalines'],
  },
  schema: [serviceSchema('Création de site e-commerce', '/creation-site-e-commerce-rouen.html', 'Création de boutiques en ligne sur mesure à Rouen et en Normandie.', { areaServed: 'Rouen' })],
  related: 'lupalines',
  body: `
<section>
  <div class="wrap prose">
    <h2>Vendre en ligne, sans perdre ce qui fait votre <em>différence</em></h2>
    <p>Une boutique en ligne n'est pas un catalogue en ligne. Elle doit donner envie, rassurer au moment de payer, et surtout être trouvée par des gens qui ne vous connaissent pas encore. C'est sur ces trois points que se joue la réussite d'un site e-commerce, bien plus que sur le nombre de fonctionnalités.</p>
    <p>Je crée des boutiques en ligne sur mesure pour des créateurs, des artisans et des commerces de Rouen et de Normandie qui veulent vendre au-delà de leur zone de chalandise, sans ressembler à toutes les boutiques montées sur le même modèle.</p>
    <h2>L'exemple des Lupalines</h2>
    <p>Les Lupalines est une créatrice de bijoux en cuir recyclé, faits main près de Rouen. Son besoin : vendre en ligne, être trouvée sur Google par des personnes qui cherchent des bijoux en cuir, et que le site reflète l'univers artisanal de ses créations.</p>
    <p>Le site comprend une boutique organisée par catégories (boucles d'oreilles, bracelets, bagues, colliers, parures…), des fiches produits détaillées, le paiement par carte, une page dédiée aux bijoux de mariage sur mesure, des pages d'idées cadeaux et de cadeaux de Noël, un journal et une FAQ. Chaque page vise une recherche précise. Tout est détaillé dans <a href="/realisations/les-lupalines.html">l'étude de cas Les Lupalines</a>.</p>
  </div>
</section>

<section class="white">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Ce que comprend la boutique</span><h2>Tout ce qu'il faut pour <em>vendre</em></h2></div>
    <div class="grid g3">
      ${card('bag', 'Catalogue par catégories', 'Une organisation claire des produits, pensée à la fois pour vos clients et pour les recherches Google : une catégorie, une intention de recherche.')}
      ${card('pen', 'Fiches produits qui convertissent', 'Photos, description, matières, dimensions, délais : les informations qui lèvent les doutes avant l’achat, rédigées pour être lues et trouvées.')}
      ${card('card', 'Paiement sécurisé', 'Paiement par carte via un prestataire reconnu, confirmation de commande automatique et suivi des commandes.')}
      ${card('gift', 'Pages saisonnières', 'Idées cadeaux, Noël, fête des mères : des pages dédiées qui captent les recherches au bon moment de l’année.')}
      ${card('book', 'Journal (blog)', 'Des articles qui racontent votre savoir-faire et répondent aux questions de vos clients, en renforçant le référencement des pages produits.')}
      ${card('search', 'Référencement e-commerce', 'Titres et descriptions uniques, données structurées produits, maillage entre catégories et articles, vitesse sur mobile.')}
    </div>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>Sur mesure ou plateforme toute faite ?</h2>
    <p>Les plateformes clé en main permettent d'ouvrir une boutique rapidement, moyennant un abonnement mensuel et des commissions. Elles conviennent bien à certains projets. Un site sur mesure se justifie quand l'image de marque compte autant que le produit, quand vous voulez maîtriser finement le référencement, ou quand vous ne voulez pas dépendre d'un abonnement qui augmente avec vos ventes.</p>
    <p>Lors du premier échange, je vous dis honnêtement quelle option correspond à votre situation, y compris quand ce n'est pas un développement sur mesure.</p>
    <h2>Combien coûte une boutique en ligne ?</h2>
    <p>Le budget dépend surtout du nombre de produits, des options (variantes, personnalisation, livraison), et de la quantité de contenu à produire. C'est pourquoi la création de site e-commerce se fait <strong>sur devis</strong>, après un premier échange gratuit. Le délai est en général de 6 à 10 semaines.</p>
    <p>Si vous hésitez encore entre vendre en ligne ou simplement présenter votre commerce, l'article <a href="/site-vitrine-ou-boutique-en-ligne-rouen.html">site vitrine ou boutique en ligne</a> vous aidera à trancher.</p>
  </div>
</section>`,
  faq: [
    ['Combien coûte la création d’un site e-commerce à Rouen ?', 'Le prix dépend du nombre de produits, des options (variantes, personnalisation, modes de livraison) et des contenus à produire. Vous recevez un devis détaillé après un premier échange gratuit.'],
    ['Combien de temps faut-il pour créer une boutique en ligne ?', 'En général 6 à 10 semaines, selon la taille du catalogue et la disponibilité des photos et des descriptions produits.'],
    ['Quels moyens de paiement sont proposés ?', 'Le paiement par carte bancaire via un prestataire sécurisé est la base. D’autres moyens peuvent être ajoutés selon vos besoins et votre clientèle.'],
    ['Est-ce que je pourrai ajouter mes produits moi-même ?', 'Oui. Une prise en main est prévue pour que vous puissiez ajouter, modifier ou retirer vos produits et gérer vos commandes en autonomie.'],
    ['Une boutique en ligne se référence-t-elle comme un site vitrine ?', 'Les bases sont les mêmes, mais l’e-commerce demande plus de rigueur : une page par catégorie, des fiches produits uniques, des données structurées produits et un maillage entre catégories, produits et articles.'],
  ],
  seeAlso: [
    ['/realisations/les-lupalines.html', 'Étude de cas : Les Lupalines', 'Réalisation'],
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/site-vitrine-ou-boutique-en-ligne-rouen.html', 'Site vitrine ou boutique en ligne ?', 'Article'],
  ],
},
// =====================================================================
{
  path: '/referencement-naturel-rouen.html',
  title: 'Référencement naturel Rouen — SEO dès 300 €/mois | Loyb',
  description: `Référencement naturel à Rouen : audit offert, SEO local, fiche Google, contenus et suivi mensuel pour monter sur Google. Dès ${SEO}/mois.`,
  crumbs: crumbsSvc('Référencement naturel à Rouen'),
  hero: {
    eyebrow: 'SEO local',
    h1: 'Référencement naturel à <em>Rouen</em>',
    lede: 'Vos futurs clients cherchent déjà votre service sur Google. La question est de savoir s’ils tombent sur vous ou sur votre concurrent. Je travaille votre site et votre fiche Google pour monter, durablement, sans acheter de publicité.',
    meta: `<span><b>Audit</b> offert</span><span><b>Dès ${SEO}/mois</b>, 3 mois minimum</span><span><b>Rapport</b> mensuel</span>`,
    ctaLabel: 'Demander un audit gratuit',
    secondary: ['#tarifs', 'Voir les tarifs'],
  },
  schema: [serviceSchema('Référencement naturel (SEO)', '/referencement-naturel-rouen.html', 'Référencement naturel et SEO local pour les entreprises de Rouen et de Normandie.', { areaServed: 'Rouen', offers: { '@type': 'Offer', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: SITE.prices.seo, priceCurrency: 'EUR', unitText: 'MON' } } })],
  related: 'lupalines',
  body: `
<section>
  <div class="wrap prose">
    <h2>Pourquoi le référencement local est <em>décisif</em></h2>
    <p>Sur une recherche locale comme « plombier Rouen » ou « coiffeur Mont-Saint-Aignan », l'essentiel des clics se concentre sur la carte Google et les premiers résultats. Au-delà de la première page, le trafic devient marginal.</p>
    <p>La bonne nouvelle, c'est que la concurrence locale est bien plus abordable qu'au niveau national. Une entreprise rouennaise correctement optimisée peut dépasser des acteurs beaucoup plus gros, simplement parce que la plupart des sites locaux ne travaillent pas leur référencement.</p>
    <h2>La méthode, en quatre temps</h2>
  </div>
  <div class="wrap" style="margin-top:28px">
    <ol class="steps">
      <li class="reveal"><h3>Audit</h3><p>Vitesse, version mobile, structure, balises, pages indexées, et ce que font les concurrents qui vous devancent sur Rouen. Un rapport clair, avec les priorités classées par impact. L’audit initial est offert.</p></li>
      <li class="reveal"><h3>Mots-clés</h3><p>Les recherches qui amènent de vrais clients à Rouen et en Seine-Maritime, en écartant celles trop larges ou sans intention d’achat. Cette liste pilote tout le reste.</p></li>
      <li class="reveal"><h3>Optimisation</h3><p>Titres, descriptions, structure des pages, maillage interne, vitesse, données structurées, et création de pages dédiées à vos services et à vos zones.</p></li>
      <li class="reveal"><h3>Autorité & suivi</h3><p>Fiche Google Business Profile, annuaires locaux pertinents, liens de qualité, et un rapport mensuel des positions, sans jargon.</p></li>
    </ol>
  </div>
</section>

<section class="white">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Ce que j'optimise</span><h2>Les leviers qui font <em>vraiment</em> bouger les positions</h2></div>
    <div class="grid g3">
      ${card('pin', 'Fiche Google Business Profile', 'Le premier levier sur une recherche « à Rouen » : catégories, photos, horaires, avis, publications. C’est elle qui vous fait apparaître sur la carte.')}
      ${card('speed', 'Vitesse et mobile', 'Google évalue d’abord la version mobile de votre site. Un site lent perd ses visiteurs et ses positions.')}
      ${card('pen', 'Contenus utiles', 'Des pages qui répondent vraiment aux questions de vos clients, plutôt que trois paragraphes remplis de mots-clés.')}
      ${card('link', 'Maillage interne', 'Des liens cohérents entre vos pages pour diriger l’autorité vers celles qui doivent se positionner.')}
      ${card('chart', 'Données structurées', 'Le balisage qui aide Google à comprendre votre activité, votre adresse, vos FAQ, et à les afficher dans les résultats.')}
      ${card('shield', 'Liens de qualité', 'Des liens depuis des sites locaux et sectoriels crédibles. Jamais d’achat de liens en masse.')}
    </div>
  </div>
</section>

<section id="tarifs">
  <div class="wrap layout-aside">
    <div class="prose">
      <h2>Combien de temps, et à quel prix ?</h2>
      <p>Personne ne peut vous mettre en première page en quinze jours. Le premier mois sert à l'audit et aux corrections techniques. Les premiers mouvements apparaissent en général après 6 à 10 semaines, sur les recherches les plus précises. Il faut compter 3 à 6 mois pour des positions solides sur les recherches principales. J'ai détaillé ces étapes dans l'article <a href="/delai-apparaitre-google-nouveau-site.html">combien de temps pour apparaître sur Google</a>.</p>
      <p>L'accompagnement démarre à <strong>${SEO} par mois</strong>, avec un engagement de 3 mois, le temps nécessaire pour obtenir des résultats mesurables. L'audit initial est offert. Tout est détaillé dans l'article <a href="/prix-referencement-naturel-rouen.html">prix du référencement naturel à Rouen</a>. Si votre site est trop lent ou mal construit pour être optimisé, je vous le dis : une <a href="/refonte-site-internet-rouen.html">refonte</a> coûte parfois moins cher que des mois d'efforts sur des fondations fragiles.</p>
    </div>
    <aside>
      <div class="aside-card">
        <h3>Tarifs</h3>
        <ul>
          <li><span>Audit SEO initial</span><b>offert</b></li>
          <li><span>Accompagnement</span><b>dès ${SEO}/mois</b></li>
          <li><span>Engagement</span><b>3 mois</b></li>
          <li><span>Rapport</span><b>mensuel</b></li>
        </ul>
        <a class="btn btn-primary" href="/contact.html">Demander mon audit</a>
      </div>
    </aside>
  </div>
</section>`,
  faq: [
    ['Combien coûte le référencement naturel à Rouen ?', `L’accompagnement démarre à ${SEO} par mois, avec un engagement de 3 mois. L’audit initial est offert et le devis précise le travail prévu chaque mois.`],
    ['En combien de temps verrai-je des résultats ?', 'Les premiers mouvements apparaissent en général entre 6 et 10 semaines, sur les recherches les plus précises. Comptez 3 à 6 mois pour des positions solides sur les recherches principales.'],
    ['Qu’est-ce que le SEO local ?', 'C’est le travail qui vous fait apparaître sur les recherches liées à un lieu, comme « électricien Rouen » : fiche Google Business Profile, pages par zone, cohérence de vos coordonnées et avis clients.'],
    ['Faut-il refaire mon site pour être mieux référencé ?', 'Pas forcément. L’audit permet de trancher : si la base est saine, on optimise l’existant. Si le site est trop lent ou mal structuré, une refonte peut être plus rentable.'],
  ],
  seeAlso: [
    ['/fiche-google-business-profile-commercants-rouen.html', 'Le guide de la fiche Google Business Profile', 'Article'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui empêchent d’être trouvé', 'Article'],
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
  ],
},
// =====================================================================
{
  path: '/refonte-site-internet-rouen.html',
  title: 'Refonte site internet Rouen — Moderniser son site | Loyb',
  description: 'Refonte de site internet à Rouen : nouveau design, site rapide sur mobile, contenus repensés, et redirections pour garder vos positions Google.',
  crumbs: crumbsSvc('Refonte de site internet à Rouen'),
  hero: {
    eyebrow: 'Refonte',
    h1: 'Refonte de site internet à <em>Rouen</em>',
    lede: 'Votre site a vieilli, il est lent sur téléphone, ou il ne vous ramène plus de demandes ? On le reconstruit sur des bases saines, sans perdre ce qu’il a déjà acquis sur Google.',
    meta: '<span><b>Audit</b> de l’existant offert</span><span><b>Redirections</b> pour garder vos positions</span><span><b>Sur devis</b></span>',
  },
  schema: [serviceSchema('Refonte de site internet', '/refonte-site-internet-rouen.html', 'Refonte de sites internet à Rouen : design, vitesse, contenus et préservation du référencement.', { areaServed: 'Rouen' })],
  related: 'lupalines',
  body: `
<section>
  <div class="wrap prose">
    <h2>Les signes qu'il est temps de <em>refaire</em> votre site</h2>
    <p>Une refonte n'est pas une affaire de mode. Elle se justifie quand le site vous coûte des clients. Les signes les plus fréquents :</p>
    <ul>
      <li>le site s'affiche mal ou lentement sur téléphone ;</li>
      <li>vous n'osez plus donner son adresse, parce qu'il ne reflète plus votre entreprise ;</li>
      <li>vous ne pouvez pas le modifier sans appeler quelqu'un, ou plus personne ne sait comment il fonctionne ;</li>
      <li>les demandes de contact ont baissé, ou n'arrivent plus du tout par le site ;</li>
      <li>vos concurrents apparaissent sur Google et vous non ;</li>
      <li>vos services ont changé, mais le site raconte encore l'ancienne version de votre activité.</li>
    </ul>
    <h2>Le risque d'une refonte mal faite</h2>
    <p>Une refonte peut faire perdre en quelques jours des positions Google gagnées en plusieurs années. C'est le cas quand les adresses des pages changent sans redirection, quand des pages qui ramenaient du trafic disparaissent, ou quand les nouveaux textes ne répondent plus aux mêmes recherches.</p>
    <p>C'est pourquoi chaque refonte commence par un inventaire de l'existant : quelles pages reçoivent des visites, sur quelles recherches, avec quels liens entrants. Tout ce qui a de la valeur est conservé ou redirigé vers sa nouvelle adresse avec une redirection permanente (301).</p>
    <h2>Comment se déroule une refonte</h2>
  </div>
  <div class="wrap" style="margin-top:28px">
    <ol class="steps">
      <li class="reveal"><h3>Inventaire</h3><p>Analyse du site actuel : pages visitées, recherches qui vous amènent du trafic, liens entrants, problèmes techniques. Cet audit est offert.</p></li>
      <li class="reveal"><h3>Nouvelle structure</h3><p>Une arborescence repensée autour de vos services actuels et des recherches de vos clients, avec le plan de redirections.</p></li>
      <li class="reveal"><h3>Design & contenus</h3><p>Maquettes validées avant développement, textes réécrits ou repris quand ils fonctionnent déjà.</p></li>
      <li class="reveal"><h3>Bascule</h3><p>Mise en ligne avec les redirections, déclaration du nouveau plan du site à Google, puis suivi des positions pendant les semaines qui suivent.</p></li>
    </ol>
  </div>
</section>

<section class="white">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Ce que la refonte change</span><h2>Plus rapide, plus clair, plus <em>visible</em></h2></div>
    <div class="grid g3">
      ${card('mobile', 'Pensé d’abord pour le téléphone', 'La majorité de vos visiteurs arrivent depuis un mobile. La nouvelle version est conçue d’abord pour eux.')}
      ${card('speed', 'Un site léger', 'Images optimisées, code allégé, chargement rapide : un confort pour vos visiteurs et un critère pour Google.')}
      ${card('pen', 'Des pages par service', 'Chaque prestation a sa page, avec un contenu utile et une recherche précise visée, au lieu d’une page fourre-tout.')}
    </div>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>Refonte ou simple optimisation ?</h2>
    <p>Une refonte n'est pas toujours nécessaire. Si votre site est techniquement sain, un travail de <a href="/referencement-naturel-rouen.html">référencement naturel</a> sur l'existant peut suffire. L'audit de départ sert justement à trancher, chiffres à l'appui. Si au contraire vous partez de zéro, voyez la page <a href="/creation-site-internet-rouen.html">création de site internet</a>.</p>
    <p>Le prix d'une refonte dépend du nombre de pages, des contenus à reprendre et des fonctionnalités à conserver. Elle se fait sur devis, après un premier échange gratuit.</p>
  </div>
</section>`,
  faq: [
    ['Vais-je perdre mon référencement en refaisant mon site ?', 'Pas si la refonte est bien préparée. Les pages qui ont de la valeur sont conservées ou redirigées vers leur nouvelle adresse avec une redirection permanente, et les positions sont suivies après la mise en ligne.'],
    ['Peut-on garder mon nom de domaine et mon adresse e-mail ?', 'Oui. Le nom de domaine et les adresses e-mail associées restent les mêmes ; seul le site change.'],
    ['Combien coûte une refonte de site ?', 'Le prix dépend du nombre de pages, des contenus à reprendre et des fonctionnalités à conserver. Vous recevez un devis détaillé après l’audit gratuit de votre site actuel.'],
    ['Mon site restera-t-il en ligne pendant la refonte ?', 'Oui. La nouvelle version est construite à part, puis mise en ligne en une fois, quand tout est prêt et vérifié.'],
  ],
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui empêchent d’être trouvé', 'Article'],
    ['/realisations.html', 'Toutes les réalisations', 'Portfolio'],
  ],
},
// =====================================================================
{
  path: '/site-internet-artisan-commercant-rouen.html',
  title: 'Site internet artisan Rouen dès 800 € — Freelance | Loyb',
  description: `Site internet pour artisan et commerçant à Rouen : être trouvé sur Google Maps et faire venir des clients. Dès ${VITRINE}. Devis gratuit sous 24 h.`,
  crumbs: crumbsSvc('Site internet pour artisans et commerçants'),
  hero: {
    eyebrow: 'Artisans & commerçants',
    h1: 'Site internet pour <em>artisan</em> à Rouen',
    lede: 'Boulangers, bouchers, fleuristes, cordonniers, garagistes, boutiques indépendantes : un site simple, rapide et rassurant, qui vous fait apparaître quand on cherche votre métier près de chez soi, et qui fait venir les clients en magasin.',
    meta: `<span><b>Dès ${VITRINE}</b></span><span><b>Appel</b> en un geste sur mobile</span><span><b>Google Maps</b> & fiche Google</span>`,
  },
  schema: [serviceSchema('Site internet pour artisans et commerçants', '/site-internet-artisan-commercant-rouen.html', 'Création de sites internet pour artisans et commerçants à Rouen.', { areaServed: 'Rouen', audience: { '@type': 'BusinessAudience', name: 'Artisans et commerçants' } })],
  related: 'lupalines',
  reviews: true,
  steps: [
    ['Un rendez-vous dans votre boutique', 'Je viens voir votre commerce ou votre atelier : votre clientèle, vos produits, ce qui vous distingue de l’enseigne d’à côté. Devis sous 24 h.'],
    ['Textes et photos', 'Je rédige les textes à partir de notre échange et je peux faire des photos simples sur place. Vous relisez, vous corrigez.'],
    ['Le site et la fiche Google', 'Je construis le site et j’harmonise votre fiche Google Business Profile : mêmes horaires, même adresse, mêmes catégories.'],
    ['Mise en ligne et prise en main', 'Le site est déclaré à Google et je vous montre comment changer vos horaires, vos produits du moment ou une fermeture exceptionnelle.'],
  ],
  stepsTitle: 'Votre site en quatre <em>étapes</em>',
  body: `
<section>
  <div class="wrap prose">
    <h2>Le bouche-à-oreille passe maintenant par <em>Google</em></h2>
    <p>Quand un voisin vous recommande, la personne tape votre nom sur Google avant d'appeler. Quand elle ne connaît personne, elle tape directement « serrurier Rouen » ou « fleuriste rive gauche ». Dans les deux cas, ce qu'elle trouve décide si elle vous appelle, vous ou un autre.</p>
    <p>Pour un artisan ou un commerçant, un site n'a pas besoin d'être compliqué. Il doit répondre vite à trois questions : <strong>que faites-vous, où intervenez-vous, et comment vous joindre</strong>. Le reste — vos réalisations, vos horaires, vos garanties, vos avis — sert à rassurer.</p>
    <h2>Ce qui compte vraiment pour un artisan</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('phone', 'Être appelé en un geste', 'Sur téléphone, le numéro est toujours à portée de pouce. La majorité des appels d’urgence se décident en quelques secondes.')}
      ${card('pin', 'Apparaître sur la carte', 'Le site et la fiche Google Business Profile travaillent ensemble pour vous faire apparaître dans le bloc de cartes, sur votre secteur.')}
      ${card('camera', 'Montrer vos chantiers', 'Des photos de vos réalisations, classées par type de travaux : c’est souvent ce qui fait la différence face à un concurrent.')}
      ${card('store', 'Horaires et accès à jour', 'Pour un commerce : horaires, jours de fermeture, accès et stationnement, faciles à modifier vous-même.')}
      ${card('pen', 'Demande de devis simple', 'Un formulaire court, avec la possibilité de joindre une photo du problème ou du projet.')}
      ${card('search', 'Une page par prestation', 'Une page « dépannage », une page « rénovation », une page par zone : chacune peut se positionner sur sa propre recherche.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Commerçant ou artisan de proximité : des besoins précis</h2>
    <p>Un boulanger n'a pas les mêmes besoins qu'un garagiste, mais tous partagent un point : leurs clients habitent ou travaillent à quelques kilomètres. Le site doit donc dire clairement <strong>où</strong> vous trouver, <strong>quand</strong> vous êtes ouvert et <strong>pourquoi</strong> venir chez vous plutôt qu'ailleurs.</p>
    <ul>
      <li><strong>Commerce de bouche</strong> : produits phares, commandes pour les fêtes, horaires du dimanche, allergènes sur demande.</li>
      <li><strong>Fleuriste</strong> : compositions en photo, commandes pour un événement, livraison locale.</li>
      <li><strong>Garage, cordonnerie, retouches</strong> : liste des prestations, délais habituels, prise de rendez-vous ou demande de devis.</li>
      <li><strong>Boutique indépendante</strong> : nouveautés, marques proposées, et si besoin une petite <a href="/creation-boutique-en-ligne-createur-artisan.html">boutique en ligne pour créateur et artisan</a>.</li>
    </ul>
    <h2>Les erreurs que je vois le plus souvent</h2>
    <ul>
      <li>Des horaires différents sur le site, la fiche Google et la vitrine.</li>
      <li>Un numéro de téléphone écrit dans une image, impossible à toucher sur mobile.</li>
      <li>Une seule page « Nos services » qui ne se positionne sur aucune recherche.</li>
      <li>Aucune photo réelle du lieu : le client ne sait pas à quoi s'attendre.</li>
    </ul>
    <p>Vous êtes plombier, électricien ou menuisier ? La page <a href="/site-internet-entreprise-batiment-rouen.html">site internet pour entreprise du bâtiment</a> est faite pour vous.</p>
    <h2>Combien ça coûte, et combien de temps ça prend ?</h2>
    <p>Un site vitrine pour artisan ou commerçant démarre à <strong>${VITRINE}</strong>, avec les fondations du référencement local incluses. Il est livré en 2 à 4 semaines à partir du moment où vous m'avez transmis vos photos et vos informations. Pas besoin d'avoir tout prêt : je vous aide à rassembler les contenus, et je peux rédiger les textes à partir d'un simple échange.</p>
    <p>Pour aller plus loin sur votre visibilité locale, lisez le <a href="/fiche-google-business-profile-commercants-rouen.html">guide de la fiche Google Business Profile</a>. Si vous hésitez à vendre en ligne, voyez l'article <a href="/site-vitrine-ou-boutique-en-ligne-rouen.html">site vitrine ou boutique en ligne</a>.</p>
  </div>
</section>`,
  faq: [
    ['Je suis artisan, ai-je vraiment besoin d’un site si j’ai une fiche Google ?', 'La fiche Google vous fait apparaître sur la carte, mais elle reste limitée. Un site permet de présenter chaque prestation, de montrer vos chantiers et de renforcer la fiche elle-même : les deux fonctionnent mieux ensemble.'],
    ['Je n’ai pas le temps d’écrire les textes. Comment faire ?', 'Un échange d’une heure suffit : je rédige les textes à partir de ce que vous m’expliquez, et vous les relisez avant la mise en ligne.'],
    ['Pourrai-je mettre à jour mes horaires ou mes photos ?', 'Oui. Une prise en main est prévue pour que vous modifiiez vous-même horaires, photos et actualités, depuis un ordinateur ou un téléphone.'],
    ['Combien coûte un site pour un artisan à Rouen ?', `À partir de ${VITRINE} pour un site vitrine sur mesure, référencement local de base inclus. Le devis précise le nombre de pages et les options.`],
    ['Mon commerce est dans un petit quartier, est-ce utile ?', 'Oui, c’est même là que c’est le plus rentable : sur une recherche « près de moi », la concurrence est limitée aux commerces du secteur, et un site bien construit fait vite la différence.'],
  ],
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site vitrine à Rouen', 'Service'],
    metierLink('/site-internet-restaurant-rouen.html'),
    cityLink('/creation-site-internet-sotteville-les-rouen.html'),
  ],
},
// =====================================================================
{
  path: '/community-manager-rouen.html',
  title: 'Community manager Rouen — Réseaux sociaux & vidéo | Loyb',
  description: 'Community manager à Rouen : ligne éditoriale, photo et vidéo tournées sur place, publication et suivi mensuel. Forfait selon vos réseaux.',
  crumbs: crumbsSvc('Community manager à Rouen'),
  hero: {
    eyebrow: 'Réseaux sociaux',
    h1: 'Community manager à <em>Rouen</em>',
    lede: 'Google vous fait trouver, les réseaux sociaux vous font choisir. Je gère vos comptes, je tourne vos contenus sur place, et je construis une présence qui ressemble à votre métier et qui ramène vers votre site.',
    meta: '<span><b>Forfait mensuel</b> sur devis</span><span><b>Photo & vidéo</b> tournées sur place</span><span><b>Rapport</b> mensuel</span>',
  },
  schema: [serviceSchema('Community management', '/community-manager-rouen.html', 'Gestion des réseaux sociaux, création de contenus photo et vidéo pour les entreprises de Rouen.', { areaServed: 'Rouen' })],
  related: 'eclatsocial',
  body: `
<section>
  <div class="wrap prose">
    <h2>Publier moins, mais <em>mieux</em></h2>
    <p>Beaucoup d'entreprises ouvrent un compte Instagram ou Facebook, publient régulièrement pendant quelques semaines, puis s'arrêtent faute de temps et de résultats. Le problème n'est presque jamais le manque de volonté : c'est l'absence de ligne claire. Savoir à qui l'on parle, ce que l'on a à dire, et sur quel réseau, change tout.</p>
    <p>En tant que community manager à Rouen, je prends en charge cette ligne, la production des contenus et leur publication, pour que vos réseaux deviennent un vrai canal d'acquisition et pas une corvée.</p>
    <h2>Ce que comprend l'accompagnement</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g2">
      ${card('pen', 'Ligne éditoriale', 'À qui vous parlez, ce que vous avez à dire, à quelle fréquence et sur quels réseaux. Tous ne se valent pas selon les métiers : un artisan, un restaurant et un cabinet n’ont pas les mêmes besoins.')}
      ${card('camera', 'Photo et vidéo sur place', 'Tournage dans vos locaux, avec vos équipes et vos produits plutôt que des images de banque. Montage et habillage des vidéos courtes.')}
      ${card('chat', 'Publication et réponses', 'Calendrier, rédaction des légendes, publication, réponses aux commentaires et aux messages. La régularité compte plus que le volume.')}
      ${card('chart', 'Mesure et ajustements', 'Chaque mois : ce qui a fonctionné, ce qui n’a pas fonctionné, et ce qu’on ajuste. Sans jargon et sans tableaux que personne ne lit.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap prose">
    <h2>Un exemple : L'éclat de soi</h2>
    <p>Pour L'éclat de soi, un cabinet de nutrition et de bien-être à Montville, près de Rouen, le travail a porté sur des vidéos courtes tournées en cabine : conseils, coulisses, parcours de clientes. Le site et les réseaux ont été pensés ensemble : les vidéos ramènent vers le site, et le site transforme ces visites en rendez-vous. C'est tout l'intérêt d'avoir le même interlocuteur pour les deux. Le projet complet est dans <a href="/realisations/leclat-de-soi.html">l’étude de cas L’éclat de soi</a>.</p>
    ${todo('Résultats L’éclat de soi', 'Le site actuel indique « plusieurs milliers d’abonnés gagnés en trois mois ». Chiffre exact et période à confirmer avant de l’afficher ici.')}
    <h2>Réseaux sociaux et référencement : le duo gagnant</h2>
    <p>Les réseaux sociaux n'améliorent pas directement votre position sur Google, mais ils entretiennent votre notoriété, génèrent des recherches sur votre nom, et ramènent des visiteurs vers votre site. À l'inverse, un site bien référencé donne de la crédibilité à vos publications. Pour la partie Google, voyez la page <a href="/referencement-naturel-rouen.html">référencement naturel à Rouen</a>, et pour la fiche locale, le <a href="/fiche-google-business-profile-commercants-rouen.html">guide Google Business Profile</a>.</p>
    <h2>Combien ça coûte ?</h2>
    <p>Le community management fonctionne au forfait mensuel, calibré selon le nombre de réseaux, la fréquence de publication et le volume de tournage. Le premier échange, gratuit, sert à définir ce périmètre et à vous remettre un devis clair. Pour comparer, l’article <a href="/prix-community-manager-rouen.html">prix d’un community manager à Rouen</a> donne les repères du marché, le plus souvent entre 500 et 1 500 € par mois chez un indépendant.</p>
  </div>
</section>
${clientVideosBlock({ invite: false })}`,
  faq: [
    ['Sur quels réseaux sociaux faut-il être présent ?', 'Cela dépend de votre clientèle. Instagram et Facebook conviennent à la plupart des commerces et métiers du bien-être, LinkedIn aux services aux entreprises. Mieux vaut un ou deux réseaux bien tenus que cinq abandonnés.'],
    ['Combien de publications par mois faut-il prévoir ?', 'La régularité compte plus que le volume. Le rythme est fixé selon vos objectifs et votre budget, puis ajusté au vu des résultats mensuels.'],
    ['Vous déplacez-vous pour les tournages ?', 'Oui, dans toute la métropole rouennaise et en Seine-Maritime. Les contenus sont tournés dans vos locaux, avec vos équipes et vos produits.'],
    ['Combien coûte un community manager à Rouen ?', 'Le tarif est un forfait mensuel qui dépend du nombre de réseaux, de la fréquence de publication et du volume de tournage. Sur le marché, un indépendant se situe le plus souvent entre 500 et 1 500 € par mois. Chez Loyb, vous recevez un devis après un premier échange gratuit.'],
  ],
  seeAlso: [
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/formateur-creation-site-web-rouen.html', 'Formation création de site web et réseaux sociaux', 'Service'],
  ],
},
// =====================================================================
{
  path: '/formateur-creation-site-web-rouen.html',
  title: 'Formation création site web Rouen — Formateur | Loyb',
  description: 'Formation création de site web à Rouen : écoles, dirigeants et équipes. Créer son site, être visible sur Google, animer ses réseaux. Programme sous 24 h.',
  crumbs: crumbsSvc('Formation création de site web à Rouen'),
  hero: {
    eyebrow: 'Formation',
    h1: 'Formation création de site web à <em>Rouen</em>',
    lede: 'J’apprends aux étudiants, aux dirigeants et aux équipes à créer un site, à le rendre visible sur Google et à animer leurs réseaux sociaux, avec des mots simples et de vrais exemples de projets.',
    meta: '<span><b>Écoles</b>, dirigeants, équipes</span><span><b>Sur place</b> ou à distance</span><span><b>Programme</b> sous 24 h</span>',
    ctaLabel: 'Demander un programme',
  },
  schema: [serviceSchema('Formation à la création de site web', '/formateur-creation-site-web-rouen.html', 'Formations à la création de site web, au référencement naturel et aux réseaux sociaux, à Rouen et en Normandie.', { areaServed: 'Normandie' })],
  related: 'greginstall',
  body: `
<section>
  <div class="wrap prose">
    <h2>Un praticien qui <em>transmet</em></h2>
    <p>Je crée des sites et je les référence au quotidien pour des entreprises de Rouen et de Normandie. C'est cette pratique que je transmets en formation : pas une théorie apprise dans un manuel, mais des méthodes appliquées sur de vrais projets, comme la boutique en ligne <a href="/realisations/les-lupalines.html">Les Lupalines</a>.</p>
    <p>Chaque formation part de zéro et avance pas à pas, avec des exercices pratiques. L'objectif : qu'à la fin, chacun reparte capable de créer et de faire vivre son site par lui-même.</p>
    <h2>À qui s'adressent les formations ?</h2>
  </div>
  <div class="wrap mt-l">
    <div class="grid g3">
      ${card('cap', 'Écoles de communication', 'Interventions auprès des étudiants en communication et en marketing : créer un site, le rendre visible, mesurer ses résultats. Programme adapté au niveau de la promotion.')}
      ${card('user', 'Chefs d’entreprise', 'Reprendre la main sur sa présence en ligne, comprendre ce que font (ou devraient faire) ses prestataires, et gagner en autonomie.')}
      ${card('chat', 'Équipes en entreprise', 'Ateliers pour les équipes marketing ou commerciales : mettre à jour le site, rédiger pour Google, animer les réseaux.')}
    </div>
  </div>
</section>

<section class="white">
  <div class="wrap layout-aside">
    <div class="prose">
      <h2>Ce que vous apprenez concrètement</h2>
      <ul>
        <li><strong>Créer un site de A à Z</strong> avec des outils modernes, sans avoir à coder : structure, pages, mise en ligne.</li>
        <li><strong>Rédiger des pages claires</strong> qui inspirent confiance et donnent envie de vous contacter.</li>
        <li><strong>Être visible sur Google</strong> grâce aux bases du référencement naturel : titres, descriptions, structure, fiche Google Business Profile.</li>
        <li><strong>Animer ses réseaux sociaux</strong> et créer des contenus simples et efficaces.</li>
        <li><strong>Mesurer ses résultats</strong> pour savoir ce qui fonctionne et progresser.</li>
      </ul>
      <h2>Des formats adaptés</h2>
      <ul>
        <li><strong>Atelier découverte</strong> : une demi-journée pour poser les bases.</li>
        <li><strong>Journée complète</strong> : de l'idée au site en ligne.</li>
        <li><strong>Cycle de plusieurs séances</strong> : un accompagnement en profondeur pour une classe ou une équipe.</li>
        <li><strong>Conférence</strong> : un format court pour un événement ou une promotion.</li>
      </ul>
      <p>Les formations ont lieu en présentiel à Rouen et en Normandie, ou à distance partout en France. Chaque programme est construit à partir de votre public et de vos objectifs.</p>
      ${todo('Références formation', 'Ajouter ici les écoles ou entreprises où vous êtes intervenu (avec leur accord), et préciser si la formation est éligible à un financement (OPCO, Qualiopi). Rien n’est affiché tant que ce n’est pas confirmé.')}
    </div>
    <aside>
      <div class="aside-card">
        <h3>Organiser une formation</h3>
        <ul>
          <li><span>École de communication</span><b>sur devis</b></li>
          <li><span>Chef d’entreprise</span><b>sur devis</b></li>
          <li><span>Atelier / conférence</span><b>sur devis</b></li>
        </ul>
        <p>Présentez-moi votre public : je vous propose un programme adapté sous 24 h.</p>
        <a class="btn btn-primary" href="/contact.html">Demander un programme</a>
      </div>
    </aside>
  </div>
</section>`,
  faq: [
    ['Faut-il savoir coder pour suivre la formation ?', 'Non. Les formations partent de zéro et utilisent des outils qui ne demandent aucune compétence en programmation.'],
    ['La formation peut-elle se faire dans nos locaux ?', 'Oui, dans votre école ou votre entreprise à Rouen et en Normandie. Elle peut aussi se dérouler à distance.'],
    ['Peut-on adapter le programme à notre activité ?', 'Oui. Chaque programme est construit à partir de votre public, de son niveau et de vos objectifs, avec des exemples tirés de votre secteur quand c’est possible.'],
    ['Combien de temps dure une formation ?', 'De la conférence d’une heure au cycle de plusieurs séances, en passant par la demi-journée ou la journée complète. Le format est défini ensemble.'],
  ],
  seeAlso: [
    ['/creation-site-internet-rouen.html', 'Création de site internet à Rouen', 'Service'],
    ['/referencement-naturel-rouen.html', 'Référencement naturel à Rouen', 'Service'],
    ['/erreurs-petit-site-introuvable-google.html', 'Les erreurs qui empêchent d’être trouvé', 'Article'],
  ],
},
];
