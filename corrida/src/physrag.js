// Poupée physique « vraie » du torero (moteur Rapier) : 11 corps solides (bassin, buste, tête,
// bras, avant-bras, cuisses, jambes) avec un vrai poids, reliés par des articulations limitées
// (genoux et coudes en charnière, hanches, épaules, cou et colonne en rotule tenue par des
// « muscles »). Le corps reste entier : la colonne ne se plie presque pas, les membres ne
// partent pas n'importe où. Les points de départ viennent de la poupée simple (ragdoll.js),
// qui sert aussi de solution de secours tant que le moteur n'est pas chargé.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = () => new THREE.Quaternion();
const _q = Q(), _q2 = Q(), _v = V(), _w = V();

let RAPIER = null, loading = null;
// chargement du moteur en arrière-plan (fichier physics.js à côté du jeu)
export function loadPhysics(url = './physics.js') {
  if (!loading) loading = import(/* @vite-ignore */ url).then(async m => { const R = m.default || m; await R.init(); RAPIER = R; return R; }).catch(e => { console.warn('physique : moteur indisponible, poupée simple utilisée', e); return null; });
  return loading;
}
export const physicsReady = () => !!RAPIER;

// corps : nom, segment principal (pour la vitesse de départ), formes [a, b, rayon] ou boule [point, rayon]
// le tronc (bassin + buste) est un seul bloc : la colonne ne se plie pas en deux
const BODIES = [
  { n: 'pelvis', seg: ['pelvis', 'neck'], caps: [['pelvis', 'chest', 0.13], ['hpL', 'hpR', 0.11], ['chest', 'neck', 0.15], ['shL', 'shR', 0.07]], pts: ['pelvis', 'hpL', 'hpR', 'chest', 'neck', 'shL', 'shR'] },
  { n: 'head', seg: ['neck', 'head'], ball: ['head', 0.11], pts: ['head'] },
];
for (const s of ['L', 'R']) BODIES.push(
  { n: 'ua' + s, seg: ['sh' + s, 'el' + s], caps: [['sh' + s, 'el' + s, 0.05]], pts: ['el' + s] },
  { n: 'la' + s, seg: ['el' + s, 'ha' + s], caps: [['el' + s, 'ha' + s, 0.045]], pts: ['ha' + s] },
  { n: 'th' + s, seg: ['hp' + s, 'kn' + s], caps: [['hp' + s, 'kn' + s, 0.075]], pts: ['kn' + s] },
  { n: 'sh' + s, seg: ['kn' + s, 'ft' + s], caps: [['kn' + s, 'ft' + s, 0.06]], pts: ['ft' + s] },
);
// articulations : parent, enfant, point, type ; k = raideur du muscle (N·m/rad), lim = angle max (rad)
// k : tonus du muscle (moteur du moteur physique), lim : angle au-delà duquel l'articulation bloque
const JOINTS = [
  ['pelvis', 'head', 'neck', 'sph', { k: 90, lim: 0.6, L: 600, tw: 0.8 }],
];
for (const s of ['L', 'R']) JOINTS.push(
  ['pelvis', 'ua' + s, 'sh' + s, 'sph', { k: 10, lim: 2.0, L: 60, tw: 0.9 }],
  ['ua' + s, 'la' + s, 'el' + s, 'elbow'],
  ['pelvis', 'th' + s, 'hp' + s, 'sph', { k: 28, lim: 1.3, L: 260, tw: 0.45 }],
  ['th' + s, 'sh' + s, 'kn' + s, 'knee'],
);
// os du modèle -> corps qu'ils suivent
const BONES = { Body: 'pelvis', Hips: 'pelvis', Torso: 'pelvis', Neck: 'head', Head: 'head' };
for (const s of ['L', 'R']) Object.assign(BONES, { ['UpperArm' + s]: 'ua' + s, ['LowerArm' + s]: 'la' + s, ['MiddleHand' + s]: 'la' + s, ['UpperLeg' + s]: 'th' + s, ['LowerLeg' + s]: 'sh' + s, ['Foot' + s]: 'sh' + s });

export class PhysRagdoll {
  constructor(verlet) {
    this.v = verlet;
    this.bone = verlet.bone; this.all = verlet.all;
    this.setWorld = verlet.setWorld.bind(verlet);
    this.world = null; this.phys = false; this._active = false;
    this.slowT = 0; this.age = 0; this.landed = false; this.speed = 0;
    this._onImpact = null;
  }
  set onImpact(f) { this._onImpact = f; this.v.onImpact = f; }
  get onImpact() { return this._onImpact; }
  get active() { return this._active; }
  set active(on) {
    this._active = on; this.v.active = on;
    if (!on && this.world) { this.world.free(); this.world = null; }
  }
  get settled() { return this.phys ? this.slowT > 0.35 : this.v.settled; }

  capture(root) {
    this.v.capture(root);
    this.phys = !!RAPIER;
    this._active = true; this.age = 0; this.slowT = 0; this.landed = false;
    if (this.phys) {
      try { this.build(root); } catch (e) { console.warn('physique : retour à la poupée simple', e); this.phys = false; if (this.world) { this.world.free(); this.world = null; } }
    }
    if (!this.phys) this.landed = false;
  }

  build(root) {
    const R = RAPIER, v = this.v;
    if (this.world) this.world.free();
    const world = this.world = new R.World({ x: 0, y: -9.81, z: 0 });
    world.numSolverIterations = 8;
    // sol (sable : frottement fort, presque pas de rebond) et barrière de l'arène
    const G_ENV = 0x00020001, G_BODY = 0x00010002; // groupes : le corps touche le décor, pas lui-même
    world.createCollider(R.ColliderDesc.cuboid(40, 0.5, 40).setTranslation(0, -0.5, 0).setFriction(0.95).setRestitution(0.08).setCollisionGroups(G_ENV));
    const ringR = this.ringR || 19.7, N = 48;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2, half = Math.PI * ringR / N + 0.05;
      _q.setFromAxisAngle(V(0, 1, 0), -a);
      world.createCollider(R.ColliderDesc.cuboid(half, 1.2, 0.3).setTranslation(Math.cos(a) * (ringR + 0.3), 1.2, Math.sin(a) * (ringR + 0.3))
        .setRotation({ x: _q.x, y: _q.y, z: _q.z, w: _q.w }).setFriction(0.5).setRestitution(0.2).setCollisionGroups(G_ENV));
    }
    const P = n => v.get(n, V());
    this.p0 = {}; for (const b of BODIES) for (const n of [...b.seg, ...b.pts]) this.p0[n] = P(n);
    this.B = {};
    for (const d of BODIES) {
      const pts = d.caps ? d.caps.flatMap(([a, b]) => [P(a), P(b)]) : [P(d.ball[0])];
      const c = pts.reduce((s, p) => s.add(p), V()).divideScalar(pts.length);
      const body = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(c.x, c.y, c.z).setLinearDamping(0.05).setAngularDamping(0.4).setCcdEnabled(true));
      let halfL = 0.1;
      if (d.caps) for (const [a, b, r] of d.caps) {
        const A = P(a), Bp = P(b), dir = V().subVectors(Bp, A), L = dir.length();
        const mid = A.clone().add(Bp).multiplyScalar(0.5).sub(c);
        _q.setFromUnitVectors(V(0, 1, 0), dir.normalize());
        halfL = Math.max(halfL, L / 2 + r);
        world.createCollider(R.ColliderDesc.capsule(Math.max(0.01, L / 2 - r * 0.3), r).setTranslation(mid.x, mid.y, mid.z)
          .setRotation({ x: _q.x, y: _q.y, z: _q.z, w: _q.w }).setDensity(950).setFriction(0.9).setRestitution(0.05).setCollisionGroups(G_BODY), body);
      } else {
        world.createCollider(R.ColliderDesc.ball(d.ball[1]).setDensity(1050).setFriction(0.8).setRestitution(0.1).setCollisionGroups(G_BODY), body);
        halfL = 0.12;
      }
      this.B[d.n] = { body, c0: c, d, halfL, r: d.caps ? Math.max(...d.caps.map(x => x[2])) : d.ball[1], prevVy: 0, hit: false };
    }
    // sens « avant » du torero au moment du choc (pour le sens des charnières)
    const F = v.fwdRaw(V()).multiplyScalar(v.cap.fs);
    this.J = [];
    for (const [pa, ch, pt, type, o] of JOINTS) {
      const A = this.B[pa], C = this.B[ch], X = P(pt);
      const a1 = X.clone().sub(A.c0), a2 = X.clone().sub(C.c0);
      if (type === 'sph') {
        const j = world.createImpulseJoint(R.JointData.spherical(a1, a2), A.body, C.body, true);
        j.setContactsEnabled(false);
        // inertie approchée de l'enfant autour de l'articulation, pour amortir la butée
        const m = C.body.mass(), I = m * (C.halfL * C.halfL * 1.3 + 0.004);
        // axe de torsion : la direction du membre au moment du choc
        const ax = V().subVectors(P(C.d.seg[1]), P(C.d.seg[0])).normalize();
        const J = { A, C, j, k: o.k, lim: o.lim, L: o.L, tw: o.tw, ax, c: 2 * 0.8 * Math.sqrt(o.L * I), tone: -1 };
        this.J.push(J); this.setTone(J, 1);
      } else {
        // charnière : l'axe est choisi pour que l'angle positif plie le membre dans le bon sens
        const [p1, p2, p3] = type === 'knee' ? ['hp', 'kn', 'ft'] : ['sh', 'el', 'ha'];
        const s = pt.slice(-1), u = P(p2 + s).sub(P(p1 + s)).normalize(), w = P(p3 + s).sub(P(p2 + s)).normalize();
        const bend = Math.acos(THREE.MathUtils.clamp(u.dot(w), -1, 1));
        let axis = V().crossVectors(u, w);
        if (bend < 0.2 || axis.lengthSq() < 1e-4) axis = V().crossVectors(u, type === 'knee' ? F.clone().negate() : F);
        if (axis.lengthSq() < 1e-6) axis.set(1, 0, 0);
        axis.normalize();
        const j = world.createImpulseJoint(R.JointData.revolute(a1, a2, axis), A.body, C.body, true);
        j.setContactsEnabled(false);
        const max = type === 'knee' ? 2.35 : 2.45;
        j.setLimits(-Math.max(0, bend - 0.03), Math.max(0.2, max - bend));
        j.configureMotorVelocity(0, 0.6); // frottement de l'articulation
        this.J.push({ A, C, rev: true });
      }
    }
    // os : rotation capturée de chaque os suivi
    root.updateMatrixWorld(true);
    this.bq = new Map();
    for (const b of this.all) if (BONES[b.name]) this.bq.set(b, { body: this.B[BONES[b.name]], q: b.getWorldQuaternion(Q()) });
    const bb = this.bone.Body;
    this.bodyOff = bb.getWorldPosition(V()).sub(this.B.pelvis.c0);
    // propriétaire de chaque point (pour get et capsules)
    this.owner = {};
    for (const d of BODIES) for (const n of d.pts) this.owner[n] = d.n;
  }

  kickAll(fn, h) {
    if (!this.phys) return this.v.kickAll(fn, h);
    // la gravité réelle (9,81) est plus douce que celle de l'ancienne poupée : vitesses un peu réduites
    const k = 0.87, va = V(), vb = V();
    for (const d of BODIES) {
      const b = this.B[d.n].body, [a, c] = d.seg;
      va.copy(fn(a)); vb.copy(fn(c));
      const lin = va.clone().add(vb).multiplyScalar(0.5 * k);
      const seg = V().subVectors(this.p0[c], this.p0[a]), L2 = Math.max(seg.lengthSq(), 1e-3);
      const ang = V().crossVectors(seg, vb.clone().sub(va)).divideScalar(L2).multiplyScalar(k);
      ang.clampLength(0, 9);
      b.setLinvel(lin, true); b.setAngvel(ang, true);
    }
  }

  // tonus : moteurs du moteur physique (stables) qui ramènent chaque rotule vers sa pose
  setTone(J, t) {
    if (Math.abs(J.tone - t) < 0.05) return;
    J.tone = t;
    const A = RAPIER.JointAxis, j = J.j;
    // (la rotule n'expose pas ses moteurs en JavaScript : on passe par l'appel interne)
    for (const ax of [A.AngX, A.AngY, A.AngZ]) {
      if (j.configureMotorPosition) j.configureMotorPosition(ax, 0, J.k * t, Math.sqrt(J.k * t) * 1.2);
      else j.rawSet.jointConfigureMotorPosition(j.handle, ax, 0, J.k * t, Math.sqrt(J.k * t) * 1.2);
    }
  }
  // muscles : tonus (raide au choc puis relâché) et butées au-delà des limites
  muscles(h) {
    const tone = this.age < 0.35 ? 1 : Math.max(0.3, 1 - (this.age - 0.35) * 0.9);
    for (const J of this.J) {
      if (J.rev) continue;
      this.setTone(J, tone);
      const pa = J.A.body, ch = J.C.body;
      const rp = pa.rotation(), rc = ch.rotation();
      _q.set(rp.x, rp.y, rp.z, rp.w); _q2.set(rc.x, rc.y, rc.z, rc.w);
      const rel = _q.clone().invert().multiply(_q2);
      if (rel.w < 0) { rel.x = -rel.x; rel.y = -rel.y; rel.z = -rel.z; rel.w = -rel.w; }
      const ang = 2 * Math.acos(Math.min(1, rel.w)), sn = Math.sqrt(Math.max(1e-9, 1 - rel.w * rel.w));
      _v.set(rel.x / sn, rel.y / sn, rel.z / sn).applyQuaternion(_q); // axe dans le monde
      const wa = pa.angvel(), wc = ch.angvel();
      _w.set(wc.x - wa.x, wc.y - wa.y, wc.z - wa.z);
      // torsion du membre sur lui-même (la cuisse ne tourne pas comme une vis)
      if (J.tw) {
        const va = rel.x * J.ax.x + rel.y * J.ax.y + rel.z * J.ax.z, twist = 2 * Math.atan2(va, rel.w);
        if (Math.abs(twist) > J.tw) {
          const aw = J.ax.clone().applyQuaternion(_q), sg = Math.sign(twist);
          const wOut = Math.max(0, _w.dot(aw) * sg);
          const T = aw.multiplyScalar(-sg * (J.L * 0.6 * (Math.abs(twist) - J.tw) + J.c * wOut) * h);
          ch.applyTorqueImpulse(T, true); pa.applyTorqueImpulse({ x: -T.x, y: -T.y, z: -T.z }, true);
        }
      }
      if (ang <= J.lim) continue;
      const tq = J.L * (ang - J.lim);
      // n'amortit que la vitesse qui pousse plus loin dans la butée
      const wOut = Math.max(0, _w.dot(_v));
      const T = _v.clone().multiplyScalar(-tq - J.c * wOut).multiplyScalar(h);
      ch.applyTorqueImpulse(T, true);
      pa.applyTorqueImpulse({ x: -T.x, y: -T.y, z: -T.z }, true);
    }
  }

  step(dt, opts = {}) {
    if (!this._active) return;
    if (!this.phys) { this.v.step(dt, opts); this.landed = this.v.landed; return; }
    this.age += dt;
    const d = Math.min(dt, 1 / 25), n = Math.max(1, Math.ceil(d / (1 / 180))), h = d / n;
    const world = this.world;
    world.timestep = h;
    for (let s = 0; s < n; s++) {
      this.muscles(h);
      if (this.age > 0.12) this.pushByBull(opts.obstacles, h);
      world.step();
    }
    // impacts au sol (bruit, poussière, secousse) et repos
    let e = 0;
    for (const [name, B] of Object.entries(this.B)) {
      const b = B.body, t = b.translation(), lv = b.linvel();
      e += Math.hypot(lv.x, lv.y, lv.z);
      if (name === 'pelvis' || name === 'head') {
        if (!B.hit && B.prevVy < -1.5 && lv.y > B.prevVy * 0.4 && t.y < B.r + 0.18) {
          B.hit = true; this._onImpact?.(-B.prevVy, V(t.x, 0, t.z), name);
        }
        if (t.y > B.r + 0.4) B.hit = false;
        B.prevVy = lv.y;
      }
      if (name === 'pelvis' && this.age > 0.1 && Math.min(t.y, this.get('pelvis', _w).y) < 0.34) this.landed = true;
    }
    this.speed = e / BODIES.length;
    this.slowT = this.speed < 0.25 ? this.slowT + dt : 0;
  }

  // le taureau bouscule le corps : poussée douce et limitée (pas d'éjection)
  pushByBull(caps, h) {
    if (!caps) return;
    for (const B of Object.values(this.B)) {
      const b = B.body, t = b.translation();
      for (const cp of caps) {
        const ax = cp.a.x, ay = cp.a.y, az = cp.a.z, bx = cp.b.x - ax, by = cp.b.y - ay, bz = cp.b.z - az;
        const px = t.x - ax, py = t.y - ay, pz = t.z - az;
        let u = (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1); u = u < 0 ? 0 : u > 1 ? 1 : u;
        const qx = px - bx * u, qy = py - by * u, qz = pz - bz * u, dd = Math.hypot(qx, qy, qz) || 1e-6, rs = cp.r + B.r;
        if (dd < rs) {
          const lv = b.linvel(), nx = qx / dd, ny = Math.max(0, qy / dd), nz = qz / dd;
          const vn = lv.x * nx + lv.y * ny + lv.z * nz;
          if (vn < 1.2) { const dv = Math.min(1.2 - vn, (rs - dd) * 30 * h + 0.05); b.setLinvel({ x: lv.x + nx * dv, y: lv.y + ny * dv, z: lv.z + nz * dv }, true); }
        }
      }
    }
  }

  // position actuelle d'un point du corps
  get(name, out) {
    if (!this.phys) return this.v.get(name, out);
    const B = this.B[this.owner[name] || 'pelvis'], b = B.body, t = b.translation(), r = b.rotation();
    _q.set(r.x, r.y, r.z, r.w);
    return out.copy(this.p0[name]).sub(B.c0).applyQuaternion(_q).add(_v.set(t.x, t.y, t.z));
  }
  bodyQ(B, out) { const r = B.body.rotation(); return out.set(r.x, r.y, r.z, r.w); }

  // le squelette suit les corps solides
  apply(root) {
    if (!this.phys) return this.v.apply(root);
    const v = this.v;
    for (const b of this.all) { b.quaternion.copy(v.capQ.get(b)); b.position.copy(v.capP.get(b)); }
    root.updateMatrixWorld(true);
    const pel = this.B.pelvis, qp = this.bodyQ(pel, Q()), tp = pel.body.translation();
    for (const b of this.all) {
      const m = this.bq.get(b); if (!m) continue;
      const q = this.bodyQ(m.body, Q()).multiply(m.q);
      if (b === this.bone.Body) this.setWorld(b, q, V(tp.x, tp.y, tp.z).add(this.bodyOff.clone().applyQuaternion(qp)));
      // les pieds ne sont pas rattachés aux jambes dans ce modèle (os de cible) : on les place
      else if (b === this.bone.FootL || b === this.bone.FootR) this.setWorld(b, q, this.get(b === this.bone.FootL ? 'ftL' : 'ftR', V()));
      else this.setWorld(b, q);
    }
  }

  // segments du corps pour la cape (elle retombe sur lui)
  capsules() {
    if (!this.phys) return this.v.capsules();
    const P = k => this.get(k, V());
    const caps = [{ a: P('pelvis'), b: P('neck'), r: 0.15 }, { a: P('neck'), b: P('head'), r: 0.1 }];
    for (const s of ['L', 'R']) {
      caps.push({ a: P('hp' + s), b: P('kn' + s), r: 0.08 }, { a: P('kn' + s), b: P('ft' + s), r: 0.06 });
      caps.push({ a: P('sh' + s), b: P('el' + s), r: 0.05 }, { a: P('el' + s), b: P('ha' + s), r: 0.045 });
    }
    return caps;
  }
}
