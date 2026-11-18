// FLIP's model files, read face by face, for the site's 3D scenes (the morph, the samples viewer).
//
// The GLB comes from flip-web/scripts/step_to_glb.py (vertex_api.flip.tessellate): mesh "faces" has POSITION, NORMAL and
// indices, with extras.face_ranges[i] = [first triangle, count] for B-rep face i; mesh "edges" is line indices into the
// same positions (the B-rep edges at mesh resolution). The model is in mm with Z up.
import * as THREE from 'three';

const files = new Map();

/** the parsed model at url, fetched once per page */
export function loadModel(url) {
  if (!files.has(url)) {
    files.set(url, fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      return r.arrayBuffer();
    }).then(parseGLB));
  }
  return files.get(url);
}

export function parseGLB(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('not a GLB');
  let off = 12, json = null, bin = null;
  while (off + 8 <= buf.byteLength) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true), start = off + 8;
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, start, len)));
    else if (type === 0x004e4942) bin = buf.slice(start, start + len);
    off = start + len;
  }
  if (!json || !bin) throw new Error('GLB without JSON or BIN');
  const TYPES = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array };
  const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
  const acc = (i) => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], T = TYPES[a.componentType];
    if (!T || (v.byteStride && v.byteStride !== T.BYTES_PER_ELEMENT * SIZE[a.type])) throw new Error('unsupported accessor');
    return new T(bin, (v.byteOffset || 0) + (a.byteOffset || 0), a.count * SIZE[a.type]);
  };
  const faces = json.meshes.find((m) => m.name === 'faces') || json.meshes[0];
  const edges = json.meshes.find((m) => m.name === 'edges');
  const p = faces.primitives[0];
  const ex = faces.extras || {};
  return {
    position: acc(p.attributes.POSITION),
    normal: acc(p.attributes.NORMAL),
    index: acc(p.indices),
    edges: edges ? acc(edges.primitives[0].indices) : null,
    ranges: ex.face_ranges || [],
    faces: ex.faces || [],
  };
}

/** a group holding the solid and its edges, centred on the origin, Y up */
export function buildModel(m, { color = 0x8f949c, edge = 0x0c0c0e } = {}) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(m.position, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(m.normal, 3));
  geo.setIndex(new THREE.BufferAttribute(m.index, 1));
  geo.computeBoundingBox();
  const solidMat = new THREE.MeshStandardMaterial({
    color, roughness: 0.55, metalness: 0.12, transparent: true, opacity: 1,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: THREE.DoubleSide,
  });
  const solid = new THREE.Mesh(geo, solidMat);
  let lines = null;
  if (m.edges) {
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', geo.getAttribute('position'));
    eg.setIndex(new THREE.BufferAttribute(m.edges, 1));
    lines = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: 1 }));
  }
  const inner = new THREE.Group();          // Z up -> Y up, centred
  inner.add(solid);
  if (lines) inner.add(lines);
  inner.rotation.x = -Math.PI / 2;
  const box = geo.boundingBox, c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  inner.position.set(-c.x, -c.z, c.y);
  const outer = new THREE.Group();
  outer.add(inner);
  // size in the Y-up frame: x, height (model z), depth (model y)
  return { group: outer, inner, solid, lines, geo, size: new THREE.Vector3(size.x, size.z, size.y), radius: size.length() / 2 };
}

/** the triangles of the given B-rep faces, as a mesh sharing the model's vertices */
export function faceMesh(m, model, ids, material) {
  let n = 0;
  for (const id of ids) if (m.ranges[id]) n += m.ranges[id][1] * 3;
  const sub = new (m.index.constructor)(n);
  let o = 0;
  for (const id of ids) {
    const r = m.ranges[id];
    if (!r) continue;
    sub.set(m.index.subarray(r[0] * 3, (r[0] + r[1]) * 3), o);
    o += r[1] * 3;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', model.geo.getAttribute('position'));
  g.setAttribute('normal', model.geo.getAttribute('normal'));
  g.setIndex(new THREE.BufferAttribute(sub, 1));
  const mesh = new THREE.Mesh(g, material);
  model.inner.add(mesh);
  return mesh;
}

/** a point on the given faces (model frame, mm) that faces the direction `toViewer` (model frame), for a balloon */
export function faceAnchor(m, ids, toViewer) {
  const P = m.position, I = m.index, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), nrm = new THREE.Vector3();
  let best = null, bestScore = -Infinity;
  for (const id of ids) {
    const r = m.ranges[id];
    if (!r) continue;
    for (let t = r[0]; t < r[0] + r[1]; t++) {
      a.fromArray(P, I[t * 3] * 3); b.fromArray(P, I[t * 3 + 1] * 3); c.fromArray(P, I[t * 3 + 2] * 3);
      e1.subVectors(b, a); e2.subVectors(c, a); nrm.crossVectors(e1, e2);
      const area = nrm.length();
      if (area < 1e-9) continue;
      nrm.divideScalar(area);
      const score = nrm.dot(toViewer) + 0.002 * Math.sqrt(area);
      if (score > bestScore) { bestScore = score; best = a.clone().add(b).add(c).divideScalar(3); }
    }
  }
  return best;
}

export function makeRenderer(canvas, { maxDpr = 2 } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  r.setClearColor(0x000000, 0);
  return r;
}

export function addLights(scene) {
  scene.add(new THREE.HemisphereLight(0xf2f2f4, 0x1a1a1e, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-0.6, 1, 0.8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd9c7, 0.9);
  rim.position.set(1, 0.3, -0.8);
  scene.add(rim);
}

/** distance at which a box of width w and height h fills a perspective camera's view, with a margin */
export function fitDistance(camera, w, h, margin = 1.15) {
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  return Math.max(h / 2 / t, w / 2 / (t * camera.aspect)) * margin;
}

/** place the camera on a sphere around target: az about Y (0 = looking along -Z), el up from the horizon */
export function orbitCamera(camera, target, dist, az, el) {
  camera.position.set(
    target.x + dist * Math.sin(az) * Math.cos(el),
    target.y + dist * Math.sin(el),
    target.z + dist * Math.cos(az) * Math.cos(el),
  );
  camera.lookAt(target);
}

/** drag to turn, wheel or pinch to zoom; calls onChange when the view moves */
export function orbitControls(el, state, onChange) {
  const pts = new Map();
  let lastPinch = 0;
  const clampEl = () => { state.el = Math.max(-1.35, Math.min(1.35, state.el)); };
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId);
    if (el.tabIndex >= 0) el.focus({ preventScroll: true });
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    state.touched = true;
  });
  el.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    if (pts.size === 2) {
      const [q, r] = [...pts.values()];
      p.x = e.clientX; p.y = e.clientY;
      const d = Math.hypot(q.x - r.x, q.y - r.y);
      if (lastPinch) state.zoom = Math.max(0.45, Math.min(2.2, state.zoom * (lastPinch / d)));
      lastPinch = d;
    } else {
      state.az -= (e.clientX - p.x) * 0.008;
      state.el += (e.clientY - p.y) * 0.006;
      p.x = e.clientX; p.y = e.clientY;
      clampEl();
    }
    onChange();
  });
  const up = (e) => { pts.delete(e.pointerId); lastPinch = 0; };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  // the wheel scrolls the page until the viewer has been clicked (or on a trackpad pinch, which sends ctrlKey)
  el.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && document.activeElement !== el) return;
    e.preventDefault();
    state.zoom = Math.max(0.45, Math.min(2.2, state.zoom * Math.exp(e.deltaY * 0.0012)));
    onChange();
  }, { passive: false });
  el.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
    if (!k) return;
    e.preventDefault();
    state.az += k[0]; state.el += k[1]; clampEl(); onChange();
  });
}

export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** true when this device should get the still pictures instead of live WebGL scenes */
export function preferStill() {
  if (reduceMotion()) return true;
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return true;
  if ((navigator.hardwareConcurrency || 8) <= 2) return true;
  try {
    const t = document.createElement('canvas');
    if (!(t.getContext('webgl2') || t.getContext('webgl'))) return true;
  } catch (_) { return true; }
  return false;
}
