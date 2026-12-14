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
