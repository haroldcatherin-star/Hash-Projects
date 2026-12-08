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
const BRONZE = '#b07a3a', GOLDC = '#e8bf5a';
/* Thèmes de pierre : changent le marbre, la frise, le toit et les veines de tout l'Olympe */
const THEMES = {
  marbre: { stone: '#f4efe6', stone2: '#e2d9c8', frieze: '#2f5fa8', roof: '#e2d9c8', vein: '#8e8a84', vk: .3, rough: .55, glow: 0 },
  rose: { stone: '#f6e0d8', stone2: '#e9c3b6', frieze: '#7a2a45', roof: '#c4664a', vein: '#a4605a', vk: .42, rough: .5, glow: 0 },
  lapis: { stone: '#edf1f8', stone2: '#cdd8ee', frieze: '#1d3f9e', roof: '#284d9c', vein: '#6f8cc8', vk: .45, rough: .42, glow: 0 },
  obsidienne: { stone: '#2e2c35', stone2: '#3d3a47', frieze: '#d9b464', roof: '#1f1e25', vein: '#f0c35a', vk: .85, rough: .26, glow: 1.6 },
};
let MARBLE, MARBLE2, BLUE, ROOF, MROUGH, curTheme = '', themeGlow = 0;
const VEIN = { value: new T.Color() }, VEINK = { value: .3 }, VGLOW = { value: 0 };
const shade = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();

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

/* ---------- Shaders : valeurs partagées et morceaux de GLSL ---------- */
const U = {
  uTime: { value: 0 }, uNight: { value: 0 }, uFlash: { value: 0 },
  uSunDir: { value: new T.Vector3(-.62, .3, -.66).normalize() },
  uSunCol: { value: new T.Color() }, uShadeCol: { value: new T.Color() }, uSkyAmb: { value: new T.Color() },
  uFogK: { value: 1 / (330 * 330) },
};
const GL_NOISE = `
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h12(i), h12(i + vec2(1., 0.)), f.x), mix(h12(i + vec2(0., 1.)), h12(i + vec2(1., 1.)), f.x), f.y); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h13(i), h13(i + vec3(1., 0., 0.)), f.x), mix(h13(i + vec3(0., 1., 0.)), h13(i + vec3(1., 1., 0.)), f.x), f.y),
             mix(mix(h13(i + vec3(0., 0., 1.)), h13(i + vec3(1., 0., 1.)), f.x), mix(h13(i + vec3(0., 1., 1.)), h13(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
float fbm2(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn2(p); p = p * 2.03 + vec2(17.1, 9.2); a *= .5; } return s; }
float fbm3(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 3; i++) { s += a * vn3(p); p = p * 2.07 + 11.3; a *= .5; } return s; }
float worley(vec2 p){ vec2 i = floor(p), f = fract(p); float d = 8.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 o = h22(i + g) - f + g; d = min(d, dot(o, o)); }
  return sqrt(d); }
`;
/* Couleur du ciel dans une direction : sert au ciel, au brouillard de la mer de nuages et des nuages */
const GL_SKY = `
uniform vec3 uSunDir; uniform float uNight; uniform float uFlash;
vec3 skyCol(vec3 d){
  float h = d.y, s = max(dot(d, uSunDir), 0.), t = 1. - exp(-max(h, 0.) * 15.);
  vec3 day = mix(vec3(1.0, .6, .34), vec3(.03, .12, .46), t);
  day = mix(day, vec3(.75, .55, .5), smoothstep(0., -.4, h));
  day += vec3(1., .42, .12) * pow(s, 6.) * .75 * (1. - t * .6) + vec3(1., .72, .4) * pow(s, 40.) * 2.2;
  vec3 nig = mix(vec3(.045, .06, .15), vec3(.004, .009, .035), t);
  nig = mix(nig, vec3(.035, .045, .10), smoothstep(0., -.4, h));
  nig += vec3(.22, .3, .55) * pow(s, 20.) * .45;
  return mix(day, nig, uNight) + vec3(.45, .55, 1.) * uFlash * .6;
}
`;
/* Bord de lumière (rim) et détails dessinés par shader sur les matières standard */
const RIM = { value: new T.Color('#ffc98a') }, RIMK = { value: .35 };
function enhance(m, kind) {
  m.onBeforeCompile = s => {
    s.uniforms.uRim = RIM; s.uniforms.uRimK = RIMK; s.uniforms.uVein = VEIN; s.uniforms.uVeinK = VEINK; s.uniforms.uVGlow = VGLOW;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;');
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nuniform vec3 uRim; uniform float uRimK;\n' + (kind ? GL_NOISE : '') + (kind === 'marble' ? 'uniform vec3 uVein; uniform float uVeinK; uniform float uVGlow;\n' : ''));
    const add = {
      marble: `float mn = fbm3(vWP * 1.6); float vein = abs(sin((vWP.x * .8 + vWP.y * 1.9 + vWP.z * .6) * 2.3 + mn * 7.));
        float vm = 1. - smoothstep(0., .13, vein);
        diffuseColor.rgb = mix(diffuseColor.rgb * (.95 + mn * .1), uVein, vm * uVeinK);
        totalEmissiveRadiance += uVein * vm * uVGlow;`,
      grass: `float gn = fbm2(vWP.xz * .32); diffuseColor.rgb *= mix(vec3(.72, .84, .55), vec3(1.12, 1.07, .86), gn) * (.9 + .2 * vn2(vWP.xz * 3.1));`,
      rock: `float rn = fbm3(vWP * .7); float band = sin(vWP.y * 4.5 + rn * 5.);
        diffuseColor.rgb *= (.82 + .13 * band + .14 * rn) * mix(.74, 1., smoothstep(-13., -1., vWP.y));`,
      soil: `float sn = fbm3(vWP * 2.2); diffuseColor.rgb *= .8 + .3 * sn + .08 * sin(vWP.y * 18. + sn * 4.);`,
    }[kind];
    if (add) f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + add);
    f = f.replace('#include <opaque_fragment>', `float rimF = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 4.);
      outgoingLight += uRim * rimF * uRimK;
      #include <opaque_fragment>`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'e' + kind;
  return m;
}

const mats = new Map(), glows = [];
const KIND = { '#f4efe6': 'marble', '#e2d9c8': 'marble', '#e9dcc0': 'marble', '#f2ead8': 'marble', '#6dbb4f': 'grass', '#8f7f72': 'rock', '#a0714a': 'soil' };
function mat(c, o = {}) {
  const k = c + JSON.stringify(o);
  if (!mats.has(k)) {
    const kind = KIND[c] || '', smooth = kind === 'marble' || (o.metalness || 0) > .3;
    const m = new T.MeshStandardMaterial({ color: c, roughness: kind === 'marble' ? MROUGH : .8, metalness: 0, flatShading: !smooth, ...o });
    mats.set(k, enhance(m, kind));
  }
  return mats.get(k);
}
const metal = c => mat(c, { metalness: .65, roughness: .32 });
function palette(id) {
  const t = THEMES[id] || THEMES.marbre; curTheme = THEMES[id] ? id : 'marbre';
  MARBLE = t.stone; MARBLE2 = t.stone2; BLUE = t.frieze; ROOF = t.roof; MROUGH = t.rough; themeGlow = t.glow;
  KIND[MARBLE] = KIND[MARBLE2] = 'marble'; VEIN.value.set(t.vein); VEINK.value = t.vk;
}
palette('marbre');
/* Matière qui brille, plus fort la nuit */
function glow(c, base = .25, night = 1.6) {
  const k = 'g' + c + base + night;
  if (!mats.has(k)) { const m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: base, roughness: .6, flatShading: true }); m.userData = { base, night }; glows.push(m); mats.set(k, m); }
  return mats.get(k);
}
const GOLD = enhance(new T.MeshStandardMaterial({ color: '#f2c75c', metalness: 1, roughness: .22, emissive: '#b88a2e', emissiveIntensity: 0 }), '');
const GOLD_D = enhance(new T.MeshStandardMaterial({ color: '#c8932e', metalness: 1, roughness: .3, emissive: '#8a6020', emissiveIntensity: 0 }), '');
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
function bake(g, deep = true) {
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
function islandMesh(I, thumb) {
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
  if (thumb) for (let i = 0, n = Math.round(r * 1.4); i < n; i++) { // vignette : collier de nuages simple (en jeu, ce sont les vrais nuages)
    const a = i / n * TAU + R() * .3, p = cloudPuff(R, .7 + R() * .6);
    p.position.set(Math.cos(a) * (r + .2), -2 - R() * .8, Math.sin(a) * (r + .2)); p.rotation.y = -a + Math.PI / 2; g.add(p);
  }
  bake(g, true);
  g.position.set(I.x, I.y, I.z);
  return g;
}

/* ---------- Architecture grecque ---------- */
/* Fût cannelé (20 cannelures), un peu plus fin en haut */
function fluted(rt, rb, h, n = 20, amp = .085) {
  return geo(`fl${rt},${rb},${h},${n},${amp}`, () => {
    const g = new T.CylinderGeometry(rt, rb, h, n * 2, 1, true), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = 1 - amp * Math.pow(Math.abs(Math.sin(Math.atan2(z, x) * n / 2)), .7); p.setX(i, x * k); p.setZ(i, z * k); }
    g.computeVertexNormals(); return g;
  });
}
/* Colonne ionique : plinthe, base moulurée, fût cannelé, échine, volutes et abaque. Hauteur totale h + .8 r */
function column(g, x, y, z, h, r = .13) {
  const H = h + r * .8, sh = H - r * 1.54;
  mesh(box(r * 3, r * .4, r * 3), mat(MARBLE2), x, y + r * .2, z, g);
  mesh(cyl(r * 1.3, r * 1.45, r * .35, 16), mat(MARBLE), x, y + r * .575, z, g);
  mesh(fluted(r * .9, r, sh), mat(MARBLE), x, y + r * .75 + sh / 2, z, g);
  mesh(cyl(r * 1.55, r * .92, r * .45, 16), mat(MARBLE), x, y + H - r * .565, z, g);
  mesh(box(r * 3.2, r * .34, r * 3.2), mat(MARBLE2), x, y + H - r * .17, z, g);
  if (h > .6) for (const s of [-1, 1]) for (const f of [-1, 1]) mesh(geo('vol' + r, () => new T.TorusGeometry(r * .4, r * .15, 6, 14)), mat(MARBLE2), x + s * r * 1.3, y + H - r * .55, z + f * r * 1.05, g);
}
/* Du lierre qui grimpe le long d'une colonne */
function ivy(g, x, y, z, h, R) {
  const n = 6 + Math.floor(R() * 6), a0 = R() * TAU;
  for (let i = 0; i < n; i++) { const t = i / n, a = a0 + t * 5; const l = noShadow(mesh(ico(.05 + R() * .03, 0), mat(i % 3 ? '#4f8f3a' : '#6fae4c'), x + Math.cos(a) * .15, y + .1 + t * h * (.5 + R() * .4), z + Math.sin(a) * .15, g)); l.scale.y = .6; }
}
/* Une statue drapée (plis du vêtement, bras levé) : sert aux frontons, aux temples et à la déco */
function figure(g, x, y, z, s, m, o = {}) {
  const f = new T.Group(); f.position.set(x, y, z); f.scale.setScalar(s); g.add(f);
  mesh(fluted(.17, .28, .8, 14, .12), m, 0, .4, 0, f);
  mesh(cyl(.17, .17, .02, 14), m, 0, .8, 0, f);
  mesh(cyl(.12, .16, .34, 10), m, 0, .96, 0, f);
  mesh(box(.36, .07, .14), m, 0, 1.1, 0, f);
  mesh(ico(.1, 1), m, 0, 1.25, 0, f);
  const down = mesh(cyl(.035, .03, .42, 6), m, .2, .92, .02, f); down.rotation.z = .2;
  const up = mesh(cyl(.035, .03, .42, 6), m, -.24, 1.12, .04, f); up.rotation.z = o.arm ?? -1.1;
  f.userData.hand = new T.Vector3(-.43, 1.22, .05); f.userData.hand2 = new T.Vector3(.25, .7, .05);
  return f;
}
/* Socle de statue : marbre, bande de frise et filet d'or */
function pedestal(g, x, z, w = .6, h = .5) {
  mesh(box(w + .12, .1, w + .12), mat(MARBLE2), x, .05, z, g);
  mesh(box(w, h - .18, w), mat(MARBLE), x, .1 + (h - .18) / 2, z, g);
  mesh(box(w + .02, .06, w + .02), mat(BLUE), x, h - .14, z, g);
  mesh(box(w + .1, .08, w + .1), mat(MARBLE2), x, h - .04, z, g);
  mesh(box(w + .12, .02, w + .12), metal(GOLDC), x, h - .09, z, g);
  return h;
}
function prismRoof(len, w, h, col) { // toit à deux pans, faîte le long de x
  const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }); g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
  const m = new T.Mesh(g, mat(col)); m.castShadow = m.receiveShadow = true;
  return m;
}
function windows(g, list, col = '#ffd27a') { for (const [x, y, z, w, h, ry] of list) { const m = keep(noShadow(mesh(box(w, h, .05), glow(col, .05, 2.2), x, y, z, g))); if (ry) m.rotation.y = ry; } }
/* Temple : marches, colonnes (tout autour ou seulement devant), salle intérieure, frise bleue, fronton et acrotères d'or */
/* Temple : marches, colonnes ioniques, salle, portes de bronze ouvertes, frise à rosettes d'or,
   fronton peint avec ses statues d'or, toit à tuiles, antéfixes et acrotères d'or, un peu de lierre */
function temple(g, { w, d, h, nx, nz = 2, peri = true, r = .13, steps = 3, seed = 1 }) {
  for (let i = 0; i < steps; i++) mesh(box(w + .7 - i * .22, .14, d + .7 - i * .22), mat(i % 2 ? MARBLE : MARBLE2), 0, .07 + i * .14, 0, g);
  const y0 = steps * .14, cols = [], R = rng(seed * 7 + w * 13);
  for (let i = 0; i < nx; i++) { const x = -w / 2 + w * i / (nx - 1); cols.push([x, d / 2]); if (peri) cols.push([x, -d / 2]); }
  if (peri) for (let j = 1; j < nz - 1; j++) { const z = -d / 2 + d * j / (nz - 1); cols.push([-w / 2, z], [w / 2, z]); }
  for (const [x, z] of cols) column(g, x, y0, z, h, r);
  for (let i = 0; i < 2; i++) { const [x, z] = cols[Math.floor(R() * cols.length)]; ivy(g, x, y0, z, h, R); }
  const cw = w - (peri ? .9 : .25), cd = peri ? d - .9 : d - .75, cz = peri ? 0 : -.37;
  mesh(box(cw, h, cd), mat(MARBLE2), 0, y0 + h / 2, cz, g);
  const dw = Math.min(.7, w * .2), dh = h * .72, fz = cz + cd / 2, th = 1;
  windows(g, [[0, y0 + dh / 2, fz + .03, dw, dh]], '#ffcf7a');
  mesh(box(dw + .16, .08, .07), metal(GOLDC), 0, y0 + dh + .04, fz + .03, g);
  for (const s of [-1, 1]) { const lf = mesh(box(dw * .5, dh, .035), metal(BRONZE), s * (dw / 2 - Math.cos(th) * dw / 4), y0 + dh / 2, fz + .05 + Math.sin(th) * dw / 4, g); lf.rotation.y = s * th; }
  const ey = y0 + h + r * .8;
  mesh(box(w + .4, .24, d + .4), mat(MARBLE), 0, ey + .12, 0, g);
  mesh(box(w + .44, .035, d + .44), metal(GOLDC), 0, ey + .255, 0, g);
  mesh(box(w + .42, .16, d + .42), mat(BLUE), 0, ey + .35, 0, g);
  mesh(box(w + .5, .07, d + .5), mat(MARBLE), 0, ey + .465, 0, g);
  const ros = geo('ros', () => new T.CylinderGeometry(.045, .045, .02, 8).rotateX(Math.PI / 2));
  for (let x = -w / 2; x <= w / 2 + 1e-3; x += .34) for (const sz of [1, -1]) mesh(ros, metal(GOLDC), x, ey + .35, sz * (d / 2 + .215), g);
  for (let z = -d / 2 + .17; z < d / 2; z += .34) for (const sx of [1, -1]) mesh(ros, metal(GOLDC), sx * (w / 2 + .215), ey + .35, z, g).rotation.y = Math.PI / 2;
  const ry = ey + .5, rw = w + .5, rh = rw * .2, fl = d + .5;
  const roofM = prismRoof(fl, rw, rh, ROOF); roofM.rotation.y = Math.PI / 2; roofM.position.y = ry; g.add(roofM);
  const sl = Math.hypot(rw / 2, rh), ang = Math.atan2(rh, rw / 2), tile = shade(ROOF, .8);
  for (let z = -fl / 2 + .1; z <= fl / 2 - .05; z += .2) for (const s of [-1, 1]) mesh(box(sl, .04, .05), mat(tile), s * rw / 4, ry + rh / 2 + .025, z, g).rotation.z = -s * ang;
  mesh(cyl(.06, .06, fl + .04, 6), mat(tile), 0, ry + rh + .01, 0, g).rotation.x = Math.PI / 2;
  for (let z = -fl / 2 + .1; z <= fl / 2; z += .4) for (const s of [-1, 1]) mesh(cone(.035, .12, 4), metal(GOLDC), s * (rw / 2 + .01), ry + .06, z, g);
  const tri = geo(`tri${rw},${rh}`, () => { const t = new T.Shape(); t.moveTo(-rw * .4, 0); t.lineTo(rw * .4, 0); t.lineTo(0, rh * .8); t.closePath(); return new T.ShapeGeometry(t); });
  for (const sz of [1, -1]) {
    const tp = mesh(tri, mat(BLUE), 0, ry + rh * .07, sz * (fl / 2 + .012), g); if (sz < 0) tp.rotation.y = Math.PI;
    for (const s of [-1, 1]) mesh(box(sl, .045, .05), metal(GOLDC), s * rw / 4, ry + rh / 2 + .02, sz * (fl / 2 + .02), g).rotation.z = -s * ang;
  }
  const fs = rh * .55, gz = fl / 2 + .05;
  figure(g, 0, ry + rh * .08, gz, fs, metal(GOLDC));
  for (const s of [-1, 1]) { const lie = mesh(ico(.5, 1), metal(GOLDC), s * rw * .22, ry + rh * .16, gz, g); lie.scale.set(fs * .55, fs * .16, fs * .12); lie.rotation.z = s * .15; }
  for (const z of [fl / 2, -fl / 2]) { mesh(cone(.1, .32, 5), metal(GOLDC), 0, ry + rh + .12, z, g); for (const x of [-rw / 2, rw / 2]) mesh(cone(.08, .22, 5), metal(GOLDC), x, ry + .12, z, g); }
  return ry + rh;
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
    build() { const g = new T.Group(), hide = treeMask(); TREES.forEach(([x, z], i) => { if (hide[i]) return; const t = tree(i, 1 + (i % 3) * .15); t.position.set(x, 0, z); g.add(t); }); return g; },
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
      const S = spot('garden'), IR = ISL[S.i].r - .05, ang = Math.atan2(S.z, S.x), e = edgeGroup(g, S);
      for (let i = 0; i < 9; i++) {
        const a = ang + (i - 4) * .055 * 7.5 / IR, ex = Math.cos(a) * IR - S.x, ez = Math.sin(a) * IR - S.z, len = 1.6 + hash(i, 3, 1, 4) * 3.4;
        noShadow(mesh(cyl(.035, .025, len, 3), mat('#3f8f3a'), ex, -len / 2 + .05, ez, e)).userData.vine = true;
        for (let k = 0; k < 4; k++) noShadow(mesh(ico(.1, 0), mat(k % 2 ? '#5fae4c' : cols[(i + k) % cols.length]), ex + .05, -len * (k + .5) / 4, ez, e)).userData.vine = true;
      }
      return bake(g);
    },
    thumb() { const g = DEF.garden.build(); g.remove(g.userData.edge); return g; },
    tick(o, t) { const b = o.userData.boost || 0; o.userData.model.userData.fl.children.forEach((f, i) => { f.position.y = f.userData.y0 + Math.abs(Math.sin(t * 9 + i)) * .25 * b; }); o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; },
  },
  spring: {
    at: ['main', -1.2, 5.6],
    build() {
      const g = new T.Group();
      const water = enhance(new T.MeshStandardMaterial({ color: '#3fa9dc', roughness: .08, metalness: .2, emissive: '#1d6f9a', emissiveIntensity: .25 }), '');
      keep(mesh(cyl(1.1, 1.1, .1, 14), water, 0, .05, 0, g));
      mesh(new T.TorusGeometry(1.15, .12, 4, 20), mat(MARBLE), 0, .1, 0, g).rotation.x = Math.PI / 2;
      mesh(cyl(.25, .32, .6, 8), mat(MARBLE2), 0, .3, 0, g);
      mesh(cyl(.45, .2, .18, 10), mat(MARBLE), 0, .68, 0, g);
      keep(mesh(cyl(.4, .4, .04, 10), water, 0, .76, 0, g));
      const S = spot('spring'), IR = ISL[S.i].r, d = new T.Vector2(S.x, S.z), L = d.length(), e = edgeGroup(g, S);
      if (L < .05) d.set(0, 1); else d.normalize();
      const len = Math.max(.1, IR + .05 - L - .9);
      const st = keep(mesh(box(.7, .06, len), water, d.x * (1 + len / 2), .04, d.y * (1 + len / 2), e)); st.rotation.y = Math.atan2(d.x, d.y);
      const tex = canvasTex(64, 256, (c, w, h) => {
        c.fillStyle = 'rgba(190,226,248,.8)'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.25 + hash(i, 2, 3, 1) * .55})`; c.fillRect(hash(i, 1, 1, 2) * w, hash(i, 5, 1, 3) * h, 2 + hash(i, 4, 4, 4) * 5, 20 + hash(i, 6, 1, 5) * 60); }
      });
      tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(1, 3);
      const fall = keep(noShadow(new T.Mesh(new T.PlaneGeometry(.9, 11, 1, 6), new T.MeshBasicMaterial({ map: tex, color: new T.Color(1.5, 1.6, 1.7), transparent: true, opacity: .62, side: T.DoubleSide, depthWrite: false }))));
      const p = fall.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, (5.5 - y) ** 1.5 * .025); }
      const ex = d.x * (IR + .2 - L), ez = d.y * (IR + .2 - L);
      fall.position.set(ex, -5.5, ez); fall.rotation.y = Math.atan2(d.x, d.y); e.add(fall); g.userData.tex = tex; g.userData.fall = fall;
      return bake(g);
    },
    thumb() { const g = DEF.spring.build(); g.userData.fall.parent.remove(g.userData.fall); return g; },
    tick(o, t, dt) { const m = o.userData.model.userData, b = o.userData.boost || 0; m.tex.offset.y += dt * (1.1 + b * 2); o.userData.boost = b * .97; },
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
      for (const x of [-.6, 0, .6]) figure(g, x, .06, .72, .5, x ? mat(MARBLE) : metal(GOLDC), { arm: x > 0 ? -.5 : -1.4 });
      return bake(g, true);
    },
    react(o, W) { const p = o.getWorldPosition(new T.Vector3()); p.y += 1.5; W.burst(p, ['#ff5d7d', '#ffd166', '#ffffff', '#c77dff'], 60, 3.5); },
  },
  helios: {
    at: ['main', 5.0, -4.4],
    build() {
      const g = new T.Group();
      mesh(box(1.6, .25, 1.6), mat(MARBLE2), 0, .125, 0, g);
      mesh(box(1.2, .25, 1.2), mat(MARBLE), 0, .375, 0, g);
      mesh(fluted(.3, .36, 3.4, 24), mat(MARBLE), 0, 2.2, 0, g);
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
  islet_e: { at: ['e', 0, 0], abs: true, gold: false, islet: 'e', build() { const g = new T.Group(); g.add(islandMesh(ISL.e)); g.add(bridge(ISL.main, ISL.e)); const t = tree(0, .8); t.position.set(ISL.e.x - 2.3, ISL.e.y, ISL.e.z - 1.2); g.add(t); return g; }, thumb() { return islandMesh({ ...ISL.e, x: 0, y: 0, z: 0 }, true); } },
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
      for (const s of [-1, 1]) { const h = pedestal(g, s * 1.05, 1.65, .42, .4); figure(g, s * 1.05, h, 1.65, .62, mat(MARBLE), { arm: s * -1.1 }); }
      for (const s of [-1, 1]) { const h = pedestal(g, s * 1.85, .62, .36, .35); figure(g, s * 1.85, h, .62, .5, metal(GOLDC)); }
      return bake(g, true);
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
      const rib = geo('rib', () => new T.TorusGeometry(1.67, .035, 5, 18, Math.PI / 2));
      for (let i = 0; i < 12; i++) { const m = mesh(rib, metal(GOLDC), 0, 2.3, 0, g); m.rotation.y = i / 12 * TAU; }
      mesh(cyl(.45, .5, .1, 16), mat(MARBLE), 0, 3.98, 0, g);
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; column(g, Math.cos(a) * .33, 4.03, Math.sin(a) * .33, .34, .04); }
      mesh(cyl(.46, .46, .07, 16), mat(MARBLE), 0, 4.47, 0, g);
      mesh(new T.SphereGeometry(.36, 16, 6, 0, TAU, 0, Math.PI / 2), metal('#e8bf5a'), 0, 4.5, 0, g);
      mesh(cone(.06, .38, 6), metal(GOLDC), 0, 5.0, 0, g);
      keep(noShadow(mesh(ico(.16, 1), glow('#ffd98a', .5, 2), 0, 4.22, 0, g)));
      for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + Math.PI / 4, h = pedestal(g, Math.cos(a) * 2.45, Math.sin(a) * 2.45, .3, .62); figure(g, Math.cos(a) * 2.45, h, Math.sin(a) * 2.45, .48, mat(MARBLE)).rotation.y = Math.PI / 2 - a; }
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
    tick(o, t, dt, W) { const m = o.userData.model.userData, b = o.userData.boost || 0, sp = 3 + b * 14, base = (.3 + W.night * 1.6) * W.glowK; m.A.emissiveIntensity = base * (.5 + .5 * Math.sin(t * sp)) + b; m.B.emissiveIntensity = base * (.5 - .5 * Math.sin(t * sp)) + b; o.userData.boost = b * .97; },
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
  islet_w: { at: ['w', 0, 0], abs: true, gold: false, islet: 'w', build() { const g = new T.Group(); g.add(islandMesh(ISL.w)); g.add(bridge(ISL.main, ISL.w)); return g; }, thumb() { return islandMesh({ ...ISL.w, x: 0, y: 0, z: 0 }, true); } },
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
      for (const s of [-1, 1]) { const h = pedestal(g, s * 2.2, 2.2, .55, .6); figure(g, s * 2.2, h, 2.2, .85, metal(GOLDC), { arm: -1.6 }); }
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

/* ---------- Déco : statues et petits objets qu'on pose où on veut ---------- */
const TXC = {};
const ctex = (k, w, h, draw) => TXC[k] || (TXC[k] = canvasTex(w, h, draw));
function waterMat() { return mats.get('water') || (mats.set('water', enhance(new T.MeshStandardMaterial({ color: '#3fa9dc', roughness: .08, metalness: .2, emissive: '#1d6f9a', emissiveIntensity: .25 }), '')), mats.get('water')); }
function godStatue(kind) {
  const g = new T.Group(), h = pedestal(g, 0, 0, .62, .55), m = mat(MARBLE), G = metal(GOLDC);
  const f = figure(g, 0, h, 0, 1.05, m, { arm: -1.1 });
  const add = (geom, mm, x, y, z) => mesh(geom, mm, x, y, z, f);
  if (kind === 'athena') {
    add(cone(.12, .17, 8), G, 0, 1.34, 0); add(box(.03, .12, .28), mat('#b3262e'), 0, 1.45, -.02);
    add(cyl(.014, .014, 1.6, 5), G, -.4, .95, .06); add(cone(.035, .14, 4), G, -.4, 1.82, .06);
    const sh = add(cyl(.22, .22, .035, 18), G, .33, .55, .12); sh.rotation.z = Math.PI / 2; sh.rotation.y = -.4;
    add(ico(.06, 1), mat(BLUE), .35, .55, .13);
  } else if (kind === 'poseidon') {
    add(cone(.09, .16, 6), m, 0, 1.13, .07).rotation.x = Math.PI;
    for (let i = 0; i < 6; i++) add(cone(.025, .08, 4), G, Math.cos(i / 6 * TAU) * .09, 1.36, Math.sin(i / 6 * TAU) * .09);
    add(cyl(.016, .016, 1.7, 5), G, -.4, 1.0, .06); add(box(.26, .03, .03), G, -.4, 1.83, .06);
    for (const x of [-.12, 0, .12]) add(cone(.025, .18, 4), G, -.4 + x, 1.93 + (x ? 0 : .03), .06);
  } else if (kind === 'apollon') {
    const cr = add(new T.TorusGeometry(.1, .018, 5, 14), mat('#4f8f3a'), 0, 1.3, 0); cr.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { const arm = add(new T.TorusGeometry(.12, .02, 5, 10, Math.PI * .9), G, .15 + s * .08, .88, .22); arm.rotation.z = s > 0 ? 0 : Math.PI * .1; }
    add(box(.32, .03, .03), G, .15, 1.0, .22); add(box(.24, .05, .04), G, .15, .76, .22);
    for (let i = 0; i < 4; i++) add(box(.008, .22, .008), mat('#fff3d0'), .06 + i * .06, .88, .23);
  } else if (kind === 'artemis') {
    const bow = add(new T.TorusGeometry(.48, .018, 5, 20, Math.PI * .75), G, .1, .9, .1); bow.rotation.z = -Math.PI * .375;
    add(cyl(.005, .005, .85, 3), mat('#fff3d0'), .42, .9, .1);
    add(cyl(.06, .05, .45, 8), mat('#8a5a2a'), .05, 1.0, -.2).rotation.x = .3;
    for (const x of [-.02, .03, .08]) add(cone(.02, .08, 4), G, x, 1.27, -.27);
    const moon = add(new T.TorusGeometry(.08, .02, 5, 12, Math.PI * 1.2), mat('#eef2ff', { metalness: .6, roughness: .3 }), 0, 1.42, 0); moon.rotation.z = -Math.PI * .1;
  } else if (kind === 'hermes') {
    add(cyl(.17, .17, .025, 14), G, 0, 1.32, 0); add(new T.SphereGeometry(.1, 10, 5, 0, TAU, 0, Math.PI / 2), G, 0, 1.32, 0);
    for (const s of [-1, 1]) { const w = add(box(.04, .1, .18), G, s * .14, 1.42, -.02); w.rotation.x = -.6; w.rotation.z = s * .4; }
    add(cyl(.016, .016, 1.1, 5), G, -.4, 1.1, .06);
    for (const s of [-1, 1]) { const w = add(box(.16, .03, .06), G, -.4 + s * .09, 1.62, .06); w.rotation.z = s * .5; }
    for (let i = 0; i < 4; i++) add(new T.TorusGeometry(.05, .012, 4, 10), mat('#8e7b3a', { metalness: .6, roughness: .35 }), -.4, .8 + i * .14, .06).rotation.y = i * .8;
  }
  g.userData.top = h + 1.5;
  return bake(g);
}
const statueReact = (o, W) => { const p = o.getWorldPosition(new T.Vector3()); p.y += o.userData.model.userData.top || 2; W.burst(p, ['#f3d27a', '#ffffff'], 40, 2.5); };
const DECO = {
  laurier: { fp: .45, build() {
    const g = new T.Group(), R = rng(4);
    mesh(cyl(.24, .17, .34, 12), mat('#c4663a'), 0, .17, 0, g); mesh(cyl(.26, .26, .05, 12), mat('#a85532'), 0, .34, 0, g);
    const b = new T.Group(); b.userData.live = true; b.position.y = .35; g.add(b);
    for (let i = 0; i < 9; i++) { const l = mesh(ico(.15 + R() * .09, 0), mat(i % 2 ? '#3f7f3a' : '#5a9a46'), (R() - .5) * .32, .25 + R() * .55, (R() - .5) * .32, b); l.rotation.set(R() * 3, R() * 3, 0); }
    for (let i = 0; i < 6; i++) mesh(ico(.035, 0), metal(GOLDC), (R() - .5) * .4, .3 + R() * .5, (R() - .5) * .4 + .1, b);
    bake(g); g.userData.bush = b; return g; },
    tick(o, t) { const s = o.userData.sway || 0; o.userData.model.userData.bush.rotation.z = Math.sin(t * 1.2 + o.id) * .03 + Math.sin(t * 15) * .18 * s; o.userData.sway = s * .95; },
    react(o) { o.userData.sway = 1; } },
  amphore: { fp: .4, build() {
    const g = new T.Group();
    const prof = [[0, 0], [.13, 0], [.15, .04], [.1, .09], [.21, .24], [.28, .44], [.26, .62], [.17, .77], [.1, .84], [.09, .97], [.14, 1.02], [.13, 1.05], [.0, 1.05]].map(([x, y]) => new T.Vector2(x, y));
    const tex = ctex('amph', 256, 128, (c, w, h) => {
      c.fillStyle = '#c96a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#1d130d';
      c.fillRect(0, h * .1, w, h * .07); c.fillRect(0, h * .74, w, h * .12); meander(c, 0, h * .64, w, 9, '#1d130d');
      for (let i = 0; i < 4; i++) { const x = 32 + i * 64, y = h * .26;
        c.beginPath(); c.arc(x, y, 6, 0, TAU); c.fill(); c.fillRect(x - 5, y + 4, 10, 17);
        c.beginPath(); c.moveTo(x - 5, y + 20); c.lineTo(x - 13, y + 33); c.lineTo(x - 7, y + 34); c.lineTo(x, y + 23); c.lineTo(x + 8, y + 34); c.lineTo(x + 14, y + 33); c.lineTo(x + 5, y + 20); c.fill();
        c.fillRect(x + 4, y + 6, 15, 3); c.beginPath(); c.arc(x - 9, y + 12, 7, 0, TAU); c.fill(); }
    });
    keep(mesh(geo('amph', () => new T.LatheGeometry(prof, 28)), new T.MeshStandardMaterial({ map: tex, roughness: .55 }), 0, 0, 0, g));
    for (const s of [-1, 1]) { const hd = mesh(geo('amphh', () => new T.TorusGeometry(.13, .022, 5, 10, Math.PI)), mat('#1d130d'), s * .17, .78, 0, g); hd.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; }
    g.scale.setScalar(1.05); return bake(g); },
    tick(o, t) { const s = o.userData.wob || 0; o.userData.model.rotation.z = Math.sin(t * 14) * .12 * s; o.userData.wob = s * .95; },
    react(o) { o.userData.wob = 1; } },
  banniere: { fp: .45, build() {
    const g = new T.Group();
    mesh(cyl(.035, .05, 2.3, 8), metal(BRONZE), 0, 1.15, 0, g); mesh(ico(.075, 1), metal(GOLDC), 0, 2.36, 0, g);
    mesh(cyl(.1, .14, .12, 8), mat(MARBLE2), 0, .06, 0, g);
    const cb = mesh(cyl(.018, .018, .8, 6), metal(BRONZE), 0, 2.16, .06, g); cb.rotation.z = Math.PI / 2;
    const tex = ctex('ban' + BLUE, 128, 224, (c, w, h) => {
      c.fillStyle = BLUE; c.fillRect(0, 0, w, h); meander(c, 6, 8, w - 12, 10, '#f3d27a'); meander(c, 6, h - 40, w - 12, 10, '#f3d27a');
      c.strokeStyle = '#f3d27a'; c.lineWidth = 5; c.beginPath(); c.arc(w / 2, h * .45, 30, 0, TAU); c.stroke();
      c.fillStyle = '#f3d27a'; c.beginPath(); [[.1, -1], [.5, -1], [.2, -.1], [.55, -.1], [-.25, 1], [0, .15], [-.35, .15]].forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](w / 2 + x * 26, h * .45 + y * 22)); c.fill();
      for (let x = 4; x < w; x += 12) { c.beginPath(); c.moveTo(x, h - 22); c.lineTo(x + 6, h); c.lineTo(x + 12, h - 22); c.fill(); }
    });
    const fl = keep(noShadow(new T.Mesh(new T.PlaneGeometry(.7, 1.2, 6, 8), new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: .85, transparent: true, alphaTest: .5 }))));
    fl.position.set(0, 1.55, .07); g.add(fl);
    bake(g); g.userData.flag = fl; g.userData.p0 = fl.geometry.attributes.position.array.slice(); return g; },
    tick(o, t) { const u = o.userData.model.userData, p = u.flag.geometry.attributes.position, b = o.userData.gust || 0;
      for (let i = 0; i < p.count; i++) { const x = u.p0[i * 3], y = u.p0[i * 3 + 1], k = (.6 - y) / 1.2; p.array[i * 3 + 2] = Math.sin(t * (2.2 + b * 6) + x * 5 + y * 3 + o.id) * (.05 + b * .12) * k; }
      p.needsUpdate = true; o.userData.gust = b * .97; },
    react(o) { o.userData.gust = 1; } },
  brasero: { fp: .45, build() { const g = new T.Group(); mesh(cyl(.25, .3, .1, 10), mat(MARBLE2), 0, .05, 0, g); brazier(g, 0, .1, 0, 1.2); return bake(g); },
    tick(o, t) { const b = o.userData.boost || 0; flicker(o.userData.model.userData.flames, t * (1 + b)); o.userData.model.userData.flames.forEach(f => f.scale.multiplyScalar(1 + b * .8)); o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; } },
  colonne: { fp: .5, build() {
    const g = new T.Group(); pedestal(g, 0, 0, .5, .35); column(g, 0, .35, 0, 1.7, .15);
    const owl = new T.Group(); owl.position.y = .35 + 1.7 + .15 * .8; owl.userData.live = true; g.add(owl); const G = metal(GOLDC);
    mesh(ico(.15, 1), G, 0, .17, 0, owl).scale.set(1, 1.25, .9); mesh(ico(.11, 1), G, 0, .38, .02, owl);
    for (const s of [-1, 1]) { mesh(cone(.035, .09, 4), G, s * .07, .5, 0, owl); mesh(ico(.035, 1), glow('#fff1a8', 1.2, 1.5), s * .045, .4, .1, owl); }
    bake(g); g.userData.owl = owl; return g; },
    tick(o, t) { const s = o.userData.spin || 0, ow = o.userData.model.userData.owl; ow.rotation.y = Math.sin(t * .4 + o.id) * .6 + ease(Math.min(1, s)) * TAU; if (s) o.userData.spin = s >= 1 ? 0 : s + .012; },
    react(o) { if (!o.userData.spin) o.userData.spin = .001; } },
  fontaine: { fp: .85, build() {
    const g = new T.Group(), wm = waterMat();
    mesh(cyl(.78, .82, .26, 22), mat(MARBLE), 0, .13, 0, g); keep(mesh(cyl(.7, .7, .04, 22), wm, 0, .24, 0, g));
    mesh(new T.TorusGeometry(.8, .05, 5, 26), metal(GOLDC), 0, .26, 0, g).rotation.x = Math.PI / 2;
    mesh(fluted(.09, .12, .6, 12), mat(MARBLE), 0, .5, 0, g); mesh(cyl(.32, .1, .12, 14), mat(MARBLE), 0, .84, 0, g); keep(mesh(cyl(.28, .28, .03, 14), wm, 0, .9, 0, g));
    const jm = new T.MeshBasicMaterial({ color: new T.Color(1.6, 1.8, 2), transparent: true, opacity: .55, depthWrite: false });
    const jet = keep(noShadow(new T.Mesh(cone(.05, .5, 8), jm))); jet.position.y = 1.15; g.add(jet);
    const fall = keep(noShadow(new T.Mesh(new T.CylinderGeometry(.29, .55, .62, 16, 1, true), new T.MeshBasicMaterial({ color: new T.Color(1.4, 1.6, 1.8), transparent: true, opacity: .22, depthWrite: false, side: T.DoubleSide })))); fall.position.y = .6; g.add(fall);
    bake(g); g.userData.jet = jet; return g; },
    tick(o, t) { const b = o.userData.boost || 0, j = o.userData.model.userData.jet; j.scale.set(1, 1 + Math.sin(t * 6) * .12 + b * 1.6, 1); j.position.y = 1.15 + b * .4; o.userData.boost = b * .97; },
    react(o) { o.userData.boost = 1; } },
  lion: { fp: .7, build() {
    const g = new T.Group(), B = metal('#a8742f'), M = metal('#7d5222');
    mesh(box(.62, .32, 1.05), mat(MARBLE2), 0, .16, 0, g); mesh(box(.66, .05, 1.09), mat(BLUE), 0, .3, 0, g); mesh(box(.64, .05, 1.07), mat(MARBLE), 0, .35, 0, g);
    const y = .37;
    mesh(ico(.24, 1), B, 0, y + .32, -.12, g).scale.set(.9, .85, 1.5);
    mesh(ico(.2, 1), B, 0, y + .3, -.33, g);
    mesh(ico(.27, 1), M, 0, y + .55, .2, g).scale.set(1, 1, .8);
    const hd = mesh(ico(.16, 1), B, 0, y + .58, .33, g); hd.scale.set(1, .95, 1.1);
    mesh(box(.12, .08, .12), B, 0, y + .52, .46, g);
    for (const s of [-1, 1]) { mesh(cone(.05, .08, 4), M, s * .1, y + .72, .3, g); mesh(cyl(.06, .055, .34, 6), B, s * .13, y + .17, .25, g); mesh(cyl(.07, .06, .3, 6), B, s * .15, y + .15, -.38, g); }
    const tl = mesh(cyl(.02, .02, .45, 4), B, 0, y + .35, -.62, g); tl.rotation.x = -.8; mesh(ico(.05, 0), M, 0, y + .5, -.78, g);
    return bake(g); },
    react(o, W) { const p = o.getWorldPosition(new T.Vector3()); p.y += 1.1; W.burst(p, ['#f3d27a', '#ffb070'], 30, 2); } },
  athena: { fp: .55, build: () => godStatue('athena'), react: statueReact },
  apollon: { fp: .55, build: () => godStatue('apollon'), react: statueReact },
  artemis: { fp: .55, build: () => godStatue('artemis'), react: statueReact },
  hermes: { fp: .55, build: () => godStatue('hermes'), react: statueReact },
  poseidon: { fp: .55, build: () => godStatue('poseidon'), react: statueReact },
};
const DECO_IDS = Object.keys(DECO);


/* ---------- Le monde ---------- */
let renderer = null, scene, camera, sun, hemi, fireL, flashL, sky, sea, motes, birds, grass, host = null, io = null, ro = null;
let raf = 0, last = 0, clock = 0, onScreen = true, ghostsOn = false, pending = null, nightT = 0, envDay = null, envNight = null, grassKey = '';
const W = { night: 0, flash: 0, glowK: 1, strike: null, burst: null };
const objs = {}, ghostObjs = {}, pops = [], bolts = [], bursts = [], sparkles = [];
let owned = {};
const opts = { onTap() {}, onGhost() {}, onSky() {}, sfx() {}, onEdit() {}, onSelect() {} };
const cam = { theta: .55, phi: 1.27, zoom: 1, ext: 10, cx: 0, cz: 0, tcx: 0, tcz: 0, vel: 0, idle: 99, turn: null };
const islands = {};
const V3 = new T.Vector3(), V3b = new T.Vector3();
const lin = (r, g, b) => new T.Color(r, g, b);
const DAY = { fog: new T.Color('#f2d6b8'), sun: new T.Color('#ffd7a6'), hemiS: new T.Color('#a7c6ff'), hemiG: new T.Color('#e3a777'),
  cS: lin(1.85, 1.34, .86), cSh: lin(.15, .18, .4), cA: lin(.09, .13, .28), rim: new T.Color('#ffc07a') };
const NIGHT = { fog: new T.Color('#1b2450'), sun: new T.Color('#9db4ff'), hemiS: new T.Color('#2f4382'), hemiG: new T.Color('#141a33'),
  cS: lin(.2, .25, .45), cSh: lin(.015, .022, .055), cA: lin(.025, .035, .08), rim: new T.Color('#7f9cff') };
const perf = { n: 0, t: 0, scale: 1, good: 0 };
const pr = () => Math.min(devicePixelRatio || 1, 2) * perf.scale;

/* ---------- Ciel : dégradé, soleil, lune, étoiles et voie lactée ---------- */
let skyM = null;
function skyMat() {
  if (skyM) return skyM;
  skyM = new T.ShaderMaterial({
    uniforms: U, side: T.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: GL_NOISE + GL_SKY + `uniform float uTime; varying vec3 vD;
      void main(){
        vec3 d = normalize(vD), c = skyCol(d);
        float s = dot(d, uSunDir);
        c += mix(vec3(70., 50., 30.), vec3(6., 6.6, 8.), uNight) * smoothstep(.9993, .99965, s);
        if (uNight > .01 && d.y > -.06) {
          vec2 uv = vec2(atan(d.z, d.x), asin(clamp(d.y, -1., 1.))) * 95.;
          vec2 id = floor(uv), f = fract(uv) - .5; float r = h12(id);
          float st = smoothstep(.17, 0., length(f - (h22(id + 7.) - .5) * .6)) * step(.972, r) * (.55 + .45 * sin(uTime * (1.5 + r * 4.) + r * 60.));
          float band = exp(-pow(dot(d, normalize(vec3(.35, .55, .75))), 2.) * 12.) * fbm2(uv * .035);
          c += uNight * smoothstep(-.06, .15, d.y) * (vec3(2.6, 2.5, 2.3) * st * (1. + 3. * step(.995, r)) + vec3(.1, .11, .19) * band);
        }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return skyM;
}
function makeEnv(rd, night) {
  const pm = new T.PMREMGenerator(rd), s = new T.Scene(), n0 = U.uNight.value, f0 = U.uFlash.value;
  U.uNight.value = night ? 1 : 0; U.uFlash.value = 0;
  const m = new T.Mesh(new T.SphereGeometry(50, 32, 16), skyMat()); s.add(m);
  const tex = pm.fromScene(s, .03, .1, 100).texture;
  pm.dispose(); m.geometry.dispose();
  U.uNight.value = n0; U.uFlash.value = f0;
  return tex;
}

/* ---------- Mer de nuages : des bosses qui roulent lentement, éclairées par le soleil ---------- */
const SEA_Y = -27;
function makeSea() {
  const NR = 130, NA = 220, R = 430, pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= NR; i++) { const r = R * (i / NR) ** 2; for (let j = 0; j < NA; j++) { const a = j / NA * TAU; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  const id = (i, j) => 1 + (i - 1) * NA + (j % NA);
  for (let j = 0; j < NA; j++) idx.push(0, id(1, j + 1), id(1, j));
  for (let i = 1; i < NR; i++) for (let j = 0; j < NA; j++) { const a = id(i, j), b = id(i, j + 1), c = id(i + 1, j), d = id(i + 1, j + 1); idx.push(a, b, d, a, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new T.ShaderMaterial({
    uniforms: { ...U, uIsl: { value: [new T.Vector4(), new T.Vector4(), new T.Vector4()] } },
    vertexShader: GL_NOISE + `uniform float uTime; varying vec3 vW; varying vec3 vN; varying float vH;
      float seaH(vec2 p, float far){
        vec2 q = p + uTime * vec2(.45, .16);
        float w1 = worley(q * .05), w2 = worley(q * .12 + 5.2);
        return sqrt(max(0., 1. - w1 * w1 * .85)) * 6. + sqrt(max(0., 1. - w2 * w2)) * 2. * far + fbm2(q * .018) * 7.;
      }
      void main(){
        vec3 p = (modelMatrix * vec4(position, 1.)).xyz;
        float r = length(p.xz), fade = smoothstep(420., 220., r), far = smoothstep(150., 60., r), e = .6;
        float h = seaH(p.xz, far), hx = seaH(p.xz + vec2(e, 0.), far), hz = seaH(p.xz + vec2(0., e), far);
        vN = normalize(vec3(-(hx - h) / e * fade * 1.7, 1., -(hz - h) / e * fade * 1.7));
        vH = h / 14.;
        p.y += h * fade; vW = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: GL_NOISE + GL_SKY + `uniform float uTime; uniform vec3 uSunCol, uShadeCol, uSkyAmb; uniform float uFogK; uniform vec4 uIsl[3];
      varying vec3 vW; varying vec3 vN; varying float vH;
      void main(){
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition - vW), det = smoothstep(110., 25., dist);
        vec3 N = normalize(vN + vec3(vn2(vW.xz * .16 + uTime * .1) - .5, 0., vn2(vW.zx * .16 - uTime * .08 + 4.) - .5) * .55 * det);
        float ndl = dot(N, uSunDir), w = clamp(ndl * .75 + .3, 0., 1.);
        vec3 col = mix(uShadeCol, uSunCol, w * w * (3. - 2. * w));
        col += uSkyAmb * (.25 + .3 * N.y);
        col *= mix(.38, 1.08, smoothstep(.08, .85, vH));
        float fr = pow(1. - max(dot(N, V), 0.), 4.), tw = pow(max(dot(-V, uSunDir), 0.), 4.);
        col += uSunCol * fr * (.18 + tw * 1.4);
        float sh = 0.;
        for (int i = 0; i < 3; i++) { vec4 I = uIsl[i]; if (I.w > 0.) { float t = (I.y - vW.y) / max(uSunDir.y, .2); vec2 q = vW.xz + uSunDir.xz * t; sh = max(sh, smoothstep(I.w * 1.1, I.w * .25, distance(q, I.xz))); } }
        col = mix(col, uShadeCol * .85 + uSkyAmb * .25, sh * .75 * (1. - uNight * .6));
        col = mix(col, skyCol(-V), clamp(1. - exp(-dist * dist * uFogK), 0., 1.));
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const s = new T.Mesh(g, m); s.position.y = SEA_Y; s.frustumCulled = false; s.renderOrder = -5;
  return s;
}

/* ---------- Cumulus : des groupes de sprites qui ont du volume (normales et épaisseur dessinées dans la texture) ---------- */
function cloudAtlas() {
  const S = 256, WD = S * 2, data = new Uint8Array(WD * WD * 4), H = new Float32Array(S * S), E = new Float32Array(S * S), B = new Float32Array(S * S);
  const vn = (x, y, sd) => { const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), h = (p, q) => hash(p, q, 0, sd);
    return (h(xi, yi) * (1 - a) + h(xi + 1, yi) * a) * (1 - b) + (h(xi, yi + 1) * (1 - a) + h(xi + 1, yi + 1) * a) * b; };
  for (let v = 0; v < 4; v++) {
    const R = rng(71 + v * 13), sph = [[0, -.1, 0, .4]];
    for (let i = 0, n = 8 + v * 2; i < n; i++) {
      const x = (R() - .5) * 1.2, r = .14 + R() * .2 * (1.15 - Math.abs(x));
      const y = -.34 + r * .9 + R() * .36 * Math.max(0, 1 - Math.abs(x) * 1.4);
      sph.push([clamp(x, -.9 + r, .9 - r), Math.min(y, .88 - r), (R() - .5) * .3, r]);
    }
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const x = (i + .5) / S * 2 - 1, y = 1 - (j + .5) / S * 2;
      let sum = 0, back = 9, edge = -1;
      for (const [cx, cy, cz, r] of sph) {
        const d2 = (x - cx) ** 2 + (y - cy) ** 2, d = Math.sqrt(d2);
        edge = Math.max(edge, r - d);
        if (d2 < r * r) { const z = Math.sqrt(r * r - d2); sum += Math.exp(14 * (cz + z)); back = Math.min(back, cz - z); }
      }
      const k = j * S + i;
      H[k] = sum > 0 ? Math.log(sum) / 14 : -.05; E[k] = edge; B[k] = sum > 0 ? Math.log(sum) / 14 - back : 0;
    }
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const k = j * S + i, x = (i + .5) / S * 2 - 1, y = 1 - (j + .5) / S * 2, st = 2 / S;
      const hx = (H[j * S + Math.min(S - 1, i + 1)] - H[j * S + Math.max(0, i - 1)]) / (2 * st);
      const hy = (H[Math.max(0, j - 1) * S + i] - H[Math.min(S - 1, j + 1) * S + i]) / (2 * st);
      let nx = -hx, ny = -hy, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l;
      const n = vn(x * 6 + v * 9, y * 6, 3) * .6 + vn(x * 14, y * 14 + v * 5, 5) * .4;
      let a = clamp((E[k] + (n - .5) * .09) / .11, 0, 1); a = a * a * (3 - 2 * a);
      a *= clamp((y + .5) / .16, 0, 1);
      const o = (((v >> 1) * S + (S - 1 - j)) * WD + (v & 1) * S + i) * 4;
      data[o] = (nx * .5 + .5) * 255; data[o + 1] = (ny * .5 + .5) * 255; data[o + 2] = clamp(B[k] / .8, 0, 1) * 255; data[o + 3] = a * 255;
    }
  }
  const t = new T.DataTexture(data, WD, WD); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.needsUpdate = true;
  return t;
}
function cloudMat(soft) {
  return new T.ShaderMaterial({
    uniforms: { ...U, uMap: { value: cloudAtlas() }, uDepth: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uNear: { value: .5 }, uFar: { value: 420 } },
    defines: soft ? { SOFT: 1 } : {},
    transparent: true, depthWrite: false, depthTest: !soft,
    blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec3 iPos; attribute vec4 iData; attribute vec4 iCtr;
      varying vec2 vUv; varying vec3 vW; varying vec3 vC; varying vec2 vR; varying float vA; varying float vS; varying float vZ;
      void main(){
        vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float c = cos(iData.y), s = sin(iData.y);
        vec2 q = vec2(c * position.x - s * position.y, s * position.x + c * position.y);
        vW = iPos + (rt * q.x + up * q.y) * iData.x;
        vUv = (uv + vec2(mod(iData.z, 2.), floor(iData.z / 2.))) * .5;
        vR = vec2(c, s); vA = iData.w; vC = iCtr.xyz; vS = iCtr.w;
        vec4 mv = viewMatrix * vec4(vW, 1.); vZ = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `#include <common>
      #include <packing>
      ` + GL_NOISE + GL_SKY + `uniform sampler2D uMap; uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar;
      uniform vec3 uSunCol, uShadeCol, uSkyAmb; uniform float uFogK;
      varying vec2 vUv; varying vec3 vW; varying vec3 vC; varying vec2 vR; varying float vA; varying float vS; varying float vZ;
      void main(){
        vec4 t = texture2D(uMap, vUv);
        float a = t.a * vA * smoothstep(2., 9., vZ);
        #ifdef SOFT
          float sz = -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar);
          a *= clamp((sz - vZ) / 2.5, 0., 1.);
        #endif
        float wisp = vn2(vUv * 26. + vC.xz * .37) * .65 + vn2(vUv * 61. - vC.zx * .21) * .35;
        a = clamp(a * (.55 + wisp * .9) - (1. - t.a) * .12, 0., 1.);
        if (a < .004) discard;
        vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 V = normalize(cameraPosition - vW);
        vec2 n2 = t.rg * 2. - 1.; n2 = vec2(vR.x * n2.x - vR.y * n2.y, vR.y * n2.x + vR.x * n2.y);
        float nz = sqrt(max(0., 1. - dot(n2, n2)));
        vec3 N = normalize(normalize(rt * n2.x + up * n2.y + V * nz) + normalize(vW - vC) * .75);
        float ndl = dot(N, uSunDir), w = clamp(ndl * .55 + .45, 0., 1.); w = w * w * (3. - 2. * w);
        vec3 col = mix(uShadeCol, uSunCol, w) + uSkyAmb * (.35 + .3 * N.y);
        col *= mix(.6, 1.05, vS);
        float thin = 1. - t.b, tw = pow(max(dot(-V, uSunDir), 0.), 6.);
        col += uSunCol * tw * (thin * thin * 2.6 + .2);
        col += uSunCol * pow(1. - nz, 2.) * .22 * clamp(ndl + .45, 0., 1.);
        float dist = length(cameraPosition - vW);
        col = mix(col, skyCol(-V), clamp(1. - exp(-dist * dist * uFogK), 0., 1.));
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`,
  });
}
const Clouds = {
  cl: [], recs: [], order: [], mesh: null, A: null, byId: {},
  add(id, x, y, z, sp, o = {}) { const c = { id, x, y, z, sp, orbit: o.orbit || 0, ang: 0, want: o.want ?? 1, vis: o.want ?? 1 }; this.cl.push(c); if (id) this.byId[id] = c; return c; },
  /* Un cumulus : des sprites posés en dôme, plus gros et plus hauts au centre */
  heap(R, size, n, tall = .6, wide = 1) {
    const sp = [];
    for (let i = 0; i < n; i++) {
      const u = R() * TAU, rr = Math.sqrt(R()), dy = (1 - rr * rr) * size * tall * (.35 + R() * .65);
      sp.push({ dx: Math.cos(u) * rr * size * 1.1 * wide, dy, dz: Math.sin(u) * rr * size * .8, s: size * (.5 + R() * .35) * (1.15 - rr * .45), rot: (R() - .5) * .35, v: Math.floor(R() * 4), a: 1, sh: clamp(.35 + dy / (size * tall + .01) * .65, 0, 1) });
    }
    return sp;
  },
  init(soft) {
    const R = rng(42);
    for (const k of ['main', 'e', 'w']) { // collier sous chaque îlot
      const I = ISL[k], sp = [], n = Math.round(I.r * 3.1);
      for (let i = 0; i < n; i++) { const a = i / n * TAU + R() * .25, d = I.r * (.9 + R() * .22); sp.push({ dx: Math.cos(a) * d, dy: (R() - .6) * 1.3, dz: Math.sin(a) * d, s: 1.3 + R() * .5 + I.r * .18, rot: (R() - .5) * .4, v: Math.floor(R() * 4), a: 1, sh: .5 + R() * .35 }); }
      for (let i = 0; i < 4; i++) { const a = R() * TAU, d = I.r * (.2 + R() * .35); sp.push({ dx: Math.cos(a) * d, dy: -I.d * .45 - R() * 2.2, dz: Math.sin(a) * d, s: 1.2 + R() * 1.1, rot: (R() - .5) * .4, v: Math.floor(R() * 4), a: .85, sh: .3 }); }
      this.add('isl_' + k, I.x, I.y - 2.4, I.z, sp, { want: k === 'main' ? 1 : 0 });
    }
    this.add('mist', 0, -12.5, 0, this.heap(R, 1.3, 7, .5), { want: 0 }); // brume au pied de la cascade (placée par layout)
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + R() * .5, d = 21 + R() * 13; this.add('', Math.cos(a) * d, -7 + R() * 8, Math.sin(a) * d, this.heap(R, 3 + R() * 2.2, 9 + Math.floor(R() * 5), .65), { orbit: .006 + R() * .008 }); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + R() * .4, d = 75 + R() * 50; this.add('', Math.cos(a) * d, -17 + R() * 8, Math.sin(a) * d, this.heap(R, 11 + R() * 10, 14 + Math.floor(R() * 5), 1.05, .9), { orbit: .0025 }); }
    for (let i = 0; i < 14; i++) { const a = R() * TAU, d = 16 + Math.sqrt(R()) * 75; this.add('', Math.cos(a) * d, SEA_Y + 9 + R() * 2.5, Math.sin(a) * d, this.heap(R, 5 + R() * 4, 6 + Math.floor(R() * 3), .35, 1.2), { orbit: .003 }); }
    const n = this.cl.reduce((s, c) => s + c.sp.length, 0);
    for (const c of this.cl) for (const s of c.sp) this.recs.push({ s, c, d: 0, x: 0, y: 0, z: 0 });
    const g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(2, 2);
    g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    this.A = { p: new T.InstancedBufferAttribute(new Float32Array(n * 3), 3), d: new T.InstancedBufferAttribute(new Float32Array(n * 4), 4), c: new T.InstancedBufferAttribute(new Float32Array(n * 4), 4) };
    for (const a of Object.values(this.A)) a.setUsage(T.DynamicDrawUsage);
    g.setAttribute('iPos', this.A.p); g.setAttribute('iData', this.A.d); g.setAttribute('iCtr', this.A.c); g.instanceCount = 0;
    this.mesh = new T.Mesh(g, cloudMat(soft)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 10;
  },
  want(id, v) { const c = this.byId[id]; if (c) c.want = v; },
  snap() { for (const c of this.cl) c.vis = c.want; },
  update(dt) {
    const cp = camera.position, fw = camera.getWorldDirection(V3), out = this.order; out.length = 0;
    for (const c of this.cl) {
      c.vis += (c.want - c.vis) * Math.min(1, dt * 2.5);
      if (c.orbit) c.ang += c.orbit * dt;
      if (c.vis < .01) continue;
      const ca = Math.cos(c.ang), sa = Math.sin(c.ang); c.cx = c.x * ca - c.z * sa; c.cz = c.x * sa + c.z * ca;
    }
    for (const r of this.recs) {
      const c = r.c; if (c.vis < .01) continue;
      r.x = c.cx + r.s.dx; r.y = c.y + r.s.dy; r.z = c.cz + r.s.dz;
      r.d = (r.x - cp.x) * fw.x + (r.y - cp.y) * fw.y + (r.z - cp.z) * fw.z;
      if (r.d > -r.s.s * 1.5) out.push(r);
    }
    out.sort((a, b) => b.d - a.d);
    const P = this.A.p.array, D = this.A.d.array, Cc = this.A.c.array;
    out.forEach((r, i) => {
      const s = r.s, c = r.c;
      P[i * 3] = r.x; P[i * 3 + 1] = r.y; P[i * 3 + 2] = r.z;
      D[i * 4] = s.s; D[i * 4 + 1] = s.rot; D[i * 4 + 2] = s.v; D[i * 4 + 3] = s.a * c.vis;
      Cc[i * 4] = c.cx; Cc[i * 4 + 1] = c.y - 1.5; Cc[i * 4 + 2] = c.cz; Cc[i * 4 + 3] = s.sh;
    });
    this.mesh.geometry.instanceCount = out.length;
    for (const a of Object.values(this.A)) { a.needsUpdate = true; a.updateRange.count = out.length * a.itemSize; }
  },
};

/* ---------- Herbe qui ondule, poussière dorée, colombes ---------- */
const FP = { hestia: 1.7, garden: 1.75, spring: 1.35, theatre: 3.1, helios: 1.05, casino: 2.8, ace: 1, bolt: .85, muses: 2.6, zeus: 3.1 };
function makeGrass() {
  const g = new T.BufferGeometry(), w = .045;
  g.setAttribute('position', new T.Float32BufferAttribute([-w, 0, 0, w, 0, 0, -w * .6, .55, .01, w * .6, .55, .01, 0, 1, .03], 3));
  g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('color', new T.Float32BufferAttribute([.45, .55, .35, .45, .55, .35, .85, .9, .7, .85, .9, .7, 1.15, 1.1, .85], 3));
  g.setIndex([0, 1, 3, 0, 3, 2, 2, 3, 4]);
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: T.DoubleSide });
  m.onBeforeCompile = s => {
    s.uniforms.uTime = U.uTime;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 ip = modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        float k = position.y * position.y;
        transformed.x += (sin(uTime * 1.7 + ip.x * .55 + ip.z * .3) * .16 + sin(uTime * 4.3 + ip.z * 1.7) * .04) * k;
        transformed.z += cos(uTime * 1.3 + ip.z * .45) * .08 * k;`);
  };
  m.customProgramCacheKey = () => 'grass';
  const im = new T.InstancedMesh(g, m, 7000); im.count = 0; im.receiveShadow = true; im.frustumCulled = false;
  im.instanceColor = new T.InstancedBufferAttribute(new Float32Array(7000 * 3), 3);
  return im;
}
function placeGrass() {
  const isl = ['main', 'e', 'w'].filter(islOn), L = spots(), sp = owned.spring && place.spring;
  const key = JSON.stringify([isl.map(k => [k, ISL[k].x, ISL[k].z]), L, sp, !!owned.olives && treeMask()]);
  if (key === grassKey) return; grassKey = key;
  const sd = sp ? new T.Vector2(sp.x, sp.z) : null; if (sd) { if (sd.length() < .05) sd.set(0, 1); else sd.normalize(); }
  const hide = owned.olives ? treeMask() : TREES.map(() => true);
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), Y = new T.Vector3(0, 1, 0), col = new T.Color();
  const FLOW = ['#ffffff', '#ffd166', '#ff8fab', '#c9a7ff', '#ffb070'];
  let n = 0;
  for (const k of isl) {
    const I = ISL[k], R = rng(I.seed * 31), cnt = Math.round(I.r * I.r * Math.PI * 24);
    for (let i = 0; i < cnt && n < 7000; i++) {
      const a = R() * TAU, d = Math.sqrt(R()) * (I.r - .2), x = Math.cos(a) * d, z = Math.sin(a) * d;
      const h = .2 + R() * .26, yaw = R() * TAU, fl = R() < .06, tint = R();
      if (L.some(([j, fx, fz, r]) => j === k && (x - fx) ** 2 + (z - fz) ** 2 < r * r)) continue;
      if (sp && sp.i === k) { const t = (x - sp.x) * sd.x + (z - sp.z) * sd.y, px = sp.x + sd.x * t, pz = sp.z + sd.y * t; if (t > 0 && (x - px) ** 2 + (z - pz) ** 2 < .3) continue; }
      if (k === 'main' && TREES.some(([tx, tz], j) => !hide[j] && (x - tx) ** 2 + (z - tz) ** 2 < .09)) continue;
      M.compose(P.set(I.x + x, I.y - .03, I.z + z), Q.setFromAxisAngle(Y, yaw), S.set(fl ? 1.4 : 1, fl ? h * .75 : h, 1)); grass.setMatrixAt(n, M);
      if (fl) col.set(FLOW[Math.floor(tint * FLOW.length)]); else col.setRGB(.5 + tint * .2, .78 + tint * .2, .36 + tint * .1);
      grass.setColorAt(n, col); n++;
    }
  }
  grass.count = n; grass.instanceMatrix.needsUpdate = true; grass.instanceColor.needsUpdate = true;
}
function makeMotes() {
  const R = rng(77), n = 260, p = [], sd = [];
  for (let i = 0; i < n; i++) { const a = R() * TAU, d = 2 + Math.sqrt(R()) * 20; p.push(Math.cos(a) * d, -3 + R() * 12, Math.sin(a) * d); sd.push(R()); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('aSeed', new T.Float32BufferAttribute(sd, 1));
  const m = new T.ShaderMaterial({
    uniforms: { uTime: U.uTime, uNight: U.uNight, uVH: { value: 800 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute float aSeed; uniform float uTime, uVH; varying float vA;
      void main(){
        vec3 p = position + vec3(sin(uTime * .23 + aSeed * 40.) * 1.4, sin(uTime * .41 + aSeed * 90.) * .8, cos(uTime * .19 + aSeed * 70.) * 1.4);
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = (.07 + .07 * aSeed) * projectionMatrix[1][1] * uVH * .5 / -mv.z;
        vA = .5 + .5 * sin(uTime * (1.2 + aSeed * 2.5) + aSeed * 30.);
      }`,
    fragmentShader: `uniform float uNight; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, d); a *= a;
        vec3 c = mix(vec3(2.4, 1.7, .9) * .8, vec3(1.9, 2.8, .9) * 1.8, uNight);
        gl_FragColor = vec4(c * a * vA, 1.); }`,
  });
  const o = new T.Points(g, m); o.frustumCulled = false;
  return o;
}
function makeBirds() {
  const g = new T.Group(), R = rng(19), wm = mat('#fbfaf6');
  for (let i = 0; i < 7; i++) {
    const b = new T.Group(), body = noShadow(mesh(ico(.14, 0), wm, 0, 0, 0, b)); body.scale.set(.8, .7, 2);
    noShadow(mesh(ico(.09, 0), wm, 0, .06, .25, b));
    const wings = [-1, 1].map(s => { const p = new T.Group(); p.position.x = s * .06; b.add(p); const w = noShadow(mesh(box(.5, .02, .2), wm, s * .25, 0, 0, p)); w.rotation.y = s * .15; return p; });
    b.userData = { r: 9 + R() * 9, h: 3 + R() * 6, sp: (.18 + R() * .12) * (R() < .5 ? 1 : -1), ph: R() * TAU, wings, fl: 7 + R() * 3 };
    g.add(b);
  }
  return g;
}

/* ---------- Post-traitement : bloom, rayons de soleil, tonemapping cinéma, étalonnage ---------- */
const FS_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const Post = {
  ok: false, cs: .5,
  init(r) {
    const ex = r.extensions;
    this.ok = r.capabilities.isWebGL2 && (ex.has('EXT_color_buffer_float') || ex.has('EXT_color_buffer_half_float'));
    if (!this.ok) return;
    const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, ...o });
    this.main = rt({ depthBuffer: true, depthTexture: new T.DepthTexture(4, 4), samples: 4 });
    this.cloud = rt(); this.rays = rt();
    this.mips = []; for (let i = 0; i < 5; i++) this.mips.push(rt());
    this.cloudScene = new T.Scene();
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.quad);
    const M = (fs, u, o = {}) => new T.ShaderMaterial({ vertexShader: FS_V, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, ...o });
    const v = () => ({ value: null }), v2 = () => ({ value: new T.Vector2() });
    this.down = M(`uniform sampler2D tA, tB; uniform vec2 uTexel; uniform float uFirst; varying vec2 vUv;
      vec3 S(vec2 o){ vec2 uv = vUv + o * uTexel; vec3 c = texture2D(tA, uv).rgb;
        if (uFirst > .5) { vec4 k = texture2D(tB, uv); c = c * (1. - k.a) + k.rgb; c = min(c, vec3(60.)); }
        return c; }
      void main(){
        vec3 a = S(vec2(-2., 2.)), b = S(vec2(0., 2.)), c = S(vec2(2., 2.)), d = S(vec2(-2., 0.)), e = S(vec2(0.)), f = S(vec2(2., 0.));
        vec3 g = S(vec2(-2., -2.)), h = S(vec2(0., -2.)), i = S(vec2(2., -2.)), j = S(vec2(-1., 1.)), k = S(vec2(1., 1.)), l = S(vec2(-1., -1.)), m = S(vec2(1., -1.));
        gl_FragColor = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.);
      }`, { tA: v(), tB: v(), uTexel: v2(), uFirst: { value: 0 } });
    this.up = M(`uniform sampler2D tA; uniform vec2 uTexel; varying vec2 vUv;
      vec3 S(float x, float y){ return texture2D(tA, vUv + vec2(x, y) * uTexel).rgb; }
      void main(){ vec3 s = S(0., 0.) * 4. + (S(-1., 0.) + S(1., 0.) + S(0., -1.) + S(0., 1.)) * 2. + S(-1., -1.) + S(1., -1.) + S(-1., 1.) + S(1., 1.);
        gl_FragColor = vec4(s / 16., 1.); }`, { tA: v(), uTexel: v2() }, { blending: T.AdditiveBlending });
    this.ray = M(`#include <packing>
      uniform sampler2D tC, tD; uniform vec2 uSun; uniform float uNear, uFar, uStr; varying vec2 vUv;
      float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 dl = vUv - uSun; float len = length(dl); dl = dl / max(len, 1e-4) * min(len, 1.1) / 30.;
        vec2 uv = vUv + dl * h12(gl_FragCoord.xy); vec3 acc = vec3(0.); float w = 1.;
        for (int i = 0; i < 30; i++) {
          uv -= dl;
          if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) break;
          float z = -perspectiveDepthToViewZ(texture2D(tD, uv).x, uNear, uFar);
          vec3 c = texture2D(tC, uv).rgb;
          acc += c * smoothstep(120., 260., z) * smoothstep(.6, 2.2, dot(c, vec3(.3, .6, .1))) * w;
          w *= .95;
        }
        gl_FragColor = vec4(acc / 30. * uStr, 1.);
      }`, { tC: v(), tD: v(), uSun: v2(), uNear: { value: .5 }, uFar: { value: 420 }, uStr: { value: 0 } });
    this.comp = M(`uniform sampler2D tA, tB, tBloom, tRays; uniform float uTime, uNight, uBloom, uRays, uExpo; varying vec2 vUv;
      float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 rrt(vec3 v){ vec3 a = v * (v + .0245786) - .000090537; vec3 b = v * (.983729 * v + .4329510) + .238081; return a / b; }
      vec3 aces(vec3 c){
        const mat3 I = mat3(vec3(.59719, .07600, .02840), vec3(.35458, .90834, .13383), vec3(.04823, .01566, .83777));
        const mat3 O = mat3(vec3(1.60475, -.10208, -.00327), vec3(-.53108, 1.10813, -.07276), vec3(-.07367, -.00605, 1.07602));
        return clamp(O * rrt(I * c), 0., 1.); }
      vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
      void main(){
        vec3 c = texture2D(tA, vUv).rgb; vec4 k = texture2D(tB, vUv); c = c * (1. - k.a) + k.rgb;
        vec3 b = texture2D(tBloom, vUv).rgb * .2;
        c = mix(c, b, uBloom) + texture2D(tRays, vUv).rgb * uRays;
        c = aces(c * uExpo / .6);
        float l = dot(c, vec3(.2126, .7152, .0722));
        c = max(mix(vec3(l), c, 1.18), 0.);
        c = c * c * (3. - 2. * c) * .35 + c * .65;
        vec3 sh = mix(vec3(.92, .99, 1.1), vec3(.88, .95, 1.18), uNight), hi = mix(vec3(1.06, 1.01, .91), vec3(.97, 1., 1.06), uNight);
        c *= mix(sh, hi, smoothstep(.12, .75, l));
        vec2 q = vUv - .5; c *= 1. - dot(q, q) * .6;
        c = srgb(clamp(c, 0., 1.)) + (h12(gl_FragCoord.xy + fract(uTime * 7.) * 91.) - .5) / 160.;
        gl_FragColor = vec4(c, 1.);
      }`, { tA: v(), tB: v(), tBloom: v(), tRays: v(), uTime: U.uTime, uNight: U.uNight, uBloom: { value: .045 }, uRays: { value: .4 }, uExpo: { value: 1 } });
  },
  size(w, h) {
    this.main.setSize(w, h);
    this.cloud.setSize(Math.max(1, Math.round(w * this.cs)), Math.max(1, Math.round(h * this.cs)));
    let mw = w, mh = h; for (const m of this.mips) { mw = Math.max(1, mw >> 1); mh = Math.max(1, mh >> 1); m.setSize(mw, mh); }
    this.rays.setSize(this.mips[1].width, this.mips[1].height);
  },
  pass(m, target) { this.quad.material = m; renderer.setRenderTarget(target); renderer.render(this.qs, this.cam); },
  render() {
    const r = renderer;
    r.setRenderTarget(this.main); r.render(scene, camera);
    const cu = Clouds.mesh.material.uniforms;
    cu.uDepth.value = this.main.depthTexture; cu.uRes.value.set(this.cloud.width, this.cloud.height); cu.uNear.value = camera.near; cu.uFar.value = camera.far;
    r.setRenderTarget(this.cloud); r.render(this.cloudScene, camera);
    const d = this.down.uniforms;
    d.tB.value = this.cloud.texture;
    for (let i = 0; i < this.mips.length; i++) {
      const s = i ? this.mips[i - 1] : this.main;
      d.tA.value = s.texture; d.uFirst.value = i ? 0 : 1; d.uTexel.value.set(1 / s.width, 1 / s.height);
      this.pass(this.down, this.mips[i]);
    }
    const ru = this.ray.uniforms, sp = V3.copy(U.uSunDir.value).multiplyScalar(300).add(camera.position).project(camera);
    const facing = camera.getWorldDirection(V3b).dot(U.uSunDir.value);
    ru.uStr.value = clamp((facing + .25) / .7, 0, 1) * (1 - W.night * .85);
    ru.uSun.value.set(sp.x * .5 + .5, sp.y * .5 + .5);
    ru.tC.value = this.mips[1].texture; ru.tD.value = this.main.depthTexture; ru.uNear.value = camera.near; ru.uFar.value = camera.far;
    this.pass(this.ray, this.rays);
    r.autoClear = false;
    const u = this.up.uniforms;
    for (let i = this.mips.length - 1; i > 0; i--) { u.tA.value = this.mips[i].texture; u.uTexel.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.pass(this.up, this.mips[i - 1]); }
    r.autoClear = true;
    const c = this.comp.uniforms;
    c.tA.value = this.main.texture; c.tB.value = this.cloud.texture; c.tBloom.value = this.mips[0].texture; c.tRays.value = this.rays.texture;
    c.uExpo.value = .78 + W.night * .3 + W.flash * .4;
    this.pass(this.comp, null);
  },
};

function init(o) {
  Object.assign(opts, o || {});
  if (renderer) return true;
  const make = aa => { const r = new T.WebGLRenderer({ antialias: aa, alpha: false, powerPreference: 'high-performance' }); if (!r.getContext()) throw new Error('webgl'); return r; };
  try {
    renderer = make(false); if (!opts.lite) Post.init(renderer);
    if (!Post.ok) { renderer.dispose(); renderer = make(true); }
  } catch (e) { renderer = null; return false; }
  W.glowK = Post.ok ? 2.4 : 1;
  renderer.setPixelRatio(pr());
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .85;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;outline:none';
  el.setAttribute('aria-label', 'Ton Olympe en 3D : glisse pour tourner, pince pour zoomer, touche un élément');
  el.setAttribute('role', 'img');

  scene = new T.Scene();
  sky = new T.Mesh(new T.SphereGeometry(320, 48, 24), skyMat()); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  envDay = makeEnv(renderer, false); envNight = makeEnv(renderer, true); scene.environment = envDay;
  scene.fog = new T.Fog(DAY.fog.clone(), 40, 120);
  camera = new T.PerspectiveCamera(40, 1, .5, 420);
  hemi = new T.HemisphereLight(DAY.hemiS, DAY.hemiG, .55); scene.add(hemi);
  sun = new T.DirectionalLight(DAY.sun, 3); sun.position.copy(U.uSunDir.value).multiplyScalar(45); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 5, far: 100 });
  const big = Post.ok && Math.min(screen.width, screen.height) > 500;
  sun.shadow.mapSize.set(big ? 2048 : 1024, big ? 2048 : 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .035;
  scene.add(sun);
  fireL = new T.PointLight('#ffa24a', 0, 26, 2); fireL.position.set(0, 3.5, 0); scene.add(fireL);
  flashL = new T.PointLight('#c4d8ff', 0, 60, 2); scene.add(flashL);

  islands.main = islandMesh(ISL.main); scene.add(islands.main);
  sea = makeSea(); scene.add(sea);
  Clouds.init(Post.ok); (Post.ok ? Post.cloudScene : scene).add(Clouds.mesh);
  grass = makeGrass(); scene.add(grass);
  motes = makeMotes(); scene.add(motes);
  birds = makeBirds(); scene.add(birds);
  W.strike = strike; W.burst = burst;

  bindControls(el);
  document.addEventListener('visibilitychange', kick);
  ro = new ResizeObserver(resize);
  io = new IntersectionObserver(es => { onScreen = es.some(e => e.isIntersecting); kick(); });
  return true;
}

/* ---------- Aménagement : où sont les bâtiments, la déco et les îlots ---------- */
const MOV = Object.keys(FP); // les bâtiments qu'on peut déplacer
const ISL_D = { e: Math.hypot(12.5, 3.5), w: Math.hypot(12.5, 2.5) }, ISL_A = { e: Math.atan2(3.5, 12.5), w: Math.atan2(-2.5, -12.5) };
let cfg = { theme: 'marbre', lay: {}, isl: {}, deco: [] }, lastItems = {};
const place = {}, decoObjs = {};
const islOn = k => k === 'main' || !!owned['islet_' + k];
const spot = id => place[id] || (DEF[id].at ? { i: DEF[id].at[0], x: DEF[id].at[1], z: DEF[id].at[2], r: DEF[id].ry || 0 } : null);
const r2 = v => Math.round(v * 100) / 100;
/* Une partie du modèle qui doit garder son orientation dans le monde (ruisseau, cascade, lianes vers le bord) */
function edgeGroup(g, S) { const e = new T.Group(); e.rotation.y = -(S.r || 0); g.add(e); g.userData.edge = e; return e; }
/* Tout ce qui occupe le sol : [îlot, x, z, rayon] */
function spots(skip) {
  const L = [];
  for (const id of MOV) if (owned[id] && place[id] && id !== skip) L.push([place[id].i, place[id].x, place[id].z, FP[id], id]);
  for (const d of cfg.deco) if (d.p && DECO[d.k] && 'd' + d.u !== skip) L.push([d.i, d.x, d.z, DECO[d.k].fp, 'd' + d.u]);
  return L;
}
function obstacles(skip) { // + le ruisseau de la source et les pieds des ponts
  const L = spots(skip), sp = owned.spring && skip !== 'spring' && place.spring;
  if (sp) { const I = ISL[sp.i], l = Math.hypot(sp.x, sp.z), dx = l < .05 ? 0 : sp.x / l, dz = l < .05 ? 1 : sp.z / l; for (let t = 1.6; t < I.r - l; t += .6) L.push([sp.i, sp.x + dx * t, sp.z + dz * t, .4]); }
  for (const k of ['e', 'w']) if (owned['islet_' + k]) {
    const I = ISL[k], l = Math.hypot(I.x, I.z), dx = I.x / l, dz = I.z / l;
    L.push(['main', dx * (ISL.main.r - .6), dz * (ISL.main.r - .6), .8], [k, -dx * (I.r - .6), -dz * (I.r - .6), .8]);
  }
  return L;
}
function fits(i, x, z, fp, skip, L = obstacles(skip)) {
  const I = ISL[i]; if (!I || !islOn(i)) return false;
  if (Math.hypot(x, z) > I.r - fp * .62 - .15) return false;
  return L.every(([j, a, b, f]) => j !== i || Math.hypot(x - a, z - b) >= (fp + f) * .7);
}
function findFree(fp, skip, pref = 'main') {
  const L = obstacles(skip);
  for (const i of [pref, 'main', 'e', 'w']) {
    if (!islOn(i)) continue;
    const R = ISL[i].r;
    for (let d = 0; d < R; d += .35) { const n = Math.max(1, Math.round(d * 4)); for (let j = 0; j < n; j++) { const a = j / n * TAU + d * 1.7, x = r2(Math.cos(a) * d), z = r2(Math.sin(a) * d); if (fits(i, x, z, fp, skip, L)) return { i, x, z }; } }
  }
  return null;
}
function treeMask() { const L = spots(); return TREES.map(([x, z]) => L.some(([j, a, b, f]) => j === 'main' && Math.hypot(x - a, z - b) < f * .75 + .35)); }
function layout() {
  for (const k of ['e', 'w']) { const a = cfg.isl[k] ?? ISL_A[k], I = ISL[k]; I.x = Math.cos(a) * ISL_D[k]; I.z = Math.sin(a) * ISL_D[k]; }
  for (const id of MOV) delete place[id];
  for (const id of MOV) { const l = cfg.lay[id]; if (owned[id] && Array.isArray(l) && ISL[l[0]] && islOn(l[0])) place[id] = { i: l[0], x: +l[1] || 0, z: +l[2] || 0, r: +l[3] || 0 }; }
  const fixes = [], def = MOV.filter(id => !place[id] && owned[id]);
  for (const id of def) place[id] = { ...spot(id) }; // les places d'origine vont bien ensemble…
  for (const id of def) { // …mais une déco ou un bâtiment déplacé peut être dessus : on cherche la place libre la plus proche
    const p = place[id], L = obstacles(id).filter(e => !def.includes(e[4]) && e[4]);
    if (fits(p.i, p.x, p.z, FP[id], id, L)) continue;
    const f = findFree(FP[id], id, p.i); if (!f) continue;
    Object.assign(p, f); cfg.lay[id] = [p.i, p.x, p.z, p.r]; fixes.push({ t: 'b', id, ...p });
  }
  for (const id of MOV) if (!owned[id]) { const d = DEF[id]; if (d.needs && !owned[d.needs]) continue; // fantômes
    const p = { ...spot(id) }; if (!fits(p.i, p.x, p.z, FP[id], id)) { const f = findFree(FP[id], id, p.i); if (!f) continue; Object.assign(p, f); } place[id] = p; }
  if (fixes.length) queueMicrotask(() => fixes.forEach(f => opts.onEdit(f)));
  for (const k of ['main', 'e', 'w']) { const c = Clouds.byId['isl_' + k]; if (c) { c.x = ISL[k].x; c.z = ISL[k].z; } }
  const sp = owned.spring && place.spring, m = Clouds.byId.mist;
  if (sp && m) { const I = ISL[sp.i], l = Math.hypot(sp.x, sp.z), dx = l < .05 ? 0 : sp.x / l, dz = l < .05 ? 1 : sp.z / l, k = I.r + .2 - l + 1.6; m.x = I.x + sp.x + dx * k; m.z = I.z + sp.z + dz * k; m.y = I.y - 12.5; }
}
/* Ce qui oblige à reconstruire un modèle quand l'aménagement change */
function bkey(id) {
  if (DEF[id].islet) { const I = ISL[DEF[id].islet]; return I.x.toFixed(3) + ',' + I.z.toFixed(3); }
  if (id === 'garden' || id === 'spring') { const p = place[id]; return p ? [p.i, p.x, p.z, p.r].join() : ''; }
  if (id === 'olives') return treeMask().join();
  return '';
}
function slotPos(id) { const p = spot(id); if (!p) return null; const I = ISL[p.i]; return new T.Vector3(I.x + p.x, I.y, I.z + p.z); }
function posObj(id) { const o = objs[id], p = place[id]; if (!o || !p || drag && drag.o === o) return; const I = ISL[p.i]; o.position.set(I.x + p.x, I.y, I.z + p.z); o.rotation.y = p.r; }
function buildObj(id) {
  const d = DEF[id], wrap = new T.Group(), model = d.build();
  wrap.userData = { id, model, bk: bkey(id) };
  if (d.orbit) { const [r, y, sp, ph] = d.orbit; model.position.x = r; wrap.position.y = y; wrap.rotation.y = ph; model.rotation.y = sp > 0 ? Math.PI : 0; }
  else if (!d.abs) { wrap.position.copy(slotPos(id)); wrap.rotation.y = spot(id).r; }
  wrap.add(model);
  return wrap;
}
function dropObj(o) {
  if (!o) return;
  if (o.userData.spark) { sparkles.splice(sparkles.indexOf(o.userData.spark), 1); o.userData.spark = null; }
  scene.remove(o);
}
function buildDeco(d) {
  const wrap = new T.Group(), model = DECO[d.k].build();
  wrap.userData = { deco: d.u, k: d.k, model }; wrap.add(model);
  return wrap;
}
function posDeco(o, d) { if (drag && drag.o === o) return; const I = ISL[d.i]; o.position.set(I.x + d.x, I.y, I.z + d.z); o.rotation.y = d.r || 0; }
function rebuildAll() { // nouveau thème : tout est reconstruit avec les nouvelles matières
  for (const id in objs) { dropObj(objs[id]); delete objs[id]; }
  for (const u in decoObjs) { dropObj(decoObjs[u]); delete decoObjs[u]; }
  scene.remove(islands.main); islands.main = islandMesh(ISL.main); scene.add(islands.main);
}
const SPARK = new T.Color('#fff3c4').multiplyScalar(3);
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
    const s = new T.Points(g, new T.PointsMaterial({ color: SPARK, size: .35, map: dot(), transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    o.userData.model.add(s); sparkles.push(s); o.userData.spark = s;
  } else if (o.userData.spark) { o.userData.spark.parent.remove(o.userData.spark); sparkles.splice(sparkles.indexOf(o.userData.spark), 1); o.userData.spark = null; }
}
function ghostMesh(id) {
  const d = DEF[id], big = !!d.islet, g = new T.Group();
  const m = new T.MeshBasicMaterial({ color: new T.Color('#f3d27a').multiplyScalar(1.6), transparent: true, opacity: .85, depthWrite: false });
  const ring = new T.Mesh(new T.TorusGeometry(big ? 2.2 : .55, big ? .1 : .07, 6, 32), m); ring.rotation.x = Math.PI / 2; g.add(ring);
  const plus = new T.Group(); plus.position.y = big ? 1.6 : .9; g.add(plus);
  plus.add(new T.Mesh(box(.5, .12, .12), m)); plus.add(new T.Mesh(box(.12, .5, .12), m));
  const hit = new T.Mesh(cyl(big ? 2.4 : .8, big ? 2.4 : .8, 2.2, 8), new T.MeshBasicMaterial({ visible: false })); hit.position.y = 1; g.add(hit);
  g.position.copy(slotPos(id)); if (big) g.position.y += .2;
  g.userData.at = g.position.x + ',' + g.position.z;
  g.userData = { ghost: id, plus, ring };
  return g;
}
function refreshGhosts() {
  for (const id of IDS) {
    const d = DEF[id];
    const want = ghostsOn && !editing && d.at && !owned[id] && (!d.needs || owned[d.needs]) && (!MOV.includes(id) || place[id]);
    if (want && ghostObjs[id]) { const p = slotPos(id); if (ghostObjs[id].userData.at !== p.x + ',' + p.z) { scene.remove(ghostObjs[id]); delete ghostObjs[id]; } }
    if (want && !ghostObjs[id]) { ghostObjs[id] = ghostMesh(id); scene.add(ghostObjs[id]); }
    else if (!want && ghostObjs[id]) { scene.remove(ghostObjs[id]); delete ghostObjs[id]; }
  }
  for (const k of ['e', 'w']) Clouds.want('isl_' + k, owned['islet_' + k] ? 1 : ghostObjs['islet_' + k] ? .45 : 0);
}
function frame() { // la caméra cadre les îlots qu'on possède, où qu'ils soient
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const k of ['main', 'e', 'w']) if (islOn(k)) { const I = ISL[k]; x0 = Math.min(x0, I.x - I.r); x1 = Math.max(x1, I.x + I.r); z0 = Math.min(z0, I.z - I.r); z1 = Math.max(z1, I.z + I.r); }
  cam.tcx = (x0 + x1) / 2; cam.tcz = (z0 + z1) / 2;
  cam.ext = Math.max(9.6, Math.max(x1 - x0, z1 - z0) / 2 + 1.2);
}
function normCfg(c) {
  c = c || {};
  return { theme: THEMES[c.theme] ? c.theme : 'marbre', lay: c.lay && typeof c.lay === 'object' ? c.lay : {}, isl: c.isl && typeof c.isl === 'object' ? c.isl : {}, deco: Array.isArray(c.deco) ? c.deco : [] };
}
function set(items, c) {
  lastItems = items || {};
  if (c) cfg = normCfg(c);
  if (cfg.theme !== curTheme) { palette(cfg.theme); rebuildAll(); }
  owned = {};
  for (const id of IDS) if (items && items[id] && (!DEF[id].needs || items[DEF[id].needs])) owned[id] = items[id];
  layout();
  for (const id of IDS) {
    const want = owned[id];
    if (want && objs[id] && objs[id].userData.bk !== bkey(id)) { dropObj(objs[id]); delete objs[id]; }
    if (want && !objs[id]) { objs[id] = buildObj(id); scene.add(objs[id]); }
    else if (!want && objs[id]) { dropObj(objs[id]); delete objs[id]; }
    if (objs[id] && DEF[id].gold !== false) setGold(objs[id], !!(want && want.g));
    posObj(id);
  }
  const dw = {};
  for (const d of cfg.deco) if (d && d.p && DECO[d.k] && islOn(d.i)) dw[d.u] = d;
  for (const u in decoObjs) if (!dw[u] || decoObjs[u].userData.k !== dw[u].k) { dropObj(decoObjs[u]); delete decoObjs[u]; }
  for (const u in dw) { if (!decoObjs[u]) { decoObjs[u] = buildDeco(dw[u]); scene.add(decoObjs[u]); } posDeco(decoObjs[u], dw[u]); }
  if (sel && !selObj(sel)) select(null);
  if (objs.trireme && pending !== null) setName(pending);
  Clouds.want('mist', owned.spring ? 1 : 0);
  const iu = sea.material.uniforms.uIsl.value;
  ['main', 'e', 'w'].forEach((k, i) => { const I = ISL[k]; iu[i].set(I.x, I.y - 3, I.z, islOn(k) ? I.r * .85 : 0); });
  placeGrass();
  refreshGhosts(); frame(); showSel(); kick();
}

/* ---------- Mode « Aménager » : on attrape, on glisse, on tourne ---------- */
let editing = false, sel = null, drag = null, selRing = null;
const RING_OK = new T.Color('#7dffb0').multiplyScalar(1.6), RING_NO = new T.Color('#ff5d5d').multiplyScalar(1.6);
const selKey = s => s ? s.t + ':' + (s.t === 'b' ? s.id : s.t === 'd' ? s.u : s.k) : '';
function selObj(s) { return s && (s.t === 'b' ? objs[s.id] : s.t === 'd' ? decoObjs[s.u] : objs['islet_' + s.k]); }
function selInfo(s) { // îlot, position locale, rayon
  if (!s) return null;
  if (s.t === 'b') { const p = place[s.id]; return p && { i: p.i, x: p.x, z: p.z, r: p.r, fp: FP[s.id] }; }
  if (s.t === 'd') { const d = cfg.deco.find(d => d.u === s.u); return d && { i: d.i, x: d.x, z: d.z, r: d.r || 0, fp: DECO[d.k].fp }; }
  return { i: s.k, x: 0, z: 0, r: 0, fp: ISL[s.k].r + .4 };
}
function showSel(at, ok = true) {
  if (!selRing) { selRing = new T.Mesh(new T.TorusGeometry(1, .05, 6, 56), new T.MeshBasicMaterial({ color: RING_OK.clone(), transparent: true, opacity: .9, depthWrite: false, fog: false })); selRing.rotation.x = Math.PI / 2; selRing.renderOrder = 5; scene.add(selRing); }
  const inf = editing && selInfo(sel);
  selRing.visible = !!inf; if (!inf) return;
  const p = at || inf, I = ISL[p.i] || ISL[inf.i], cx = p.wx ?? I.x + p.x, cz = p.wz ?? I.z + p.z;
  selRing.position.set(cx, (p.wy ?? I.y) + .1, cz); selRing.scale.set(inf.fp, inf.fp, inf.fp > 2.5 ? 2 : 1);
  selRing.material.color.copy(ok ? RING_OK : RING_NO);
}
function select(s) {
  sel = s && selObj(s) ? s : null;
  showSel(); kick();
  const inf = selInfo(sel);
  opts.onSelect(sel && { ...sel, ...inf });
}
function edit(on) {
  editing = !!on; drag = null;
  if (!editing) select(null); else { showSel(); if (host && host.dataset.tilt) cam.zoom = Math.min(cam.zoom, .75); }
  refreshGhosts(); kick();
}
function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
}
/* Le point du sol (îlot possédé) sous le doigt */
function groundAt(prefer) {
  const o = ray.ray.origin, d = ray.ray.direction; let best = null;
  for (const k of ['main', 'e', 'w']) {
    if (!islOn(k)) continue;
    const I = ISL[k], t = (I.y - o.y) / d.y; if (!(t > 0)) continue;
    const x = o.x + d.x * t - I.x, z = o.z + d.z * t - I.z, inside = Math.hypot(x, z) < I.r;
    const c = { i: k, x, z, t, inside };
    if (inside && (!best || !best.inside || t < best.t)) best = c;
    else if (!best && k === prefer) best = c;
  }
  return best;
}
function editDown(e) {
  pick(e);
  const roots = [...Object.values(objs).filter(o => !DEF[o.userData.id].orbit && !DEF[o.userData.id].abs || DEF[o.userData.id].islet), ...Object.values(decoObjs)];
  const hits = ray.intersectObjects(roots, true).filter(h => !h.object.isPoints);
  let s = null;
  for (const h of hits) {
    let o = h.object; while (o && !o.userData.id && o.userData.deco === undefined) o = o.parent;
    if (!o) continue;
    if (o.userData.deco !== undefined) s = { t: 'd', u: o.userData.deco };
    else if (MOV.includes(o.userData.id)) s = { t: 'b', id: o.userData.id };
    else if (DEF[o.userData.id].islet) s = { t: 'i', k: DEF[o.userData.id].islet };
    if (s) break;
  }
  if (!s) { drag = { none: true }; return false; }
  if (selKey(s) !== selKey(sel)) select(s);
  const inf = selInfo(sel), g = groundAt(inf.i);
  drag = { s: sel, o: selObj(sel), inf, ox: g && g.i === inf.i ? inf.x - g.x : 0, oz: g && g.i === inf.i ? inf.z - g.z : 0, cur: null };
  if (sel.t !== 'i') { const e2 = drag.o.userData.model.userData.edge; if (e2) e2.visible = false; }
  return true;
}
function editMove(e) {
  if (!drag || drag.none) return;
  pick(e);
  const s = drag.s, inf = drag.inf;
  if (s.t === 'i') {
    const I = ISL[s.k], o = ray.ray.origin, d = ray.ray.direction, t = (I.y - o.y) / d.y; if (!(t > 0)) return;
    const a = Math.atan2(o.z + d.z * t, o.x + d.x * t), other = s.k === 'e' ? 'w' : 'e';
    let ok = true;
    if (owned['islet_' + other]) { const b = Math.atan2(ISL[other].z, ISL[other].x); let df = Math.abs(a - b) % TAU; if (df > Math.PI) df = TAU - df; ok = df > .78; }
    drag.cur = { a, ok };
    showSel({ wx: Math.cos(a) * ISL_D[s.k], wz: Math.sin(a) * ISL_D[s.k], wy: I.y, i: s.k }, ok);
  } else {
    const g = groundAt(inf.i); if (!g) return;
    const x = r2(g.x + (g.i === inf.i ? drag.ox : 0)), z = r2(g.z + (g.i === inf.i ? drag.oz : 0)), I = ISL[g.i];
    const ok = g.inside && fits(g.i, x, z, inf.fp, s.t === 'b' ? s.id : 'd' + s.u);
    drag.cur = { i: g.i, x, z, ok };
    drag.o.position.set(I.x + x, I.y + .25, I.z + z);
    showSel({ i: g.i, x, z }, ok);
  }
  kick();
}
function editUp() {
  const d = drag; drag = null;
  if (!d) return;
  if (d.none) { select(null); return; }
  const s = d.s, c = d.cur;
  if (s.t !== 'i') { const e2 = d.o.userData.model.userData.edge; if (e2) e2.visible = true; }
  if (c && c.ok) {
    if (s.t === 'i') { cfg.isl[s.k] = Math.round(c.a * 1000) / 1000; opts.onEdit({ t: 'i', id: s.k, a: cfg.isl[s.k] }); }
    else if (s.t === 'b') { cfg.lay[s.id] = [c.i, c.x, c.z, d.inf.r]; opts.onEdit({ t: 'b', id: s.id, i: c.i, x: c.x, z: c.z, r: d.inf.r }); }
    else { const dd = cfg.deco.find(x => x.u === s.u); Object.assign(dd, { i: c.i, x: c.x, z: c.z }); opts.onEdit({ t: 'd', u: s.u, i: c.i, x: c.x, z: c.z, r: dd.r || 0 }); }
    opts.sfx('place');
  }
  set(lastItems);
  select(sel);
}
function rotate(step = Math.PI / 4) {
  if (!sel || sel.t === 'i') return;
  const inf = selInfo(sel), r = Math.round(((inf.r + step) % TAU) * 1000) / 1000;
  if (sel.t === 'b') { cfg.lay[sel.id] = [inf.i, inf.x, inf.z, r]; opts.onEdit({ t: 'b', id: sel.id, i: inf.i, x: inf.x, z: inf.z, r }); }
  else { const d = cfg.deco.find(x => x.u === sel.u); d.r = r; opts.onEdit({ t: 'd', u: sel.u, i: d.i, x: d.x, z: d.z, r }); }
  set(lastItems); select(sel);
}
/* Une place libre pour une nouvelle déco (près du centre de ce qu'on regarde) */
function freeSpot(kind) { const D = DECO[kind]; if (!D) return null; const f = findFree(D.fp, '', cam.tcx > 3 ? 'e' : cam.tcx < -3 ? 'w' : 'main'); return f && { ...f, r: 0 }; }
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
  const core = new T.MeshBasicMaterial({ color: new T.Color(7, 7, 8), transparent: true, depthWrite: false, fog: false });
  const halo = new T.MeshBasicMaterial({ color: new T.Color('#8fc4ff').multiplyScalar(2.5), transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, fog: false });
  g.add(new T.Mesh(new T.TubeGeometry(path, 42, .07, 4), core), new T.Mesh(new T.TubeGeometry(path, 42, .32, 5), halo));
  const k = 4 + Math.floor(Math.random() * 6), f = [pts[k]]; // une branche
  for (let i = 1; i < 5; i++) f.push(f[i - 1].clone().add(new T.Vector3((Math.random() - .3) * 1.5, -1.4, (Math.random() - .3) * 1.5)));
  const fp = new T.CurvePath(); for (let i = 0; i < 4; i++) fp.add(new T.LineCurve3(f[i], f[i + 1]));
  g.add(new T.Mesh(new T.TubeGeometry(fp, 12, .04, 3), core));
  scene.add(g); bolts.push({ g, t: 0, core, halo });
  W.flash = 1; flashL.position.copy(to).add(V3.set(0, 3, 0));
  burst(to, ['#ffffff', '#9fd0ff', '#f3d27a'], 50, 5);
  if (!quiet) opts.sfx('thunder');
  kick();
}
function burst(p, cols, n = 110, speed = 7) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), v = [], c = new T.Color();
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * TAU, r = Math.sqrt(1 - u * u), s = speed * (.75 + Math.random() * .3);
    v.push(Math.cos(a) * r * s, u * s, Math.sin(a) * r * s);
    pos.set([p.x, p.y, p.z], i * 3); c.set(cols[i % cols.length]).multiplyScalar(2.5); col.set([c.r, c.g, c.b], i * 3);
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
  const P = new Map(); let st = 0, moved = 0, pd = 0, z0 = 1, grab = false;
  const dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  el.addEventListener('pointerdown', e => {
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (P.size === 1) { st = performance.now(); moved = 0; grab = editing && editDown(e); if (grab) el.setPointerCapture && el.setPointerCapture(e.pointerId); }
    else if (P.size === 2) { pd = dist(); z0 = cam.zoom; moved = 99; if (grab) { drag = null; set(lastItems); grab = false; } }
    cam.vel = 0; cam.idle = 0; cam.turn = null;
  });
  el.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (P.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 6) return;
      if (grab) { editMove(e); cam.idle = 0; return; }
      cam.theta -= dx * .009; cam.vel = -dx * .009;
      if (host && host.dataset.tilt) cam.phi = clamp(cam.phi - dy * .006, .55, 1.42);
    } else if (P.size === 2 && host && host.dataset.tilt) cam.zoom = clamp(z0 * pd / Math.max(20, dist()), .4, 1.45);
    cam.idle = 0; kick();
  });
  const up = e => {
    if (!P.has(e.pointerId)) return;
    const single = P.size === 1; P.delete(e.pointerId);
    if (editing) { if (single && (grab || (e.type === 'pointerup' && moved < 8))) editUp(); else if (single) drag = null; grab = false; return; }
    if (e.type === 'pointerup' && single && moved < 8 && performance.now() - st < 450) tap(e);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', e => { if (!grab) up(e); });
  el.addEventListener('wheel', e => { if (!host || !host.dataset.tilt) return; e.preventDefault(); cam.zoom = clamp(cam.zoom * (1 + e.deltaY * .0012), .4, 1.45); cam.idle = 0; kick(); }, { passive: false });
}
const ray = new T.Raycaster(), ndc = new T.Vector2();
function tap(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const roots = [islands.main, ...Object.values(objs), ...Object.values(decoObjs), ...Object.values(ghostObjs)];
  const hits = ray.intersectObjects(roots, true).filter(h => !h.object.isPoints && !(h.object.material && h.object.material.transparent && !(h.object.parent && h.object.parent.userData.ghost)));
  for (const h of hits) {
    let o = h.object;
    while (o && !o.userData.id && !o.userData.ghost && o.userData.deco === undefined) o = o.parent;
    if (o && o.userData.ghost) { opts.onGhost(o.userData.ghost); return; }
    if (o && o.userData.deco !== undefined) { const D = DECO[o.userData.k]; if (D.react) D.react(o, W); pops.push({ o, t: .55, small: true }); opts.sfx('deco'); kick(); return; }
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
  return Math.max(cam.ext / Math.tan(hf / 2) * (camera.aspect < .8 ? .86 : 1), cam.ext * .82 / Math.tan(vf / 2)) * cam.zoom;
}
function placeCam() {
  const r = camDist();
  camera.position.set(cam.cx + r * Math.sin(cam.phi) * Math.sin(cam.theta), .4 + r * Math.cos(cam.phi), cam.cz + r * Math.sin(cam.phi) * Math.cos(cam.theta));
  camera.lookAt(cam.cx, -.2 + (1 - cam.zoom) * 1.2 + cam.ext * .1, cam.cz);
  scene.fog.near = r * .9; scene.fog.far = r + 90;
}
function tick(dt) {
  clock += dt;
  W.night = clamp(W.night + clamp(nightT - W.night, -dt * .8, dt * .8), 0, 1);
  const k = W.night, fl = W.flash; W.flash *= Math.exp(-dt * 7);
  U.uTime.value = clock; U.uNight.value = k; U.uFlash.value = fl;
  U.uSunCol.value.copy(DAY.cS).lerp(NIGHT.cS, k).addScalar(fl * .8);
  U.uShadeCol.value.copy(DAY.cSh).lerp(NIGHT.cSh, k).addScalar(fl * .4);
  U.uSkyAmb.value.copy(DAY.cA).lerp(NIGHT.cA, k);
  RIM.value.copy(DAY.rim).lerp(NIGHT.rim, k); RIMK.value = .32 + k * .1;
  scene.fog.color.copy(DAY.fog).lerp(NIGHT.fog, k);
  scene.environment = k > .5 ? envNight : envDay;
  sun.color.copy(DAY.sun).lerp(NIGHT.sun, k); sun.intensity = 3.6 - k * 2.5 + fl * 2;
  hemi.color.copy(DAY.hemiS).lerp(NIGHT.hemiS, k); hemi.groundColor.copy(DAY.hemiG).lerp(NIGHT.hemiG, k); hemi.intensity = .6 + fl * 1.6;
  fireL.intensity = k * 55 * (1 + Math.sin(clock * 13) * .06); flashL.intensity = fl * 900;
  for (const m of glows) m.emissiveIntensity = (m.userData.base + k * m.userData.night) * W.glowK;
  for (const m of mats.values()) m.envMapIntensity = .55 - k * .3;
  GOLD.envMapIntensity = GOLD_D.envMapIntensity = 1.25 - k * .55;
  GOLD.emissiveIntensity = GOLD_D.emissiveIntensity = k * .3 + fl * .4;
  VGLOW.value = themeGlow * (k * .8 + .15) * (Post.ok ? 1 : .6);

  cam.idle += dt;
  if (cam.turn !== null) { let d = cam.turn - cam.theta; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI; cam.theta += d * Math.min(1, dt * 2.2); if (Math.abs(d) < .01) cam.turn = null; }
  else if (Math.abs(cam.vel) > .0005) { cam.theta += cam.vel; cam.vel *= .92; }
  else if (cam.idle > 3 && !editing) cam.theta += dt * .06;
  cam.cx += (cam.tcx - cam.cx) * Math.min(1, dt * 2); cam.cz += (cam.tcz - cam.cz) * Math.min(1, dt * 2);
  placeCam();

  for (const I of Object.values(islands)) I.children.forEach(c => { if (c.userData.floaty !== undefined) c.position.y += Math.sin(clock * .8 + c.userData.floaty) * .002; });
  birds.children.forEach(b => { const u = b.userData, a = u.ph + clock * u.sp; b.position.set(Math.cos(a) * u.r, u.h + Math.sin(clock * .7 + u.ph) * .7, Math.sin(a) * u.r); b.rotation.y = -a + (u.sp > 0 ? 0 : Math.PI); b.rotation.z = Math.sign(u.sp) * -.25; const f = Math.sin(clock * u.fl + u.ph); u.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (f * .75 + .1); }); });
  for (const id in objs) {
    const o = objs[id], d = DEF[id];
    if (d.orbit) o.rotation.y += dt * d.orbit[2] * (o.userData.speed || 1);
    if (d.tick) d.tick(o, clock, dt, W);
  }
  for (const u in decoObjs) { const o = decoObjs[u], D = DECO[o.userData.k]; if (D.tick) D.tick(o, clock, dt, W); }
  if (selRing && selRing.visible) selRing.material.opacity = .65 + Math.sin(clock * 5) * .25;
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
function draw(dt = 0) {
  sky.position.copy(camera.position);
  Clouds.update(dt);
  if (Post.ok) Post.render(); else renderer.render(scene, camera);
}
const running = () => renderer && host && host.isConnected && onScreen && document.visibilityState !== 'hidden' && host.offsetParent !== null;
function adapt(dt) { // baisse la résolution si le téléphone peine, la remonte s'il a de la marge
  if (opts.fixed) return;
  perf.n++; perf.t += dt;
  if (perf.n < 50) return;
  const avg = perf.t / perf.n; perf.n = perf.t = 0;
  if (avg > 1 / 36 && perf.scale > .6) { perf.scale = Math.max(.6, perf.scale - .15); perf.good = 0; resize(); }
  else if (avg < 1 / 56 && perf.scale < 1 && ++perf.good > 3) { perf.scale = Math.min(1, perf.scale + .1); perf.good = 0; resize(); }
}
function loop(now) {
  raf = 0;
  if (!running()) return;
  const dt = clamp((now - last) / 1000, 0, .05); last = Math.max(last, now);
  tick(dt); draw(dt); adapt(dt);
  raf = requestAnimationFrame(loop);
}
function kick() { if (!raf && running()) { last = performance.now(); raf = requestAnimationFrame(loop); } }
function fit(w, h, ratio) {
  renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
  const b = renderer.getDrawingBufferSize(new T.Vector2()), bw = b.x, bh = b.y;
  if (Post.ok) Post.size(bw, bh);
  motes.material.uniforms.uVH.value = bh;
  camera.aspect = w / h; camera.updateProjectionMatrix(); placeCam();
}
function resize() {
  if (!host) return;
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  fit(w, h, pr()); draw(); kick();
}
function attach(el, o = {}) {
  if (!renderer) return;
  if (host !== el) {
    if (host) { ro.unobserve(host); io.unobserve(host); }
    host = el; el.appendChild(renderer.domElement); ro.observe(el); io.observe(el);
  }
  if (o.tilt) el.dataset.tilt = '1'; else delete el.dataset.tilt;
  renderer.domElement.style.touchAction = o.tilt ? 'none' : 'pan-y';
  if (!o.tilt) { cam.phi = 1.27; cam.zoom = 1; }
  ghostsOn = !!o.ghosts; refreshGhosts();
  resize(); kick();
}

/* ---------- Photo et vignettes ---------- */
function snapshot(w, h) {
  const r0 = renderer.getPixelRatio(), sz = renderer.getSize(new T.Vector2()), zoom = cam.zoom, ghosts = ghostsOn;
  ghostsOn = false; refreshGhosts(); Clouds.snap(); cam.zoom = Math.min(1, zoom); const rv = selRing && selRing.visible; if (selRing) selRing.visible = false;
  fit(w, h, 1); draw();
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(renderer.domElement, 0, 0);
  ghostsOn = ghosts; refreshGhosts(); Clouds.snap(); cam.zoom = zoom; if (selRing) selRing.visible = rv;
  fit(sz.x, sz.y, r0); draw();
  return c;
}
function thumbs(size = 144) {
  const out = {};
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return out; }
  r.setSize(size, size); r.setClearColor(0, 0); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
  const s = new T.Scene(), c = new T.PerspectiveCamera(32, 1, .1, 200), n0 = U.uNight.value;
  U.uNight.value = 0;
  s.environment = makeEnv(r, false);
  s.add(new T.HemisphereLight('#ffffff', '#e9c9a0', 1.1)); const l = new T.DirectionalLight('#fff1d6', 2.6); l.position.set(4, 8, 6); s.add(l);
  for (const g of glows) g.emissiveIntensity = g.userData.base * 1.5;
  const list = [...IDS.map(id => [id, DEF[id]]), ...DECO_IDS.map(k => ['d_' + k, DECO[k]])];
  for (const [id, d] of list) {
    const m = (d.thumb || d.build)();
    if (d.orbit) m.rotation.y = d.orbit[2] > 0 ? -2.2 : .9;
    s.add(m);
    const b = new T.Box3().setFromObject(m), ctr = b.getCenter(new T.Vector3()), rad = b.getBoundingSphere(new T.Sphere()).radius;
    const dist = rad / Math.sin(c.fov * Math.PI / 360) * .92;
    c.position.copy(ctr).add(new T.Vector3(.55, .45, 1).normalize().multiplyScalar(dist)); c.lookAt(ctr);
    r.render(s, c); out[id] = r.domElement.toDataURL('image/png');
    s.remove(m);
  }
  U.uNight.value = n0;
  s.environment.dispose(); r.dispose(); try { r.forceContextLoss(); } catch (e) {}
  return out;
}

window.Royaume = {
  debug: { cam, U, W, Post, perf, ISL, objs, decoObjs, place, get camera() { return camera; }, get sel() { return sel; } },
  init, attach, set, pop, setName, snapshot, thumbs, react, IDS,
  edit, rotate, select, freeSpot, DECO: DECO_IDS, THEMES: Object.keys(THEMES),
  fits(k, i, x, z) { return !!DECO[k] && fits(i, x, z, DECO[k].fp, ''); },
  setNight(on) { nightT = on ? 1 : 0; kick(); },
  setNightNow(on) { nightT = W.night = on ? 1 : 0; kick(); },
};
})();
