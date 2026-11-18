// A sample's page: the drawing with its numbers, the model you can turn, and the table of every check. Hover (or tap,
// or focus) a row or a number and the face that dimension was measured on lights on the model. View only.
import * as THREE from 'three';
import { loadModel, buildModel, faceMesh, makeRenderer, addLights, fitDistance, orbitCamera, orbitControls, preferStill } from './flipmesh.js';

const root = document.querySelector('[data-sample]');
if (root) start(root).catch((e) => { console.warn('[sample]', e); root.querySelector('.sp-view')?.classList.add('is-still'); });

async function start(root) {
  const base = root.dataset.sample;
  const check = await fetch(base + 'check.json').then((r) => r.json());
  const rows = [...document.querySelectorAll('.dims tbody tr')];
  const wrap = root.querySelector('.sheet-wrap');
  const view = root.querySelector('.sp-view');
  const canvas = view.querySelector('canvas');

  // the drawing's numbers, where the drawing reader found each dimension
  const pins = new Map();
  check.rows.forEach((r, i) => {
    if (!r.box) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pin' + (r.result === 'match' ? '' : ' nf');
    // an outline round the dimension's text on the drawing, with its number at the corner, so the value stays readable
    const pad = 0.003;
    b.style.left = `${(r.box[0] - pad) * 100}%`;
    b.style.top = `${(r.box[1] - pad) * 100}%`;
    b.style.width = `${(r.box[2] - r.box[0] + 2 * pad) * 100}%`;
    b.style.height = `${(r.box[3] - r.box[1] + 2 * pad) * 100}%`;
    b.innerHTML = `<span>${r.n}</span>`;
    b.setAttribute('aria-label', `${r.n}: ${r.what}`);
    b.dataset.i = String(i);
    wrap.appendChild(b);
    pins.set(i, b);
  });

  // the model
  let select = () => {};
  if (preferStill()) view.classList.add('is-still');
  else {
    view.classList.add('is-loading');
    const m = await loadModel(base + 'model.glb');
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    addLights(scene);
    const camera = new THREE.PerspectiveCamera(28, 1, 1, 20000);
    const model = buildModel(m, { color: 0x8c9099 });
    scene.add(model.group);
    const hot = new THREE.MeshBasicMaterial({ color: 0xf25a29, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
    let lit = null;
    const state = { az: -0.68, el: 0.38, zoom: 1, touched: false };
    let raf = 0;
    const draw = () => {
      raf = 0;
      orbitCamera(camera, new THREE.Vector3(), fitDistance(camera, model.radius * 1.9, model.radius * 1.9, 1.0) * state.zoom, state.az, state.el);
      renderer.render(scene, camera);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
      camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
      camera.updateProjectionMatrix();
      kick();
    };
    orbitControls(canvas, state, kick);
    new ResizeObserver(resize).observe(canvas);
    resize();
    view.classList.remove('is-loading');
    select = (faces) => {
      if (lit) { lit.parent.remove(lit); lit.geometry.dispose(); lit = null; }
      if (faces && faces.length) { lit = faceMesh(m, model, faces, hot); lit.renderOrder = 2; }
      kick();
    };
  }

  // rows, numbers and faces, kept in step
  let current = -1;
  const show = (i, from) => {
    if (i === current) return;
    current = i;
    rows.forEach((tr, k) => tr.classList.toggle('on', k === i));
    pins.forEach((p, k) => p.classList.toggle('on', k === i));
    select(i >= 0 ? check.rows[i].faces : null);
    if (from === 'pin' && rows[i]) {
      const box = rows[i].closest('.dims-wrap');
      const top = rows[i].offsetTop - box.clientHeight / 2;
      box.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };
  rows.forEach((tr, i) => {
    tr.addEventListener('mouseenter', () => show(i, 'row'));
    tr.addEventListener('focus', () => show(i, 'row'));
    tr.addEventListener('click', () => show(i, 'row'));
  });
  document.querySelector('.dims')?.addEventListener('mouseleave', () => show(-1));
  pins.forEach((p, i) => {
    p.addEventListener('mouseenter', () => show(i, 'pin'));
    p.addEventListener('focus', () => show(i, 'pin'));
    p.addEventListener('click', () => show(i, 'pin'));
  });
}
