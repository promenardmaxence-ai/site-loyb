import { SITE } from '../site.mjs';
import { ICON, VITRINE, SEO, pic, SERVICES, todo } from '../layout.mjs';

const a = SITE.address;
// Formulaire en étapes : questions à choix, contact demandé à la fin
const QUIZ = [
  ['besoin', 'De quoi avez-vous besoin ?', ['Un site vitrine', 'Une boutique en ligne', 'Refaire mon site actuel', 'Être mieux trouvé sur Google', 'Gérer mes réseaux sociaux', 'Une formation', 'Autre chose']],
  ['activite', 'Quelle est votre activité ?', ['Artisan ou commerçant', 'Bâtiment (BTP)', 'Restaurant, bar', 'Coiffure, beauté', 'Thérapeute, bien-être', 'Créateur, artisan d’art', 'Profession libérale, services', 'Autre']],
  ['delai', 'Quand aimeriez-vous démarrer ?', ['Dès que possible', 'Dans 1 à 3 mois', 'Dans plus de 3 mois', 'Je me renseigne']],
];
const TOTAL = QUIZ.length + 1;
const stepHead = (i) => `<p class="quiz-count">Étape ${i} sur ${TOTAL}</p>`;
const quizForm = () => `<form class="form quiz reveal" id="devis" action="/contact.php" method="post" data-quiz>
      <p class="form-error" hidden>L’envoi n’a pas abouti. Réessayez ou appelez-moi au <a href="tel:${SITE.phoneIntl}">${SITE.phone}</a>.</p>
      <div class="hp" aria-hidden="true"><label for="site_web">Ne pas remplir</label><input type="text" id="site_web" name="site_web" tabindex="-1" autocomplete="off"></div>
      <div class="quiz-top"><h2>Votre devis gratuit en 30 secondes</h2><div class="quiz-bar" aria-hidden="true"><span></span></div></div>
${QUIZ.map(([name, q, opts], i) => `      <fieldset class="quiz-step">${stepHead(i + 1)}<legend>${q}</legend>
        <div class="choices">${opts.map((o, j) => `<label class="choice"><input type="radio" name="${name}" value="${o}"${j === 0 ? ' required' : ''}><span>${o}</span></label>`).join('')}</div>
        ${i ? '<button type="button" class="quiz-back">← Retour</button>' : ''}
      </fieldset>`).join('\n')}
      <fieldset class="quiz-step">${stepHead(TOTAL)}<legend>Où puis-je vous répondre ?</legend>
        <div class="field"><label for="contact">E-mail ou téléphone</label><input type="text" id="contact" name="contact" autocomplete="email" required></div>
        <button class="btn btn-primary" type="submit">Recevoir mon devis gratuit ${ICON.arrow}</button>
        <button type="button" class="quiz-back">← Retour</button>
        <p class="small">Réponse sous 24 heures ouvrées. Vos données servent uniquement à vous répondre : voir la <a href="/politique-confidentialite.html" style="color:var(--blue)">politique de confidentialité</a>.</p>
      </fieldset>
    </form>`;
const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;

export default [
// =====================================================================
{
  path: '/a-propos.html',
  title: 'À propos — Maxence Ménard, créateur de sites à Rouen | Loyb',
  description: 'Derrière Loyb : Maxence Ménard, créateur de sites internet et référenceur à Rouen. Un seul interlocuteur, une méthode en quatre étapes.',
  crumbs: [['À propos']],
  hero: {
    eyebrow: 'À propos',
    h1: 'Un interlocuteur, pas un <em>service client</em>',
    lede: 'Loyb, c’est une seule personne : Maxence Ménard. Vous parlez à celui qui conçoit, qui code et qui référence votre site.',
    meta: '<span><b>5 ans</b> d’expérience</span><span><b>+40</b> projets livrés</span><span><b>2022</b> création du studio</span><span><b>Rouen</b>, Seine-Maritime</span>',
  },
  schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', url: SITE.url + '/a-propos.html', mainEntity: { '@type': 'Person', '@id': SITE.url + '/#maxence', name: SITE.owner, jobTitle: 'Créateur de sites internet et référenceur', worksFor: { '@type': 'Organization', '@id': SITE.url + '/#loyb', name: 'Loyb' }, image: SITE.url + '/img/w/maxence-900.webp', address: { '@type': 'PostalAddress', addressLocality: a.city, addressCountry: 'FR' } } }],
  body: `
<section>
  <div class="wrap split">
    <figure class="reveal" style="margin:0;border-radius:var(--r-l);overflow:hidden;max-width:520px">${pic('maxence', 'Maxence Ménard, fondateur de Loyb, à Rouen', { sizes: '(min-width: 960px) 520px, 92vw' })}</figure>
    <div class="prose">
      <h2>Le parcours</h2>
      <p>J'ai lancé Loyb en 2022 pour créer des sites internet pour des indépendants et des petites structures de la région rouennaise. Depuis, plus de quarante projets — cabinets de bien-être, conciergerie, enseigniste, créatrice de bijoux — avec la même exigence : un site n'est pas un objet de décoration, c'est un outil qui doit ramener des clients.</p>
      <p>C'est pour ça que je ne sépare jamais le design du référencement. Un beau site que personne ne trouve ne sert à rien ; un site bien référencé qui n'inspire pas confiance ne convertit pas. Les deux se construisent ensemble, dès la première maquette.</p>
      <p>Je forme aussi : écoles de communication, chefs d'entreprise et équipes (voir la <a href="/formateur-creation-site-web-rouen.html">formation à la création de site web</a>). Transmettre oblige à clarifier sa méthode, et ça rend meilleur sur les projets.</p>
      ${todo('Cohérence des chiffres', 'Le site indique « 5 ans d’expérience » et « studio créé en 2022 ». À confirmer (expérience antérieure à Loyb ?) pour que les deux informations ne paraissent pas contradictoires.')}
    </div>
  </div>
</section>
<section class="white">
  <div class="wrap">
    <div class="split wide-right" style="align-items:start">
      <div class="sec-head" style="margin:0"><span class="eyebrow">La méthode</span><h2>Quatre étapes, aucune <em>surprise</em></h2><p class="lede">Des livrables à chaque étape, et une facture qui correspond au devis.</p></div>
      <ol class="steps">
        <li class="reveal"><h3>Découverte</h3><p>Un appel de vingt minutes, gratuit. Vos objectifs, votre clientèle, vos concurrents, vos contraintes. Vous repartez avec un avis honnête sur la pertinence du projet.</p></li>
        <li class="reveal"><h3>Conception</h3><p>Arborescence, maquettes et choix éditoriaux. Rien n’est développé tant que vous n’avez pas validé ce que vous allez recevoir.</p></li>
        <li class="reveal"><h3>Développement</h3><p>Intégration et référencement menés ensemble : structure des pages, balises, vitesse, version mobile, données structurées.</p></li>
        <li class="reveal"><h3>Lancement</h3><p>Mise en ligne, tests, déclaration à Google, prise en main. Trente jours de garantie, puis un suivi si vous le souhaitez.</p></li>
      </ol>
    </div>
  </div>
</section>
<section>
  <div class="wrap prose">
    <h2>Loyb en <em>bref</em></h2>
    <table>
      <tbody>
        <tr><th scope="row">Qui</th><td>Loyb, entreprise individuelle de ${SITE.owner}, créateur de sites internet et référenceur indépendant (SIRET ${SITE.siret})</td></tr>
        <tr><th scope="row">Où</th><td>Rouen et la métropole rouennaise (Seine-Maritime, Normandie) ; projets à distance partout en France</td></tr>
        <tr><th scope="row">Services</th><td><a href="/creation-site-internet-rouen.html">sites vitrines</a>, <a href="/creation-site-e-commerce-rouen.html">boutiques en ligne</a>, <a href="/refonte-site-internet-rouen.html">refonte</a>, <a href="/referencement-naturel-rouen.html">référencement naturel</a> (SEO local, fiche Google), <a href="/community-manager-rouen.html">community management</a>, <a href="/formateur-creation-site-web-rouen.html">formation</a></td></tr>
        <tr><th scope="row">Tarifs</th><td>site vitrine sur mesure dès ${VITRINE} ; référencement naturel dès ${SEO} par mois ; devis gratuit sous 24 h</td></tr>
        <tr><th scope="row">Réalisations</th><td><a href="/realisations/les-lupalines.html">Les Lupalines</a> (boutique en ligne de bijoux), L’éclat de soi (cabinet de bien-être à Montville), Greg Install (enseignes) : voir les <a href="/realisations.html">réalisations</a></td></tr>
        <tr><th scope="row">Avis</th><td>${SITE.reviewsSummary.rating}/5 sur Google (${SITE.reviewsSummary.count} avis)</td></tr>
        <tr><th scope="row">Contact</th><td><a href="tel:${SITE.phoneIntl}">${SITE.phone}</a> · <a href="/contact.html">formulaire de contact</a></td></tr>
      </tbody>
    </table>
  </div>
</section>`,
  faq: [
    ['Qui est derrière Loyb ?', `${SITE.owner}, créateur de sites internet et référenceur indépendant à Rouen. Il conçoit, développe et référence lui-même chaque site : vous avez un seul interlocuteur du premier appel à la mise en ligne.`],
    ['Où intervient Loyb ?', 'À Rouen et dans toute la métropole (Mont-Saint-Aignan, Bois-Guillaume, Sotteville-lès-Rouen, Saint-Étienne-du-Rouvray, Oissel, Elbeuf, Montville, Canteleu, Maromme…), au Havre et ailleurs en Normandie, et à distance partout en France.'],
    ['Combien coûte un site internet avec Loyb ?', `Un site vitrine sur mesure démarre à ${VITRINE}, bases du référencement comprises. L’accompagnement en référencement naturel démarre à ${SEO} par mois. Le devis est gratuit et envoyé sous 24 h.`],
    ['Loyb est-il une agence web ?', 'Non : c’est un indépendant. Vous bénéficiez des mêmes compétences qu’en agence (design, développement, référencement), sans intermédiaire et avec des tarifs adaptés aux petites entreprises.'],
  ],
  seeAlso: [['/realisations.html', 'Voir les réalisations', 'Portfolio'], ['/creation-site-internet-rouen.html', 'Création de site internet', 'Service'], ['/formateur-creation-site-web-rouen.html', 'Formation création de site web', 'Service']],
},
// =====================================================================
{
  path: '/contact.html',
  title: 'Contact — Devis gratuit sous 24 h | Loyb, Rouen',
  description: `Contactez Loyb à Rouen pour votre site internet ou votre référencement : ${SITE.phone}, devis gratuit sous 24 h, premier échange sans engagement.`,
  crumbs: [['Contact']],
  hero: { eyebrow: 'Contact', h1: 'Parlons de votre <em>projet</em>', lede: 'Un échange de vingt minutes suffit pour savoir si le projet tient debout, ce qu’il coûte et combien de temps il demande. C’est gratuit et sans engagement.', ctas: false },
  schema: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: SITE.url + '/contact.html', mainEntity: { '@type': 'ProfessionalService', '@id': SITE.url + '/#loyb', name: 'Loyb', telephone: SITE.phoneIntl, email: SITE.email, address: { '@type': 'PostalAddress', postalCode: a.postalCode, addressLocality: a.city, addressCountry: 'FR' } } }],
  body: `
<section>
  <div class="wrap contact-grid">
    <div>
      <div class="contact-list">
        <a href="tel:${SITE.phoneIntl}"><small>Téléphone</small><b>${SITE.phone}</b><span class="small">Du lundi au vendredi</span></a>
        <a href="mailto:${SITE.email}"><small>E-mail</small><b style="font-size:clamp(20px,2.4vw,28px);word-break:break-all">${SITE.email}</b><span class="small">Réponse sous 24 heures ouvrées</span></a>
        <div><small>Basé à</small><b>${a.city}</b><span class="small">Seine-Maritime, Normandie</span></div>
      </div>
      <p class="small" style="margin-top:24px">J’interviens à Rouen, Elbeuf, Sotteville-lès-Rouen, Mont-Saint-Aignan, Montville, Oissel, <a href="/creation-site-internet-le-havre.html">Le Havre</a>, et à distance partout en France. Toutes les communes : <a href="/zones-intervention.html">zones d’intervention</a>.</p>
    </div>
    ${quizForm()}
  </div>
</section>`,
  faq: [
    ['Quel est votre délai de réalisation ?', 'Un site vitrine est livré en 2 à 4 semaines à partir du moment où les textes et les photos sont disponibles. Une boutique en ligne demande en général 6 à 10 semaines.'],
    ['Quels sont vos tarifs ?', `Un site vitrine démarre à ${VITRINE}, design sur mesure et fondations du référencement comprises. Le référencement naturel démarre à ${SEO}/mois avec un engagement de 3 mois. Le devis détaillé est gratuit.`],
    ['Proposez-vous un suivi après la mise en ligne ?', 'Oui. Chaque projet inclut 30 jours de garantie, puis une maintenance ou un suivi SEO si vous le souhaitez, sans obligation.'],
    ['Intervenez-vous uniquement à Rouen ?', `Je suis basé à Rouen et j’interviens dans toute la Seine-Maritime et la Normandie, et à distance au-delà.`],
  ],
  faqTitle: 'Ce qu’on me demande le plus <em>souvent</em>',
  cta: false,
},
// =====================================================================
{
  path: '/merci.html',
  title: 'Demande envoyée | Loyb',
  description: 'Votre demande de devis a bien été envoyée à Loyb. Je vous réponds sous 24 heures ouvrées.',
  noindex: true,
  crumbs: [['Demande envoyée']],
  hero: { eyebrow: 'Merci', h1: 'Votre demande est bien <em>partie</em>', lede: `Je vous réponds sous 24 heures ouvrées. Si c’est urgent, appelez-moi au ${SITE.phone}.`, ctas: false },
  body: `<section><div class="wrap"><div class="row"><a class="btn btn-primary" href="/">Retour à l’accueil ${ICON.arrow}</a><a class="btn btn-ghost" href="/realisations.html">Voir les réalisations</a></div></div></section>`,
  cta: false,
},
// =====================================================================
{
  path: '/mentions-legales.html',
  title: 'Mentions légales | Loyb',
  description: 'Mentions légales du site loyb.fr : éditeur, directeur de la publication, entreprise, hébergeur et propriété intellectuelle.',
  crumbs: [['Mentions légales']],
  hero: { h1: 'Mentions légales', lede: 'Dernière mise à jour : 18 décembre 2026', ctas: false },
  body: `<section><div class="wrap prose">
<h2>1. Éditeur du site</h2>
<p>Le site loyb.fr est édité par ${SITE.owner}, entrepreneur individuel (EI), sous le nom commercial Loyb.</p>
<ul><li>Adresse : ${SITE.legalAddress.street}, ${SITE.legalAddress.postalCode} ${SITE.legalAddress.city}, France</li><li>E-mail : ${mail}</li><li>Téléphone : ${SITE.phone}</li></ul>
<h2>2. Directeur de la publication</h2>
<p>${SITE.owner}, responsable de la publication et de la gestion technique du site.</p>
<h2>3. Entreprise</h2>
<ul><li>Exploitant : ${SITE.owner}, entrepreneur individuel (EI)</li><li>Nom commercial : Loyb</li><li>SIRET : ${SITE.siret}</li><li>Code APE : ${SITE.ape}</li><li>Adresse : ${SITE.legalAddress.street}, ${SITE.legalAddress.postalCode} ${SITE.legalAddress.city}, France</li></ul>
<h2>4. Hébergeur</h2>
<ul><li>Hostinger International Ltd.</li><li>61 Lordou Vironos Street, 6023 Larnaca, Chypre</li><li>Site web : <a href="https://www.hostinger.fr" target="_blank" rel="noopener">www.hostinger.fr</a></li></ul>
<h2>5. Propriété intellectuelle</h2>
<p>L’ensemble des éléments présents sur le site loyb.fr (textes, images, logos, graphismes, structure, code) est la propriété exclusive de Loyb, sauf mention contraire. Les captures d’écran des sites clients présentés dans les réalisations restent la propriété de leurs titulaires respectifs.</p>
<p>Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, est interdite sans autorisation écrite préalable.</p>
<h2>6. Responsabilité</h2>
<p>Loyb met tout en œuvre pour fournir des informations fiables et à jour. Des erreurs ou omissions peuvent toutefois survenir : l’utilisateur est invité à signaler toute inexactitude à l’adresse e-mail indiquée ci-dessus. Loyb ne saurait être tenu responsable des dommages directs ou indirects liés à l’utilisation du site.</p>
<h2>7. Liens externes</h2>
<p>Le site peut contenir des liens vers des sites tiers. Loyb n’est pas responsable de leur contenu, de leurs politiques de confidentialité ou de leurs pratiques.</p>
<h2>8. Droit applicable</h2>
<p>Les présentes mentions légales sont soumises au droit français. En cas de litige, compétence est attribuée aux tribunaux français.</p>
<h2>9. Contact</h2>
<p>Pour toute question relative au site ou à ses services : ${mail}</p>
</div></section>`,
  cta: false,
},
// =====================================================================
{
  path: '/politique-confidentialite.html',
  title: 'Politique de confidentialité | Loyb',
  description: 'Politique de confidentialité de loyb.fr : données collectées, finalités, durée de conservation, cookies et droits des utilisateurs (RGPD).',
  crumbs: [['Politique de confidentialité']],
  hero: { h1: 'Politique de confidentialité', lede: 'Dernière mise à jour : 27 décembre 2026', ctas: false },
  body: `<section><div class="wrap prose">
<p>Chez Loyb, nous attachons une grande importance à la protection de vos données personnelles. Cette politique vous informe, en toute transparence, sur la manière dont vos informations sont collectées, utilisées et protégées lors de votre visite sur loyb.fr.</p>
<h2>1. Responsable du traitement</h2>
<p>Le responsable du traitement est ${SITE.owner}, éditeur et directeur de la publication du site loyb.fr.</p>
<ul><li>Adresse : ${SITE.legalAddress.street}, ${SITE.legalAddress.postalCode} ${SITE.legalAddress.city}, France</li><li>Contact : ${mail}</li><li>Téléphone : ${SITE.phone}</li></ul>
<p>Loyb est l’entreprise individuelle de ${SITE.owner} (SIRET ${SITE.siret}).</p>
<h2>2. Données collectées</h2>
<ul><li>Via le formulaire de contact : nom, entreprise, e-mail, téléphone, message.</li><li>Via la navigation : adresse IP, type de navigateur, pages consultées, durée de la visite (mesure d’audience via Google Analytics).</li><li>Mesure d’audience interne, sans cookie : page consultée, site de provenance, type d’appareil, clics sur le téléphone ou l’e-mail et envoi du formulaire. L’adresse IP n’est pas enregistrée ; elle sert à calculer un identifiant anonyme renouvelé chaque jour.</li></ul>
<h2>3. Finalités du traitement</h2>
<ul><li>Répondre à vos demandes de devis ou d’informations.</li><li>Améliorer la qualité du site et de nos services.</li><li>Réaliser des statistiques de fréquentation.</li></ul>
<p>Aucune donnée n’est revendue ni transmise à des tiers à des fins commerciales.</p>
<h2>4. Base légale</h2>
<p>Le traitement repose sur votre consentement (formulaire de contact, cookies) et sur l’intérêt légitime de Loyb à assurer le bon fonctionnement et l’amélioration de son site.</p>
<h2>5. Durée de conservation</h2>
<ul><li>Données de contact : 3 ans après le dernier échange.</li><li>Données de navigation (Google Analytics) : 14 mois maximum.</li><li>Mesure d’audience interne : 13 mois.</li><li>Données contractuelles (clients) : 10 ans (obligation légale comptable).</li></ul>
<h2>6. Cookies</h2>
<p>Le site utilise des cookies de mesure d’audience (Google Analytics, cookies tiers). Vous pouvez les désactiver à tout moment dans les paramètres de votre navigateur.</p>
<p>La page d’accueil affiche quelques publications de la page Facebook de Loyb grâce aux modules officiels de Meta. Ces modules sont chargés depuis les serveurs de Meta lorsque vous faites défiler la page jusqu’à eux, et Meta peut alors déposer ses propres cookies, régis par sa <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener">politique de confidentialité</a>.</p>
${todo('Bandeau cookies', 'Les cookies Google Analytics nécessitent un consentement préalable selon les recommandations de la CNIL. Prévoir un bandeau de consentement, ou une configuration d’Analytics exemptée de consentement.')}
<h2>7. Vos droits (RGPD)</h2>
<p>Conformément au Règlement général sur la protection des données et à la loi Informatique et Libertés, vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité.</p>
<p>Pour les exercer : ${mail}. Vous pouvez également introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">www.cnil.fr</a>).</p>
<h2>8. Sécurité des données</h2>
<p>Nous mettons en œuvre les mesures techniques et organisationnelles nécessaires pour protéger vos données contre toute perte, altération ou accès non autorisé. Le site est hébergé par Hostinger.</p>
<h2>9. Modifications</h2>
<p>Cette politique peut être modifiée pour rester conforme aux évolutions légales et techniques. La version en vigueur est celle publiée sur cette page.</p>
<h2>10. Contact</h2>
<p>Pour toute question relative à cette politique ou à vos données : ${mail}</p>
</div></section>`,
  cta: false,
},
// =====================================================================
{
  path: '/404.html',
  title: 'Page introuvable | Loyb',
  description: 'Cette page n’existe pas ou a été déplacée. Retrouvez les services, les réalisations et le blog de Loyb, créateur de sites internet à Rouen.',
  noindex: true,
  og: 'index',
  heroHtml: `<header class="hero dark e404">
  <div class="wrap">
    <div class="code" aria-hidden="true">404</div>
    <h1 style="font-size:clamp(40px,6vw,76px);max-width:16ch">Cette page s’est <em>égarée</em>.</h1>
    <p class="lede">Elle n’existe pas ou a changé d’adresse. Voici de quoi retrouver votre chemin.</p>
    <div class="row"><a class="btn btn-primary" href="/">Retour à l’accueil ${ICON.arrow}</a><a class="btn btn-ghost" href="/realisations.html">Voir les réalisations</a></div>
    <ul class="grid g3" style="list-style:none;margin-top:56px">
      ${SERVICES.map((s) => `<li><a class="card" href="${s.href}" style="padding:22px 24px"><span class="ico">${ICON[s.icon]}</span><h2 style="font-family:var(--sans);font-size:18px;font-weight:600">${s.label}</h2><p>${s.short}</p></a></li>`).join('')}
    </ul>
  </div>
</header>`,
  cta: false,
},
];
