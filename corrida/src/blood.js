// Sang : gouttes balistiques (étirées dans le sens de leur vitesse), taches qui restent sur le
// sable quand elles retombent, flaques qui s'étalent sous le torero à terre.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// textures de taches dessinées à la main (canvas) : une forme blanche, la couleur vient du matériau
function splatTexture(seed, kind) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  const blob = (x, y, r, n = 14, j = 0.28) => {
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, rr = r * (1 - j / 2 + rnd() * j);
      const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.fill();
  };
  if (kind === 'pool') {
    blob(64, 64, 50, 22, 0.22);
    for (let i = 0; i < 6; i++) { const a = rnd() * 6.28; blob(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44, 8 + rnd() * 10, 10, 0.3); }
  } else {
    blob(64, 64, 22 + rnd() * 10, 16, 0.4);
    // éclaboussures autour
    const n = 8 + Math.floor(rnd() * 10);
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, d = 28 + rnd() * 30;
      blob(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 1.5 + rnd() * 5, 8, 0.3);
    }
    // une traînée dans une direction
    const a = rnd() * 6.28;
    for (let i = 0; i < 5; i++) blob(64 + Math.cos(a) * (24 + i * 7), 64 + Math.sin(a) * (24 + i * 7), 6 - i, 8, 0.2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

export class Blood {
  constructor(scene, { maxDrops = 420, maxSplats = 300 } = {}) {
    this.scene = scene;
    this.enabled = true;
    // gouttes
    this.maxDrops = maxDrops;
    this.drops = Array.from({ length: maxDrops }, () => ({ p: V(), v: V(), s: 0, alive: false }));
    this.di = 0;
    const dm = new THREE.MeshStandardMaterial({ color: 0x6e0008, roughness: 0.18, metalness: 0.1 });
    this.dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), dm, maxDrops);
    this.dropMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.dropMesh.frustumCulled = false;
    this.dropMesh.count = 0;
    scene.add(this.dropMesh);
    // taches au sol : 3 formes de taches + flaques
    const plane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.kinds = [1, 2, 3, 'pool'].map((seed, k) => {
      const tex = splatTexture(typeof seed === 'number' ? seed * 7919 : 4242, seed === 'pool' ? 'pool' : 'splat');
      const mat = new THREE.MeshStandardMaterial({
        color: 0x6a0a06, roughness: 0.26, metalness: 0.05, alphaMap: tex, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2 - k, polygonOffsetUnits: -2 - k,
      });
      const max = seed === 'pool' ? 12 : Math.ceil(maxSplats / 3);
      const mesh = new THREE.InstancedMesh(plane, mat, max);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.count = 0; mesh.renderOrder = 1;
      scene.add(mesh);
      return { mesh, max, i: 0, items: [] };
    });
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = V(); this._up = V(0, 1, 0);
    this.trailAcc = 0;
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.clear();
  }

  // jet de sang : n gouttes depuis pos, dans la direction dir (± dispersion)
  burst(pos, dir, n = 40, speed = 4, spread = 0.6) {
    if (!this.enabled) return;
    for (let k = 0; k < n; k++) {
      const d = this.drops[this.di]; this.di = (this.di + 1) % this.maxDrops;
      d.alive = true;
      d.p.copy(pos).add(V((Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06));
      const sp = speed * (0.35 + Math.random() * 0.8);
      d.v.copy(dir).normalize().add(V((Math.random() - 0.5) * 2 * spread, (Math.random() - 0.3) * 2 * spread, (Math.random() - 0.5) * 2 * spread)).normalize().multiplyScalar(sp);
      d.s = 0.006 + Math.random() * Math.random() * 0.022;
    }
  }
  // goutte à goutte / traînée : `rate` gouttes par seconde
  trail(pos, vel, rate, dt) {
    if (!this.enabled) return;
    this.trailAcc += rate * dt;
    while (this.trailAcc >= 1) {
      this.trailAcc--;
      const d = this.drops[this.di]; this.di = (this.di + 1) % this.maxDrops;
      d.alive = true;
      d.p.copy(pos).add(V((Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.05));
      d.v.copy(vel).add(V((Math.random() - 0.5) * 0.6, Math.random() * 0.3, (Math.random() - 0.5) * 0.6));
      d.s = 0.005 + Math.random() * 0.01;
    }
  }
  // tache sur le sable ; grow > 0 : elle s'étale jusqu'à sa taille en `grow` secondes
  splat(x, z, size, kind = Math.floor(Math.random() * 3), grow = 0) {
    if (!this.enabled) return;
    const K = this.kinds[kind];
    const idx = K.i; K.i = (K.i + 1) % K.max; K.mesh.count = Math.max(K.mesh.count, K.i === 0 ? K.max : K.i);
    const it = { idx, x, z, size, cur: grow ? size * 0.08 : size, grow, rot: Math.random() * Math.PI * 2, sx: 0.8 + Math.random() * 0.4 };
    K.items[idx] = it;
    this.place(K, it);
  }
  pool(x, z, size, grow) { this.splat(x, z, size, 3, grow); }
  place(K, it) {
    this._q.setFromAxisAngle(this._up, it.rot);
    this._s.set(it.cur * it.sx, 1, it.cur);
    this._m.compose(V(it.x, 0.004 + (K === this.kinds[3] ? 0.002 : 0), it.z), this._q, this._s);
    K.mesh.setMatrixAt(it.idx, this._m);
    K.mesh.instanceMatrix.needsUpdate = true;
  }

  update(dt) {
    // flaques qui s'étalent
    for (const K of this.kinds) for (const it of K.items) {
      if (!it || !it.grow || it.cur >= it.size) continue;
      it.cur = Math.min(it.size, it.cur + it.size / it.grow * dt * (1.4 - it.cur / it.size));
      this.place(K, it);
    }
    // gouttes
    let n = 0;
    const m = this.dropMesh;
    for (const d of this.drops) {
      if (!d.alive) continue;
      d.v.y -= 9.8 * dt;
      d.v.multiplyScalar(1 - 0.4 * dt);
      d.p.addScaledVector(d.v, dt);
      if (d.p.y <= 0.005) {
        d.alive = false;
        // grosse goutte : tache plus grande ; vitesse rasante : tache allongée
        this.splat(d.p.x, d.p.z, 0.035 + d.s * (7 + Math.hypot(d.v.x, d.v.z) * 1.5));
        continue;
      }
      // étirée dans le sens du mouvement
      const sp = d.v.length();
      this._q.setFromUnitVectors(this._up, sp > 1e-3 ? V().copy(d.v).divideScalar(sp) : this._up);
      this._s.set(d.s, d.s * (1 + Math.min(4, sp * 0.35)), d.s);
      this._m.compose(d.p, this._q, this._s);
      m.setMatrixAt(n++, this._m);
    }
    m.count = n;
    if (n) m.instanceMatrix.needsUpdate = true;
  }

  clear() {
    for (const d of this.drops) d.alive = false;
    this.dropMesh.count = 0;
    for (const K of this.kinds) { K.mesh.count = 0; K.i = 0; K.items = []; }
  }
}
