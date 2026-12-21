// Cape (capote) : tissu simulé (Verlet) tenu par les deux mains du torero.
// Coupe évasée comme un vrai capote (portion d'anneau : plus large en bas → plis naturels),
// col plus rigide, ourlet lourd, auto-collision (le tissu ne se traverse plus).
// Face avant magenta, revers jaune, reflet satiné (sheen).
import * as THREE from 'three';

const STEP = 1 / 120;

export class Cape {
  constructor(scene, { cols = 36, rows = 20, top = 1.5, bottom = 2.45, height = 0.98 } = {}) {
    this.cols = cols; this.rows = rows;
    const n = cols * rows;
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.prev = new Float32Array(n * 3);
    this.pinned = new Uint8Array(n);
    this.acc = 0;
    this.pinWeight = 1;
    this.wind = new THREE.Vector3(0.6, 0, 0.3);
    this.capsules = [];
    this.speed = 0;

    // ---- patron : portion d'anneau (rayon intérieur = col, extérieur = ourlet)
    const theta = (bottom - top) / height, r0 = top / theta;
    this.lay = new Float32Array(n * 2);
    this.col = new Uint8Array(n); this.row = new Uint8Array(n);
    const id = (x, y) => y * cols + x;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const k = id(x, y), r = r0 + height * y / (rows - 1), a = (x / (cols - 1) - 0.5) * theta;
      this.lay[k * 2] = r * Math.sin(a);
      this.lay[k * 2 + 1] = -(r * Math.cos(a) - r0 * Math.cos(theta / 2)); // vers le bas
      this.col[k] = x; this.row[k] = y;
    }
    this.dxTop = top / (cols - 1);
    this.thick = 0.87 * bottom / (cols - 1); // épaisseur pour l'auto-collision (≈ maille du bas)
    const rest = (a, b) => Math.hypot(this.lay[a * 2] - this.lay[b * 2], this.lay[a * 2 + 1] - this.lay[b * 2 + 1]);

    // contraintes : [a, b, longueur, raideur, compression tolérée (0..1)]
    const c = [];
    const add = (a, b, st, comp) => c.push(a, b, rest(a, b), st, comp);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const collar = y <= 1; // col : bande un peu plus rigide
      if (x < cols - 1) add(id(x, y), id(x + 1, y), 1, 0);
      if (y < rows - 1) add(id(x, y), id(x, y + 1), 1, 0);
      if (x < cols - 1 && y < rows - 1) { add(id(x, y), id(x + 1, y + 1), 0.6, 0); add(id(x + 1, y), id(x, y + 1), 0.6, 0); }
      if (x < cols - 2) add(id(x, y), id(x + 2, y), collar ? 0.5 : 0.2, collar ? 0.3 : 0.6);
      if (y < rows - 2) add(id(x, y), id(x, y + 2), collar ? 0.5 : 0.2, collar ? 0.3 : 0.6);
    }
    this.cons = new Float32Array(c);
    // l'ourlet du bas est plus lourd : la cape tombe et revient comme un vrai capote
    this.grav = new Float32Array(n);
    for (let k = 0; k < n; k++) this.grav[k] = 1 + 0.9 * Math.pow(this.row[k] / (rows - 1), 3);

    // prises des mains (colonnes du bord du haut), ajustées à l'écart des mains
    this.hold = 0.18;
    this.gripA = -1; this.gripB = -1;

    // ---- auto-collision : table de hachage spatiale
    this.hSize = 4096;
    this.head = new Int32Array(this.hSize);
    this.next = new Int32Array(n);

    this.geo = new THREE.PlaneGeometry(1, 1, cols - 1, rows - 1);
    this.geo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.72, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color(0xffc0d8),
      side: THREE.DoubleSide, shadowSide: THREE.DoubleSide,
    });
    // couleurs de la face (vers le taureau) et du revers, réglables depuis le vestiaire
    this.uFront = { value: new THREE.Color().setRGB(0.62, 0.035, 0.16) };
    this.uBack = { value: new THREE.Color().setRGB(0.92, 0.62, 0.05) };
    mat.onBeforeCompile = sh => {
      sh.uniforms.uFront = this.uFront; sh.uniforms.uBack = this.uBack;
      sh.fragmentShader = 'uniform vec3 uFront; uniform vec3 uBack;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 front = uFront;
        vec3 back = uBack;
        vec3 base = gl_FrontFacing ? front : back;
        vec2 e = min(vUv, 1.0 - vUv);
        float hem = 1.0 - smoothstep(0.0, 0.022, min(e.x * 1.6, vUv.y));
        float collar = smoothstep(0.92, 0.93, vUv.y);
        float seam = 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.005, abs(vUv.y - 0.925)));
        float weave = 0.94 + 0.06 * sin(vUv.x * 1100.0) * sin(vUv.y * 560.0);
        diffuseColor.rgb = base * weave * seam * (1.0 - hem * 0.35) * (1.0 - collar * 0.1);`);
    };
    // vUv est nécessaire : on force USE_UV
    mat.defines = Object.assign(mat.defines || {}, { USE_UV: '' });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.normals = this.geo.attributes.normal.array;
    this._d = new THREE.Vector3(); this._t = new THREE.Vector3();
  }

  // choisit les colonnes tenues : un peu de mou entre les mains pour un drapé naturel
  setGrips(hL, hR) {
    const d = hL.distanceTo(hR), cols = this.cols, W = this.dxTop * (cols - 1);
    const want = THREE.MathUtils.clamp(0.5 - (d * 1.06) / (2 * W), 0.04, 0.22);
    this.hold += (want - this.hold) * 0.2;
    const a = Math.max(1, Math.round(this.hold * (cols - 1))), b = cols - 1 - a;
    if (a === this.gripA) return;
    this.pinned.fill(0);
    for (const g of [a, b]) for (let o = -1; o <= 1; o++) this.pinned[g + o] = 1;
    this.gripA = a; this.gripB = b;
  }

  // position cible d'une particule tenue (petite prise orientée selon la ligne des mains)
  pinTarget(x, hL, hR, out) {
    const d = this._d.subVectors(hL, hR); const len = d.length() || 1; d.multiplyScalar(1 / len);
    const span = (this.gripB - this.gripA) * this.dxTop;
    // si les mains s'écartent plus que le tissu, les prises glissent (pas d'étirement)
    const half = Math.min(len, span * 0.98) / 2;
    const left = x < this.cols / 2, g = left ? this.gripA : this.gripB;
    const o = (left ? -half : half) + (x - g) * this.dxTop * 0.8;
    // le tissu s'enroule vers l'avant autour de la main (vers le taureau) : pas de « boîte » derrière
    const fw = x === g ? 0 : this.dxTop * 0.55, fx = -d.z, fz = d.x; // avant = ligne des mains × haut
    return out.set((hL.x + hR.x) / 2 + d.x * o + fx * fw, (hL.y + hR.y) / 2 + d.y * o - (x === g ? 0 : 0.012), (hL.z + hR.z) / 2 + d.z * o + fz * fw);
  }

  setColors(front, back) { this.uFront.value.setRGB(...front); this.uBack.value.setRGB(...back); }

  // place toute la cape d'un coup suspendue sous les mains
  reset(hL, hR) {
    this.hold = 0.18; this.gripA = -1; this.setGrips(hL, hR);
    const d = this._d.subVectors(hL, hR).normalize();
    const mx = (hL.x + hR.x) / 2, my = (hL.y + hR.y) / 2, mz = (hL.z + hR.z) / 2;
    for (let k = 0; k < this.n; k++) {
      const i = k * 3, lx = this.lay[k * 2] * 0.75, ly = this.lay[k * 2 + 1];
      this.pos[i] = mx + d.x * lx;
      this.pos[i + 1] = Math.max(0.03, my + ly);
      this.pos[i + 2] = mz + d.z * lx;
    }
    this.prev.set(this.pos);
  }

  update(dt, hL, hR, time) {
    this.hL = hL; this.hR = hR;
    this.setGrips(hL, hR);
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
    const { pos, prev, pinned, cols, cons, n } = this;
    const h2 = STEP * STEP;
    const hL = this.hL, hR = this.hR, w = this.pinWeight;
    const nrm = this.normals;
    // vent : brise + rafales
    const gust = 0.6 + 0.4 * Math.sin(time * 1.7) * Math.sin(time * 0.63 + 1);
    const wx = this.wind.x * gust, wz = this.wind.z * gust;
    const fixed = w > 0.999;
    let sp = 0;
    for (let k = 0; k < n; k++) {
      const i = k * 3;
      if (pinned[k] && fixed) continue;
      const vx = (pos[i] - prev[i]) * 0.99, vy = (pos[i + 1] - prev[i + 1]) * 0.99, vz = (pos[i + 2] - prev[i + 2]) * 0.99;
      // force aérodynamique : l'air pousse selon la normale
      const nx = nrm[i], ny = nrm[i + 1], nz = nrm[i + 2];
      const rx = wx - vx / STEP, ry = -vy / STEP, rz = wz - vz / STEP;
      const f = (nx * rx + ny * ry + nz * rz) * 1.15;
      prev[i] = pos[i]; prev[i + 1] = pos[i + 1]; prev[i + 2] = pos[i + 2];
      pos[i] += vx + nx * f * h2;
      pos[i + 1] += vy + (ny * f - 9.8 * this.grav[k]) * h2;
      pos[i + 2] += vz + nz * f * h2;
      sp += vx * vx + vy * vy + vz * vz;
    }
    this.speed = Math.sqrt(sp / n) / STEP;
    // points tenus par les mains
    const T = this._t;
    for (let x = 0; x < cols; x++) {
      if (!pinned[x]) continue;
      const i = x * 3;
      this.pinTarget(x, hL, hR, T);
      if (fixed) {
        prev[i] = pos[i]; prev[i + 1] = pos[i + 1]; prev[i + 2] = pos[i + 2];
        pos[i] = T.x; pos[i + 1] = T.y; pos[i + 2] = T.z;
      } else if (w > 0) {
        pos[i] += (T.x - pos[i]) * w; pos[i + 1] += (T.y - pos[i + 1]) * w; pos[i + 2] += (T.z - pos[i + 2]) * w;
      }
    }
    // contraintes (+ auto-collision au milieu et à la fin)
    for (let it = 0; it < 8; it++) {
      for (let c = 0; c < cons.length; c += 5) {
        const a = cons[c], b = cons[c + 1], rest = cons[c + 2], st = cons[c + 3], comp = cons[c + 4];
        const ia = a * 3, ib = b * 3;
        const dx = pos[ib] - pos[ia], dy = pos[ib + 1] - pos[ia + 1], dz = pos[ib + 2] - pos[ia + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        if (d < rest * comp) continue; // la flexion laisse le tissu se plier, mais garde du corps
        const diff = ((d - rest) / d) * st;
        const pa = fixed && pinned[a], pb = fixed && pinned[b];
        if (pa && pb) continue;
        const ka = pa ? 0 : pb ? 1 : 0.5, kb = pb ? 0 : pa ? 1 : 0.5;
        pos[ia] += dx * diff * ka; pos[ia + 1] += dy * diff * ka; pos[ia + 2] += dz * diff * ka;
        pos[ib] -= dx * diff * kb; pos[ib + 1] -= dy * diff * kb; pos[ib + 2] -= dz * diff * kb;
      }
      if (it & 1) this.selfCollide(fixed);
    }
    // tour sur soi-même (chicuelina) : le tissu près du corps tourne avec lui, il s'enroule au lieu d'être traversé
    const spn = this.spin;
    if (spn && spn.w) {
      for (let k = 0; k < n; k++) {
        if (fixed && pinned[k]) continue;
        const i = k * 3, x = pos[i] - spn.x, z = pos[i + 2] - spn.z, r = Math.hypot(x, z);
        if (r > 0.75 || pos[i + 1] > 1.8) continue;
        const a = spn.w * STEP * Math.min(1, (0.75 - r) / 0.3), c = Math.cos(a), sn = Math.sin(a);
        pos[i] = spn.x + x * c + z * sn; pos[i + 2] = spn.z - x * sn + z * c;
        const px = prev[i] - spn.x, pz = prev[i + 2] - spn.z;
        prev[i] = spn.x + px * c + pz * sn; prev[i + 2] = spn.z - px * sn + pz * c;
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
        const d2 = qx * qx + qy * qy + qz * qz, r = cp.r + 0.02;
        if (d2 < r * r) {
          const d = Math.sqrt(d2) || 1e-6, push = (r - d) / d;
          pos[i] += qx * push; pos[i + 1] += qy * push; pos[i + 2] += qz * push;
          // frottement : le tissu glisse sur le corps sans rebondir
          prev[i] += (pos[i] - prev[i]) * 0.25; prev[i + 1] += (pos[i + 1] - prev[i + 1]) * 0.25; prev[i + 2] += (pos[i + 2] - prev[i + 2]) * 0.25;
        }
      }
    }
  }

  // auto-collision : deux morceaux de tissu non voisins ne peuvent pas se traverser
  selfCollide(fixed) {
    const { pos, prev, pinned, n, head, next, col, row } = this;
    const h = this.thick, inv = 1 / h, mask = this.hSize - 1;
    const hash = (x, y, z) => (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & mask;
    head.fill(-1);
    for (let k = 0; k < n; k++) {
      const i = k * 3;
      const c = hash(Math.floor(pos[i] * inv), Math.floor(pos[i + 1] * inv), Math.floor(pos[i + 2] * inv));
      next[k] = head[c]; head[c] = k;
    }
    const hh = h * h, near2 = (h * 1.45) ** 2, lay = this.lay;
    for (let k = 0; k < n; k++) {
      const i = k * 3;
      const cx = Math.floor(pos[i] * inv), cy = Math.floor(pos[i + 1] * inv), cz = Math.floor(pos[i + 2] * inv);
      const kc = col[k], kr = row[k];
      for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) {
        for (let j = head[hash(cx + ox, cy + oy, cz + oz)]; j !== -1; j = next[j]) {
          if (j <= k) continue;
          // voisins directs dans le tissu : déjà gérés par les contraintes
          if (Math.abs(col[j] - kc) <= 1 && Math.abs(row[j] - kr) <= 1) {
            const lx = lay[j * 2] - lay[k * 2], ly = lay[j * 2 + 1] - lay[k * 2 + 1];
            if (lx * lx + ly * ly < near2) continue;
          }
          const ij = j * 3;
          const dx = pos[ij] - pos[i], dy = pos[ij + 1] - pos[i + 1], dz = pos[ij + 2] - pos[i + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 >= hh || d2 < 1e-12) continue;
          const pa = fixed && pinned[k], pb = fixed && pinned[j];
          if (pa && pb) continue;
          const d = Math.sqrt(d2);
          // tissu tombé à plat sur le sable : on empile les couches au lieu de les écarter de côté
          if (pos[i + 1] < 0.05 && pos[ij + 1] < 0.05) {
            const up = pos[ij + 1] >= pos[i + 1] ? (pb ? i : ij) : (pa ? ij : i);
            pos[up + 1] += (h - d) * 0.5;
            continue;
          }
          const s = (h - d) / d;
          const ka = pa ? 0 : pb ? 1 : 0.5, kb = pb ? 0 : pa ? 1 : 0.5;
          pos[i] -= dx * s * ka; pos[i + 1] -= dy * s * ka; pos[i + 2] -= dz * s * ka;
          pos[ij] += dx * s * kb; pos[ij + 1] += dy * s * kb; pos[ij + 2] += dz * s * kb;
          // frottement tissu contre tissu
          const fa = 0.15 * ka, fb = 0.15 * kb;
          prev[i] += (pos[i] - prev[i]) * fa; prev[i + 1] += (pos[i + 1] - prev[i + 1]) * fa; prev[i + 2] += (pos[i + 2] - prev[i + 2]) * fa;
          prev[ij] += (pos[ij] - prev[ij]) * fb; prev[ij + 1] += (pos[ij + 1] - prev[ij + 1]) * fb; prev[ij + 2] += (pos[ij + 2] - prev[ij + 2]) * fb;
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
