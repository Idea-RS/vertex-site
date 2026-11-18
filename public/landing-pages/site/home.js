// The home page's own motion: the word-by-word highlight, count-ups, scrambling kickers, and the 3D scenes (loaded only
// when their section comes near). prefers-reduced-motion shows every end state at once.
import { reduceMotion } from './flipmesh.js';

const RM = reduceMotion();

/** each word of a .hl paragraph lights as the paragraph scrolls through the screen */
function highlight() {
  for (const el of document.querySelectorAll('.hl')) {
    const words = [];
    const wrap = (node, hot) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const part of n.textContent.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
            const s = document.createElement('span');
            s.className = hot ? 'w hot' : 'w';
            s.textContent = part;
            words.push(s);
            frag.appendChild(s);
          }
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n, hot || n.tagName === 'EM');
      }
    };
    wrap(el, false);
    if (RM) { words.forEach((w) => w.classList.add('lit')); continue; }
    let last = -1, queued = false;
    const frame = () => {
      queued = false;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.82 - r.top) / (r.height + vh * 0.32)));
      const n = Math.round(p * words.length);
      if (n === last) return;
      last = n;
      words.forEach((w, i) => w.classList.toggle('lit', i < n));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
    frame();
  }
}

/** numbers count up from zero the first time they are seen */
function countUps() {
  const els = [...document.querySelectorAll('[data-count]')];
  if (RM || !els.length) return;
  const run = (el) => {
    const to = Number(el.dataset.count), suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(to * e)}${suf}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = `0${suf}`;
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

/** mono section labels scramble into place once */
function scramble() {
  if (RM) return;
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#·';
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const el = e.target, text = el.textContent, t0 = performance.now(), dur = 650;
      el.style.minWidth = `${el.getBoundingClientRect().width}px`;
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur), done = Math.floor(t * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) out += i < done || text[i] === ' ' ? text[i] : CH[(Math.random() * CH.length) | 0];
        el.textContent = out;
        if (t < 1) requestAnimationFrame(tick); else { el.textContent = text; el.style.minWidth = ''; }
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 1 });
  document.querySelectorAll('.kick').forEach((el) => io.observe(el));
}

// the live site's gate (body.waitlist-mode) hides every section, so nothing here runs there
const gated = document.body.classList.contains('waitlist-mode');
if (!gated) {
  highlight();
  countUps();
  scramble();

  const morph = document.getElementById('morph');
  if (morph) import('./morph.js').then((m) => m.mountMorph(morph)).catch((e) => { console.warn('[morph]', e); morph.classList.add('is-still'); });
  const samples = document.getElementById('samples');
  if (samples) {
    import('./samples.js').then((m) => {
      m.mountCompare(samples);
      const v = samples.querySelector('.viewer');
      if (v) m.mountViewer(v);
      window.__samples = m;
    }).catch((e) => console.warn('[samples]', e));
  }
}
