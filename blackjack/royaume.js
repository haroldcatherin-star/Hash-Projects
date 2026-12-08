/* Ton Olympe : la scène 3D du jeu (Three.js r158, chargé avant ce fichier).
   Expose window.Royaume. Le jeu (index.html) garde les prix, l'argent et la sauvegarde ;
   ici on ne fait que dessiner, animer et dire ce que le joueur a touché. */
(() => {
'use strict';
const T = window.THREE;
if (!T) return;
const TAU = Math.PI * 2;

/* ---------- Îlots : centre, rayon du dessus, profondeur de la roche ---------- */
const ISL = {
  main: { x: 0, y: 0, z: 0, r: 7.5, d: 9, seed: 11 },
  e: { x: 12.5, y: 1.2, z: 3.5, r: 3.4, d: 5, seed: 23 },
  w: { x: -12.5, y: -0.8, z: -2.5, r: 3.8, d: 6, seed: 37 },
};
const TREES = [[-6.1, 3.4], [6.4, 0.9], [-1.9, -6.3], [2.3, -5.9], [6.0, -2.0], [0.9, 6.7]];
const MARBLE = '#f4efe6', MARBLE2 = '#e2d9c8', BRONZE = '#b07a3a', BLUE = '#2f5fa8', GOLDC = '#e8bf5a';

/* ---------- Petits outils ---------- */
const hash = (x, y, z, s) => {
  let h = Math.imul(Math.round(x * 97) | 0, 73856093) ^ Math.imul(Math.round(y * 97) | 0, 19349663) ^ Math.imul(Math.round(z * 97) | 0, 83492791) ^ s;
  h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const rng = seed => { let h = (seed * 2654435761) >>> 0 || 1; return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = k => 1 - (1 - k) ** 3;
const elastic = k => k >= 1 ? 1 : 1 - Math.cos(k * 9) * Math.exp(-k * 6);

const mats = new Map(), glows = [];
function mat(c, o = {}) {
  const k = c + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, new T.MeshStandardMaterial({ color: c, roughness: .8, metalness: 0, flatShading: true, ...o }));
  return mats.get(k);
}
const metal = c => mat(c, { metalness: .65, roughness: .32 });
/* Matière qui brille, plus fort la nuit */
function glow(c, base = .25, night = 1.6) {
  const k = 'g' + c + base + night;
  if (!mats.has(k)) { const m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: base, roughness: .6, flatShading: true }); m.userData = { base, night }; glows.push(m); mats.set(k, m); }
  return mats.get(k);
}
const GOLD = new T.MeshStandardMaterial({ color: '#f2c75c', metalness: .9, roughness: .26, flatShading: true });
const GOLD_D = new T.MeshStandardMaterial({ color: '#c8932e', metalness: .9, roughness: .32, flatShading: true });
const G = {};
const geo = (k, f) => G[k] || (G[k] = f());
const box = (w, h, d) => geo(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d));
const cyl = (a, b, h, s = 8) => geo(`c${a},${b},${h},${s}`, () => new T.CylinderGeometry(a, b, h, s));
const cone = (r, h, s = 8) => geo(`k${r},${h},${s}`, () => new T.ConeGeometry(r, h, s));
const ico = (r, d = 0) => geo(`i${r},${d}`, () => new T.IcosahedronGeometry(r, d));
function mesh(g, m, x = 0, y = 0, z = 0, parent) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
const keep = o => { o.userData.keep = true; return o; };
const noShadow = o => { o.castShadow = false; o.receiveShadow = false; return o; };

/* Fusionne les pièces fixes qui ont la même matière : beaucoup moins d'appels de dessin, donc plus fluide sur téléphone.
   deep : aussi les pièces des sous-groupes (sauf ceux marqués live, qui s'animent). */
function bake(g, deep) {
  g.updateMatrixWorld(true);
  const inv = g.matrixWorld.clone().invert(), by = new Map();
  const ok = c => c.isMesh && !c.userData.keep && !c.userData.vine && c.userData.floaty === undefined && !Array.isArray(c.material) && !c.material.transparent;
  const walk = o => {
    for (const c of [...o.children]) {
      if (ok(c)) { if (!by.has(c.material)) by.set(c.material, []); by.get(c.material).push(c); }
      else if (deep && c.isGroup && !c.userData.live) walk(c);
    }
  };
  walk(g);
  for (const [m, list] of by) {
    if (list.length < 2) continue;
    const parts = list.map(c => { const p = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); p.applyMatrix4(inv.clone().multiply(c.matrixWorld)); return p; });
    let n = 0; for (const p of parts) n += p.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
    for (const p of parts) { pos.set(p.attributes.position.array, o * 3); nor.set(p.attributes.normal.array, o * 3); o += p.attributes.position.count; p.dispose(); }
    const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.BufferAttribute(pos, 3)); bg.setAttribute('normal', new T.BufferAttribute(nor, 3));
    const cast = list.some(c => c.castShadow);
    for (const c of list) c.parent.remove(c);
    const mm = new T.Mesh(bg, m); mm.castShadow = cast; mm.receiveShadow = true; g.add(mm);
  }
  return g;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const SPADE = 'M50 5c14 21 43 35 43 56 0 14-10 22-21 22-8 0-14-4-17-10 1 10 5 17 12 22H33c7-5 11-12 12-22-3 6-9 10-17 10-11 0-21-8-21-22C7 40 36 26 50 5z';
function spade(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col;
  try { ctx.fill(new Path2D(SPADE)); } catch (e) { ctx.beginPath(); ctx.arc(50, 50, 40, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function meander(c, x, y, w, s, col) { // frise grecque
  c.strokeStyle = col; c.lineWidth = s * .18; c.beginPath();
  for (let i = x; i < x + w - s; i += s) { c.moveTo(i, y + s); c.lineTo(i, y); c.lineTo(i + s * .75, y); c.lineTo(i + s * .75, y + s * .6); c.lineTo(i + s * .35, y + s * .6); c.lineTo(i + s * .35, y + s * .3); }
  c.stroke();
}
let dotTex = null;
const dot = () => dotTex || (dotTex = canvasTex(64, 64, (c, w) => {
  const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, w, w);
}));

/* ---------- Îlot flottant : herbe bordée de marbre et d'or, terre, roche en pointe, collier de nuages ---------- */
function jitter(g, seed, amt, ya, topY) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = hash(x, y, z, seed), b = hash(z, x, y, seed + 7), c = hash(y, z, x, seed + 13);
    p.setXYZ(i, x * (1 + (a - .5) * amt), topY !== undefined && y >= topY ? y : y + (c - .5) * ya, z * (1 + (b - .5) * amt * .9));
  }
  g.computeVertexNormals();
  return g;
}
function cloudPuff(R, sc, flat, m) {
  const g = new T.Group(), n = 3 + Math.floor(R() * 3);
  for (let i = 0; i < n; i++) { const p = noShadow(mesh(ico(1, 1), m || mat('#ffffff', { roughness: 1 }), (i - (n - 1) / 2) * .95, (R() - .3) * .4, (R() - .5) * .8, g)); p.scale.setScalar(.7 + R() * .6); }
  g.scale.set(sc, sc * (flat ? .45 : .8), sc);
  return g;
}
function islandMesh(I) {
  const g = new T.Group(), r = I.r, s = I.seed;
  mesh(new T.CylinderGeometry(r, r, .5, 24, 1), mat('#6dbb4f'), 0, -.25, 0, g);
  mesh(new T.CylinderGeometry(r + .07, r + .05, .3, 24, 1, true), mat(MARBLE), 0, -.12, 0, g);
  mesh(new T.CylinderGeometry(r + .12, r + .1, .1, 24, 1, true), mat(GOLDC, { metalness: .5, roughness: .4 }), 0, -.3, 0, g);
  mesh(jitter(new T.CylinderGeometry(r * .99, r * .8, 1.2, 22, 2), s + 1, .1, .25, .59), mat('#a0714a'), 0, -.95, 0, g);
  const rock = new T.ConeGeometry(r * .82, I.d, 22, 6); rock.rotateX(Math.PI);
  mesh(jitter(rock, s + 2, .26, .5), mat('#8f7f72'), 0, -1.55 - I.d / 2, 0, g);
  const R = rng(s);
  for (let i = 0; i < 5; i++) { // cailloux qui flottent dessous
    const a = R() * TAU, d = r * (.5 + R() * .6), sz = .25 + R() * .45;
    const m = mesh(ico(1, 0), mat('#8f7f72'), Math.cos(a) * d, -2.5 - R() * I.d * .7, Math.sin(a) * d, g);
    m.scale.setScalar(sz); m.rotation.set(R() * 3, R() * 3, 0); m.userData.floaty = R() * TAU;
  }
  for (let i = 0; i < Math.round(r * 2.2); i++) { // touffes d'herbe et petites pierres
    const a = R() * TAU, d = r * (.35 + R() * .55);
    if (R() < .7) { const m = mesh(cone(.12, .35, 4), mat('#5fae4c'), Math.cos(a) * d, .17, Math.sin(a) * d, g); m.rotation.y = R(); }
    else { const m = mesh(ico(.16, 0), mat(MARBLE2), Math.cos(a) * d, .06, Math.sin(a) * d, g); m.scale.y = .6; }
  }
  for (let i = 0, n = Math.round(r * 1.4); i < n; i++) { // collier de nuages sous le bord
    const a = i / n * TAU + R() * .3, p = cloudPuff(R, .7 + R() * .6);
    p.position.set(Math.cos(a) * (r + .2), -2 - R() * .8, Math.sin(a) * (r + .2)); p.rotation.y = -a + Math.PI / 2; g.add(p);
  }
  bake(g, true);
  g.position.set(I.x, I.y, I.z);
  return g;
}

/* ---------- Architecture grecque ---------- */
function column(g, x, y, z, h, r = .13) {
  mesh(cyl(r, r * 1.12, h, 10), mat(MARBLE), x, y + h / 2, z, g);
  mesh(box(r * 2.8, r * .8, r * 2.8), mat(MARBLE2), x, y + h + r * .4, z, g);
  mesh(box(r * 2.5, r * .5, r * 2.5), mat(MARBLE2), x, y + r * .25, z, g);
}
function prismRoof(len, w, h, col) { // toit à deux pans, faîte le long de x
  const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }); g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
  const m = new T.Mesh(g, mat(col)); m.castShadow = m.receiveShadow = true;
  return m;
}
function windows(g, list, col = '#ffd27a') { for (const [x, y, z, w, h, ry] of list) { const m = keep(noShadow(mesh(box(w, h, .05), glow(col, .05, 2.2), x, y, z, g))); if (ry) m.rotation.y = ry; } }
/* Temple : marches, colonnes (tout autour ou seulement devant), salle intérieure, frise bleue, fronton et acrotères d'or */
function temple(g, { w, d, h, nx, nz = 2, peri = true, r = .13, roof = MARBLE2, steps = 3 }) {
  for (let i = 0; i < steps; i++) mesh(box(w + .7 - i * .22, .14, d + .7 - i * .22), mat(i % 2 ? MARBLE : MARBLE2), 0, .07 + i * .14, 0, g);
  const y0 = steps * .14, cols = [];
  for (let i = 0; i < nx; i++) { const x = -w / 2 + w * i / (nx - 1); cols.push([x, d / 2]); if (peri) cols.push([x, -d / 2]); }
  if (peri) for (let j = 1; j < nz - 1; j++) { const z = -d / 2 + d * j / (nz - 1); cols.push([-w / 2, z], [w / 2, z]); }
  for (const [x, z] of cols) column(g, x, y0, z, h, r);
  const cw = w - (peri ? .9 : .25), cd = peri ? d - .9 : d - .75, cz = peri ? 0 : -.37;
  mesh(box(cw, h, cd), mat(MARBLE2), 0, y0 + h / 2, cz, g);
  windows(g, [[0, y0 + h * .36, cz + cd / 2 + .03, Math.min(.7, w * .2), h * .72]], '#ffcf7a');
  const ey = y0 + h + r * .8;
  mesh(box(w + .4, .24, d + .4), mat(MARBLE), 0, ey + .12, 0, g);
  mesh(box(w + .42, .1, d + .42), mat(BLUE), 0, ey + .29, 0, g);
  const rw = w + .5, rh = rw * .2, roofM = prismRoof(d + .5, rw, rh, roof); roofM.rotation.y = Math.PI / 2; roofM.position.y = ey + .34; g.add(roofM);
  for (const z of [d / 2 + .25, -d / 2 - .25]) { mesh(cone(.1, .3, 5), metal(GOLDC), 0, ey + .34 + rh + .1, z, g); for (const x of [-rw / 2, rw / 2]) mesh(cone(.08, .22, 5), metal(GOLDC), x, ey + .45, z, g); }
  mesh(cyl(rh * .35, rh * .35, .05, 12), metal(GOLDC), 0, ey + .34 + rh * .4, d / 2 + .27, g).rotation.x = Math.PI / 2;
  return ey + .34 + rh;
}
function brazier(g, x, y, z, s = 1) {
  const b = new T.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  for (let i = 0; i < 3; i++) { const l = mesh(cyl(.025, .025, .8, 4), metal(BRONZE), Math.cos(i * TAU / 3) * .15, .4, Math.sin(i * TAU / 3) * .15, b); l.rotation.set(Math.sin(i * TAU / 3) * .2, 0, -Math.cos(i * TAU / 3) * .2); }
  mesh(cyl(.28, .12, .2, 8), metal(BRONZE), 0, .85, 0, b);
  const f = new T.Group(); f.position.y = .95; f.userData.live = true; b.add(f);
  keep(noShadow(mesh(cone(.2, .5, 6), glow('#ff8a2a', .9, 1.4), 0, .22, 0, f)));
  keep(noShadow(mesh(cone(.11, .32, 6), glow('#ffd24a', 1, 1.4), 0, .16, 0, f)));
  (g.userData.flames || (g.userData.flames = [])).push(f);
  return b;
}
const flicker = (list, t) => list && list.forEach((f, i) => f.scale.set(1 + Math.sin(t * 17 + i) * .08, 1 + Math.sin(t * 11 + i * 2) * .18, 1 + Math.cos(t * 13 + i) * .08));

/* ---------- Pont de corde entre deux îlots ---------- */
function bridge(A, B) {
  const g = new T.Group();
  const dir = new T.Vector3(B.x - A.x, 0, B.z - A.z).normalize();
  const a = new T.Vector3(A.x, A.y, A.z).addScaledVector(dir, A.r - .35);
  const b = new T.Vector3(B.x, B.y, B.z).addScaledVector(dir, -(B.r - .35));
  a.y = A.y + .02; b.y = B.y + .02;
  const P = t => new T.Vector3().lerpVectors(a, b, t).add(new T.Vector3(0, -.75 * Math.sin(Math.PI * t), 0));
  const side = new T.Vector3(-dir.z, 0, dir.x);
  const n = Math.round(a.distanceTo(b) / .5);
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = P(t), tan = P(Math.min(1, t + .01)).sub(P(Math.max(0, t - .01)));
    const m = mesh(box(1.25, .08, .36), mat(i % 3 ? '#b07f4d' : '#8f6238'), 0, 0, 0, g);
    m.position.copy(p); m.lookAt(p.clone().add(tan)); m.rotateZ((hash(i, 1, 2, 5) - .5) * .12);
  }
  for (const s of [-.66, .66]) {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(P(t).addScaledVector(side, s).add(new T.Vector3(0, .62 + .18 * Math.sin(Math.PI * t), 0))); }
    noShadow(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, .035, 4), mat('#d8c29a'), 0, 0, 0, g));
    for (const e of [a, b]) column(g, e.x + side.x * s, e.y, e.z + side.z * s, .9, .07);
    for (let i = 1; i < 12; i += 2) { const t = i / 12, p = P(t).addScaledVector(side, s); noShadow(mesh(cyl(.015, .015, .66, 3), mat('#d8c29a'), p.x, p.y + .33 + .09 * Math.sin(Math.PI * t), p.z, g)); }
  }
  return bake(g);
}

/* ---------- Arbres, vasques, nom… ---------- */
function tree(i, h = 1) {
  const g = new T.Group();
  if (i % 2) { // olivier
    const t = mesh(cyl(.12, .2, 1.1 * h, 5), mat('#6e5a46'), 0, .55 * h, 0, g); t.rotation.z = .12;
    for (const [x, y, z, s] of [[0, 1.35, 0, .8], [.45, 1.2, .2, .55], [-.4, 1.25, -.25, .6]]) { const c = mesh(ico(s, 0), mat(s > .7 ? '#8fae6a' : '#a9c283'), x, y * h, z, g); c.scale.y = .7; }
  } else { // cyprès
    mesh(cyl(.1, .14, .5 * h, 5), mat('#6e5a46'), 0, .25 * h, 0, g);
    mesh(cone(.48, 2.6 * h, 7), mat('#2f6b3f'), 0, 1.65 * h, 0, g);
  }
  g.rotation.y = i * 1.7;
  return g;
}
function vasque(i) {
  const g = new T.Group();
  mesh(cyl(.32, .12, .22, 8), metal(BRONZE), 0, 0, 0, g);
  mesh(cyl(.34, .34, .05, 8), metal(GOLDC), 0, .11, 0, g);
  const f = new T.Group(); f.position.y = .12; g.add(f);
  keep(noShadow(mesh(cone(.22, .55, 6), glow(i % 2 ? '#ff8a2a' : '#ffa33a', .9, 1.4), 0, .25, 0, f)));
  keep(noShadow(mesh(cone(.12, .35, 6), glow('#ffd24a', 1, 1.4), 0, .18, 0, f)));
  g.userData.flame = f; g.scale.setScalar(1.5);
  return g;
}
function nameTex(name) {
  return canvasTex(512, 96, (c, w, h) => {
    c.fillStyle = '#2f5fa8'; c.fillRect(0, 0, w, h);
    meander(c, 6, 6, w - 12, 12, '#f3d27a'); meander(c, 6, h - 18, w - 12, 12, '#f3d27a');
    c.fillStyle = '#fff8e6'; c.textAlign = 'center'; c.textBaseline = 'middle';
    let fs = 46; c.font = `${fs}px Limelight, Georgia, serif`;
    while (c.measureText(name).width > w - 40 && fs > 18) { fs -= 2; c.font = `${fs}px Limelight, Georgia, serif`; }
    c.fillText(name, w / 2, h / 2 + 2);
  });
}
function boltShape() {
  const s = new T.Shape();
  [[0, 1], [.35, 1], [.12, .45], [.42, .45], [-.18, -1], [0, -.15], [-.3, -.15]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: false }); g.translate(-.06, 0, -.06);
  return g;
}

/* Chaque élément : où il se pose (at), comment le construire (build), l'animer (tick) et réagir au toucher (react). */
const DEF = {
  olives: {
    at: ['main', 6.4, .9], abs: true,
    build() { const g = new T.Group(); TREES.forEach(([x, z], i) => { const t = tree(i, 1 + (i % 3) * .15); t.position.set(x, 0, z); g.add(t); }); return g; },
    thumb() { const g = new T.Group(); [[-.9, 0], [.8, -.4], [0, .6]].forEach(([x, z], i) => { const t = tree(i, 1 + i * .1); t.position.set(x, 0, z); g.add(t); }); return g; },
    tick(o, t) { const s = o.userData.sway || 0; o.userData.model.children.forEach((c, i) => { if (c.isGroup) c.rotation.z = Math.sin(t * 1.3 + i) * .03 + Math.sin(t * 14 + i) * .16 * s; }); o.userData.sway = s * .96; },
    react(o) { o.userData.sway = 1; },
  },
  flames: {
    abs: true,
    build() {
      const g = new T.Group(), R = rng(5);
      for (let i = 0; i < 8; i++) { const l = vasque(i), a = i / 8 * TAU + R() * .3, d = 8.8 + R() * 2.6; l.position.set(Math.cos(a) * d, 2.6 + R() * 3.5, Math.sin(a) * d); l.userData.ph = R() * TAU; l.userData.y0 = l.position.y; g.add(l); }
      return g;
    },
    thumb() { const g = new T.Group(); [[-.6, 0, 0], [.6, .5, -.3], [0, 1.2, .2]].forEach(([x, y, z], i) => { const l = vasque(i); l.position.set(x, y, z); g.add(l); }); return g; },
    tick(o, t, dt) { const L = o.userData.lift || 0; o.rotation.y += dt * .03; o.userData.model.children.forEach((l, i) => { if (!l.userData.flame) return; l.position.y = l.userData.y0 + Math.sin(t * .9 + l.userData.ph) * .35 + L * 4; l.userData.flame.scale.set(1 + L, 1 + Math.sin(t * 11 + i * 2) * .2 + L * 1.5, 1 + L); }); o.userData.lift = L * .985; },
    react(o) { o.userData.lift = 1; },
  },
  hestia: {
    at: ['main', -3.3, 2.8], ry: .5,
    build() {
      const g = new T.Group();
      temple(g, { w: 1.9, d: 2.0, h: 1.25, nx: 4, peri: false, r: .11 });
      brazier(g, 0, 0, 1.75, .9);
      const smoke = new T.Group(); smoke.position.set(0, 1.4, 1.75); smoke.userData.live = true; g.add(smoke);
      for (let i = 0; i < 5; i++) smoke.add(keep(new T.Mesh(ico(.2, 0), new T.MeshStandardMaterial({ color: '#e8e6e2', transparent: true, opacity: .5, flatShading: true }))));
      g.userData.smoke = smoke;
      return bake(g);
    },
    tick(o, t) {
      const u = o.userData.model.userData, b = o.userData.boost || 0;
      u.smoke.children.forEach((m, i) => { const k = (t * (.3 + b * .8) + i / 5) % 1; m.position.set(Math.sin(k * 5 + i) * .2, k * 2.2, 0); m.scale.setScalar(.5 + k * 1.4); m.material.opacity = (1 - k) * (.4 + b * .4); });
      flicker(u.flames, t * (1 + b)); o.userData.boost = b * .985;
    },
    react(o) { o.userData.boost = 1; },
  },
  garden: {
    at: ['main', 3.6, 4.4],
    build() {
      const g = new T.Group(), R = rng(9);
      mesh(cyl(1.55, 1.6, .14, 12), mat('#7a5638'), 0, .07, 0, g);
      mesh(new T.TorusGeometry(1.58, .07, 4, 24), mat(MARBLE), 0, .14, 0, g).rotation.x = Math.PI / 2;
      const cols = ['#ff5d7d', '#ffd166', '#ffffff', '#ff9f43', '#c77dff', '#ff4d6d'], fl = new T.Group(); fl.userData.live = true; g.add(fl);
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, b = mesh(ico(.36, 0), mat('#3f9a4a'), Math.cos(a) * 1.05, .3, Math.sin(a) * 1.05, g); b.scale.y = .8; }
      for (let i = 0; i < 24; i++) { const a = R() * TAU, d = .85 + R() * .5; const f = mesh(ico(.1, 0), mat(cols[i % cols.length]), Math.cos(a) * d, .55 + R() * .15, Math.sin(a) * d, fl); f.userData.y0 = f.position.y; }
      g.userData.fl = fl;
      // le pommier aux pommes d'or
      mesh(cyl(.12, .18, 1.1, 5), mat('#6e5a46'), 0, .6, 0, g);
      mesh(ico(.75, 0), mat('#3f8a3a'), 0, 1.45, 0, g);
      mesh(ico(.5, 0), mat('#4fa84a'), .3, 1.85, .1, g);
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; mesh(ico(.11, 1), metal('#f2c75c'), Math.cos(a) * .72, 1.3 + (i % 3) * .2, Math.sin(a) * .72, g); }
      // lianes qui pendent par-dessus le bord, dans le vide
      const S = DEF.garden.at, ang = Math.atan2(S[2], S[1]);
      for (let i = 0; i < 9; i++) {
        const a = ang + (i - 4) * .055, ex = Math.cos(a) * 7.45 - S[1], ez = Math.sin(a) * 7.45 - S[2], len = 1.6 + hash(i, 3, 1, 4) * 3.4;
        noShadow(mesh(cyl(.035, .025, len, 3), mat('#3f8f3a'), ex, -len / 2 + .05, ez, g)).userData.vine = true;
        for (let k = 0; k < 4; k++) noShadow(mesh(ico(.1, 0), mat(k % 2 ? '#5fae4c' : cols[(i + k) % cols.length]), ex + .05, -len * (k + .5) / 4, ez, g)).userData.vine = true;
      }
      return bake(g);
    },
    thumb() { const g = DEF.garden.build(); g.children.filter(c => c.userData.vine).forEach(c => g.remove(c)); return g; },
    tick(o, t) { const b = o.userData.boost || 0; o.userData.model.userData.fl.children.forEach((f, i) => { f.position.y = f.userData.y0 + Math.abs(Math.sin(t * 9 + i)) * .25 * b; }); o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; },
  },
  spring: {
    at: ['main', -1.2, 5.6],
    build() {
      const g = new T.Group();
      const water = new T.MeshStandardMaterial({ color: '#4fb6e0', roughness: .15, metalness: .1, flatShading: true });
      keep(mesh(cyl(1.1, 1.1, .1, 14), water, 0, .05, 0, g));
      mesh(new T.TorusGeometry(1.15, .12, 4, 20), mat(MARBLE), 0, .1, 0, g).rotation.x = Math.PI / 2;
      mesh(cyl(.25, .32, .6, 8), mat(MARBLE2), 0, .3, 0, g);
      mesh(cyl(.45, .2, .18, 10), mat(MARBLE), 0, .68, 0, g);
      keep(mesh(cyl(.4, .4, .04, 10), water, 0, .76, 0, g));
      const S = DEF.spring.at, d = new T.Vector2(S[1], S[2]), L = d.length(); d.normalize();
      const len = 7.55 - L - .9;
      const st = keep(mesh(box(.7, .06, len), water, d.x * (1 + len / 2), .04, d.y * (1 + len / 2), g)); st.rotation.y = Math.atan2(d.x, d.y);
      const tex = canvasTex(64, 256, (c, w, h) => {
        c.fillStyle = 'rgba(120,200,240,.85)'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.25 + hash(i, 2, 3, 1) * .55})`; c.fillRect(hash(i, 1, 1, 2) * w, hash(i, 5, 1, 3) * h, 2 + hash(i, 4, 4, 4) * 5, 20 + hash(i, 6, 1, 5) * 60); }
      });
      tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(1, 3);
      const fall = keep(noShadow(new T.Mesh(new T.PlaneGeometry(.9, 11, 1, 6), new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: .9, side: T.DoubleSide, depthWrite: false }))));
      const p = fall.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, (5.5 - y) ** 1.5 * .025); }
      const ex = d.x * (7.7 - L), ez = d.y * (7.7 - L);
      fall.position.set(ex, -5.5, ez); fall.rotation.y = Math.atan2(d.x, d.y); g.add(fall); g.userData.tex = tex;
      const mist = new T.Group(); mist.position.set(ex + d.x * 1.4, -11, ez + d.y * 1.4); g.add(mist);
      for (let i = 0; i < 4; i++) { const m = keep(noShadow(new T.Mesh(ico(.9, 1), new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .45, flatShading: true, depthWrite: false })))); m.position.set((i - 1.5) * .7, 0, (i % 2) * .4); mist.add(m); }
      g.userData.mist = mist;
      return bake(g);
    },
    thumb() { const g = DEF.spring.build(); g.children.filter(c => c.position.y < -1).forEach(c => g.remove(c)); return g; },
    tick(o, t, dt) { const m = o.userData.model.userData, b = o.userData.boost || 0; m.tex.offset.y += dt * (1.1 + b * 2); m.mist.children.forEach((c, i) => c.scale.setScalar(1 + Math.sin(t * 2 + i) * .15 + b * 1.2)); o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; },
  },
  theatre: {
    at: ['main', -4.4, -2.6], ry: 2.3,
    build() {
      const g = new T.Group();
      for (let i = 0; i < 5; i++) {
        const ri = 1.0 + i * .34, ro = ri + .34, s = new T.Shape();
        s.absarc(0, 0, ro, 0, Math.PI, false); s.absarc(0, 0, ri, Math.PI, 0, true);
        const eg = new T.ExtrudeGeometry(s, { depth: .2 + i * .2, bevelEnabled: false, curveSegments: 10 }); eg.rotateX(-Math.PI / 2);
        mesh(eg, mat(i % 2 ? MARBLE : MARBLE2), 0, 0, 0, g);
      }
      mesh(cyl(.95, .95, .06, 16), mat('#e9dcc0'), 0, .03, 0, g);
      mesh(new T.TorusGeometry(.95, .05, 4, 20), mat(MARBLE), 0, .06, 0, g).rotation.x = Math.PI / 2;
      mesh(box(2.4, .9, .25), mat(MARBLE2), 0, .45, .95, g);
      for (let i = 0; i < 4; i++) column(g, -.9 + i * .6, 0, .75, .85, .07);
      mesh(box(2.5, .12, .5), mat(MARBLE), 0, .97, .85, g);
      mesh(box(2.52, .05, .52), mat(BLUE), 0, 1.05, .85, g);
      for (const s of [-1, 1]) mesh(cone(.12, .3, 5), metal(GOLDC), s * 1.1, 1.2, .85, g);
      return bake(g);
    },
    react(o, W) { const p = o.getWorldPosition(new T.Vector3()); p.y += 1.5; W.burst(p, ['#ff5d7d', '#ffd166', '#ffffff', '#c77dff'], 60, 3.5); },
  },
  helios: {
    at: ['main', 5.0, -4.4],
    build() {
      const g = new T.Group();
      mesh(box(1.6, .25, 1.6), mat(MARBLE2), 0, .125, 0, g);
      mesh(box(1.2, .25, 1.2), mat(MARBLE), 0, .375, 0, g);
      mesh(cyl(.3, .36, 3.4, 12), mat(MARBLE), 0, 2.2, 0, g);
      mesh(box(.85, .2, .85), mat(MARBLE2), 0, 4.0, 0, g);
      mesh(new T.TorusGeometry(.33, .04, 4, 14), metal(GOLDC), 0, 3.6, 0, g).rotation.x = Math.PI / 2;
      mesh(cyl(.6, .25, .4, 10), metal(BRONZE), 0, 4.3, 0, g);
      const f = new T.Group(); f.position.y = 4.45; g.add(f);
      keep(noShadow(mesh(cone(.45, 1.1, 7), glow('#ff8a2a', .9, 1.6), 0, .5, 0, f)));
      keep(noShadow(mesh(cone(.26, .7, 7), glow('#ffe58a', 1, 1.6), 0, .35, 0, f)));
      const beam = new T.Group(); beam.position.y = 4.9; g.add(beam);
      const bm = new T.MeshBasicMaterial({ color: '#ffe3a0', transparent: true, opacity: .1, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
      for (const s of [1, -1]) { const cg = new T.ConeGeometry(1, 10, 12, 1, true); cg.translate(0, -5.5, 0); const c = keep(noShadow(new T.Mesh(cg, bm))); c.rotation.z = s * Math.PI / 2; beam.add(c); }
      bake(g);
      g.userData = { beam, bm, f };
      return g;
    },
    thumb() { const g = DEF.helios.build(); g.remove(g.userData.beam); return g; },
    tick(o, t, dt, W) { const m = o.userData.model.userData, f = o.userData.flash || 0; m.beam.rotation.y += dt * (.7 + f * 4); m.bm.opacity = W.night * .14 + f * .4; m.beam.visible = m.bm.opacity > .02; m.f.scale.set(1 + f * .6, 1 + Math.sin(t * 12) * .12 + f, 1 + f * .6); o.userData.flash = f * .96; },
    react(o) { o.userData.flash = 1; },
  },
  islet_e: { at: ['e', 0, 0], abs: true, gold: false, islet: 'e', build() { const g = new T.Group(); g.add(islandMesh(ISL.e)); g.add(bridge(ISL.main, ISL.e)); const t = tree(0, .8); t.position.set(ISL.e.x - 2.3, ISL.e.y, ISL.e.z - 1.2); g.add(t); return g; }, thumb() { return islandMesh({ ...ISL.e, x: 0, y: 0, z: 0 }); } },
  muses: {
    at: ['e', .1, -.1], ry: -.35, needs: 'islet_e',
    build() {
      const g = new T.Group();
      temple(g, { w: 2.6, d: 1.9, h: 1.3, nx: 6, peri: false, r: .1 });
      for (const s of [-1, 1]) {
        mesh(box(.9, 1.0, 1.3), mat(MARBLE2), s * 1.85, .5, -.3, g);
        mesh(box(1.0, .12, 1.4), mat(MARBLE), s * 1.85, 1.06, -.3, g);
        mesh(box(1.02, .06, 1.42), mat(BLUE), s * 1.85, 1.14, -.3, g);
        windows(g, [[s * 1.85, .55, .36, .3, .45]], '#ffe3a0');
      }
      mesh(box(1.4, .06, .55), mat('#53c6dd', { roughness: .2 }), 0, .04, 1.65, g);
      return bake(g);
    },
  },
  pegasus: {
    orbit: [13, 6.2, .1, 0],
    build() {
      const g = new T.Group(), Wt = mat('#fbf8f2'), Gd = metal(GOLDC);
      mesh(ico(1, 1), Wt, 0, 0, 0, g).scale.set(.46, .5, 1.0);
      mesh(ico(.42, 1), Wt, 0, .12, .72, g);
      const n = mesh(cyl(.19, .27, .9, 7), Wt, 0, .55, 1.05, g); n.rotation.x = .65;
      const h = mesh(box(.28, .3, .62), Wt, 0, .98, 1.45, g); h.rotation.x = .55;
      for (const s of [-1, 1]) { const e = mesh(cone(.05, .18, 4), Wt, s * .08, 1.2, 1.32, g); e.rotation.x = -.3; }
      for (let i = 0; i < 4; i++) { const m = mesh(cone(.07, .28, 4), Gd, 0, .55 + i * .14, .82 + i * .14, g); m.rotation.x = -.9; }
      for (const s of [-1, 1]) {
        const f = mesh(cyl(.07, .05, .8, 5), Wt, s * .2, -.48, .62, g); f.rotation.x = -.8;
        const b = mesh(cyl(.07, .05, .8, 5), Wt, s * .2, -.48, -.6, g); b.rotation.x = .8;
        mesh(box(.1, .08, .12), Gd, s * .2, -.8, .92, g); mesh(box(.1, .08, .12), Gd, s * .2, -.8, -.9, g);
      }
      const tl = mesh(cone(.16, 1.0, 6), Gd, 0, -.05, -1.35, g); tl.rotation.x = -2.1;
      const wings = [];
      for (const s of [-1, 1]) {
        const p = new T.Group(); p.position.set(s * .3, .38, .25); p.userData.s = s; p.userData.live = true; g.add(p); wings.push(p);
        [1.7, 1.4, 1.1, .75].forEach((len, i) => mesh(box(len, .05, .3), i === 0 ? Gd : Wt, s * len / 2, 0, -i * .24, p));
      }
      bake(g);
      g.userData.wings = wings;
      return g;
    },
    tick(o, t) {
      const r = o.userData.rise || 0, m = o.userData.model;
      m.position.y = Math.sin(t * .8) * .4 + Math.sin(Math.min(1, r) * Math.PI) * 5;
      m.userData.wings.forEach(w => { w.rotation.z = w.userData.s * (Math.sin(t * (4 + r * 6)) * .55 + .15); });
      if (r) o.userData.rise = r >= 1 ? 0 : r + .006;
    },
    react(o) { if (!o.userData.rise) o.userData.rise = .001; },
  },
  casino: {
    at: ['main', .6, -1.4],
    build() {
      const g = new T.Group();
      for (let i = 0; i < 3; i++) mesh(cyl(2.55 - i * .15, 2.6 - i * .15, .14, 18), mat(i % 2 ? MARBLE : MARBLE2), 0, .07 + i * .14, 0, g);
      mesh(cyl(1.6, 1.6, 1.6, 18), mat(MARBLE2), 0, 1.22, 0, g);
      for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; if (Math.abs(a - Math.PI / 2) < .3) continue; column(g, Math.cos(a) * 1.98, .42, Math.sin(a) * 1.98, 1.5, .1); }
      mesh(cyl(2.2, 2.2, .24, 18), mat(MARBLE), 0, 2.12, 0, g);
      mesh(cyl(2.22, 2.22, .08, 18), mat(BLUE), 0, 2.27, 0, g);
      mesh(new T.SphereGeometry(1.65, 18, 8, 0, TAU, 0, Math.PI / 2), metal('#e8bf5a'), 0, 2.3, 0, g);
      mesh(cyl(.18, .22, .45, 8), metal(GOLDC), 0, 4.1, 0, g);
      mesh(ico(.2, 1), metal('#b8862b'), 0, 4.45, 0, g);
      mesh(box(.75, 1.15, .08), mat('#3a0f19'), 0, .99, 1.62, g);
      mesh(box(.95, .12, .1), metal(GOLDC), 0, 1.62, 1.63, g);
      const sign = keep(noShadow(new T.Mesh(new T.PlaneGeometry(1.3, .32), new T.MeshBasicMaterial({ map: canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#3a0f19'; c.fillRect(0, 0, w, h); c.fillStyle = '#f3d27a'; c.font = '40px Limelight, Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CASINO', w / 2, h / 2 + 2); }) }))));
      sign.position.set(0, 1.86, 1.65); g.add(sign);
      const A = glow('#fff6b0', .4, 1.8), B = new T.MeshStandardMaterial({ color: '#fff6b0', emissive: '#fff6b0', emissiveIntensity: .4, flatShading: true });
      for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; keep(noShadow(mesh(ico(.07, 0), i % 2 ? A : B, Math.cos(a) * 2.25, 2.33, Math.sin(a) * 2.25, g))); }
      bake(g);
      g.userData = { A, B };
      return g;
    },
    tick(o, t, dt, W) { const m = o.userData.model.userData, b = o.userData.boost || 0, sp = 3 + b * 14, base = .3 + W.night * 1.6; m.A.emissiveIntensity = base * (.5 + .5 * Math.sin(t * sp)) + b; m.B.emissiveIntensity = base * (.5 - .5 * Math.sin(t * sp)) + b; o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; },
  },
  trireme: {
    orbit: [17, 3.4, -.07, 2],
    build() {
      const g = new T.Group();
      const s = new T.Shape();
      [[-2.45, 1.25], [-2.1, .55], [-1.5, 0], [1.6, 0], [2.6, .18], [1.95, .4], [2.15, .95], [1.7, .72], [-1.9, .72]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
      s.closePath();
      const hg = new T.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false }); hg.translate(0, -.5, -.5); hg.rotateY(-Math.PI / 2);
      mesh(hg, mat('#7a4a2a'), 0, 0, 0, g);
      mesh(box(1.02, .12, 3.6), mat(BLUE), 0, .12, -.1, g);
      mesh(box(.9, .06, 3.6), mat('#a8794a'), 0, .2, -.1, g);
      for (const x of [-.52, .52]) { mesh(cyl(.09, .09, .03, 10), mat('#ffffff'), x, -.05, 1.75, g).rotation.z = Math.PI / 2; mesh(cyl(.045, .045, .04, 8), mat('#15171c'), x * 1.02, -.05, 1.75, g).rotation.z = Math.PI / 2; }
      mesh(cyl(.05, .07, 2.8, 6), mat('#6e4a2a'), 0, 1.6, .2, g);
      mesh(box(2.6, .06, .06), mat('#6e4a2a'), 0, 3.0, .2, g);
      const sail = keep(noShadow(new T.Mesh(new T.PlaneGeometry(2.4, 1.8, 6, 3), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .8, map: canvasTex(256, 192, (c, w, h) => {
        for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff8e6' : '#c8102e'; c.fillRect(i * w / 6, 0, w / 6, h); }
        c.fillStyle = '#f3d27a'; c.beginPath(); c.arc(w / 2, h / 2, 42, 0, TAU); c.fill();
        c.strokeStyle = '#f3d27a'; c.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 50, h / 2 + Math.sin(a) * 50); c.lineTo(w / 2 + Math.cos(a) * 70, h / 2 + Math.sin(a) * 70); c.stroke(); }
      }) }))));
      const sp = sail.geometry.attributes.position; for (let i = 0; i < sp.count; i++) sp.setZ(i, .25 * Math.cos(sp.getX(i) / 2.4 * Math.PI));
      sail.position.set(0, 2.05, .25); g.add(sail);
      const banner = keep(noShadow(new T.Mesh(new T.PlaneGeometry(2.9, .42), new T.MeshBasicMaterial({ map: nameTex('Mon Olympe') }))));
      banner.position.set(.512, .52, -.15); banner.rotation.y = Math.PI / 2; g.add(banner);
      const b2 = banner.clone(); b2.position.x = -.512; b2.rotation.y = -Math.PI / 2; g.add(b2);
      const oars = [];
      for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) {
        const p = new T.Group(); p.position.set(sd * .5, .3, -1.3 + i * .5); p.userData = { sd, live: true }; g.add(p);
        mesh(cyl(.025, .025, 1.6, 4), mat('#a8794a'), sd * .55, -.35, 0, p).rotation.z = sd * 1.0; oars.push(p);
      }
      bake(g);
      g.userData = { banner, oars };
      return g;
    },
    tick(o, t) { const b = o.userData.boost || 0, m = o.userData.model; m.userData.oars.forEach(p => { p.rotation.x = Math.sin(t * (3 + b * 6)) * .4; p.rotation.y = p.userData.sd * Math.cos(t * (3 + b * 6)) * .12; }); m.position.y = Math.sin(t * .6) * .3; m.rotation.z = Math.sin(t * .7) * .04; o.userData.speed = 1 + b * 5; o.userData.boost = b * .985; },
    react(o) { o.userData.boost = 1; },
  },
  islet_w: { at: ['w', 0, 0], abs: true, gold: false, islet: 'w', build() { const g = new T.Group(); g.add(islandMesh(ISL.w)); g.add(bridge(ISL.main, ISL.w)); return g; }, thumb() { return islandMesh({ ...ISL.w, x: 0, y: 0, z: 0 }); } },
  ace: {
    at: ['main', 2.8, 1.8], ry: .35,
    build() {
      const g = new T.Group();
      mesh(box(1.25, .5, 1.25), mat(MARBLE2), 0, .25, 0, g);
      mesh(box(1.05, .16, 1.05), mat(MARBLE), 0, .58, 0, g);
      mesh(box(1.27, .06, 1.27), mat(BLUE), 0, .47, 0, g);
      const face = canvasTex(256, 372, (c, w, h) => {
        c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#d9b464'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20);
        c.fillStyle = '#15171c'; c.font = '800 62px Outfit, Arial, sans-serif'; c.textAlign = 'center'; c.fillText('A', 44, 76);
        spade(c, 22, 86, 44, '#15171c'); spade(c, w / 2 - 62, h / 2 - 62, 124, '#15171c');
      });
      const back = canvasTex(64, 92, (c, w, h) => { c.fillStyle = '#2f5fa8'; c.fillRect(0, 0, w, h); meander(c, 6, 8, w - 12, 8, '#f3d27a'); meander(c, 6, h - 16, w - 12, 8, '#f3d27a'); c.strokeStyle = '#d9b464'; c.lineWidth = 4; c.strokeRect(3, 3, w - 6, h - 6); spade(c, w / 2 - 14, h / 2 - 14, 28, '#f3d27a'); });
      const side = mat('#f2ead8');
      const card = keep(mesh(box(1.3, 1.88, .08), [side, side, side, side, new T.MeshStandardMaterial({ map: face, roughness: .5 }), new T.MeshStandardMaterial({ map: back, roughness: .5 })], 0, 1.62, 0));
      const pivot = new T.Group(); pivot.add(card); g.add(pivot); card.rotation.z = -.08;
      bake(g);
      g.userData.pivot = pivot;
      return g;
    },
    tick(o, t, dt) { const s = o.userData.spin || 0, p = o.userData.model.userData.pivot; p.rotation.y = Math.sin(t * .5) * .5 + ease(Math.min(1, s)) * TAU * 2; if (s) o.userData.spin = s >= 1 ? 0 : s + dt * .6; },
    react(o) { if (!o.userData.spin) o.userData.spin = .001; },
  },
  zeus: {
    at: ['w', 0, -.1], ry: .4, needs: 'islet_w',
    build() {
      const g = new T.Group();
      const top = temple(g, { w: 3.1, d: 4.2, h: 1.9, nx: 6, nz: 8, peri: true, r: .13 });
      brazier(g, -1.2, 0, 2.75, 1); brazier(g, 1.2, 0, 2.75, 1);
      const b = keep(new T.Mesh(boltShape(), metal('#f2c75c'))); b.scale.setScalar(.45); b.position.set(0, top + .55, 0); b.castShadow = true; g.add(b);
      bake(g);
      g.userData.bolt = b; g.userData.top = top;
      return g;
    },
    tick(o, t) { const u = o.userData.model.userData; u.bolt.rotation.y = t * .8; flicker(u.flames, t); },
    react(o, W) { const m = o.userData.model; W.strike(m.localToWorld(new T.Vector3(0, m.userData.top + .4, 0))); },
  },
  bolt: {
    at: ['main', -5.9, -.2], ry: .8,
    build() {
      const g = new T.Group();
      mesh(box(1.1, .2, 1.1), mat(MARBLE2), 0, .1, 0, g);
      mesh(box(.8, .7, .8), mat(MARBLE), 0, .55, 0, g);
      mesh(box(.82, .08, .82), mat(BLUE), 0, .82, 0, g);
      mesh(box(.95, .1, .95), mat(MARBLE2), 0, .95, 0, g);
      const b = keep(new T.Mesh(boltShape(), glow('#ffe58a', .6, 1.4))); b.scale.setScalar(.55); b.position.y = 1.85; b.castShadow = true; g.add(b);
      bake(g);
      g.userData.bolt = b;
      return g;
    },
    tick(o, t) { const b = o.userData.model.userData.bolt; b.rotation.y = t * 1.2; b.position.y = 1.85 + Math.sin(t * 2) * .12; },
    react(o, W) { const p = o.getWorldPosition(new T.Vector3()); for (let i = 0; i < 3; i++) setTimeout(() => W.strike(p.clone().add(new T.Vector3(Math.cos(i * 2.1) * 4, 2 + i * 1.5, Math.sin(i * 2.1) * 4)), i > 0), i * 230); },
  },
  iris: {
    abs: true, gold: false,
    build() {
      const g = new T.Group(), cols = ['#ff4d4d', '#ff9f43', '#ffd166', '#5fd068', '#4aa3ff', '#6a5cff', '#c77dff'];
      cols.forEach((c, i) => g.add(keep(noShadow(new T.Mesh(new T.TorusGeometry(17 - i * .32, .17, 4, 56, Math.PI), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, depthWrite: false }))))));
      g.position.set(0, -3, -9); g.scale.set(1, .62, 1);
      return g;
    },
    thumb() { const g = DEF.iris.build(); g.position.set(0, 0, 0); return g; },
    tick(o, t) { const b = o.userData.boost || 0; o.userData.model.children.forEach((m, i) => { m.material.opacity = .42 + .12 * Math.sin(t * 1.4 - i * .6) + b * .4 * Math.max(0, Math.sin(t * 8 - i)); }); o.userData.boost = b * .98; },
    react(o) { o.userData.boost = 1; },
  },
};
const IDS = Object.keys(DEF);

/* ---------- Le monde ---------- */
let renderer = null, scene, camera, sun, hemi, stars, cloudRing, seaClouds, fogCol, host = null, io = null, ro = null;
let raf = 0, last = 0, clock = 0, onScreen = true, ghostsOn = false, pending = null, nightT = 0;
const W = { night: 0, flash: 0, strike: null, burst: null };
const objs = {}, ghostObjs = {}, pops = [], bolts = [], bursts = [], sparkles = [];
let owned = {};
const opts = { onTap() {}, onGhost() {}, onSky() {}, sfx() {} };
const cam = { theta: .55, phi: 1.12, zoom: 1, ext: 10, cx: 0, cz: 0, tcx: 0, tcz: 0, vel: 0, idle: 99, turn: null };
const islands = {};
const DAY = { fog: new T.Color('#f3e7cf'), sun: new T.Color('#fff1d6'), hemiS: new T.Color('#cfe8ff'), hemiG: new T.Color('#e9c9a0') };
const NIGHT = { fog: new T.Color('#25305c'), sun: new T.Color('#9fb4ff'), hemiS: new T.Color('#3a4a8a'), hemiG: new T.Color('#1a1f3a') };

function makeEnv(rd) {
  const pm = new T.PMREMGenerator(rd), s = new T.Scene();
  const g = new T.SphereGeometry(10, 24, 12), col = [], p = g.attributes.position, c = new T.Color();
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; c.set(y > 0 ? '#9ccff0' : '#f2dcb8').lerp(new T.Color('#ffffff'), 1 - Math.abs(y)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const l = new T.Mesh(new T.SphereGeometry(1.5, 8, 6), new T.MeshBasicMaterial({ color: '#ffffff' })); l.material.color.multiplyScalar(6); l.position.set(5, 7, 4); s.add(l);
  const tex = pm.fromScene(s, .04).texture; pm.dispose();
  return tex;
}

function init(o) {
  Object.assign(opts, o || {});
  if (renderer) return true;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('webgl');
  } catch (e) { renderer = null; return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;outline:none';
  el.setAttribute('aria-label', 'Ton Olympe en 3D : glisse pour tourner, pince pour zoomer, touche un élément');
  el.setAttribute('role', 'img');

  scene = new T.Scene();
  scene.environment = makeEnv(renderer);
  fogCol = DAY.fog.clone(); scene.fog = new T.Fog(fogCol, 40, 120);
  camera = new T.PerspectiveCamera(40, 1, .5, 400);
  hemi = new T.HemisphereLight(DAY.hemiS, DAY.hemiG, .75); scene.add(hemi);
  sun = new T.DirectionalLight(DAY.sun, 1.9); sun.position.set(14, 24, 10); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 21, bottom: -21, near: 2, far: 70 });
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03;
  scene.add(sun);

  islands.main = islandMesh(ISL.main); scene.add(islands.main);
  const R = rng(3);
  cloudRing = new T.Group(); scene.add(cloudRing);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + R() * .3, d = 24 + R() * 12, p = cloudPuff(R, 1.2 + R() * 1.4); p.position.set(Math.cos(a) * d, -5 + R() * 10, Math.sin(a) * d); p.rotation.y = R() * TAU; cloudRing.add(p); }
  bake(cloudRing, true);
  seaClouds = new T.Group(); scene.add(seaClouds);
  for (let i = 0; i < 46; i++) { const a = R() * TAU, d = 4 + Math.sqrt(R()) * 55, p = cloudPuff(R, 2.5 + R() * 3.5, true); p.position.set(Math.cos(a) * d, -17 - R() * 3, Math.sin(a) * d); p.rotation.y = R() * TAU; seaClouds.add(p); }
  bake(seaClouds, true);
  const sp = [];
  for (let i = 0; i < 600; i++) { const a = R() * TAU, y = .05 + R() * .95, r = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * r * 150, y * 150 - 10, Math.sin(a) * r * 150); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  stars = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 1.6, map: dot(), transparent: true, opacity: 0, depthWrite: false, fog: false }));
  scene.add(stars);
  W.strike = strike; W.burst = burst;

  bindControls(el);
  document.addEventListener('visibilitychange', kick);
  ro = new ResizeObserver(resize);
  io = new IntersectionObserver(es => { onScreen = es.some(e => e.isIntersecting); kick(); });
  return true;
}

/* ---------- Placement ---------- */
function slotPos(id) {
  const d = DEF[id]; if (!d.at) return null;
  const I = ISL[d.at[0]];
  return new T.Vector3(I.x + d.at[1], I.y, I.z + d.at[2]);
}
function buildObj(id) {
  const d = DEF[id], wrap = new T.Group(), model = d.build();
  wrap.userData = { id, model };
  if (d.orbit) { const [r, y, sp, ph] = d.orbit; model.position.x = r; wrap.position.y = y; wrap.rotation.y = ph; model.rotation.y = sp > 0 ? Math.PI : 0; }
  else if (!d.abs) { wrap.position.copy(slotPos(id)); wrap.rotation.y = d.ry || 0; }
  wrap.add(model);
  return wrap;
}
function setGold(o, on) {
  if (!!o.userData.gold === on) return;
  o.userData.gold = on;
  o.userData.model.traverse(m => {
    if (!m.isMesh || m.userData.keep) return;
    if (on) { m.userData.orig = m.material; const c = m.material.color; m.material = c && (c.r * .3 + c.g * .59 + c.b * .11) < .25 ? GOLD_D : GOLD; }
    else if (m.userData.orig) { m.material = m.userData.orig; delete m.userData.orig; }
  });
  if (on) {
    const b = new T.Box3().setFromObject(o.userData.model), sz = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
    o.userData.model.worldToLocal(c);
    const p = [];
    for (let i = 0; i < 26; i++) p.push(c.x + (Math.random() - .5) * sz.x * 1.1, c.y + (Math.random() - .35) * sz.y, c.z + (Math.random() - .5) * sz.z * 1.1);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    const s = new T.Points(g, new T.PointsMaterial({ color: '#fff3c4', size: .35, map: dot(), transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    o.userData.model.add(s); sparkles.push(s); o.userData.spark = s;
  } else if (o.userData.spark) { o.userData.spark.parent.remove(o.userData.spark); sparkles.splice(sparkles.indexOf(o.userData.spark), 1); o.userData.spark = null; }
}
function ghostMesh(id) {
  const d = DEF[id], big = !!d.islet, g = new T.Group();
  const m = new T.MeshBasicMaterial({ color: '#f3d27a', transparent: true, opacity: .85, depthWrite: false });
  const ring = new T.Mesh(new T.TorusGeometry(big ? 2.2 : .55, big ? .1 : .07, 6, 32), m); ring.rotation.x = Math.PI / 2; g.add(ring);
  const plus = new T.Group(); plus.position.y = big ? 1.6 : .9; g.add(plus);
  plus.add(new T.Mesh(box(.5, .12, .12), m)); plus.add(new T.Mesh(box(.12, .5, .12), m));
  const hit = new T.Mesh(cyl(big ? 2.4 : .8, big ? 2.4 : .8, 2.2, 8), new T.MeshBasicMaterial({ visible: false })); hit.position.y = 1; g.add(hit);
  if (big) { const R = rng(id.length * 7), cm = new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .55, flatShading: true }); for (let i = 0; i < 5; i++) { const p = cloudPuff(R, .9, false, cm); p.position.set((i - 2) * 1.1, -.6, (R() - .5)); g.add(p); } }
  g.position.copy(slotPos(id)); if (big) g.position.y += .2;
  g.userData = { ghost: id, plus, ring };
  return g;
}
function refreshGhosts() {
  for (const id of IDS) {
    const d = DEF[id];
    const want = ghostsOn && d.at && !owned[id] && (!d.needs || owned[d.needs]);
    if (want && !ghostObjs[id]) { ghostObjs[id] = ghostMesh(id); scene.add(ghostObjs[id]); }
    else if (!want && ghostObjs[id]) { scene.remove(ghostObjs[id]); delete ghostObjs[id]; }
  }
}
function frame() {
  const e = !!owned.islet_e, w = !!owned.islet_w;
  cam.tcx = e && !w ? 4.3 : w && !e ? -4.3 : 0; cam.tcz = e && !w ? 1.4 : w && !e ? -1 : 0;
  cam.ext = e && w ? 17 : e || w ? 12.6 : 9.6;
}
function set(items) {
  owned = {};
  for (const id of IDS) if (items && items[id] && (!DEF[id].needs || items[DEF[id].needs])) owned[id] = items[id];
  for (const id of IDS) {
    const want = owned[id];
    if (want && !objs[id]) { objs[id] = buildObj(id); scene.add(objs[id]); }
    else if (!want && objs[id]) { scene.remove(objs[id]); delete objs[id]; }
    if (objs[id] && DEF[id].gold !== false) setGold(objs[id], !!(want && want.g));
  }
  if (objs.trireme && pending !== null) setName(pending);
  refreshGhosts(); frame(); kick();
}
function pop(id) {
  const o = objs[id]; if (!o) return;
  pops.push({ o, t: 0 });
  const d = DEF[id], p = o.getWorldPosition(new T.Vector3()); p.y += 1.5;
  if (d.orbit) p.copy(o.userData.model.getWorldPosition(new T.Vector3()));
  if (d.islet) { const I = ISL[d.islet]; p.set(I.x, I.y + 1.5, I.z); }
  burst(p, ['#f3d27a', '#ffffff', '#ffd166'], 70, 4);
  if (d.islet) cam.turn = Math.atan2(ISL[d.islet].x, ISL[d.islet].z + 8);
  else if (!d.orbit && !d.abs) cam.turn = Math.atan2(p.x - cam.cx, p.z - cam.cz);
  cam.idle = 0; kick();
}
function setName(name) {
  pending = name;
  const o = objs.trireme; if (!o) return;
  const m = o.userData.model.userData.banner.material;
  if (m.map) m.map.dispose();
  m.map = nameTex(name || 'Mon Olympe'); m.needsUpdate = true;
}

/* ---------- Foudre et étincelles ---------- */
function strike(to, quiet) {
  const top = to.clone().add(new T.Vector3((Math.random() - .5) * 8, 24, (Math.random() - .5) * 8)), pts = [];
  for (let i = 0; i <= 14; i++) { const p = new T.Vector3().lerpVectors(top, to, i / 14); if (i && i < 14) { p.x += (Math.random() - .5) * 1.8; p.z += (Math.random() - .5) * 1.8; } pts.push(p); }
  const path = new T.CurvePath(); for (let i = 0; i < 14; i++) path.add(new T.LineCurve3(pts[i], pts[i + 1]));
  const g = new T.Group();
  const core = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, fog: false });
  const halo = new T.MeshBasicMaterial({ color: '#8fc4ff', transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, fog: false });
  g.add(new T.Mesh(new T.TubeGeometry(path, 42, .07, 4), core), new T.Mesh(new T.TubeGeometry(path, 42, .32, 5), halo));
  const k = 4 + Math.floor(Math.random() * 6), f = [pts[k]]; // une branche
  for (let i = 1; i < 5; i++) f.push(f[i - 1].clone().add(new T.Vector3((Math.random() - .3) * 1.5, -1.4, (Math.random() - .3) * 1.5)));
  const fp = new T.CurvePath(); for (let i = 0; i < 4; i++) fp.add(new T.LineCurve3(f[i], f[i + 1]));
  g.add(new T.Mesh(new T.TubeGeometry(fp, 12, .04, 3), core));
  scene.add(g); bolts.push({ g, t: 0, core, halo });
  W.flash = 1;
  burst(to, ['#ffffff', '#9fd0ff', '#f3d27a'], 50, 5);
  if (!quiet) opts.sfx('thunder');
  kick();
}
function burst(p, cols, n = 110, speed = 7) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), v = [], c = new T.Color();
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * TAU, r = Math.sqrt(1 - u * u), s = speed * (.75 + Math.random() * .3);
    v.push(Math.cos(a) * r * s, u * s, Math.sin(a) * r * s);
    pos.set([p.x, p.y, p.z], i * 3); c.set(cols[i % cols.length]); col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3));
  const pts = new T.Points(g, new T.PointsMaterial({ size: .5, map: dot(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }));
  scene.add(pts); bursts.push({ pts, v, t: 0 });
}
function autoBolts(dt) {
  if (!objs.bolt || W.night < .5) return;
  W.boltT = (W.boltT === undefined ? 3 : W.boltT) - dt;
  if (W.boltT > 0) return;
  W.boltT = 5 + Math.random() * 7;
  const a = Math.random() * TAU, d = 26 + Math.random() * 14;
  strike(new T.Vector3(Math.cos(a) * d, -8, Math.sin(a) * d), true);
}

/* ---------- Contrôles : glisser pour tourner, pincer pour zoomer, toucher ---------- */
function bindControls(el) {
  const P = new Map(); let st = 0, moved = 0, pd = 0, z0 = 1;
  const dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  el.addEventListener('pointerdown', e => {
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (P.size === 1) { st = performance.now(); moved = 0; }
    else if (P.size === 2) { pd = dist(); z0 = cam.zoom; moved = 99; }
    cam.vel = 0; cam.idle = 0; cam.turn = null;
  });
  el.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (P.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 6) return;
      cam.theta -= dx * .009; cam.vel = -dx * .009;
      if (host && host.dataset.tilt) cam.phi = clamp(cam.phi - dy * .006, .55, 1.4);
    } else if (P.size === 2 && host && host.dataset.tilt) cam.zoom = clamp(z0 * pd / Math.max(20, dist()), .4, 1.45);
    cam.idle = 0; kick();
  });
  const up = e => {
    if (!P.has(e.pointerId)) return;
    const single = P.size === 1; P.delete(e.pointerId);
    if (e.type === 'pointerup' && single && moved < 8 && performance.now() - st < 450) tap(e);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
  el.addEventListener('wheel', e => { if (!host || !host.dataset.tilt) return; e.preventDefault(); cam.zoom = clamp(cam.zoom * (1 + e.deltaY * .0012), .4, 1.45); cam.idle = 0; kick(); }, { passive: false });
}
const ray = new T.Raycaster(), ndc = new T.Vector2();
function tap(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const roots = [islands.main, ...Object.values(objs), ...Object.values(ghostObjs)];
  const hits = ray.intersectObjects(roots, true).filter(h => !h.object.isPoints && !(h.object.material && h.object.material.transparent && !(h.object.parent && h.object.parent.userData.ghost)));
  for (const h of hits) {
    let o = h.object;
    while (o && !o.userData.id && !o.userData.ghost) o = o.parent;
    if (o && o.userData.ghost) { opts.onGhost(o.userData.ghost); return; }
    if (o && !DEF[o.userData.id].islet) { react(o.userData.id); return; }
    // le sol d'un îlot : avec la foudre de Zeus, l'éclair tombe là où on a touché
    if (objs.bolt) strike(h.point);
    return;
  }
  if (objs.bolt) { const to = ray.ray.at(camDist() * .85, new T.Vector3()); to.y = Math.max(to.y, 2); strike(to); }
  opts.onSky();
}
function react(id) {
  const o = objs[id], d = DEF[id]; if (!o) return;
  if (d.react) d.react(o, W);
  pops.push({ o, t: .55, small: true });
  opts.onTap(id); kick();
}

/* ---------- Caméra et boucle ---------- */
function camDist() {
  const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  return Math.max(cam.ext / Math.tan(hf / 2), cam.ext * .78 / Math.tan(vf / 2)) * cam.zoom;
}
function placeCam() {
  const r = camDist();
  camera.position.set(cam.cx + r * Math.sin(cam.phi) * Math.sin(cam.theta), .4 + r * Math.cos(cam.phi), cam.cz + r * Math.sin(cam.phi) * Math.cos(cam.theta));
  camera.lookAt(cam.cx, -.6 + (1 - cam.zoom) * 1.2, cam.cz);
  scene.fog.near = r * .9; scene.fog.far = r + 85;
}
function tick(dt) {
  clock += dt;
  W.night += clamp(nightT - W.night, -dt * .8, dt * .8);
  const k = W.night, fl = W.flash; W.flash *= Math.exp(-dt * 7);
  fogCol.copy(DAY.fog).lerp(NIGHT.fog, k); scene.fog.color.copy(fogCol);
  sun.color.copy(DAY.sun).lerp(NIGHT.sun, k); sun.intensity = 1.9 - k * 1.5 + fl * 1.5;
  hemi.color.copy(DAY.hemiS).lerp(NIGHT.hemiS, k); hemi.groundColor.copy(DAY.hemiG).lerp(NIGHT.hemiG, k); hemi.intensity = .75 - k * .4 + fl * 2.2;
  stars.material.opacity = k; stars.rotation.y += dt * .004;
  for (const m of glows) m.emissiveIntensity = m.userData.base + k * m.userData.night;
  for (const m of mats.values()) if (!m.userData.base) m.envMapIntensity = .55 - k * .35;
  GOLD.envMapIntensity = GOLD_D.envMapIntensity = 1.2 - k * .6;

  cam.idle += dt;
  if (cam.turn !== null) { let d = cam.turn - cam.theta; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI; cam.theta += d * Math.min(1, dt * 2.2); if (Math.abs(d) < .01) cam.turn = null; }
  else if (Math.abs(cam.vel) > .0005) { cam.theta += cam.vel; cam.vel *= .92; }
  else if (cam.idle > 3) cam.theta += dt * .06;
  cam.cx += (cam.tcx - cam.cx) * Math.min(1, dt * 2); cam.cz += (cam.tcz - cam.cz) * Math.min(1, dt * 2);
  placeCam();

  cloudRing.rotation.y += dt * .012; seaClouds.rotation.y -= dt * .004;
  for (const I of Object.values(islands)) I.children.forEach(c => { if (c.userData.floaty !== undefined) c.position.y += Math.sin(clock * .8 + c.userData.floaty) * .002; });
  for (const id in objs) {
    const o = objs[id], d = DEF[id];
    if (d.orbit) o.rotation.y += dt * d.orbit[2] * (o.userData.speed || 1);
    if (d.tick) d.tick(o, clock, dt, W);
  }
  for (const id in ghostObjs) { const u = ghostObjs[id].userData; u.ring.scale.setScalar(1 + Math.sin(clock * 3) * .12); u.plus.rotation.y += dt * 1.5; u.plus.position.y = (DEF[id].islet ? 1.6 : .9) + Math.sin(clock * 2) * .12; }
  for (const s of sparkles) s.material.size = .22 + .18 * Math.abs(Math.sin(clock * 3));
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; p.t += dt;
    const k2 = p.small ? 1 + Math.sin(Math.min(1, (p.t - .55) / .45) * Math.PI) * .08 : elastic(Math.min(1, p.t / .9));
    p.o.scale.setScalar(Math.max(.001, k2));
    if (p.t >= (p.small ? 1 : .9)) { p.o.scale.setScalar(1); pops.splice(i, 1); }
  }
  autoBolts(dt);
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i]; b.t += dt;
    const on = b.t < .5 ? (Math.random() < .75 ? 1 : .2) : Math.max(0, 1 - (b.t - .5) / .25);
    b.core.opacity = on; b.halo.opacity = .4 * on;
    if (b.t > .75) { scene.remove(b.g); b.g.children.forEach(c => c.geometry.dispose()); b.core.dispose(); b.halo.dispose(); bolts.splice(i, 1); }
  }
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i]; b.t += dt;
    const p = b.pts.geometry.attributes.position, f = Math.exp(-dt * 1.6);
    for (let j = 0; j < b.v.length; j += 3) { b.v[j] *= f; b.v[j + 1] = b.v[j + 1] * f - dt * 3.2; b.v[j + 2] *= f; p.array[j] += b.v[j] * dt; p.array[j + 1] += b.v[j + 1] * dt; p.array[j + 2] += b.v[j + 2] * dt; }
    p.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - b.t / 2);
    if (b.t > 2) { scene.remove(b.pts); b.pts.geometry.dispose(); b.pts.material.dispose(); bursts.splice(i, 1); }
  }
}
const running = () => renderer && host && host.isConnected && onScreen && document.visibilityState !== 'hidden' && host.offsetParent !== null;
function loop(now) {
  raf = 0;
  if (!running()) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  tick(dt); renderer.render(scene, camera);
  raf = requestAnimationFrame(loop);
}
function kick() { if (!raf && running()) { last = performance.now(); raf = requestAnimationFrame(loop); } }
function resize() {
  if (!host) return;
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  placeCam(); renderer.render(scene, camera); kick();
}
function attach(el, o = {}) {
  if (!renderer) return;
  if (host !== el) {
    if (host) { ro.unobserve(host); io.unobserve(host); }
    host = el; el.appendChild(renderer.domElement); ro.observe(el); io.observe(el);
  }
  if (o.tilt) el.dataset.tilt = '1'; else delete el.dataset.tilt;
  renderer.domElement.style.touchAction = o.tilt ? 'none' : 'pan-y';
  if (!o.tilt) { cam.phi = 1.12; cam.zoom = 1; }
  ghostsOn = !!o.ghosts; refreshGhosts();
  resize(); kick();
}

/* ---------- Photo et vignettes ---------- */
function snapshot(w, h) {
  const pr = renderer.getPixelRatio(), sz = renderer.getSize(new T.Vector2()), zoom = cam.zoom, ghosts = ghostsOn;
  ghostsOn = false; refreshGhosts(); cam.zoom = Math.min(1, zoom);
  renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); placeCam();
  renderer.render(scene, camera);
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(renderer.domElement, 0, 0);
  ghostsOn = ghosts; refreshGhosts(); cam.zoom = zoom;
  renderer.setPixelRatio(pr); renderer.setSize(sz.x, sz.y, false); camera.aspect = sz.x / sz.y; camera.updateProjectionMatrix(); placeCam(); renderer.render(scene, camera);
  return c;
}
function thumbs(size = 144) {
  const out = {};
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return out; }
  r.setSize(size, size); r.setClearColor(0, 0);
  const s = new T.Scene(), c = new T.PerspectiveCamera(32, 1, .1, 200);
  s.environment = makeEnv(r);
  s.add(new T.HemisphereLight('#ffffff', '#e9c9a0', 1.2)); const l = new T.DirectionalLight('#fff1d6', 2.2); l.position.set(4, 8, 6); s.add(l);
  for (const id of IDS) {
    const d = DEF[id], m = (d.thumb || d.build)();
    if (d.orbit) m.rotation.y = d.orbit[2] > 0 ? -2.2 : .9;
    s.add(m);
    const b = new T.Box3().setFromObject(m), ctr = b.getCenter(new T.Vector3()), rad = b.getBoundingSphere(new T.Sphere()).radius;
    const dist = rad / Math.sin(c.fov * Math.PI / 360) * .92;
    c.position.copy(ctr).add(new T.Vector3(.55, .45, 1).normalize().multiplyScalar(dist)); c.lookAt(ctr);
    r.render(s, c); out[id] = r.domElement.toDataURL('image/png');
    s.remove(m);
  }
  s.environment.dispose(); r.dispose(); try { r.forceContextLoss(); } catch (e) {}
  return out;
}

window.Royaume = {
  init, attach, set, pop, setName, snapshot, thumbs, react, IDS,
  setNight(on) { nightT = on ? 1 : 0; kick(); },
  setNightNow(on) { nightT = W.night = on ? 1 : 0; kick(); },
};
})();
