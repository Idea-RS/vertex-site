// The home page's centrepiece: pinned on scroll, the four-stroke engine's drawing draws itself line by line, extrudes into
// the model FLIP built from it, and the numbered dimensions appear one by one, each lighting the face it was measured on.
// Everything shown comes from the published sample: the drawing, the model, and the check (dims.json).
import * as THREE from 'three';
import {
  loadModel, buildModel, faceMesh, faceAnchor, makeRenderer, addLights, fitDistance, orbitCamera, preferStill,
} from './flipmesh.js';

const ORANGE = 0xf25a29;
const INK = 0xe9e7e2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// scroll timeline (0..1 over the pinned track)
const T = { drawA: 0.02, drawB: 0.31, lieA: 0.33, lieB: 0.43, extA: 0.43, extB: 0.62, blnA: 0.64, blnStep: 0.046, verdict: 0.93 };
const AZ_ISO = -0.68, EL_ISO = 0.38;

/** the drawing as a texture: R = ink, G = when each inked pixel is drawn (0..1), from a walk along every connected line */
async function drawingTexture(url, W = 2048) {
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  await img.decode();
  const H = Math.round((img.naturalHeight * W) / img.naturalWidth);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  cx.drawImage(img, 0, 0, W, H);
  const px = cx.getImageData(0, 0, W, H).data;
  const N = W * H;
  const ink = new Uint8Array(N), mask = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const l = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2];
    const v = Math.max(0, Math.min(1, (238 - l) / 170));
    ink[i] = Math.round(v * 255);
    if (v > 0.3) mask[i] = 1;
  }
  // connected lines, each walked breadth-first from its first pixel: depth = how far along the line a pixel is
  const comp = new Int32Array(N).fill(-1), depth = new Int32Array(N), queue = new Int32Array(N);
  const comps = [];
  for (let s = 0; s < N; s++) {
    if (!mask[s] || comp[s] >= 0) continue;
    const id = comps.length;
    let h = 0, t = 0, maxD = 0;
    queue[t++] = s; comp[s] = id;
    while (h < t) {
      const p = queue[h++], x = p % W, y = (p - x) / W, d = depth[p] + 1;
      for (let dy = -1; dy <= 1; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= H) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          if ((!dx && !dy) || nx < 0 || nx >= W) continue;
          const q = ny * W + nx;
          if (mask[q] && comp[q] < 0) { comp[q] = id; depth[q] = d; if (d > maxD) maxD = d; queue[t++] = q; }
        }
      }
    }
    comps.push({ id, size: t, maxD: Math.max(1, maxD), x: s % W, y: (s / W) | 0, start: 0, dur: 0 });
  }
  // the long lines (frame, views) first, longest first and slowest; then the short marks (text, arrows) sweeping left to right
  const big = comps.filter((c) => c.size >= 1200).sort((a, b) => b.size - a.size);
  const small = comps.filter((c) => c.size < 1200).sort((a, b) => (a.x + a.y * 0.25) - (b.x + b.y * 0.25));
  const bigD = Math.max(1, ...big.map((c) => c.maxD));
  big.forEach((c, i) => { c.start = 0.42 * (i / Math.max(1, big.length)); c.dur = 0.16 + 0.4 * Math.sqrt(c.maxD / bigD); });
  small.forEach((c, i) => { c.start = 0.3 + 0.6 * (i / Math.max(1, small.length)); c.dur = 0.05; });
  const ord = new Uint8Array(N).fill(255);
  const seen = new Uint8Array(N);
  let t = 0;
  for (let i = 0; i < N; i++) {
    if (!mask[i]) continue;
    const c = comps[comp[i]];
    ord[i] = Math.round(255 * Math.min(1, c.start + (c.dur * depth[i]) / c.maxD));
    seen[i] = 1; queue[t++] = i;
  }
  // carry each line's time a few pixels into its soft edge, so filtering never mixes a line with "never"
  let h = 0;
  for (let ring = 0; ring < 5; ring++) {
    const end = t;
    while (h < end) {
      const p = queue[h++], x = p % W;
      const ns = [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W];
      for (const q of ns) if (q >= 0 && q < N && !seen[q]) { seen[q] = 1; ord[q] = ord[p]; queue[t++] = q; }
    }
  }
  const data = new Uint8Array(N * 4);
  for (let i = 0; i < N; i++) { data[i * 4] = ink[i]; data[i * 4 + 1] = ord[i]; data[i * 4 + 3] = 255; }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return { tex, aspect: W / H };
}

function sheetMaterial(tex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: tex }, uP: { value: 0 }, uA: { value: 1 },
      uInk: { value: new THREE.Color(INK) }, uHot: { value: new THREE.Color(ORANGE) },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D map; uniform float uP; uniform float uA; uniform vec3 uInk; uniform vec3 uHot; varying vec2 vUv;
      void main(){
        vec4 t = texture2D(map, vec2(vUv.x, 1.0 - vUv.y));
        float on = smoothstep(t.g, t.g + 0.012, uP);
        float hot = (1.0 - smoothstep(0.0, 0.06, uP - t.g)) * on;
        float a = t.r * on * uA;
        if (a < 0.004) discard;
        gl_FragColor = vec4(mix(uInk, uHot, hot * 0.95), a);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  });
}

export function mountMorph(root) {
  const track = root.querySelector('.morph-track');
  const stage = root.querySelector('.morph-stage');
  const view = root.querySelector('.morph-view');
  const canvas = root.querySelector('.morph-gl');
  const svg = root.querySelector('.morph-leads');
  const blnHost = root.querySelector('.morph-balloons');
  const steps = [...root.querySelectorAll('.morph-steps li')];
  const ticks = [...root.querySelectorAll('.morph-rail i')];
  const still = () => { root.classList.add('is-still'); root.classList.remove('is-loading'); };
  if (!track || !canvas || preferStill()) { still(); return; }

  let started = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) { started = true; io.disconnect(); start().catch((err) => { console.warn('[morph]', err); still(); }); }
  }, { rootMargin: '150% 0px' });
  io.observe(root);

  async function start() {
    root.classList.add('is-loading');
    const base = root.dataset.sample || '/samples/engine/';
    const [dims, m, drawing] = await Promise.all([
      fetch(base + 'dims.json').then((r) => r.json()),
      loadModel(base + 'model.glb'),
      drawingTexture(base + 'sheet.webp'),
    ]);
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    addLights(scene);
    const camera = new THREE.PerspectiveCamera(24, 1, 1, 20000);

    // the drawing, a sheet 1000 wide; it lies down under the model as the model is built
    const SW = 1000, SH = SW / drawing.aspect;
    const sheetMat = sheetMaterial(drawing.tex);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), sheetMat);
    sheet.renderOrder = -1;
    const sheetPivot = new THREE.Group();
    sheetPivot.add(sheet);
    scene.add(sheetPivot);

    const model = buildModel(m, { color: 0x8c9099 });
    scene.add(model.group);
    model.lines.material.color.set(INK);
    const floorY = -model.size.y / 2 - 4;

    // the six balloons: their faces, a point on each facing the final view, and their DOM
    const isoDir = new THREE.Vector3(Math.sin(AZ_ISO) * Math.cos(EL_ISO), Math.sin(EL_ISO), Math.cos(AZ_ISO) * Math.cos(EL_ISO));
    const toViewerModel = new THREE.Vector3(isoDir.x, -isoDir.z, isoDir.y); // Y-up world -> the model's Z-up frame
    const balloons = dims.balloons.map((b, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: ORANGE, transparent: true, opacity: 0, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide,
      });
      const mesh = faceMesh(m, model, b.faces, mat);
      mesh.renderOrder = 2;
      const anchor = faceAnchor(m, b.faces, toViewerModel);
      const el = document.createElement('div');
      el.className = 'bln';
      el.innerHTML = `<span class="no">${b.n}</span><span class="lab"><b></b><i></i><em></em></span>`;
      el.querySelector('b').textContent = b.written;
      el.querySelector('i').textContent = b.label.replace(b.written, '').replace(/\s*\(\d+\)\s*$/, '').replace('centres', 'centers').trim();
      el.querySelector('em').textContent = `measured ${b.measured} ✓`;
      blnHost.appendChild(el);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      svg.appendChild(line);
      return { b, i, mat, mesh, anchor, el, line, lab: el.querySelector('.lab') };
    });

    let W = 1, H = 1, distSheet = 1, distModel = 1, portrait = false, panX = 0;
    function resize() {
      const r = view.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      // on a tall screen the sheet fills the height and the view pans across it while it draws
      portrait = camera.aspect < 0.9;
      distSheet = portrait ? fitDistance(camera, SH * camera.aspect, SH, 1.02) : fitDistance(camera, SW, SH, 1.04);
      panX = portrait ? Math.max(0, SW / 2 - (SH * camera.aspect * 1.02) / 2) : 0;
      distModel = fitDistance(camera, model.radius * 1.55, model.radius * 1.55, 1.0);
      lastP = -1; // setSize cleared the canvas: draw again even if the scroll did not move
      queue();
    }

    const target = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const lineDark = new THREE.Color(0x111114), lineLight = new THREE.Color(INK);
    let lastP = -1;

    function progress() {
      const r = track.getBoundingClientRect(), vh = innerHeight, lead = vh * 0.35;
      return clamp01((lead - r.top) / Math.max(1, r.height - vh + lead));
    }

    function render() {
      const p = progress();
      if (Math.abs(p - lastP) < 1e-5 && lastP >= 0) return;
      lastP = p;
      // 1. the drawing draws itself
      sheetMat.uniforms.uP.value = lerp(0, 1.03, seg(p, T.drawA, T.drawB));
      // 2. it lies down; the model appears as flat lines over it
      const t1 = ease(seg(p, T.lieA, T.lieB));
      sheetPivot.rotation.x = -Math.PI / 2 * t1;
      sheetPivot.position.y = lerp(0, floorY, t1);
      sheetMat.uniforms.uA.value = lerp(1, 0.22, t1);
      // 3. it extrudes into the solid while the view turns to an isometric one
      const t2 = ease(seg(p, T.extA, T.extB));
      model.group.visible = t1 > 0.001;
      model.group.scale.set(1, 1, lerp(0.012, 1, t2));
      model.lines.material.opacity = t1;
      model.lines.material.color.copy(lineLight).lerp(lineDark, seg(t2, 0.35, 0.95));
      const solidA = seg(t2, 0.2, 0.85);
      model.solid.material.opacity = solidA;
      model.solid.visible = solidA > 0.001;
      model.solid.material.transparent = solidA < 0.999;
      model.solid.material.depthWrite = solidA > 0.5;
      const drift = 0.22 * seg(p, T.extB, 1);
      const az = lerp(0, AZ_ISO, t2) + drift, el = lerp(lerp(0, 0.14, t1), EL_ISO, t2);
      target.set(panX ? lerp(lerp(-panX, panX, ease(seg(p, T.drawA, T.drawB))), 0, t1) : 0, 0, 0);
      orbitCamera(camera, target, lerp(distSheet, distModel, t1), az, el);
      // 4. the dimensions, one by one: the face lights while its balloon is the current one, then stays faintly lit
      scene.updateMatrixWorld(true);
      let active = -1;
      for (const k of balloons) {
        const a = T.blnA + k.i * T.blnStep;
        if (seg(p, a, a + 0.01) > 0 && seg(p, a + T.blnStep, a + T.blnStep + 0.015) < 1) active = k.i;
      }
      // the current balloon shows its full label; set that first, so the label is measured at its real width
      for (const k of balloons) k.el.classList.toggle('active', k.i === active);
      for (const k of balloons) {
        const a = T.blnA + k.i * T.blnStep;
        const on = seg(p, a, a + 0.01);
        const after = seg(p, a + T.blnStep, a + T.blnStep + 0.015);
        k.mat.opacity = on * lerp(0.92, 0.3, after);
        k.mesh.visible = on > 0;
        const show = on > 0.5;
        k.el.classList.toggle('on', show);
        if (show && k.anchor) {
          tmp.copy(k.anchor);
          k.mesh.parent.localToWorld(tmp);
          tmp.project(camera);
          const x = (tmp.x * 0.5 + 0.5) * W, y = (-tmp.y * 0.5 + 0.5) * H;
          // push the balloon out from the middle of the picture, along the line to its face
          let dx = x - W * 0.5, dy = y - H * 0.5;
          const len = Math.hypot(dx, dy) || 1;
          dx /= len; dy /= len;
          const off = Math.min(W, H) * 0.13;
          const bx = Math.max(18, Math.min(W - 18, x + dx * off)), by = Math.max(18, Math.min(H - 18, y + dy * off));
          k.el.style.transform = `translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px)`;
          // the label goes on the outer side, unless it would run out of the picture there
          const labW = k.lab.offsetWidth || 0;
          let left = dx < 0;
          if (left && bx - 22 - labW < 6) left = false;
          else if (!left && bx + 22 + labW > W - 6) left = true;
          k.el.classList.toggle('left', left);
          k.line.setAttribute('x1', x.toFixed(1)); k.line.setAttribute('y1', y.toFixed(1));
          k.line.setAttribute('x2', bx.toFixed(1)); k.line.setAttribute('y2', by.toFixed(1));
          k.line.style.opacity = '1';
        } else k.line.style.opacity = '0';
      }
      // the caption beside it
      const step = p < T.lieA ? 0 : p < T.blnA - 0.01 ? 1 : p < T.verdict ? 2 : 3;
      steps.forEach((s, i) => s.classList.toggle('on', i === step));
      ticks.forEach((tk, i) => tk.classList.toggle('on', i <= step));
      stage.dataset.step = String(step);
      renderer.render(scene, camera);
    }

    let raf = 0, live = true;
    function queue() { if (!raf && live) raf = requestAnimationFrame(() => { raf = 0; render(); }); }
    new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) { lastP = -1; queue(); } }, { rootMargin: '20% 0px' }).observe(track);
    addEventListener('scroll', queue, { passive: true });
    new ResizeObserver(resize).observe(view);
    resize();
    root.classList.remove('is-loading');
    root.classList.add('is-live');
    // for the still picture and the checks: draw a given moment of the timeline
    window.__morph = { at(p) { const r = track.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight + innerHeight * 0.35) - innerHeight * 0.35, behavior: 'instant' }); lastP = -1; render(); } };
  }
}
