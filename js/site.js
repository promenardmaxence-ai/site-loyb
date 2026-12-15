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

  /* avis Google en direct : chargés depuis /avis.php quand le bloc approche de l'écran */
  var rv = d.querySelector('[data-google-reviews]');
  if (rv) {
    var el = function (tag, cls, txt) { var n = d.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
    var loadReviews = function () {
      fetch('/avis.php', { headers: { Accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (g) {
          if (!g || !g.reviews || !g.reviews.length) return; // on garde les avis écrits dans la page
          var list = rv.querySelector('.rv-list');
          list.textContent = '';
          list.className = 'grid rv-list ' + (g.reviews.length === 2 || g.reviews.length === 4 ? 'g2' : 'g3');
          g.reviews.forEach(function (r) {
            var fig = el('figure', 'card rv-card');
            var s = el('span', 'rv-stars', '★★★★★'.slice(0, r.rating) + '☆☆☆☆☆'.slice(0, 5 - r.rating));
            s.setAttribute('aria-label', r.rating + ' sur 5');
            fig.appendChild(s);
            fig.appendChild(el('blockquote', null, '« ' + r.text + ' »'));
            var cap = el('figcaption');
            var who = el(r.authorUrl ? 'a' : 'b', null, r.author);
            if (r.authorUrl) { who.href = r.authorUrl; who.target = '_blank'; who.rel = 'noopener nofollow'; }
            cap.appendChild(who);
            cap.appendChild(d.createElement('br'));
            cap.appendChild(el('span', 'small', 'Avis Google' + (r.when ? ' · ' + r.when : '')));
            fig.appendChild(cap);
            list.appendChild(fig);
          });
          var foot = rv.querySelector('.rv-foot');
          foot.textContent = '';
          if (g.rating && g.count) foot.appendChild(el('span', 'rv-score', String(g.rating).replace('.', ',') + '/5 · ' + g.count + ' avis Google'));
          var url = (foot.dataset.url) || g.url;
          if (url) {
            var a = el('a', 'link', 'Voir mes avis Google');
            a.href = url; a.target = '_blank'; a.rel = 'noopener';
            foot.appendChild(a);
          }
          rv.hidden = false;
        })
        .catch(function () {});
    };
    if ('IntersectionObserver' in window && !rv.hidden) {
      var rio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { rio.disconnect(); loadReviews(); } }, { rootMargin: '600px 0px' });
      rio.observe(rv);
    } else { loadReviews(); }
  }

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
