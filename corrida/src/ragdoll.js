// Poupée physique (ragdoll) du torero pendant une cogida : 16 points (articulations) intégrés
// par Verlet, reliés par des contraintes de distance (os rigides, buste en deux blocs, butées
// d'articulation, genoux qui ne plient que vers l'avant). Le squelette du modèle suit ensuite
// les points : chaque os est tourné de la rotation qui amène sa direction capturée sur la
// direction actuelle des points.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _a = V(), _b = V(), _c = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4();

// points : nom, os de départ, rayon de collision
const PTS = [
  ['pelvis', 'Hips', 0.13], ['chest', 'Torso', 0.14], ['neck', 'Neck', 0.07], ['head', null, 0.11],
  ['shL', 'UpperArmL', 0.07], ['elL', 'LowerArmL', 0.05], ['haL', 'MiddleHandL', 0.05],
  ['shR', 'UpperArmR', 0.07], ['elR', 'LowerArmR', 0.05], ['haR', 'MiddleHandR', 0.05],
  ['hpL', 'UpperLegL', 0.09], ['knL', 'LowerLegL', 0.07], ['ftL', 'FootL', 0.06],
  ['hpR', 'UpperLegR', 0.09], ['knR', 'LowerLegR', 0.07], ['ftR', 'FootR', 0.06],
];
const IDX = Object.fromEntries(PTS.map((p, i) => [p[0], i]));

// [a, b, raideur, type] : type 0 = distance fixe, 1 = distance minimale, 2 = distance maximale
function links() {
  const L = [];
  const rigid = names => { for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) L.push([names[i], names[j], 1, 0]); };
  rigid(['pelvis', 'hpL', 'hpR', 'chest']);           // bassin
  rigid(['chest', 'neck', 'shL', 'shR']);             // thorax
  L.push(['pelvis', 'neck', 0.3, 0], ['hpL', 'shL', 0.15, 0], ['hpR', 'shR', 0.15, 0]); // colonne souple
  L.push(['pelvis', 'neck', 1, 1, 0.9]);              // la colonne ne se replie pas
  L.push(['neck', 'head', 1, 0], ['chest', 'head', 0.5, 0], ['chest', 'head', 1, 1, 0.85]);
  for (const s of ['L', 'R']) {
    L.push(['sh' + s, 'el' + s, 1, 0], ['el' + s, 'ha' + s, 1, 0], ['sh' + s, 'ha' + s, 1, 1, 0.3]);
    L.push(['hp' + s, 'kn' + s, 1, 0], ['kn' + s, 'ft' + s, 1, 0], ['hp' + s, 'ft' + s, 1, 1, 0.45]);
    L.push(['chest', 'kn' + s, 1, 1, 0.6], ['neck', 'kn' + s, 1, 2, 1.1]); // la cuisse ne traverse pas le buste
  }
  return L;
}

export class Ragdoll {
  constructor(model, bones) {
    this.model = model;
    const find = n => { let f = null; model.traverse(o => { if (!f && o.isBone && o.name === n) f = o; }); return f; };
    this.bone = {};
    for (const n of ['Body', 'Hips', 'Torso', 'Neck', 'Head', 'UpperArmL', 'LowerArmL', 'MiddleHandL', 'UpperArmR', 'LowerArmR', 'MiddleHandR',
      'UpperLegL', 'LowerLegL', 'FootL', 'UpperLegR', 'LowerLegR', 'FootR']) this.bone[n] = find(n);
    // le modèle peut avoir gauche et droite inversés par rapport au torero : on suit ses os
    this.flip = bones.flipLR;
    const n = PTS.length;
    this.n = n;
    this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3);
    this.r = new Float32Array(PTS.map(p => p[2]));
    this.links = links().map(([a, b, k, type, f]) => ({ a: IDX[a], b: IDX[b], k, type, f: f || 1, d: 0 }));
    this.all = [];
    model.traverse(o => { if (o.isBone) this.all.push(o); });
    this.capQ = new Map(); this.capP = new Map();
    this.cap = {}; // rotations du monde et directions capturées
    this.active = false; this.slowT = 0; this.age = 0;
    this.onImpact = null;
    this.ground = new Uint8Array(n);
  }

  get(name, out) { const i = IDX[name] * 3; return out.set(this.p[i], this.p[i + 1], this.p[i + 2]); }

  // photographie de la pose actuelle : départ des points et repères de chaque os
  capture(root) {
    root.updateMatrixWorld(true);
    for (const b of this.all) { this.capQ.set(b, b.quaternion.clone()); this.capP.set(b, b.position.clone()); }
    const B = this.bone, p = this.p;
    PTS.forEach(([name, bn], i) => {
      if (name === 'head') {
        const h = B.Head.getWorldPosition(V()), nk = B.Neck.getWorldPosition(V());
        _a.subVectors(h, nk).normalize(); h.addScaledVector(_a, 0.11);
        p.set([h.x, h.y, h.z], i * 3);
      } else {
        const w = B[bn].getWorldPosition(V());
        p.set([w.x, w.y, w.z], i * 3);
      }
    });
    this.o.set(p);
    for (const l of this.links) {
      const i = l.a * 3, j = l.b * 3;
      l.d = Math.hypot(p[i] - p[j], p[i + 1] - p[j + 1], p[i + 2] - p[j + 2]) * l.f;
    }
    const c = this.cap;
    c.low = this.frame('hpL', 'hpR', 'pelvis', 'chest', new THREE.Quaternion());
    c.up = this.frame('shL', 'shR', 'chest', 'neck', new THREE.Quaternion());
    c.bodyQ = B.Body.getWorldQuaternion(new THREE.Quaternion());
    c.bodyOff = B.Body.getWorldPosition(V()).sub(this.get('pelvis', V())).applyQuaternion(c.low.clone().invert());
    c.torsoQ = B.Torso.getWorldQuaternion(new THREE.Quaternion());
    c.limbs = [];
    const limb = (bone, a, b) => c.limbs.push({ bone: B[bone], a: IDX[a], b: IDX[b], q: B[bone].getWorldQuaternion(new THREE.Quaternion()), d: this.dir(IDX[a], IDX[b], V()) });
    limb('Neck', 'neck', 'head');
    for (const s of ['L', 'R']) {
      limb('UpperArm' + s, 'sh' + s, 'el' + s); limb('LowerArm' + s, 'el' + s, 'ha' + s);
      limb('UpperLeg' + s, 'hp' + s, 'kn' + s); limb('LowerLeg' + s, 'kn' + s, 'ft' + s);
    }
    c.feet = ['L', 'R'].map(s => ({ bone: B['Foot' + s], i: IDX['ft' + s], q: B['Foot' + s].getWorldQuaternion(new THREE.Quaternion()), leg: c.limbs.find(l => l.bone === B['LowerLeg' + s]) }));
    // sens « avant » du bassin (pour la charnière des genoux)
    const f = this.fwdRaw(V()), yawF = V(0, 0, 1).applyQuaternion(root.getWorldQuaternion(_q));
    c.fs = Math.sign(f.dot(yawF)) || 1;
    this.active = true; this.slowT = 0; this.age = 0; this.ground.fill(0); this.landed = false;
  }

  dir(a, b, out) { const p = this.p; return out.set(p[b * 3] - p[a * 3], p[b * 3 + 1] - p[a * 3 + 1], p[b * 3 + 2] - p[a * 3 + 2]).normalize(); }
  frame(l, r, lo, hi, out) {
    const x = this.dir(IDX[r], IDX[l], V()), y = this.dir(IDX[lo], IDX[hi], V());
    const z = V().crossVectors(x, y).normalize(); y.crossVectors(z, x);
    return out.setFromRotationMatrix(_m.makeBasis(x, y, z));
  }
  fwdRaw(out) { return out.crossVectors(this.dir(IDX.hpR, IDX.hpL, _a), this.dir(IDX.pelvis, IDX.chest, _b)).normalize(); }

  // vitesse donnée à un point (m/s) : on recule sa position précédente
  kick(name, v, h = 1 / 60) { this.hPrev = h; const i = IDX[name] * 3; this.o[i] = this.p[i] - v.x * h; this.o[i + 1] = this.p[i + 1] - v.y * h; this.o[i + 2] = this.p[i + 2] - v.z * h; }
  kickAll(fn, h = 1 / 60) { PTS.forEach(([name], i) => { const v = fn(name, i); this.kick(name, v, h); }); }

  step(dt, opts = {}) {
    if (!this.active) return;
    this.age += dt;
    const sub = dt > 1 / 50 ? 2 : 1, h = Math.min(dt, 1 / 25) / sub;
    const { p, o, r, n } = this;
    const g = -13 * h * h;
    for (let s = 0; s < sub; s++) {
      // intégration de Verlet à pas variable (le ralenti ne change pas la physique)
      const ratio = h / (this.hPrev || h) * 0.996;
      this.hPrev = h;
      for (let i = 0; i < n * 3; i += 3) {
        const vx = (p[i] - o[i]) * ratio, vy = (p[i + 1] - o[i + 1]) * ratio, vz = (p[i + 2] - o[i + 2]) * ratio;
        o[i] = p[i]; o[i + 1] = p[i + 1]; o[i + 2] = p[i + 2];
        p[i] += vx; p[i + 1] += vy + g; p[i + 2] += vz;
      }
      for (let it = 0; it < 8; it++) {
        for (const l of this.links) {
          const i = l.a * 3, j = l.b * 3;
          const dx = p[j] - p[i], dy = p[j + 1] - p[i + 1], dz = p[j + 2] - p[i + 2];
          const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
          if (l.type === 1 && d >= l.d) continue;
          if (l.type === 2 && d <= l.d) continue;
          const k = (d - l.d) / d * 0.5 * l.k;
          p[i] += dx * k; p[i + 1] += dy * k; p[i + 2] += dz * k;
          p[j] -= dx * k; p[j + 1] -= dy * k; p[j + 2] -= dz * k;
        }
        this.hinges();
        this.collide(opts, it === 7);
      }
    }
    // repos : vitesse moyenne faible pendant un moment
    let e = 0;
    for (let i = 0; i < n * 3; i += 3) e += Math.hypot(p[i] - o[i], p[i + 1] - o[i + 1], p[i + 2] - o[i + 2]);
    const speed = e / n / h;
    this.slowT = speed < 0.25 ? this.slowT + dt : 0;
    this.speed = speed;
  }
  get settled() { return this.slowT > 0.35; }

  // genoux : ils restent devant la ligne hanche-pied (pas de jambe pliée à l'envers)
  hinges() {
    const p = this.p, F = this.fwdRaw(_c).multiplyScalar(this.cap.fs);
    for (const s of ['L', 'R']) {
      const h = IDX['hp' + s] * 3, k = IDX['kn' + s] * 3, f = IDX['ft' + s] * 3;
      const mx = (p[h] + p[f]) / 2, my = (p[h + 1] + p[f + 1]) / 2, mz = (p[h + 2] + p[f + 2]) / 2;
      const d = (p[k] - mx) * F.x + (p[k + 1] - my) * F.y + (p[k + 2] - mz) * F.z;
      if (d < 0.025) {
        const c = 0.025 - d;
        p[k] += F.x * c * 0.67; p[k + 1] += F.y * c * 0.67; p[k + 2] += F.z * c * 0.67;
        for (const j of [h, f]) { p[j] -= F.x * c * 0.17; p[j + 1] -= F.y * c * 0.17; p[j + 2] -= F.z * c * 0.17; }
      }
    }
  }

  collide(opts, last) {
    const { p, o, r, n } = this;
    const R = opts.ringR || 1e9, caps = last && this.age > 0.06 ? opts.obstacles || [] : [];
    for (let k = 0; k < n; k++) {
      const i = k * 3, rad = r[k];
      // sol : rebond amorti et frottement du sable
      if (p[i + 1] < rad) {
        const vy = p[i + 1] - o[i + 1];
        p[i + 1] = rad;
        if (last) {
          o[i + 1] = rad + vy * 0.18;
          o[i] += (p[i] - o[i]) * 0.45; o[i + 2] += (p[i + 2] - o[i + 2]) * 0.45;
          if (!this.ground[k]) {
            this.ground[k] = 1;
            const sp = -vy / (this.hPrev || 1 / 60);
            if ((k === IDX.pelvis || k === IDX.chest || k === IDX.head) && sp > 1.5) this.onImpact?.(sp, V(p[i], 0, p[i + 2]), PTS[k][0]);
            if (k === IDX.pelvis) this.landed = true;
          }
        }
      } else if (p[i + 1] > rad + 0.05) this.ground[k] = 0;
      // barrière de l'arène
      const rr = Math.hypot(p[i], p[i + 2]);
      if (rr > R - rad) { const f = (R - rad) / rr; p[i] *= f; p[i + 2] *= f; }
      // le taureau bouscule le corps (poussée limitée, pas d'éjection)
      for (const cp of caps) {
        const ax = cp.a.x, ay = cp.a.y, az = cp.a.z;
        const bx = cp.b.x - ax, by = cp.b.y - ay, bz = cp.b.z - az;
        const px = p[i] - ax, py = p[i + 1] - ay, pz = p[i + 2] - az;
        let t = (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const qx = px - bx * t, qy = py - by * t, qz = pz - bz * t;
        const d = Math.sqrt(qx * qx + qy * qy + qz * qz) || 1e-6, rs = cp.r + rad;
        if (d < rs) {
          const push = Math.min(rs - d, 0.02) / d;
          p[i] += qx * push; p[i + 1] += Math.max(0, qy * push); p[i + 2] += qz * push;
        }
      }
    }
  }

  // le squelette suit les points
  apply(root) {
    if (!this.active) return;
    for (const b of this.all) { b.quaternion.copy(this.capQ.get(b)); b.position.copy(this.capP.get(b)); }
    root.updateMatrixWorld(true);
    const c = this.cap, B = this.bone;
    const low = this.frame('hpL', 'hpR', 'pelvis', 'chest', _q2).multiply(_q.copy(c.low).invert());
    const qLow = low.clone();
    this.setWorld(B.Body, qLow.clone().multiply(c.bodyQ), this.get('pelvis', V()).add(c.bodyOff.clone().applyQuaternion(this.frame('hpL', 'hpR', 'pelvis', 'chest', new THREE.Quaternion()))));
    const up = this.frame('shL', 'shR', 'chest', 'neck', new THREE.Quaternion()).multiply(_q.copy(c.up).invert());
    this.setWorld(B.Torso, up.multiply(c.torsoQ));
    for (const l of c.limbs) {
      const d = this.dir(l.a, l.b, _b);
      l.cur = new THREE.Quaternion().setFromUnitVectors(l.d, d);
      this.setWorld(l.bone, l.cur.clone().multiply(l.q));
    }
    for (const f of c.feet) {
      const i = f.i * 3;
      this.setWorld(f.bone, f.leg.cur.clone().multiply(f.q), V(this.p[i], this.p[i + 1], this.p[i + 2]));
    }
  }
  setWorld(bone, q, pos) {
    const par = bone.parent;
    par.updateMatrixWorld(true);
    if (pos) bone.position.copy(par.worldToLocal(pos.clone()));
    par.getWorldQuaternion(_q).invert();
    bone.quaternion.copy(_q.multiply(q));
    bone.updateMatrixWorld(true);
  }

  // segments du corps pour la cape (elle retombe sur lui)
  capsules() {
    const P = k => this.get(k, V());
    const caps = [{ a: P('pelvis'), b: P('neck'), r: 0.15 }, { a: P('neck'), b: P('head'), r: 0.1 }];
    for (const s of ['L', 'R']) {
      caps.push({ a: P('hp' + s), b: P('kn' + s), r: 0.08 }, { a: P('kn' + s), b: P('ft' + s), r: 0.06 });
      caps.push({ a: P('sh' + s), b: P('el' + s), r: 0.05 }, { a: P('el' + s), b: P('ha' + s), r: 0.045 });
    }
    return caps;
  }
}
