// Torero : modèle « Man » (Quaternius) habillé en habit de lumière, montera, bras pilotés par IK.
import * as THREE from 'three';
import { Ragdoll } from './ragdoll.js';
import { PhysRagdoll } from './physrag.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = new THREE.Vector3(0, 1, 0);
const ease = t => t * t * (3 - 2 * t);

// ---------- habit de lumière : motif doré procédural dans l'espace de la pose de référence
// L : réglages partagés par toutes les pièces de l'habit (couleur et brillance de la broderie, motif)
function traje(mat, kind, u, L) {
  const m = mat.clone();
  m.onBeforeCompile = sh => {
    sh.uniforms.uBindM = u;
    Object.assign(sh.uniforms, L);
    sh.vertexShader = 'uniform mat4 uBindM; varying vec3 vPB; varying vec3 vNB;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vPB = (uBindM * vec4(position, 1.0)).xyz; vNB = normalize(mat3(uBindM) * normal);`);
    sh.fragmentShader = `varying vec3 vPB; varying vec3 vNB;
      uniform vec3 uGold; uniform float uGoldMetal; uniform float uGoldRough; uniform float uMotif; uniform vec4 uWound[3];
      // sang : taches autour des blessures, qui coulent vers le bas
      float bloodAt(vec3 p) {
        float b = 0.0;
        for (int i = 0; i < 3; i++) {
          vec4 w = uWound[i];
          if (w.w < 0.001) continue;
          vec3 d = p - w.xyz;
          d.y *= d.y < 0.0 ? 0.45 + 0.25 * sin(p.x * 160.0) : 1.3;
          float wob = 0.012 * sin(p.x * 90.0 + p.y * 70.0) + 0.009 * sin(p.y * 130.0 - p.z * 80.0);
          b = max(b, 1.0 - smoothstep(w.w * 0.7, w.w, length(d) + wob));
        }
        return b;
      }
      // motifs de broderie (coordonnées en mètres sur le corps)
      float motifPat(vec3 p) {
        if (uMotif < 0.5) { // arabesques
          float ar = sin(p.x * 55.0 + 2.0 * sin(p.y * 40.0)) * sin(p.y * 48.0 + 2.0 * sin(p.z * 45.0 + p.x * 20.0));
          return smoothstep(0.55, 0.75, ar);
        }
        if (uMotif < 1.5) { // fleurs
          vec2 q = vec2(p.x + p.z * 0.6, p.y) * 11.0; vec2 id = floor(q); vec2 c = fract(q) - 0.5;
          c += 0.1 * vec2(sin(id.y * 3.1 + id.x), cos(id.x * 2.7 - id.y));
          float r = length(c), a = atan(c.y, c.x), pe = 0.24 + 0.1 * cos(a * 5.0 + id.x);
          return max((1.0 - smoothstep(pe - 0.035, pe, r)) * smoothstep(0.06, 0.09, r), 1.0 - smoothstep(0.035, 0.05, r));
        }
        if (uMotif < 2.5) { // flammes
          float x = (p.x + p.z * 0.7) * 14.0, id = floor(x), f = fract(x) - 0.5;
          float h = fract(p.y * 4.5 + 0.37 * id);
          float w = pow(1.0 - h, 1.4) * 0.42;
          return 1.0 - smoothstep(w - 0.05, w, abs(f + 0.09 * sin(h * 10.0 + id * 2.0)));
        }
        // losanges
        vec2 q = vec2(p.x + p.z * 0.6, p.y) * 13.0;
        float d = abs(fract(q.x + q.y) - 0.5) + abs(fract(q.x - q.y) - 0.5);
        return 1.0 - smoothstep(0.07, 0.13, abs(d - 0.5));
      }
      float goldMask(vec3 p, vec3 n) {
        float arab = motifPat(p);
        float seq = smoothstep(0.8, 0.95, sin(p.x * 140.0) * sin(p.y * 140.0) * sin(p.z * 140.0 + 1.0));
        float g;
        ${kind === 'jacket' ? `
          float shoulder = smoothstep(1.36, 1.42, p.y) * (1.0 - smoothstep(0.32, 0.4, abs(p.x)));
          float hem = 1.0 - smoothstep(1.0, 1.05, p.y);
          float front = (1.0 - smoothstep(0.012, 0.03, abs(abs(p.x) - 0.085))) * step(0.2, n.z);
          g = max(max(arab * 0.85, shoulder * (0.7 + 0.3 * arab)), max(hem, front));` : kind === 'pants' ? `
          float side = smoothstep(0.62, 0.9, abs(n.x));
          float waist = smoothstep(0.98, 1.02, p.y);
          g = max(side * (0.6 + 0.4 * arab), waist * 0.9) + arab * 0.18;` : `
          g = 0.0;`}
        return clamp(g + seq * 0.35, 0.0, 1.0);
      }
      ` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 pm = vPB;
        float gold = goldMask(pm, normalize(vNB));
        ${kind === 'socks' ? 'float shoe = 1.0 - smoothstep(0.07, 0.09, pm.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), shoe);' : ''}
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold, gold);
        float bloodK = bloodAt(pm);
        gold *= 1.0 - bloodK;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.004, 0.01), bloodK * 0.93);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(roughnessFactor, uGoldRough, gold), 0.22, bloodK);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, uGoldMetal, gold);`);
  };
  m.customProgramCacheKey = () => 'traje-' + kind;
  return m;
}

function montera() {
  const g = new THREE.Group();
  const black = new THREE.MeshStandardMaterial({ color: 0x0c0b0b, roughness: 0.55 });
  const base = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), black);
  base.scale.set(1.0, 0.62, 0.92); g.add(base);
  for (const x of [-0.78, 0.78]) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), black);
    lobe.position.set(x, 0.12, -0.05); lobe.scale.set(1, 0.82, 0.95); g.add(lobe);
  }
  const top = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.12, 8, 24), black);
  top.rotation.x = Math.PI / 2; top.position.y = 0.48; top.scale.set(1.2, 1, 1); g.add(top);
  // décor en option : liseré doré, pompons sur les côtés
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9a63a, metalness: 1, roughness: 0.35 });
  const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 40), gold);
  band.rotation.x = Math.PI / 2; band.position.y = 0.03; band.scale.set(1.01, 0.93, 1); g.add(band);
  const pomp = new THREE.Group();
  for (const x of [-1.28, 1.28]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), gold); b.position.set(x, -0.05, -0.05); pomp.add(b); }
  g.add(pomp);
  band.visible = pomp.visible = false;
  g.userData = { band, pomp, black, gold };
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- finitions du modèle : surfaces lissées, proportions d'adulte, détails du costume

// lisse les normales sans toucher au reste (les sommets au même endroit partagent une normale)
function smoothNormals(geo) {
  const pos = geo.attributes.position, idx = geo.index, n = pos.count;
  const key = i => `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
  const keys = new Array(n), acc = new Map();
  for (let i = 0; i < n; i++) { keys[i] = key(i); if (!acc.has(keys[i])) acc.set(keys[i], V()); }
  const a = V(), b = V(), c = V(), f = V(), tri = idx ? idx.count / 3 : n / 3;
  for (let t = 0; t < tri; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3, i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    f.subVectors(c, b).cross(a.sub(b)); // normale pondérée par l'aire
    for (const i of [i0, i1, i2]) acc.get(keys[i]).add(f);
  }
  const nor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = acc.get(keys[i]).clone().normalize(); nor.set([v.x, v.y, v.z], i * 3); }
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
}

// proportions : tête et mains plus petites, taille plus fine, épaules un peu plus larges
const BODY_SCALE = { Head: [0.87, 0.87, 0.87], PalmL: [0.82, 0.82, 0.82], PalmR: [0.82, 0.82, 0.82], Abdomen: [0.9, 1, 0.9], Torso: [1.17, 1, 1.08] };

// hombreras (épaulettes brodées) et machos (pompons des genoux)
function goldTrim(color = 0xd9a63a) {
  return new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: 0.32 });
}
function hombrera(mat) {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat);
  pad.scale.set(0.075, 0.03, 0.068); g.add(pad);
  // franges qui pendent tout autour
  const fr = new THREE.CylinderGeometry(0.0035, 0.0045, 0.045, 5);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, m = new THREE.Mesh(fr, mat);
    m.position.set(Math.cos(a) * 0.07, -0.012, Math.sin(a) * 0.062); g.add(m);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- IK à deux os (bras), indépendant de l'orientation des os
const _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
function aimBone(bone, from, to) {
  bone.getWorldPosition(_a);
  _b.subVectors(from, _a).normalize();
  _c.subVectors(to, _a).normalize();
  if (_b.lengthSq() < 1e-8 || _c.lengthSq() < 1e-8) return;
  _q.setFromUnitVectors(_b, _c);
  bone.getWorldQuaternion(_q2);
  _q.multiply(_q2);
  bone.parent.getWorldQuaternion(_q2).invert();
  bone.quaternion.copy(_q2.multiply(_q));
  bone.updateMatrixWorld(true);
}
function twoBoneIK(up, low, end, target, pole) {
  const a = up.getWorldPosition(V()), b = low.getWorldPosition(V()), c = end.getWorldPosition(V());
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const dir = _d.subVectors(target, a);
  const dist = THREE.MathUtils.clamp(dir.length(), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.998);
  dir.normalize();
  const pd = _e.subVectors(pole, a); pd.addScaledVector(dir, -pd.dot(dir)).normalize();
  const cosA = THREE.MathUtils.clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1);
  const elbow = a.clone().addScaledVector(dir, l1 * cosA).addScaledVector(pd, l1 * Math.sqrt(1 - cosA * cosA));
  aimBone(up, b, elbow);
  low.getWorldPosition(b); end.getWorldPosition(c);
  aimBone(low, c, a.clone().addScaledVector(dir, dist));
}

// rotation d'un os autour d'un axe du monde (indépendant des axes locaux de l'os)
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _qc = new THREE.Quaternion();
function rotWorld(bone, axis, ang) {
  if (!bone || Math.abs(ang) < 1e-5) return;
  _qa.setFromAxisAngle(axis, ang);
  bone.getWorldQuaternion(_qb);
  _qa.multiply(_qb);
  bone.parent.getWorldQuaternion(_qc).invert();
  bone.quaternion.copy(_qc.multiply(_qa));
  bone.updateMatrixWorld(true);
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

// pose des mains (repère du corps : avant = +Z, gauche = +X)
const GETUP = 1.45, KNEEL = 0.6; // durée du relevé (s), dont la mise à genoux
const STANCE = { spread: 0.6, y: 1.04, fwd: 0.42, rot: 0, twist: 0, lean: 0, lead: 0 };

export class Torero {
  constructor(gltf, scene) {
    this.root = new THREE.Group();
    scene.add(this.root);
    this.pivot = new THREE.Group(); // pivot au niveau du ventre, pour les chutes
    this.pivot.position.y = 1;
    this.root.add(this.pivot);
    const m = gltf.scene;
    this.model = m;
    const box = new THREE.Box3().setFromObject(m);
    const h = box.max.y - box.min.y;
    this.scale = 1.78 / h;
    m.scale.setScalar(this.scale);
    m.position.y = -box.min.y * this.scale - 1;
    this.pivot.add(m);
    this.root.updateMatrixWorld(true);
    this.L = { uGold: { value: new THREE.Color(0.72, 0.48, 0.12) }, uGoldMetal: { value: 1 }, uGoldRough: { value: 0.38 }, uMotif: { value: 0 },
      uWound: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] } };
    this.wounds = [];
    this.suit = []; this.skin = null; this.hair = null;
    m.traverse(o => {
      if (!o.isMesh) return;
      // matrice géométrie → mètres dans le repère du torero (pieds à y = 0), figée en pose de référence
      const u = { value: new THREE.Matrix4().makeTranslation(0, 0, 0).multiply(o.matrixWorld) };
      o.castShadow = true; o.receiveShadow = true;
      o.frustumCulled = false;
      smoothNormals(o.geometry);
      const mats = (Array.isArray(o.material) ? o.material : [o.material]).map(mt => {
        if (mt.name === 'Shirt') { const t = traje(mt, 'jacket', u, this.L); t.color.set(0x7d0a17); t.roughness = 0.5; this.suit.push(t); return t; }
        if (mt.name === 'Pants') { const t = traje(mt, 'pants', u, this.L); t.color.set(0x7d0a17); t.roughness = 0.5; this.suit.push(t); return t; }
        if (mt.name === 'Socks') { const t = traje(mt, 'socks', u, this.L); t.color.set(0xf2a3b8); t.roughness = 0.7; return t; }
        if (mt.name === 'Hair') { const t = mt.clone(); t.color.set(0x0d0907); this.hair = t; return t; }
        if (mt.name === 'Skin') { const t = mt.clone(); this.skin = t; return t; }
        return mt;
      });
      o.material = Array.isArray(o.material) ? mats : mats[0];
    });
    const bone = n => { let f = null; m.traverse(o => { if (!f && o.isBone && o.name === n) f = o; }); return f; };
    this.b = {
      head: bone('Head'), torso: bone('Torso'), abd: bone('Abdomen'), hips: bone('Hips'),
      uaL: bone('UpperArmL'), laL: bone('LowerArmL'), hL: bone('PalmL'),
      uaR: bone('UpperArmR'), laR: bone('LowerArmR'), hR: bone('PalmR'),
      ulL: bone('UpperLegL'), llL: bone('LowerLegL'), ulR: bone('UpperLegR'), llR: bone('LowerLegR'), neck: bone('Neck'),
    };
    // premier os de la colonne sous les hanches (pour contre-tourner le buste)
    let c = this.b.head;
    while (c && c.parent && c.parent !== this.b.hips) c = c.parent;
    this.b.spine = c && c.parent === this.b.hips ? c : null;
    this.flipLR = this.b.hL.getWorldPosition(V()).x < 0;
    if (this.flipLR) { [this.b.uaL, this.b.uaR] = [this.b.uaR, this.b.uaL]; [this.b.laL, this.b.laR] = [this.b.laR, this.b.laL]; [this.b.hL, this.b.hR] = [this.b.hR, this.b.hL]; }
    // proportions d'adulte (rappelées après chaque image d'animation)
    this.bodyScale = [];
    for (const [n, sc] of Object.entries(BODY_SCALE)) { const bo = bone(n); if (bo) this.bodyScale.push([bo, new THREE.Vector3(...sc)]); }
    this.applyScale();
    this.root.updateMatrixWorld(true);
    this.addDetails(bone);
    // montera posée sur la tête puis rattachée à l'os de la tête
    const mt = montera();
    const hp = this.b.head.getWorldPosition(V());
    mt.scale.setScalar(0.105 * BODY_SCALE.Head[0]);
    mt.position.set(hp.x, hp.y + (1.78 - 0.035 - hp.y) * BODY_SCALE.Head[1], hp.z - 0.01);
    this.root.add(mt); this.b.head.attach(mt);
    this.montera = mt;

    this.mixer = new THREE.AnimationMixer(m);
    // pose de repos de chaque os : remise à zéro avant chaque image (évite l'accumulation
    // des rotations procédurales sur les os que les clips n'animent pas)
    this.rest = [];
    m.traverse(o => { if (o.isBone) this.rest.push([o, o.quaternion.clone(), o.position.clone()]); });
    const clip = re => gltf.animations.find(a => re.test(a.name));
    this.act = {};
    for (const [k, re] of [['idle', /Man_Idle/], ['walk', /Man_Walk/], ['run', /Man_Run$/]]) {
      const cl = clip(re); if (!cl) continue;
      const a = this.mixer.clipAction(cl); a.play(); a.setEffectiveWeight(0); this.act[k] = a;
    }
    this.act.idle.setEffectiveWeight(1);
    this.w = { idle: 1, walk: 0, run: 0 };

    this.pos = this.root.position;
    this.yaw = 0; this.turnRate = 0;
    this.vel = V();
    this.mode = 'stance';
    this.t = 0;
    this.side = 1;
    this.legYaw = 0; this.twist = 0; this.headYaw = 0;
    this.pose = { ...STANCE };
    this.handL = V(); this.handR = V();
    this.invuln = 0;
    this.toss = { v: V(), ang: 0 };
    this.passU = 0; this.passDrive = null; this.phase = 'sweep';
    this.remateFrom = null;
    this.arms = 1;
    this.sprint = false;
    this.rag = new PhysRagdoll(new Ragdoll(m, { flipLR: this.flipLR }));
    // position de chaque pied dans le repère de son tibia (pose de référence)
    this.footInLeg = {};
    for (const s of ['L', 'R']) this.footInLeg[s] = this.rag.bone['LowerLeg' + s].worldToLocal(this.rag.bone['Foot' + s].getWorldPosition(V()));
    this.boneByName = n => this.rag.bone[n] || bone(n);
  }

  applyScale() { for (const [b, s] of this.bodyScale) b.scale.copy(s); }

  // détails : hombreras, machos, coleta (petite tresse), patillas (favoris) et sourcils
  addDetails(bone) {
    const gold = this.trim = goldTrim();
    const attach = (obj, b, wpos) => { obj.position.copy(wpos); this.root.add(obj); this.root.updateMatrixWorld(true); b.attach(obj); return obj; };
    // épaulettes : au-dessus de l'articulation de l'épaule
    for (const s of ['L', 'R']) {
      const ua = bone('UpperArm' + s), sh = bone('Shoulder' + s); if (!ua || !sh) continue;
      const p = ua.getWorldPosition(V()); const out = Math.sign(p.x) || 1;
      const h = hombrera(gold); h.rotation.z = -out * 0.35;
      attach(h, sh, p.add(V(out * 0.015, 0.045, 0)));
      // machos : pompons dorés sur le côté du genou
      const ll = bone('LowerLeg' + s);
      if (ll) {
        const k = ll.getWorldPosition(V());
        const ma = new THREE.Group();
        for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), gold); b.position.set(0, -i * 0.022, i * 0.004); ma.add(b); }
        attach(ma, ll, k.add(V(Math.sign(k.x) * 0.07, -0.02, 0.01)));
      }
    }
    // tête : mesure la peau autour de la tête pour placer les détails
    const head = bone('Head'), hp = head.getWorldPosition(V());
    const bb = new THREE.Box3(), v = V();
    this.model.traverse(o => {
      if (!o.isSkinnedMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      if (!mats.some(m => m === this.skin)) return;
      for (let i = 0; i < o.geometry.attributes.position.count; i++) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); if (v.y > hp.y - 0.02) bb.expandByPoint(v); }
    });
    if (bb.isEmpty()) return;
    const dark = new THREE.MeshStandardMaterial({ color: 0x0d0907, roughness: 0.7 });
    this.hairBits = [];
    const c = bb.getCenter(V()), sz = bb.getSize(V());
    // coleta : petit chignon noir derrière la tête, sous la montera
    const co = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), dark); co.scale.set(1, 0.8, 0.9);
    attach(co, head, V(c.x, c.y - sz.y * 0.12, bb.min.z - 0.008)); this.hairBits.push(co);
    // patillas : favoris le long des joues
    for (const sx of [-1, 1]) {
      const pa = new THREE.Mesh(new THREE.BoxGeometry(0.008, sz.y * 0.28, sz.z * 0.2), dark);
      attach(pa, head, V(c.x + sx * (sz.x / 2 + 0.001), c.y - sz.y * 0.06, c.z + sz.z * 0.12)); this.hairBits.push(pa);
      // sourcils
      const br = new THREE.Mesh(new THREE.BoxGeometry(sz.x * 0.22, 0.007, 0.006), dark);
      br.rotation.z = sx * 0.12;
      attach(br, head, V(c.x + sx * sz.x * 0.17, c.y + sz.y * 0.1, bb.max.z + 0.001)); this.hairBits.push(br);
    }
    for (const o of this.hairBits) o.castShadow = false;
  }

  // ---- blessures : tache de sang sur l'habit (repère de la pose de référence) + point d'où le sang coule
  addWound() {
    const spots = [
      { p: [0.1, 0.62, 0.075], a: 'UpperLegL', b: 'LowerLegL', t: 0.45 },
      { p: [-0.1, 0.62, 0.075], a: 'UpperLegR', b: 'LowerLegR', t: 0.45 },
      { p: [0.13, 0.98, 0.05], a: 'Hips', b: 'Torso', t: 0.7 },
      { p: [-0.13, 1.0, 0.05], a: 'Hips', b: 'Torso', t: 0.75 },
    ];
    const free = spots.filter(s => !this.wounds.some(w => w.spot === s));
    const spot = (free.length ? free : spots)[Math.floor(Math.random() * (free.length || spots.length))];
    const slot = this.wounds.length < 3 ? this.wounds.length : Math.floor(Math.random() * 3);
    const w = { spot, slot, r: 0.012, target: 0.075 + Math.random() * 0.03, side: spot.p[0] };
    this.wounds[slot] = w;
    this.L.uWound.value[slot].set(...spot.p, w.r);
    return w;
  }
  clearWounds() { this.wounds = []; for (const v of this.L.uWound.value) v.set(0, 0, 0, 0); }
  // position (monde) d'une blessure, entre deux os, un peu décalée vers l'extérieur/avant
  woundPos(w, out) {
    const A = this.boneByName(w.spot.a).getWorldPosition(V()), B = this.boneByName(w.spot.b).getWorldPosition(V());
    out.copy(A).lerp(B, w.spot.t);
    const fwd = V(Math.sin(this.yaw), 0, Math.cos(this.yaw)), left = V(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    if (!this.rag.active) out.addScaledVector(fwd, 0.07).addScaledVector(left, Math.sign(w.side) * 0.04);
    return out;
  }
  get lastWound() { return this.wounds.reduce((a, w) => (w && (!a || w.born > a.born) ? w : a), null); }

  // apparence : { suit: '#hex', gold: [r,g,b] (linéaire), metal, rough, motif: 0..3, skin: '#hex', hair: '#hex', trim: 0..2 }
  setLook(l) {
    for (const t of this.suit) t.color.set(l.suit);
    this.L.uGold.value.setRGB(...l.gold); this.L.uGoldMetal.value = l.metal; this.L.uGoldRough.value = l.rough; this.L.uMotif.value = l.motif;
    if (this.skin && l.skin) this.skin.color.set(l.skin);
    if (this.hair && l.hair) this.hair.color.set(l.hair);
    if (this.hairBits?.length && l.hair) this.hairBits[0].material.color.set(l.hair);
    const md = this.montera.userData;
    md.band.visible = l.trim >= 1; md.pomp.visible = l.trim >= 2;
  }

  get vulnerable() { return this.invuln <= 0 && !['tossed', 'down', 'getup'].includes(this.mode); }
  get canMove() { return this.mode === 'stance' || this.mode === 'cite'; }

  // faceYaw : direction du taureau ; le torero s'y cale en un éclair au début de la passe
  // kind : 'veronica' (passe classique à deux mains) ou 'chic' (chicuelina : il tourne sur lui-même
  // dans le sens de la charge et la cape s'enroule autour de son corps)
  pass(side, faceYaw = null, kind = 'veronica') {
    if (this.mode !== 'stance' && this.mode !== 'cite') return false;
    this.mode = 'pass'; this.t = 0; this.side = side; this.passU = 0; this.phase = 'sweep'; this.kind = kind;
    this.yaw0 = this.yaw; this.baseYaw = faceYaw ?? this.yaw; this.passDrive = null;
    this.vel.set(0, 0, 0);
    return true;
  }
  cite() { if (this.mode === 'stance') { this.mode = 'cite'; this.t = 0; } }
  desplante() { if (this.canMove) { this.mode = 'desplante'; this.t = 0; this.vel.set(0, 0, 0); return true; } return false; }
  dodge(dirWorld) {
    if (!this.vulnerable || this.mode === 'dodge') return false; // (une passe ratée peut être interrompue)
    this.mode = 'dodge'; this.t = 0; this.invuln = 0.6;
    this.vel.copy(dirWorld).setY(0).normalize().multiplyScalar(7);
    return true;
  }
  // cogida : la corne soulève le torero par la cuisse ; il bascule en arrière par-dessus le taureau,
  // puis la poupée physique prend le relais (chute, rebonds, glissade sur le sable)
  gore(awayDir, power = 1) {
    this.mode = 'tossed'; this.t = 0;
    // la corne le jette en biais, par-dessus l'épaule du taureau (pas droit devant, dans sa course)
    const f = awayDir.clone().setY(0).normalize(), sl = V(-f.z, 0, f.x), sd = Math.random() < 0.5 ? 1 : -1;
    const a = f.clone().multiplyScalar(0.55).addScaledVector(sl, sd * 0.85).normalize();
    this.tossDir = a.clone();
    const lat = V(-a.z, 0, a.x), spin = (Math.random() - 0.5) * 2.4;
    this.vel.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0); this.pivot.position.y = 1;
    this.rag.capture(this.root);
    const P = power * (0.9 + Math.random() * 0.25);
    const up = { pelvis: 5.2, chest: 4.2, neck: 3.4, head: 3.0, hpL: 5.6, hpR: 5.6, knL: 6.4, knR: 6.4, ftL: 6.8, ftR: 6.8, shL: 3.7, shR: 3.7, elL: 3.7, elR: 3.7, haL: 3.9, haR: 3.9 };
    const back = { pelvis: 3.0, chest: 3.8, neck: 4.4, head: 4.8, hpL: 2.6, hpR: 2.6, knL: 1.6, knR: 1.6, ftL: 0.6, ftR: 0.6, shL: 4.0, shR: 4.0, elL: 3.6, elR: 3.6, haL: 3.2, haR: 3.2 };
    this.rag.kickAll(name => {
      const side = name.endsWith('L') ? 1 : name.endsWith('R') ? -1 : 0;
      const v = V().addScaledVector(a, back[name] * P).setY(up[name] * P).addScaledVector(lat, side * spin);
      if (name.startsWith('ha') || name.startsWith('el')) v.add(V((Math.random() - 0.5) * 3, Math.random() * 1.5, (Math.random() - 0.5) * 3));
      return v;
    });
    const w = this.addWound(); w.born = performance.now();
    return w;
  }
  triumph() { this.mode = 'triumph'; this.t = 0; this.vel.set(0, 0, 0); }
  reset(p, yaw) {
    this.pos.copy(p); this.yaw = yaw; this.mode = 'stance'; this.t = 0; this.vel.set(0, 0, 0);
    this.invuln = 0; this.legYaw = 0; this.twist = 0; this.pose = { ...STANCE };
    this.pivot.rotation.set(0, 0, 0); this.pivot.position.y = 1;
    this.rag.active = false; this.getupFrom = null;
  }
  push(dx, dz) { this.pos.x += dx; this.pos.z += dz; }

  // pose cible selon le mode (mains, torsion du buste, inclinaison)
  targetPose() {
    const t = this.t, P = { ...STANCE };
    switch (this.mode) {
      case 'cite': {
        const k = Math.sin(Math.min(1, t / 0.45) * Math.PI);
        P.rot = Math.sin(t * 20) * 0.1 * k; P.fwd += 0.14 * k; P.lean = 0.08 * k; break;
      }
      case 'pass': {
        const s = this.side;
        if (this.phase === 'sweep') {
          const u = this.passU, e = ease(u), arc = Math.sin(Math.PI * u);
          P.twist = s * 0.45 * e;
          P.rot = s * (-0.3 + 1.05 * e);
          P.y = 1.04 - 0.2 * arc; P.fwd = 0.42 + 0.22 * arc; P.spread = 0.6 + 0.04 * arc;
          P.lead = s * 0.1 * e; P.lean = 0.32 * arc;
          if (this.kind === 'chic') { // la cape se serre contre le corps pendant le tour
            // les mains restent devant le buste (pas dedans) : la cape s'enroule autour, sans le traverser
            const w = Math.sin(Math.PI * clamp(this.spinU ?? u, 0, 1));
            P.spread = lerp(P.spread, 0.42, w); P.fwd = lerp(P.fwd, 0.34, w); P.y = lerp(P.y, 1.0, w); P.lean *= 1 - w; P.twist *= 1 - w;
          }
        } else {
          const r = ease(Math.min(1, t / 0.6)), F = this.remateFrom;
          for (const k in P) P[k] = lerp(F[k], STANCE[k], r);
          P.y += 0.12 * Math.sin(Math.PI * r); // petit envol de la cape
        }
        break;
      }
      case 'desplante': case 'triumph': {
        const u = ease(Math.min(1, t / 0.45));
        const pump = this.mode === 'triumph' ? Math.sin(t * 3) * 0.05 : 0;
        P.spread = lerp(0.6, 0.82, u); P.y = lerp(1.04, 1.66, u) + pump; P.fwd = lerp(0.42, 0.16, u); P.lean = -0.14 * u; break;
      }
      case 'dodge': P.spread = 0.42; P.y = 1.12; P.fwd = 0.3; P.lean = -0.1; break;
    }
    return P;
  }

  update(dt, move, faceTarget, opts = {}) {
    this.t += dt;
    this.invuln = Math.max(0, this.invuln - dt);
    for (const w of this.wounds) if (w && w.r < w.target) { w.r = Math.min(w.target, w.r + dt * 0.035); this.L.uWound.value[w.slot].w = w.r; }
    const m = this.mode;

    // ---- cogida : la poupée physique pilote le squelette
    if (m === 'tossed' || m === 'down') {
      this.rag.step(dt, opts);
      const pv = this.rag.get('pelvis', V());
      this.pos.set(pv.x, 0, pv.z);
      if (m === 'tossed' && this.rag.landed) { this.mode = 'down'; this.t = 0; }
      if (m === 'down' && this.t > 1.3 && (this.rag.settled || this.t > 3.4)) this.startGetup();
      else {
        this.root.rotation.set(0, this.yaw, 0);
        this.rag.apply(this.root);
        this.arms = 0;
        this.b.hL.getWorldPosition(this.handL); this.b.hR.getWorldPosition(this.handR);
        return;
      }
    }

    // ---- passe : progression pilotée par la position du taureau (« temple »)
    if (m === 'pass') {
      if (this.phase === 'sweep') {
        const drive = this.passDrive != null ? this.passDrive : this.t / 0.8;
        this.passU = clamp(Math.max(this.passU, drive, this.t / 1.7), 0, 1);
        const al = Math.min(1, this.t / 0.14);
        // chicuelina : le tour a sa propre durée (1,1 s) pour que la cape ait le temps de s'enrouler
        this.spinU = this.kind === 'chic' ? clamp((this.t - 0.12) / 1.1, 0, 1) : 1;
        const spin = this.kind === 'chic' ? this.side * Math.PI * 2 * ease(this.spinU) : 0;
        this.yaw = wrap(this.yaw0 + wrap(this.baseYaw - this.yaw0) * ease(al) + this.side * 0.5 * ease(this.passU) + spin);
        if (this.passU >= 1 && this.spinU >= 1) { this.phase = 'remate'; this.t = 0; this.remateFrom = { ...this.pose }; }
      } else if (this.t > 0.6) { this.mode = 'stance'; this.t = 0; }
    }
    // vitesse de rotation (la cape proche du corps tourne avec lui pendant la chicuelina)
    this.yawRate = dt > 0 ? wrap(this.yaw - (this.lastYaw ?? this.yaw)) / dt : 0; this.lastYaw = this.yaw;
    if (m === 'cite' && this.t > 0.45) this.mode = 'stance';
    if (m === 'desplante' && this.t > 1.6) this.mode = 'stance';

    // ---- déplacement
    if (this.canMove) {
      const lf = this.localDir(move);
      const forwardish = lf.f > 0.5;
      const max = this.sprint && forwardish ? 4.3 : 2.1;
      this.vel.lerp(V().copy(move).multiplyScalar(max), Math.min(1, dt * 7));
    } else if (m === 'dodge') {
      this.vel.multiplyScalar(Math.pow(0.02, dt));
      if (this.t > 0.5) { this.mode = 'stance'; this.t = 0; }
    } else this.vel.multiplyScalar(Math.pow(0.001, dt));
    if (m !== 'tossed') this.pos.addScaledVector(this.vel, dt);

    // ---- orientation des pieds : vers le taureau, vitesse de rotation limitée
    this.turnRate = 0;
    if (faceTarget && !opts.lockFacing && (this.canMove || m === 'desplante' || m === 'dodge')) {
      const want = Math.atan2(faceTarget.x - this.pos.x, faceTarget.z - this.pos.z);
      const d = wrap(want - this.yaw);
      const rate = opts.faceRate || 2.6;
      const step = clamp(d * Math.min(1, dt * (rate > 3 ? 10 : 4)), -rate * dt, rate * dt);
      this.yaw = wrap(this.yaw + step);
      this.turnRate = step / Math.max(dt, 1e-4);
    }

    // ---- relevé : on part de la pose où la chute l'a laissé
    let lying = false;
    if (this.mode === 'getup') {
      if (this.t > GETUP) { this.mode = 'stance'; this.t = 0; this.invuln = 1.2; this.getupFrom = null; }
      lying = this.t < GETUP * 0.5;
    }

    // ---- locomotion : jambes orientées vers le déplacement, marche arrière jouée à l'envers
    const speed = Math.hypot(this.vel.x, this.vel.z);
    const lf = this.localDir(this.vel);
    let legT = 0, dir = 1, stepping = 0;
    if (speed > 0.15) {
      const phi = Math.atan2(lf.l, lf.f);
      if (Math.abs(phi) > 1.95) { dir = -1; legT = clamp(wrap(phi - Math.PI), -0.9, 0.9); }
      else legT = clamp(phi, -1.25, 1.25);
    } else if (Math.abs(this.turnRate) > 0.6) stepping = Math.min(1, Math.abs(this.turnRate) / 2);
    if (lying || m === 'pass') { legT = 0; }
    this.legYaw += (legT - this.legYaw) * Math.min(1, dt * 9);
    const eff = Math.max(speed, stepping * 1.0);
    const wk = clamp(eff / 1.2, 0, 1), rn = clamp((speed - 2.8) / 1.2, 0, 1);
    const targ = lying ? { idle: 1, walk: 0, run: 0 } : { idle: 1 - wk, walk: wk * (1 - rn), run: wk * rn };
    for (const k of ['idle', 'walk', 'run']) {
      this.w[k] += (targ[k] - this.w[k]) * Math.min(1, dt * 9);
      this.act[k]?.setEffectiveWeight(this.w[k]);
    }
    if (this.act.walk) this.act.walk.timeScale = dir * clamp(eff / 1.35, 0.55, 1.7);
    if (this.act.run) this.act.run.timeScale = clamp(speed / 4, 0.8, 1.4);
    for (const [o, q, p] of this.rest) { o.quaternion.copy(q); o.position.copy(p); }
    this.mixer.update(dt);
    this.applyScale();

    // ---- transforme racine
    this.root.rotation.set(0, this.yaw, 0);
    this.root.updateMatrixWorld(true);

    // ---- pose (lissée) : torsion du buste, inclinaison, regard
    const tp = this.targetPose();
    const kk = m === 'pass' && this.phase === 'sweep' ? 1 : Math.min(1, dt * 12);
    for (const k in tp) this.pose[k] += (tp[k] - this.pose[k]) * kk;
    const P = this.pose;
    const left = V(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const holdArms = !lying && m !== 'getup' && !this.noCape;
    if (!lying) {
      // jambes vers le déplacement, buste qui reste face au taureau
      rotWorld(this.b.hips, UP, this.legYaw);
      rotWorld(this.b.spine, UP, -this.legYaw);
      // le buste anticipe la rotation des pieds vers le taureau
      let aim = 0;
      const LT = opts.lookAt || faceTarget;
      if (faceTarget && this.canMove) aim = clamp(wrap(Math.atan2(faceTarget.x - this.pos.x, faceTarget.z - this.pos.z) - this.yaw), -0.5, 0.5) * 0.7;
      this.twist += (aim - this.twist) * Math.min(1, dt * 8);
      rotWorld(this.b.torso || this.b.spine, UP, P.twist + this.twist);
      // port du torero : buste cambré, menton haut (sauf pendant l'effort de la passe)
      const arch = m === 'pass' ? -0.01 : -0.04;
      rotWorld(this.b.spine || this.b.torso, left, P.lean + arch);
      // la tête suit le taureau
      let hy = 0;
      if (LT && m !== 'desplante' && m !== 'triumph') hy = clamp(wrap(Math.atan2(LT.x - this.pos.x, LT.z - this.pos.z) - this.yaw - P.twist - this.twist), -0.8, 0.8) * 0.8;
      this.headYaw += (hy - this.headYaw) * Math.min(1, dt * 6);
      rotWorld(this.b.head, UP, this.headYaw);
      if (m === 'desplante' || m === 'triumph') rotWorld(this.b.head, left, -0.25 * ease(Math.min(1, this.t / 0.5)));
    }

    // ---- bras : IK vers les mains de la cape
    this.arms += ((holdArms ? 1 : 0) - this.arms) * Math.min(1, dt * 6);
    if (this.arms > 0.5) {
      const rot = P.rot + P.twist + this.twist;
      let lL = V(P.spread, P.y + P.lead, P.fwd).applyAxisAngle(UP, rot);
      let lR = V(-P.spread, P.y - P.lead, P.fwd).applyAxisAngle(UP, rot);
      // vestiaire : la cape pend sur le côté gauche, l'habit reste visible
      if (m === 'show') { lL = V(0.4, 0.98, 0.12); lR = V(0.12, 1.08, 0.3); }
      const wL = this.root.localToWorld(lL), wR = this.root.localToWorld(lR);
      const back = V(0, 0, -1).applyAxisAngle(UP, this.yaw);
      const sh = this.b.uaL.getWorldPosition(V());
      twoBoneIK(this.b.uaL, this.b.laL, this.b.hL, wL, sh.clone().add(V(0, -1, 0)).addScaledVector(back, 0.7).addScaledVector(left, 0.5));
      const sr = this.b.uaR.getWorldPosition(V());
      twoBoneIK(this.b.uaR, this.b.laR, this.b.hR, wR, sr.clone().add(V(0, -1, 0)).addScaledVector(back, 0.7).addScaledVector(left, -0.5));
    }
    // relevé en deux temps : de la pose au sol vers une pose à genoux, puis debout (pose animée)
    if (this.mode === 'getup' && this.getupFrom) {
      const A = this.getupFrom.map(([o]) => [o.quaternion.clone(), o.position.clone()]);
      this.kneelPose(left);
      const K = this.getupFrom.map(([o]) => [o.quaternion.clone(), o.position.clone()]);
      const t = this.t, ph1 = t < KNEEL;
      const e = ease(ph1 ? t / KNEEL : Math.min(1, (t - KNEEL) / (GETUP - KNEEL)));
      this.getupFrom.forEach(([o, q, p], i) => {
        const [qa, pa] = ph1 ? [q, p] : K[i], [qb, pb] = ph1 ? K[i] : A[i];
        o.quaternion.slerpQuaternions(qa, qb, e);
        o.position.lerpVectors(pa, pb, e);
      });
      this.root.updateMatrixWorld(true);
    }
    this.b.hL.getWorldPosition(this.handL);
    this.b.hR.getWorldPosition(this.handR);
  }

  // pose à genoux construite à partir de la pose animée : bassin abaissé, tibias à plat vers
  // l'arrière, buste penché en avant (les pieds suivent le bout des tibias)
  kneelPose(left) {
    const B = this.rag.bone;
    const body = B.Body.getWorldPosition(V()); body.y -= 0.37;
    this.rag.setWorld(B.Body, B.Body.getWorldQuaternion(new THREE.Quaternion()), body.addScaledVector(V(Math.sin(this.yaw), 0, Math.cos(this.yaw)), -0.08));
    for (const s of ['L', 'R']) {
      rotWorld(B['UpperLeg' + s], left, s === 'L' ? -0.2 : -0.35);
      rotWorld(B['LowerLeg' + s], left, 1.5);
      const ft = B['LowerLeg' + s].localToWorld(this.footInLeg[s].clone());
      this.rag.setWorld(B['Foot' + s], B['Foot' + s].getWorldQuaternion(new THREE.Quaternion()), ft);
    }
    rotWorld(this.b.torso, left, 0.35);
    rotWorld(this.b.head, left, -0.2);
  }

  // fin de la chute : il se relève tourné vers ses pieds, depuis la pose exacte où il est tombé
  startGetup() {
    const R = this.rag, B = R.bone;
    const pel = R.get('pelvis', V()), fm = R.get('ftL', V()).add(R.get('ftR', V())).multiplyScalar(0.5);
    const keep = [B.Body, B.FootL, B.FootR].map(b => [b, b.getWorldQuaternion(new THREE.Quaternion()), b.getWorldPosition(V())]);
    if (Math.hypot(fm.x - pel.x, fm.z - pel.z) > 0.1) this.yaw = Math.atan2(fm.x - pel.x, fm.z - pel.z);
    this.pos.set(pel.x, 0, pel.z);
    this.root.rotation.set(0, this.yaw, 0);
    this.root.updateMatrixWorld(true);
    for (const [b, q, p] of keep) R.setWorld(b, q, p);
    this.getupFrom = R.all.map(o => [o, o.quaternion.clone(), o.position.clone()]);
    R.active = false;
    this.mode = 'getup'; this.t = 0; this.arms = 0;
    this.legYaw = 0; this.twist = 0; this.headYaw = 0;
  }

  localDir(v) {
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const l = Math.hypot(v.x, v.z) || 1;
    return { f: (v.x * fx + v.z * fz) / l, l: (v.x * fz - v.z * fx) / l };
  }

  capsules() {
    const p = this.pos;
    if (this.rag.active) return this.rag.capsules();
    if (this.mode === 'getup') return [];
    // corps en capsules qui suivent les os : la cape ne traverse ni le buste, ni les épaules, ni les jambes
    const b = this.b, w = o => o.getWorldPosition(V());
    if (!b.ulL || !b.llL || !b.neck) return [{ a: V(p.x, p.y + 0.12, p.z), b: V(p.x, p.y + 1.45, p.z), r: 0.2 }];
    const hips = w(b.hips), neck = w(b.neck), head = w(b.head);
    const shL = w(b.uaL), shR = w(b.uaR), elL = w(b.laL), elR = w(b.laR);
    const hpL = w(b.ulL), hpR = w(b.ulR), knL = w(b.llL), knR = w(b.llR);
    const ank = (k, h) => V().subVectors(k, h).normalize().multiplyScalar(0.45).add(k).setY(Math.max(p.y + 0.08, k.y - 0.45));
    const chest = V().lerpVectors(shL, shR, 0.5).lerp(hips, 0.25);
    return [
      { a: hips, b: neck, r: 0.17 },                        // tronc
      { a: chest, b: chest.clone().lerp(hips, 0.6), r: 0.19 }, // buste (plus large avec la veste)
      { a: shL, b: shR, r: 0.11 },                           // épaules (épaulettes)
      { a: hpL, b: hpR, r: 0.13 },                           // bassin
      { a: shL, b: elL, r: 0.075 }, { a: shR, b: elR, r: 0.075 }, // bras
      { a: hpL, b: knL, r: 0.1 }, { a: hpR, b: knR, r: 0.1 },     // cuisses
      { a: knL, b: ank(knL, hpL), r: 0.075 }, { a: knR, b: ank(knR, hpR), r: 0.075 }, // mollets
      { a: head, b: head.clone().setY(head.y + 0.12), r: 0.13 }, // tête et montera
    ];
  }
}
