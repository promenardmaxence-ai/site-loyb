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

  areaServed: ['Rouen', 'Elbeuf', 'Sotteville-lès-Rouen', 'Mont-Saint-Aignan', 'Le Havre', 'Caen'],
};

export const fmtPrice = (n) => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
