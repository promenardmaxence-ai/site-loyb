// =============================================================
//  LOYB — configuration unique du site
//  Changer une coordonnée ICI la change sur toutes les pages
//  (puis lancer : node _src/build.mjs)
// =============================================================

export const SITE = {
  name: 'Loyb',
  url: 'https://loyb.fr',
  owner: 'Maxence Ménard',

  // TODO : passer à une adresse @loyb.fr (ex. contact@loyb.fr) dès qu'elle existe.
  // C'est le seul endroit à modifier.
  email: 'pro.menardmaxence@gmail.com',

  phone: '06 03 41 89 15',
  phoneIntl: '+33603418915',

  address: {
    // adresse précise : affichée UNIQUEMENT dans les mentions légales (obligation légale)
    street: '17 passage Luciline',
    postalCode: '76000',
    city: 'Rouen',
    region: 'Normandie',
    country: 'FR',
  },
  geo: { lat: 49.4432, lng: 1.0993 },

  // TODO : confirmer que ces deux comptes sont bien ceux de Loyb.
  social: {
    facebook: 'https://www.facebook.com/lightonyourbusiness',
    instagram: 'https://www.instagram.com/loyb__/',
  },
  pagesJaunes: 'https://www.pagesjaunes.fr/pros/61950301',

  prices: {
    vitrine: 800,      // site vitrine, à partir de
    seo: 300,          // référencement naturel, à partir de (€/mois)
  },

  gaId: 'G-P4TDKG7LRT',

  areaServed: ['Rouen', 'Elbeuf', 'Sotteville-lès-Rouen', 'Mont-Saint-Aignan', 'Bois-Guillaume', 'Le Grand-Quevilly', 'Darnétal', 'Le Havre', 'Caen'],

  // TODO : coller ici le lien « Laisser un avis » de la fiche Google Business Profile
  // (fiche Google > Demander des avis). Le lien apparaît dans le pied de page dès qu'il est rempli.
  googleReviewUrl: null,
  // TODO : lien vers la fiche Google qui affiche vos avis (« Voir mes avis Google »).
  googleReviewsPageUrl: null,

  // Avis Google en direct : js/site.js interroge /avis.php, qui lit la clé Google dans
  // loyb-avis-config.php (hors du site, sur Hostinger). Voir avis.php.
  // Désactivé : on affiche les avis ci-dessous, noms au format « Prénom.Initiale ».
  googleReviewsLive: false,

  // Avis écrits dans le HTML : vus par Google (SEO) et affichés si les avis en direct ne chargent pas.
  // Format : { name: 'Prénom', company: 'Entreprise', job: 'Métier', url: 'https://site-du-client.fr', rating: 5, text: 'Texte exact de l’avis' }
  // Note globale affichée sous les avis (tous les avis Google, y compris ceux sans texte).
  reviewsSummary: { rating: 5, count: 9 },
  // Avis Google recopiés mot pour mot (fiche Google Loyb).
  reviews: [
    { name: 'Ilona.B', job: 'Avis Google', rating: 5, text: 'Un site web au top et des vidéos de qualité !! Je recommande LOYB et Maxence pour sa créativité et son professionnalisme !' },
    { name: 'Celena.C', job: 'Avis Google', rating: 5, text: 'Je recommande fortement Loyb et Maxence pour son professionnalisme. De la création web jusqu’au SEO c’est top top.' },
    { name: 'Sarah.M', job: 'Avis Google', rating: 5, text: 'Bonjour je vous recommande ce patron il est à l’écoute de ces clients on peut lui demander tous ce qu il propose creation de site n\'hésiter pas à lui faire confiance' },
    { name: 'Karine.M', job: 'Avis Google', rating: 5, text: 'Je recommande LOYB pour sa rapidité d’exécution et la qualité de son référencement, qui est parfait !' },
    { name: 'Annie.L', company: 'L’éclat de soi', job: 'Avis Google · institut à Montville', url: 'https://www.leclatdesoi.fr/', rating: 5, text: 'Merci encore pour vos prestations qui sont toujours de qualité.\nGrace à votre professionnalisme, grâce a vos vidéos de qualités, et du site internet, mon institut l’ éclat de soi à Montville fonctionne à merveille 🙏\nJe recommande fortement 🌸' },
    { name: 'Clara.C', job: 'Avis Google', rating: 5, text: 'Nous sommes ravis d\'avoir fait appel à Loyb pour nous accompagner dans la création de notre entreprise !\n\nIl a réalisé notre site internet, créé notre identité visuelle et conçu différents supports de communication. Un travail de qualité, soigné et professionnel, avec une vraie capacité à comprendre nos attentes et à les retranscrire visuellement.\n\nNous avons particulièrement apprécié son écoute, sa créativité, sa disponibilité et son accompagnement tout au long du projet.\n\nNous recommandons vivement Loyb à tous ceux qui recherchent un professionnel sérieux, créatif et investi dans leurs projets !' },
  ],
};

export const fmtPrice = (n) => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
