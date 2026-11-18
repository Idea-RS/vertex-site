// The samples strip: a drawing/model compare slider per sample, and one live viewer (drag to turn, no download).
import * as THREE from 'three';
import {
  loadModel, buildModel, makeRenderer, addLights, fitDistance, orbitCamera, orbitControls, preferStill, reduceMotion,
} from './flipmesh.js';

/** drag (or arrow keys) across a drawing to uncover the model FLIP built from it */
export function mountCompare(root) {
  for (const box of root.querySelectorAll('.cmp-box')) {
    const handle = box.querySelector('.cmp-handle');
    let x = 50, drag = false;
    const set = (v) => {
      x = Math.max(0, Math.min(100, v));
      box.style.setProperty('--x', `${x}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(x)));
    };
    const fromEvent = (e) => { const r = box.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    box.addEventListener('pointerdown', (e) => {
      drag = true;
      box.setPointerCapture(e.pointerId);
      box.classList.add('dragging');
      fromEvent(e);
    });
    box.addEventListener('pointermove', (e) => { if (drag) fromEvent(e); });
    const end = () => { drag = false; box.classList.remove('dragging'); };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    handle.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
      if (d === undefined) return;
      e.preventDefault();
      set(x + d);
    });
    set(50);
  }
}

const VIEW = { az: -0.68, el: 0.38 };

export function mountViewer(root) {
  const canvas = root.querySelector('canvas');
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const status = root.querySelector('.viewer-status');
  if (!canvas || preferStill()) { root.classList.add('is-still'); return; }
  let started = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) { started = true; io.disconnect(); start().catch((err) => { console.warn('[viewer]', err); root.classList.add('is-still'); }); }
  }, { rootMargin: '60% 0px' });
  io.observe(root);

  async function start() {
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    addLights(scene);
    const camera = new THREE.PerspectiveCamera(28, 1, 1, 20000);
    const state = { az: VIEW.az, el: VIEW.el, zoom: 1, touched: false };
    const built = new Map();
    let current = null, live = false, raf = 0, W = 1, H = 1;

    const draw = () => {
      if (!current) return;
      const d = fitDistance(camera, current.radius * 1.8, current.radius * 1.8, 1.0) * state.zoom;
      orbitCamera(camera, new THREE.Vector3(), d, state.az, state.el);
      renderer.render(scene, camera);
    };
    const spin = !reduceMotion();
    const loop = () => {
      raf = 0;
      if (!live || document.hidden) return;
      if (spin && !state.touched) { state.az += 0.0035; raf = requestAnimationFrame(loop); }
      draw();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      kick();
    };
    orbitControls(canvas, state, kick);
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) kick(); }, { threshold: 0.05 }).observe(root);
    document.addEventListener('visibilitychange', kick);

    async function show(tab) {
      tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      const url = tab.dataset.model;
      root.classList.add('is-loading');
      if (status) status.textContent = 'Loading the model';
      if (!built.has(url)) {
        const m = await loadModel(url);
        const mdl = buildModel(m, { color: 0x8c9099 });
        built.set(url, mdl);
      }
      if (current) scene.remove(current.group);
      current = built.get(url);
      scene.add(current.group);
      state.az = VIEW.az; state.el = VIEW.el; state.zoom = 1;
      root.classList.remove('is-loading');
      if (status) status.textContent = `${tab.textContent.trim()} model, shown`;
      kick();
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus();
        show(n);
      });
    });
    resize();
    await show(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  }
}

/** a still picture of a model at the viewer's default angle, as a data URL (used once to make the compare images) */
export async function still(url, w, h, { az = VIEW.az, el = VIEW.el, margin = 1.0 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  const scene = new THREE.Scene();
  addLights(scene);
  const camera = new THREE.PerspectiveCamera(28, w / h, 1, 20000);
  const mdl = buildModel(await loadModel(url), { color: 0x8c9099 });
  scene.add(mdl.group);
  orbitCamera(camera, new THREE.Vector3(), fitDistance(camera, mdl.radius * 2, mdl.radius * 2, margin), az, el);
  renderer.render(scene, camera);
  const out = canvas.toDataURL('image/png');
  renderer.dispose();
  return out;
}
