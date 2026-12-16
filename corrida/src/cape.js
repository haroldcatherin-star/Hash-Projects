// Cape (capote) : tissu simulé (Verlet) tenu par les deux mains du torero.
// Face avant magenta, revers jaune, reflet satiné (sheen), ourlet plus sombre.
import * as THREE from 'three';

const STEP = 1 / 120;

export class Cape {
  constructor(scene, { cols = 26, rows = 15, width = 2.0, height = 1.02 } = {}) {
    this.cols = cols; this.rows = rows;
    this.dx = width / (cols - 1); this.dy = height / (rows - 1);
    const n = cols * rows;
    this.pos = new Float32Array(n * 3);
    this.prev = new Float32Array(n * 3);
    this.pinned = new Uint8Array(n);
    this.pinT = new Float32Array(n); // position (0..1) le long de la ligne des mains
    this.acc = 0;
    this.pinWeight = 1;
    this.wind = new THREE.Vector3(0.6, 0, 0.3);
    this.capsules = [];
    this.speed = 0;
    this.hold = 0.17; // les mains tiennent la cape à 17 % de chaque bord

    // contraintes : structure, cisaillement, flexion
    const c = [];
    const id = (x, y) => y * cols + x;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      if (x < cols - 1) c.push(id(x, y), id(x + 1, y), this.dx, 1);
      if (y < rows - 1) c.push(id(x, y), id(x, y + 1), this.dy, 1);
      if (x < cols - 1 && y < rows - 1) {
        const d = Math.hypot(this.dx, this.dy);
        c.push(id(x, y), id(x + 1, y + 1), d, 0.6, id(x + 1, y), id(x, y + 1), d, 0.6);
      }
      if (x < cols - 2) c.push(id(x, y), id(x + 2, y), this.dx * 2, 0.45);
      if (y < rows - 2) c.push(id(x, y), id(x, y + 2), this.dy * 2, 0.45);
    }
    this.cons = new Float32Array(c);
    // l'ourlet du bas est plus lourd : la cape tombe et revient comme un vrai capote
    this.grav = new Float32Array(n);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) this.grav[y * cols + x] = 1 + 0.9 * Math.pow(y / (rows - 1), 3);

    for (let x = 0; x < cols; x++) {
      const t = x / (cols - 1);
      if (t >= this.hold - 1e-4 && t <= 1 - this.hold + 1e-4) {
        this.pinned[x] = 1;
        this.pinT[x] = (t - this.hold) / (1 - 2 * this.hold);
      }
    }

    this.geo = new THREE.PlaneGeometry(width, height, cols - 1, rows - 1);
    this.geo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.72, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color(0xffc0d8),
      side: THREE.DoubleSide, shadowSide: THREE.DoubleSide,
    });
    mat.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 front = vec3(0.62, 0.035, 0.16);
        vec3 back = vec3(0.92, 0.62, 0.05);
        vec3 base = gl_FrontFacing ? front : back;
        vec2 e = min(vUv, 1.0 - vUv);
        float hem = 1.0 - smoothstep(0.0, 0.025, min(e.x * 1.8, e.y));
        float weave = 0.94 + 0.06 * sin(vUv.x * 900.0) * sin(vUv.y * 520.0);
        diffuseColor.rgb = base * weave * (1.0 - hem * 0.35);`);
    };
    // vUv est nécessaire : on force USE_UV
    mat.defines = Object.assign(mat.defines || {}, { USE_UV: '' });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.normals = this.geo.attributes.normal.array;
    this._a = new THREE.Vector3(); this._b = new THREE.Vector3();
  }

  // place toute la cape d'un coup suspendue sous les mains
  reset(hL, hR) {
    const { cols, rows } = this;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 3;
      const t = (x / (cols - 1) - this.hold) / (1 - 2 * this.hold);
      this.pos[i] = hR.x + (hL.x - hR.x) * t;
      this.pos[i + 1] = Math.max(0.03, hR.y + (hL.y - hR.y) * t - y * this.dy);
      this.pos[i + 2] = hR.z + (hL.z - hR.z) * t;
    }
    this.prev.set(this.pos);
  }

  update(dt, hL, hR, time) {
    this.hL = hL; this.hR = hR;
    this.acc += Math.min(dt, 0.05);
    let steps = 0;
    while (this.acc >= STEP && steps < 8) { this.step(time); this.acc -= STEP; steps++; }
    if (steps === 8) this.acc = 0;
    // mise à jour du maillage
    this.geo.attributes.position.array.set(this.pos);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
  }

  step(time) {
    const { pos, prev, pinned, cols, rows, cons } = this;
    const n = cols * rows, h2 = STEP * STEP;
    const hL = this.hL, hR = this.hR, w = this.pinWeight;
    const nrm = this.normals;
    // vent : brise + rafales
    const gust = 0.6 + 0.4 * Math.sin(time * 1.7) * Math.sin(time * 0.63 + 1);
    const wx = this.wind.x * gust, wz = this.wind.z * gust;
    let sp = 0;
    for (let k = 0; k < n; k++) {
      const i = k * 3;
      if (pinned[k] && w > 0.999) continue;
      const vx = (pos[i] - prev[i]) * 0.992, vy = (pos[i + 1] - prev[i + 1]) * 0.992, vz = (pos[i + 2] - prev[i + 2]) * 0.992;
      // force aérodynamique : l'air pousse selon la normale
      const nx = nrm[i], ny = nrm[i + 1], nz = nrm[i + 2];
      const rx = wx - vx / STEP, ry = -vy / STEP, rz = wz - vz / STEP;
      const f = (nx * rx + ny * ry + nz * rz) * 1.25;
      prev[i] = pos[i]; prev[i + 1] = pos[i + 1]; prev[i + 2] = pos[i + 2];
      pos[i] += vx + nx * f * h2;
      pos[i + 1] += vy + (ny * f - 9.8 * this.grav[k]) * h2;
      pos[i + 2] += vz + nz * f * h2;
      sp += vx * vx + vy * vy + vz * vz;
    }
    this.speed = Math.sqrt(sp / n) / STEP;
    // points tenus par les mains
    for (let x = 0; x < cols; x++) {
      if (!pinned[x]) continue;
      const i = x * 3, t = this.pinT[x];
      const tx = hR.x + (hL.x - hR.x) * t, ty = hR.y + (hL.y - hR.y) * t, tz = hR.z + (hL.z - hR.z) * t;
      if (w > 0.999) {
        prev[i] = pos[i]; prev[i + 1] = pos[i + 1]; prev[i + 2] = pos[i + 2];
        pos[i] = tx; pos[i + 1] = ty; pos[i + 2] = tz;
      } else if (w > 0) {
        pos[i] += (tx - pos[i]) * w; pos[i + 1] += (ty - pos[i + 1]) * w; pos[i + 2] += (tz - pos[i + 2]) * w;
      }
    }
    const fixed = w > 0.999;
    // contraintes
    for (let it = 0; it < 9; it++) {
      for (let c = 0; c < cons.length; c += 4) {
        const a = cons[c], b = cons[c + 1], rest = cons[c + 2], st = cons[c + 3];
        const ia = a * 3, ib = b * 3;
        const dx = pos[ib] - pos[ia], dy = pos[ib + 1] - pos[ia + 1], dz = pos[ib + 2] - pos[ia + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        if (st < 0.5 && d < rest * 0.92) continue; // la flexion limite surtout l'étirement
        const diff = ((d - rest) / d) * st;
        const pa = fixed && pinned[a], pb = fixed && pinned[b];
        if (pa && pb) continue;
        const ka = pa ? 0 : pb ? 1 : 0.5, kb = pb ? 0 : pa ? 1 : 0.5;
        pos[ia] += dx * diff * ka; pos[ia + 1] += dy * diff * ka; pos[ia + 2] += dz * diff * ka;
        pos[ib] -= dx * diff * kb; pos[ib + 1] -= dy * diff * kb; pos[ib + 2] -= dz * diff * kb;
      }
    }
    // collisions : sol + capsules (torero, taureau)
    const caps = this.capsules;
    for (let k = 0; k < n; k++) {
      const i = k * 3;
      if (fixed && pinned[k]) continue;
      if (pos[i + 1] < 0.025) { pos[i + 1] = 0.025; prev[i] += (pos[i] - prev[i]) * 0.3; prev[i + 2] += (pos[i + 2] - prev[i + 2]) * 0.3; }
      for (let j = 0; j < caps.length; j++) {
        const cp = caps[j];
        const ax = cp.a.x, ay = cp.a.y, az = cp.a.z;
        const bx = cp.b.x - ax, by = cp.b.y - ay, bz = cp.b.z - az;
        const px = pos[i] - ax, py = pos[i + 1] - ay, pz = pos[i + 2] - az;
        let t = (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const qx = px - bx * t, qy = py - by * t, qz = pz - bz * t;
        const d2 = qx * qx + qy * qy + qz * qz, r = cp.r;
        if (d2 < r * r) {
          const d = Math.sqrt(d2) || 1e-6, push = (r - d) / d;
          pos[i] += qx * push; pos[i + 1] += qy * push; pos[i + 2] += qz * push;
        }
      }
    }
  }

  // centre de la cape (pour que le taureau suive le leurre)
  center(out) {
    const { pos, cols, rows } = this;
    const k = (Math.floor(rows * 0.6) * cols + Math.floor(cols / 2)) * 3;
    return out.set(pos[k], pos[k + 1], pos[k + 2]);
  }
}
