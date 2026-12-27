// =============================================================
//  LOYB — configuration unique du site
//  Changer une coordonnée ICI la change sur toutes les pages
//  (puis lancer : node _src/build.mjs)
// =============================================================

export const SITE = {
  name: 'Loyb',
  url: 'https://loyb.fr',
  owner: 'Maxence Ménard',
  // entreprise individuelle (vérifié sur l'annuaire des entreprises le 18/12/2026)
  siret: '947 504 783 00020',
  ape: '62.01Z (programmation informatique)',

  // TODO : passer à une adresse @loyb.fr (ex. contact@loyb.fr) dès qu'elle existe.
  // C'est le seul endroit à modifier.
  email: 'pro.menardmaxence@gmail.com',

  phone: '06 03 41 89 15',
  phoneIntl: '+33603418915',

  address: {
    // zone d'activité affichée sur le site et dans les données structurées
    postalCode: '76000',
    city: 'Rouen',
    region: 'Normandie',
    country: 'FR',
  },
  // adresse légale de l'entreprise : affichée UNIQUEMENT dans les mentions légales et la politique de confidentialité
  legalAddress: { street: '6 clos des Champs', postalCode: '76350', city: 'Oissel' },
  geo: { lat: 49.4432, lng: 1.0993 },

  // TODO : confirmer que ces deux comptes sont bien ceux de Loyb.
  social: {
    facebook: 'https://www.facebook.com/lightonyourbusiness',
    instagram: 'https://www.instagram.com/loyb__/',
  },
  // Publications Facebook affichées sur l'accueil (les plus récentes d'abord). type : 'post' ou 'video' (reel).
  socialPosts: [
    { type: 'post', url: 'https://www.facebook.com/lightonyourbusiness/posts/pfbid0VkmEdxph9LLg7xPDFzD38iMZMmJtDAcB7uY4vum14vnrazY1kYu4EZv7L2gPJ4bXl', h: 625, title: 'Ton site passe-t-il le test des 5 secondes ?' },
    { type: 'post', url: 'https://www.facebook.com/lightonyourbusiness/posts/pfbid029swWHNwZqpSBrWTNyVanETKx3kTU2ZDm8NngRsg2u3RcFcgtT6Q2mqbHghxNFRdil', h: 545, title: '3 étapes pour apparaître sur Google Maps' },
    { type: 'post', url: 'https://www.facebook.com/lightonyourbusiness/posts/pfbid026vNVtzFdNfBD6dNuWdSJg8nmSWoZTjbDHug2oQkSoRvBbvUftCy9yXmS5gkC3J2ol', h: 565, title: 'Les 5 pages indispensables d’un site vitrine' },
    { type: 'post', url: 'https://www.facebook.com/lightonyourbusiness/posts/pfbid029uuXB2XWZ9c3t2hgkhcnbrU1iz1hBbYgfrFZy4tL6GS48g2nEn596qEryQm7U1UBl', h: 565, title: '4 signes qu’il est temps de refaire ton site' },
    { type: 'post', url: 'https://www.facebook.com/lightonyourbusiness/posts/pfbid069VBbgKKQWyxJm9iRBLbo8DQNiimZngCNZhB9aF1hvbTtmZ8ELEHkG4SkdSMXTJhl', h: 560, title: 'Les 5 erreurs qui cachent ton site sur Google' },
    { type: 'video', url: 'https://www.facebook.com/reel/1460250592861839/', h: 476, title: 'Reel Loyb' },
  ],
  pagesJaunes: 'https://www.pagesjaunes.fr/pros/61950301',

  prices: {
    vitrine: 800,      // site vitrine, à partir de
    seo: 300,          // référencement naturel, à partir de (€/mois)
  },

  gaId: 'G-P4TDKG7LRT',

  areaServed: ['Rouen', 'Elbeuf', 'Sotteville-lès-Rouen', 'Mont-Saint-Aignan', 'Bois-Guillaume', 'Le Grand-Quevilly', 'Le Petit-Quevilly', 'Saint-Étienne-du-Rouvray', 'Darnétal', 'Montville', 'Oissel', 'Canteleu', 'Maromme', 'Le Havre', 'Caen'],

  // Vidéos de clients, section « Ils parlent de nous » de l'accueil (la plus récente d'abord).
  // Pour en ajouter une : copier une ligne. quote = extrait mot pour mot de la publication du client.
  clientVideos: [
    { name: 'L’éclat de soi', place: 'Nutrition et bien-être, Montville', site: 'https://www.leclatdesoi.fr/', url: 'https://www.facebook.com/reel/1586362953298647/', quote: 'Un immense merci à Maxence, notre community manager, qui sublime nos images et donne vie à L’Eclat de Soi. Son œil, sa créativité et son sens du détail font toute la différence !' },
  ],

  // Lien « Laisser un avis » de la fiche Google Business Profile (fiche Google > Demander des avis)
  googleReviewUrl: 'https://g.page/r/CYvMtUWUQwFdEAE/review',
  // Lien vers la fiche Google qui affiche les avis (« 9 avis sur Google », « Voir mes avis Google »)
  googleReviewsPageUrl: 'https://g.page/r/CYvMtUWUQwFdEAE',

  // Note globale affichée en haut du bloc (tous les avis Google, y compris ceux sans texte).
  reviewsSummary: { rating: 5, count: 10 },
  // Avis Google recopiés mot pour mot (noms au format « Prénom.Initiale »). Ordre = ordre de la mosaïque.
  // Format : { name: 'Prénom.I', company: 'Entreprise', url: 'https://site-du-client.fr', rating: 5, text: 'Texte exact (\n = retour à la ligne)' }
  reviews: [
    { name: 'Maryline.V', company: 'Les Lupalines', url: 'https://www.leslupalines.fr/', rating: 5, text: 'Je recommande vivement Maxence pour la création de site et le referencement. Il est très professionnel, à l\'écoute, réactif et engagé dans le projet.\nMaxence a su saisir mon univers pour le mettre en valeur sur mon site internet. Disponible pour des améliorations et de très bons conseils .' },
    { name: 'Clara.C', job: 'Avis Google', rating: 5, text: 'Nous sommes ravis d\'avoir fait appel à Loyb pour nous accompagner dans la création de notre entreprise !\n\nIl a réalisé notre site internet, créé notre identité visuelle et conçu différents supports de communication. Un travail de qualité, soigné et professionnel, avec une vraie capacité à comprendre nos attentes et à les retranscrire visuellement.\n\nNous avons particulièrement apprécié son écoute, sa créativité, sa disponibilité et son accompagnement tout au long du projet.\n\nNous recommandons vivement Loyb à tous ceux qui recherchent un professionnel sérieux, créatif et investi dans leurs projets !' },
    { name: 'Ilona.B', job: 'Avis Google', rating: 5, text: 'Un site web au top et des vidéos de qualité !! Je recommande LOYB et Maxence pour sa créativité et son professionnalisme !' },
    { name: 'Skyceo', rating: 5, text: 'Entreprise sérieuse\nLe patron est très sympa\nJe vous recommande sans problème' },
    { name: 'Annie.L', company: 'L’éclat de soi', url: 'https://www.leclatdesoi.fr/', rating: 5, text: 'Merci encore pour vos prestations qui sont toujours de qualité.\nGrace à votre professionnalisme, grâce a vos vidéos de qualités, et du site internet, mon institut l’ éclat de soi à Montville fonctionne à merveille 🙏\nJe recommande fortement 🌸' },
    { name: 'Celena.C', job: 'Avis Google', rating: 5, text: 'Je recommande fortement Loyb et Maxence pour son professionnalisme. De la création web jusqu’au SEO c’est top top.' },
    { name: 'Sarah.M', job: 'Avis Google', rating: 5, text: 'Bonjour je vous recommande ce patron il est à l’écoute de ces clients on peut lui demander tous ce qu il propose creation de site n\'hésiter pas à lui faire confiance' },
    { name: 'Karine.M', job: 'Avis Google', rating: 5, text: 'Je recommande LOYB pour sa rapidité d’exécution et la qualité de son référencement, qui est parfait !' },
  ],
};

export const fmtPrice = (n) => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
