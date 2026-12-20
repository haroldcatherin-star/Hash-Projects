// Mutations des taureaux (prototype, pas encore branché dans le jeu) : cornes générées par le
// code (forme, longueur, épaisseur, couleur), silhouette (taille, morrillo, finesse), pelages à
// motifs (berrendo, cicatrices…) et effets rares (vapeur, yeux de braise, pointes dorées).
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// formes de cornes : points de la courbe dans le repère (dehors, haut, avant), en longueurs de corne d'origine
export const HORNS = {
  classique: { pts: [[0, 0, 0], [0.45, 0.05, 0.08], [0.8, 0.3, 0.22], [0.9, 0.62, 0.38]], len: 1, r: 1 },
  cornalon: { pts: [[0, 0, 0], [0.45, 0.05, 0.08], [0.8, 0.3, 0.22], [0.9, 0.62, 0.38]], len: 1.5, r: 1.4 },
  veleto: { pts: [[0, 0, 0], [0.32, 0.22, 0.04], [0.46, 0.68, 0.1], [0.42, 1.12, 0.16]], len: 1.2, r: 1.05 },
  lyre: { pts: [[0, 0, 0], [0.6, 0.0, 0.04], [1.05, 0.32, 0.12], [1.12, 0.82, 0.2], [0.9, 1.2, 0.24]], len: 1.3, r: 1.1 },
  gacho: { pts: [[0, 0, 0], [0.45, -0.06, 0.12], [0.72, -0.08, 0.42], [0.78, 0.12, 0.68]], len: 1.05, r: 1 },
  astifino: { pts: [[0, 0, 0], [0.42, 0.08, 0.08], [0.72, 0.38, 0.22], [0.8, 0.76, 0.4]], len: 1.15, r: 0.68 },
};

// couleurs le long de la corne (base → pointe)
const HORN_COLORS = {
  naturel: [0xd7c9a1, 0xa8956a, 0x17110c],
  claires: [0x5a4a38, 0xb9a882, 0xf1e7cc],
  ebene: [0x1c1714, 0x0f0c0a, 0x050404],
};

function hornGeometry(curve, r0, t0, t1, cols, seg = 40, rad = 12) {
  const n = Math.max(4, Math.round(seg * (t1 - t0)));
  const cl = x => Math.min(1, Math.max(0, x));
  const path = new THREE.Curve(); path.getPoint = (u, out = new THREE.Vector3()) => out.copy(curve.getPointAt(cl(t0 + (t1 - t0) * cl(u))));
  const g = new THREE.TubeGeometry(path, n, 1, rad, false);
  const pos = g.attributes.position, c = new THREE.Color(), colors = new Float32Array(pos.count * 3);
  const ca = new THREE.Color(cols[0]), cb = new THREE.Color(cols[1]), cc = new THREE.Color(cols[2]);
  for (let i = 0; i <= n; i++) {
    const u = i / n, t = t0 + (t1 - t0) * u, p = V();
    for (let j = 0; j < rad; j++) p.add(V().fromBufferAttribute(pos, i * (rad + 1) + j));
    p.divideScalar(rad);
    const r = r0 * (Math.pow(1 - t, 0.8) * 0.97 + 0.03);
    if (t < 0.55) c.copy(ca).lerp(cb, t / 0.55); else c.copy(cb).lerp(cc, Math.pow((t - 0.55) / 0.45, 1.6));
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j;
      const v = V().fromBufferAttribute(pos, k).sub(p).multiplyScalar(r).add(p);
      pos.setXYZ(k, v.x, v.y, v.z);
      colors.set([c.r, c.g, c.b], k * 3);
    }
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

// bruit pour les pelages à motifs, dans l'espace du modèle (le motif colle à la peau)
const NOISE = `
  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ return vn(p) * 0.55 + vn(p * 2.1) * 0.3 + vn(p * 4.3) * 0.15; }`;

export const COAT_EXTRA = {
  jabonero: { main: 0xb99a6a, light: 0xd8c49c },
  berrendo: { main: 0x161414, light: 0x2a2724, pattern: 1 },
  salpicado: { main: 0x2a1a12, light: 0x4a3426, pattern: 2 },
};

export class Mutator {
  constructor(bull) {
    this.bull = bull;
    this.horn = null; this.head = null;
    bull.root.traverse(o => {
      if (o.isMesh && /Horn/.test(o.material.name)) this.horn = o;
      if (o.isBone && o.name === 'Head') this.head = o;
      if (o.isBone && /^Neck[123]$|^Torso3$/.test(o.name)) (this.bones ||= {})[o.name] = o;
      if (o.isMesh && /Eye_Black/.test(o.material.name)) this.eye = o;
      if (o.isMesh && /Muzzle/.test(o.material.name)) this.muzzle = o;
      if (o.isMesh && /^Main$/.test(o.material.name)) this.body = o;
    });
    this.extra = [];
    this.uPat = { value: 0 }; this.uScar = { value: 0 };
    this.patchSkin();
  }

  // points de la corne d'origine (pose actuelle, repère du taureau) : base et pointe de chaque côté
  analyseHorns() {
    const b = this.bull, h = this.horn, v = V(), sides = { 1: [], '-1': [] };
    b.root.updateMatrixWorld(true); h.skeleton.update();
    for (let i = 0; i < h.geometry.attributes.position.count; i++) {
      h.getVertexPosition(i, v); v.applyMatrix4(h.matrixWorld); b.root.worldToLocal(v);
      if (!isFinite(v.x + v.y + v.z)) { this.bad = (this.bad || 0) + 1; continue; }
      sides[v.x >= 0 ? 1 : -1].push(v.clone());
    }
    this.frame = {};
    for (const s of [1, -1]) {
      const pts = sides[s].sort((a, c) => Math.abs(a.x) - Math.abs(c.x));
      const inner = pts.slice(0, Math.max(3, pts.length * 0.15 | 0));
      const base = inner.reduce((a, p) => a.add(p), V()).divideScalar(inner.length);
      const tip = pts.reduce((a, p) => (p.distanceTo(base) > a.distanceTo(base) ? p : a), base);
      const r = Math.sqrt(inner.reduce((a, p) => a + p.distanceToSquared(base), 0) / inner.length);
      this.frame[s] = { base, tip, len: base.distanceTo(tip), r: Math.max(r, 0.025) };
    }
  }

  setHorns(shape = 'classique', { colors = 'naturel', goldTip = false, scale = 1, sides = null } = {}) {
    for (const o of this.extra.filter(o => o.userData.horn)) { o.parent?.remove(o); o.geometry.dispose(); }
    this.extra = this.extra.filter(o => !o.userData.horn);
    if (!this.frame) this.analyseHorns();
    this.horn.visible = false;
    const b = this.bull;
    for (const s of [1, -1]) {
      const F = this.frame[s], S = HORNS[(sides && sides[s]) || shape];
      const L = F.len * S.len * scale * 1.05, r0 = F.r * 1.1 * S.r * Math.sqrt(scale);
      const pts = S.pts.map(([o, u, f]) => V(o * s, u, f).multiplyScalar(L).add(F.base));
      if (pts.some(p => !isFinite(p.x + p.y + p.z))) throw new Error("horn NaN " + JSON.stringify(F));
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: colors === 'ebene' ? 0.22 : 0.42, metalness: colors === 'ebene' ? 0.15 : 0 });
      const parts = goldTip ? [[0, 0.72, mat], [0.72, 1, new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 1, roughness: 0.25 })]] : [[0, 1, mat]];
      for (const [t0, t1, m] of parts) {
        const mesh = new THREE.Mesh(hornGeometry(curve, r0, t0, t1, HORN_COLORS[colors]), m);
        mesh.castShadow = true; mesh.userData.horn = true;
        b.root.add(mesh); b.root.updateMatrixWorld(true);
        this.head.attach(mesh);
        this.extra.push(mesh);
      }
    }
  }

  // motifs de robe et cicatrices, dessinés dans le shader du corps
  patchSkin() {
    const mat = this.body?.material; if (!mat) return;
    const g = this.body.geometry; g.computeBoundingBox();
    const bb = g.boundingBox, c = bb.getCenter(V()), size = bb.getSize(V());
    const uC = { value: c }, uS = { value: 1 / Math.max(size.x, size.y, size.z) };
    const uPat = this.uPat, uScar = this.uScar;
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uC, uS, uPat, uScar });
      sh.vertexShader = 'uniform vec3 uC; uniform float uS; varying vec3 vObj;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vObj = (position - uC) * uS;');
      sh.fragmentShader = 'uniform float uPat; uniform float uScar; varying vec3 vObj;\n' + NOISE + '\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q = vObj;
        if (uPat > 0.5 && uPat < 1.5) { // berrendo : grandes taches blanches
          float n = fbm(q * 5.0 + 3.1);
          float m = smoothstep(0.56, 0.6, n);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.74, 0.66), max(m, smoothstep(-0.2, -0.27, q.y) * 0.9));
        } else if (uPat > 1.5) { // salpicado : mouchetures claires
          float n = vn(q * 46.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.55, 0.47), smoothstep(0.78, 0.84, n));
        }
        if (uScar > 0.5) { // cicatrices : traits clairs en diagonale sur les flancs
          float sc = 0.0;
          for (int i = 0; i < 6; i++) {
            float fi = float(i);
            vec2 a = vec2(-0.3 + fi * 0.1, 0.02 + 0.07 * sin(fi * 2.3));
            vec2 dir = normalize(vec2(1.0, 0.6 - fi * 0.22));
            vec2 pz = vec2(q.z, q.y) - a;
            float along = dot(pz, dir), across = abs(dot(pz, vec2(-dir.y, dir.x)));
            sc = max(sc, (1.0 - smoothstep(0.004, 0.011, across)) * step(0.0, along) * step(along, 0.1 + 0.025 * fi));
          }
          sc *= smoothstep(0.08, 0.14, abs(q.x));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.5, 0.42), sc);
        }`);
    };
    mat.customProgramCacheKey = () => 'bull-skin';
  }

  setCoat(c) {
    const M = this.bull.mats;
    M.Main?.color.set(c.main); M.Main_Light?.color.set(c.light);
    this.uPat.value = c.pattern || 0;
  }
  setScars(on) { this.uScar.value = on ? 1 : 0; }

  // silhouette : taille générale, finesse, cou musclé (morrillo)
  // (à rappeler après chaque mise à jour des animations : les os du cou sont remis à zéro)
  setBody({ scale = 1, slim = 0, morrillo = 0 } = {}) {
    this.body_ = { scale, slim, morrillo };
    this.bull.root.scale.set(scale * (1 - 0.13 * slim), scale * (1 + 0.05 * slim), scale * (1 + 0.04 * slim));
    this.applyBones();
  }
  applyBones() {
    const m = this.body_?.morrillo || 0, B = this.bones; if (!B || !m) return;
    const k = 1 + 0.32 * m;
    B.Torso3?.scale.set(k, k, 1 + 0.1 * m);
    B.Neck1?.scale.set(1 / k * 1.12, 1 / k * 1.12, 1);
    B.Neck2?.scale.set(1 / 1.12, 1 / 1.12, 1);
  }

  // yeux de braise : iris rougeoyants + halo
  setEmberEyes(on) {
    const m = this.eye?.material; if (!m) return;
    m.emissive = new THREE.Color(on ? 0xff3a10 : 0); m.emissiveIntensity = on ? 3 : 0; m.color.set(on ? 0x400800 : 0x141414);
    if (on) {
      const tex = glowTex();
      const pos = this.eyeCenters();
      for (const p of pos) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xff5020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        sp.scale.setScalar(0.22); sp.position.copy(p); this.bull.root.add(sp); this.bull.root.updateMatrixWorld(true); this.head.attach(sp); this.extra.push(sp);
      }
    }
  }
  eyeCenters() {
    const e = this.eye, v = V(), L = [], R = [];
    this.bull.root.updateMatrixWorld(true);
    for (let i = 0; i < e.geometry.attributes.position.count; i++) { e.getVertexPosition(i, v); v.applyMatrix4(e.matrixWorld); this.bull.root.worldToLocal(v); (v.x >= 0 ? L : R).push(v.clone()); }
    return [L, R].filter(a => a.length).map(a => a.reduce((s, p) => s.add(p), V()).divideScalar(a.length));
  }
  // souffle de vapeur devant les naseaux (nuage figé pour l'aperçu ; animé dans le jeu)
  setSteam(on) {
    if (!on || !this.muzzle) return;
    const m = this.muzzle, v = V(), pts = [];
    this.bull.root.updateMatrixWorld(true);
    for (let i = 0; i < m.geometry.attributes.position.count; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); this.bull.root.worldToLocal(v); pts.push(v.clone()); }
    const front = pts.reduce((a, p) => (p.z > a.z ? p : a), pts[0]);
    const tex = glowTex();
    for (const s of [1, -1]) for (let k = 0; k < 7; k++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xf4efe6, transparent: true, opacity: 0.32 - k * 0.035, depthWrite: false }));
      sp.position.copy(front).add(V(s * (0.04 + k * 0.035), -0.05 - k * 0.025, 0.05 + k * 0.07));
      sp.scale.setScalar(0.08 + k * 0.05);
      this.bull.root.add(sp); this.extra.push(sp);
    }
  }
}

let _glow;
function glowTex() {
  if (_glow) return _glow;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  _glow = new THREE.CanvasTexture(c); _glow.colorSpace = THREE.SRGBColorSpace;
  return _glow;
}
