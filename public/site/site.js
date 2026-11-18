/* Every page but home: the menu, the nav's status chip, the text reveals (ParticleScroll, as on home), the hairlines,
   the scrambling kickers, count-ups, and the analytics loader. prefers-reduced-motion shows every end state at once. */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the fold-out menu
  var menu = document.getElementById('menu'), burger = document.querySelector('#topnav .burger');
  function setMenu(open) {
    if (!menu) return;
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add('open'); }); }
    else { menu.classList.remove('open'); setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, RM ? 0 : 300); }
    document.body.classList.toggle('menu-open', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
    if (open) { var first = menu.querySelector('.menu-nav a'); if (first) first.focus({ preventScroll: true }); }
    else if (burger) burger.focus({ preventScroll: true });
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  if (menu) {
    menu.addEventListener('click', function (e) { if (e.target === menu || e.target.closest('.menu-close') || e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });
  }

  // the nav's status chip, as on home
  var txt = document.querySelector('#topnav .term .txt');
  if (txt && !RM) {
    var S = ['online', 'DWG → STEP', 'PDF → STEP', 'scan → STEP', 'measuring', 'online'], i = 0;
    setInterval(function () { i = (i + 1) % S.length; txt.textContent = S[i]; }, 2600);
  }

  // hairlines draw in; the column lines unroll once the content is reached
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
  document.querySelectorAll('[data-line]').forEach(function (el) { if (RM) el.classList.add('in'); else io.observe(el); });
  var vr = document.querySelector('.vrules');
  if (vr) vr.classList.add('in');

  // mono kickers scramble into place once
  if (!RM) {
    var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#·';
    var ko = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        ko.unobserve(e.target);
        var el = e.target, text = el.textContent, t0 = performance.now();
        el.style.minWidth = el.getBoundingClientRect().width + 'px';
        (function tick(now) {
          var t = Math.min(1, (now - t0) / 650), done = Math.floor(t * text.length), out = '';
          for (var k = 0; k < text.length; k++) out += k < done || text[k] === ' ' ? text[k] : CH[(Math.random() * CH.length) | 0];
          el.textContent = out;
          if (t < 1) requestAnimationFrame(tick); else { el.textContent = text; el.style.minWidth = ''; }
        })(t0);
      });
    }, { threshold: 1 });
    document.querySelectorAll('.kick').forEach(function (el) { ko.observe(el); });
  }

  // numbers count up the first time they are seen
  if (!RM) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        var el = e.target, to = Number(el.dataset.count), suf = el.dataset.suffix || '', t0 = performance.now();
        (function tick(now) {
          var t = Math.min(1, (now - t0) / 1400), v = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(to * v) + suf;
          if (t < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { co.observe(el); });
  }

  // the text reveal home uses: lines dissolve into grains below the fold and settle as they scroll up
  window.addEventListener('load', function () {
    if (window.ParticleScroll && !RM && document.querySelector('[data-ps]')) {
      window.__ps = window.ParticleScroll.mountParticleScroll('[data-ps]', { point: 0.68, band: 330, density: 2, size: 1.25, spread: 200, gravity: 0.35, drift: 0.9, swirl: 70, stagger: 0.55, fade: 0.42, settle: 0.7, hold: 1.15, smoothing: 0.26, tintA: [0.95, 0.35, 0.16], tintB: [1.0, 0.82, 0.2] });
    }
  });

  // analytics: anonymous page views and the main buttons (src/site-analytics.ts), on tryvertex.tech only
  if (/^(www\.)?tryvertex\.tech$/.test(location.hostname)) {
    import('/assets/site-analytics.js').catch(function () {});
  }
})();
