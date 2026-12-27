/* LOYB — en-tête qui se réduit, menu mobile, sous-menu, apparitions */
(function () {
  'use strict';
  var d = document, root = d.documentElement;

  /* en-tête : se réduit au défilement */
  var head = d.querySelector('.site-head');
  if (head) {
    var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* menu mobile */
  var burger = d.querySelector('.burger');
  var setOpen = function (open) {
    root.classList.toggle('nav-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    }
  };
  if (burger) {
    burger.addEventListener('click', function () { setOpen(!root.classList.contains('nav-open')); });
  }

  /* sous-menu Services (clic + clavier) */
  var subs = d.querySelectorAll('.has-sub');
  subs.forEach(function (li) {
    var btn = li.querySelector('.nav-sub-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('open');
      subs.forEach(function (o) { o.classList.remove('open'); o.querySelector('.nav-sub-btn').setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  subs.forEach(function (li) {
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) { li.classList.remove('open'); li.querySelector('.nav-sub-btn').setAttribute('aria-expanded', 'false'); }
    });
  });
  d.addEventListener('click', function (e) {
    subs.forEach(function (li) {
      if (!li.contains(e.target)) { li.classList.remove('open'); li.querySelector('.nav-sub-btn').setAttribute('aria-expanded', 'false'); }
    });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    subs.forEach(function (li) { li.classList.remove('open'); li.querySelector('.nav-sub-btn').setAttribute('aria-expanded', 'false'); });
    if (root.classList.contains('nav-open')) { setOpen(false); burger.focus(); }
  });
  d.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });

  /* formulaire de devis en étapes */
  var quiz = d.querySelector('[data-quiz]');
  if (quiz) {
    var steps = quiz.querySelectorAll('.quiz-step'), bar = quiz.querySelector('.quiz-bar span'), cur = 0;
    var show = function (i, focus) {
      cur = i;
      steps.forEach(function (st, k) { st.hidden = k !== i; });
      if (bar) bar.style.width = ((i + 1) / steps.length * 100) + '%';
      if (focus) { var f = steps[i].querySelector('input:checked, input:not([type=hidden])'); if (f) f.focus({ preventScroll: true }); }
    };
    quiz.classList.add('is-js');
    show(0);
    quiz.addEventListener('change', function (e) {
      if (e.target.type !== 'radio' || cur >= steps.length - 1) return;
      setTimeout(function () { show(cur + 1, true); }, 220);
    });
    quiz.querySelectorAll('.quiz-back').forEach(function (b) { b.addEventListener('click', function () { show(Math.max(0, cur - 1), true); }); });
    var c = quiz.querySelector('#contact');
    if (c) c.addEventListener('input', function () {
      var v = c.value.trim(), ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || v.replace(/\D/g, '').length >= 9;
      c.setCustomValidity(ok || !v ? '' : 'Indiquez un e-mail ou un numéro de téléphone valide.');
    });
    if (/[?&]erreur=1/.test(location.search)) { quiz.querySelector('.form-error').hidden = false; }
  }

  /* avis : « Lire la suite » déplie le texte (la bande reste en pause tant qu'un avis est ouvert) */
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rv-more');
    if (!b) return;
    var card = b.closest('.rv-card'), open = card.classList.toggle('open');
    b.textContent = open ? 'Réduire' : 'Lire la suite';
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    var track = b.closest('.rv-track');
    if (track) track.style.animationPlayState = track.querySelector('.rv-card.open') ? 'paused' : '';
  });

  /* mesure d'audience maison (mesure.php → loyb.fr/admin) : sans cookie, sans donnée personnelle */
  var mesure = function (type) {
    if (!navigator.sendBeacon || navigator.webdriver || location.protocol !== 'https:') return;
    var u = (location.search.match(/[?&]utm_source=([^&]*)/) || [])[1] || '';
    navigator.sendBeacon('/mesure.php', new URLSearchParams({ t: type, p: location.pathname, r: d.referrer, u: u }));
  };
  if (d.prerendering) d.addEventListener('prerenderingchange', function () { mesure('vue'); }, { once: true });
  else mesure('vue');
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (a) mesure(a.protocol === 'tel:' ? 'tel' : 'mail');
  });
  if (quiz) quiz.addEventListener('change', function () { mesure('form'); }, { once: true });

  /* apparitions au défilement */
  var els = d.querySelectorAll('.reveal');
  if (!els.length) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach(function (el) { io.observe(el); });
})();
