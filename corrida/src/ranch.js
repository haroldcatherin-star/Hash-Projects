// Élevage (ganadería) : ton troupeau, le fer et la devise, les croisements (les mutations se transmettent),
// la tienta (on teste la bravoure), la vente aux arènes, et le pâturage en 3D (dehesa).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Bull } from './bull.js';
import { MUTS } from './mutations.js';
import { CORRIDAS, TEMPERS, NAMES, rng, pickMut, addMut } from './career.js';

export const PAST = new THREE.Vector3(0, 0, -300); // le pâturage est loin derrière l'arène
export const HERD_MAX = 12;
export const BREED_COST = 80;
export const DIVISA = [0xb3121f, 0x1d5a2e, 0xf2b705, 0x0e4c92, 0xf6f1e7, 0x16120f, 0x7a3e8e, 0xe36d4a];
export const SHAPES = { cercle: 'Cercle', losange: 'Losange', croix: 'Croix', couronne: 'Couronne', fleche: 'Flèche' };
const COWNAMES = ['Paloma', 'Golondrina', 'Bonita', 'Morena', 'Estrella', 'Lunera', 'Alegría', 'Carmela', 'Rosario', 'Brava', 'Serrana', 'Gitana', 'Ventura', 'Perla'];
const hex = c => '#' + c.toString(16).padStart(6, '0');

// ---------- données
export function ensureRanch(save) {
  if (save.ranch) return save.ranch;
  const r = rng(Date.now() & 0xffff);
  const mk = (sex, temper, pot) => newAnimal(save, { sex, temper, pot, adult: true, origin: 'fondation', r });
  const rc = save.ranch = { name: `Ganadería ${save.apodo || 'del Monte'}`, letter: (save.apodo || 'M').replace(/^El |^La /, '')[0].toUpperCase(), shape: 'cercle', divisa: [0, 4], herd: [], nextId: 1, prestige: 0, sold: [], bought: [], adopted: [], seed: Math.floor(r() * 1e6) };
  rc.herd.push(mk('m', 'noble', 0.5), mk('f', 'noble', 0.45), mk('f', 'vif', 0.5), mk('f', 'mefiant', 0.4));
  rc.herd[0].stud = true; rc.herd[0].bravura = 0.5; rc.herd[0].tested = true;
  return rc;
}
function newAnimal(save, { sex, temper, pot, adult, origin, muts = [], coat, r = Math.random, sire = null, dam = null, name }) {
  const rc = save.ranch;
  const id = rc ? rc.nextId++ : Math.floor(r() * 1e9);
  return {
    id, sex, temper, muts, coat: coat ?? Math.floor(r() * 4),
    name: name || (sex === 'f' ? COWNAMES : NAMES)[Math.floor(r() * (sex === 'f' ? COWNAMES : NAMES).length)],
    pot: Math.max(0.05, Math.min(0.98, pot)), bravura: null, tested: false, stud: false,
    adult, bornAt: save.corridas || 0, origin, sire, dam,
    kg: sex === 'f' ? 380 + Math.floor(r() * 60) : 470 + Math.floor(r() * 90),
  };
}
// à ouvrir l'élevage : les veaux grandissent, les taureaux graciés rejoignent le troupeau comme étalons
export function tickRanch(save) {
  const rc = ensureRanch(save);
  for (const a of rc.herd) if (!a.adult && (save.corridas || 0) > a.bornAt) a.adult = true;
  for (const b of save.indultos || []) {
    const key = b.name + '|' + b.ranch;
    if (rc.adopted.includes(key)) continue;
    rc.adopted.push(key);
    if (rc.herd.length >= HERD_MAX) continue;
    const a = newAnimal(save, { sex: 'm', temper: b.temper, pot: 0.9, adult: true, origin: `gracié à l’arène`, muts: (b.muts || []).filter(k => MUTS[k]?.w), coat: b.coat, name: b.name });
    a.bravura = 0.9; a.tested = true; a.stud = true; a.kg = b.kg;
    rc.herd.push(a);
  }
  return rc;
}
export const stars = v => v == null ? '?' : '★'.repeat(Math.max(1, Math.round(v * 5))) + '☆'.repeat(5 - Math.max(1, Math.round(v * 5)));
export const role = a => !a.adult ? (a.sex === 'f' ? 'Velle' : 'Veau') : a.sex === 'f' ? 'Vache' : a.stud ? 'Étalon' : 'Toro';

// croisement : le caractère vient d'un parent, chaque mutation d'un parent a une chance sur deux de passer,
// et parfois une nouvelle apparaît
export function breed(save, sire, dam) {
  const rc = save.ranch, r = Math.random;
  if (rc.herd.length >= HERD_MAX || save.money < BREED_COST) return null;
  if (dam.bredAt === save.corridas) return null;
  save.money -= BREED_COST;
  dam.bredAt = save.corridas;
  const order = Object.keys(TEMPERS);
  let temper = r() < 0.5 ? sire.temper : dam.temper;
  if (r() < 0.12) temper = order[Math.max(0, Math.min(order.length - 1, order.indexOf(temper) + (r() < 0.6 ? 1 : -1)))];
  let muts = [];
  for (const k of [...sire.muts, ...dam.muts]) if (MUTS[k]?.w && !muts.includes(k) && r() < 0.5) muts = addMut(muts, k);
  const fresh = r() < 0.15 ? pickMut(r, muts) : null;
  if (fresh) muts = addMut(muts, fresh);
  const pot = ((sire.bravura ?? sire.pot) + (dam.bravura ?? dam.pot)) / 2 + (r() - 0.45) * 0.25;
  const calf = newAnimal(save, { sex: r() < 0.5 ? 'm' : 'f', temper, pot, adult: false, origin: `${sire.name} × ${dam.name}`, muts, coat: r() < 0.5 ? sire.coat : dam.coat, sire: sire.id, dam: dam.id });
  calf.fresh = fresh;
  rc.herd.push(calf);
  return calf;
}
// marché : trois bêtes à vendre, renouvelées après chaque corrida
export function market(save) {
  const rc = save.ranch, r = rng((save.corridas || 0) * 977 + rc.seed);
  const out = [];
  for (let i = 0; i < 3; i++) {
    const sex = r() < 0.55 ? 'f' : 'm';
    const temper = ['noble', 'vif', 'mefiant', 'tetu', 'brave'][Math.floor(r() * (2 + Math.min(3, save.unlocked || 1)))];
    const muts = []; if (r() < 0.35) { const m = pickMut(r, muts); if (m) muts.push(m); }
    const pot = 0.3 + r() * 0.55;
    const key = `${save.corridas || 0}-${i}`;
    const price = Math.round((sex === 'f' ? 220 : 300) + pot * 500 + muts.length * 150 + (temper === 'brave' ? 200 : 0));
    out.push({ key, price, sold: rc.bought.includes(key), a: { sex, temper, muts, pot, name: (sex === 'f' ? COWNAMES : NAMES)[Math.floor(r() * 14)], coat: Math.floor(r() * 4) } });
  }
  return out;
}
export function buy(save, offer) {
  const rc = save.ranch;
  if (offer.sold || save.money < offer.price || rc.herd.length >= HERD_MAX) return null;
  save.money -= offer.price; rc.bought.push(offer.key);
  const a = newAnimal(save, { ...offer.a, adult: true, origin: 'acheté au marché' });
  rc.herd.push(a);
  return a;
}
// prix d'un toro vendu à une arène (plus elle est prestigieuse, plus elle paie)
export function salePrice(a, ci, prestige = 0) {
  const c = CORRIDAS[ci];
  return Math.round((180 + (a.bravura ?? a.pot) * 520 + a.muts.length * 140) * (0.8 + c.tier * 0.3) * (1 + Math.min(0.5, prestige * 0.05)));
}
export function sell(save, a, ci) {
  const rc = save.ranch, price = salePrice(a, ci, rc.prestige);
  rc.herd = rc.herd.filter(x => x !== a);
  rc.sold.push({ ci, cid: CORRIDAS[ci].id, info: { temper: a.temper, name: a.name, ranch: rc.name, kg: a.kg, coat: a.coat, muts: a.muts.slice(), mine: true, divisa: rc.divisa.slice() } });
  save.money += price;
  return price;
}
// le taureau vendu apparaît dans la corrida achetée (en premier)
export function injectSold(save, ci, bulls) {
  const rc = save.ranch; if (!rc) return bulls;
  const s = rc.sold.find(x => x.cid === CORRIDAS[ci].id);
  if (s) bulls[0] = { ...s.info };
  return bulls;
}
// après le combat d'un de tes taureaux : prestige, prime, et retour s'il est gracié
export function soldOutcome(save, info, j) {
  const rc = save.ranch; if (!rc || !info.mine) return null;
  const i = rc.sold.findIndex(x => x.info.name === info.name && x.info.ranch === info.ranch);
  if (i >= 0) rc.sold.splice(i, 1);
  let prime = 0, msg = '';
  if (j.orange) { rc.prestige += 3; prime = 800; msg = 'Gracié : il revient à ton élevage comme étalon'; }
  else if (j.blue) { rc.prestige += 1; prime = 300; msg = 'Mouchoir bleu : prime de l’éleveur'; }
  else if (j.note >= 7) { prime = 100; msg = 'Bon taureau'; }
  save.money += prime;
  return { prime, msg };
}
// tienta : la bravoure se révèle (surtout le potentiel caché, un peu la façon dont il a chargé)
export function tientaResult(a, perf) {
  a.bravura = Math.max(0.05, Math.min(0.99, a.pot * 0.75 + perf * 0.25));
  a.tested = true;
  return a.bravura;
}

// ---------- fer (hierro) en SVG
export function hierroSVG(rc, size = 56, color = '#f4e3c0') {
  const L = (rc.letter || 'M').slice(0, 2).replace(/[<>&"]/g, '');
  const sh = {
    cercle: '<circle cx="32" cy="32" r="26" fill="none" stroke-width="4"/>',
    losange: '<path d="M32 4 60 32 32 60 4 32z" fill="none" stroke-width="4"/>',
    croix: '<path d="M32 2v12M26 8h12" stroke-width="4"/>',
    couronne: '<path d="M18 16 22 4l6 8 4-9 4 9 6-8 4 12z" fill="none" stroke-width="3"/>',
    fleche: '<path d="M10 54h44M46 48l8 6-8 6" fill="none" stroke-width="4"/>',
  }[rc.shape] || '';
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${sh}<text x="32" y="${rc.shape === 'croix' || rc.shape === 'couronne' ? 46 : 42}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${L.length > 1 ? 24 : 30}" fill="${color}" stroke="none">${L}</text></svg>`;
}
export const divisaCSS = d => `linear-gradient(90deg,${hex(DIVISA[d[0]])} 50%,${hex(DIVISA[d[1]])} 50%)`;
export const divisaColors = d => [DIVISA[d[0]], DIVISA[d[1]]];

// ---------- pâturage 3D
export function buildPasture(scene) {
  const g = new THREE.Group(); g.position.copy(PAST); g.visible = false; scene.add(g);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, ...o });
  // prairie (couleur variée) et collines
  const ground = new THREE.CircleGeometry(160, 64, 0, Math.PI * 2);
  const gp = ground.attributes.position, col = [];
  const cA = new THREE.Color(0x8d9248), cB = new THREE.Color(0xa59a55), cC = new THREE.Color(0x6f7d3a), cc = new THREE.Color();
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), y = gp.getY(i), n = Math.sin(x * 0.11) * Math.cos(y * 0.13) + Math.sin(x * 0.031 + y * 0.047);
    cc.copy(cA).lerp(n > 0 ? cB : cC, Math.min(1, Math.abs(n) * 0.6)); col.push(cc.r, cc.g, cc.b);
  }
  ground.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const gm = new THREE.Mesh(ground, M(0xffffff, { vertexColors: true }));
  gm.rotation.x = -Math.PI / 2; gm.receiveShadow = true; g.add(gm);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.15 - i * 0.12 * Math.PI, d = 110 + (i % 3) * 25;
    const h = new THREE.Mesh(new THREE.SphereGeometry(40 + (i % 4) * 12, 16, 8), M(i % 2 ? 0x7c7b40 : 0x8a7f4a));
    h.scale.y = 0.22; h.position.set(Math.cos(a) * d, -4, Math.sin(a) * d); g.add(h);
  }
  // encinas (chênes verts) : tronc + houppier aplati
  const trunk = new THREE.CylinderGeometry(0.28, 0.42, 2.6, 7); trunk.translate(0, 1.3, 0);
  const crowns = [];
  for (const [x, y, z, s] of [[0, 3.3, 0, 2.4], [1.5, 3.0, 0.4, 1.7], [-1.4, 3.1, -0.5, 1.8], [0.3, 3.8, -1.2, 1.6], [-0.4, 3.6, 1.3, 1.5]]) {
    const c = new THREE.IcosahedronGeometry(s, 1); c.scale(1, 0.62, 1); c.translate(x, y, z); crowns.push(c);
  }
  const crownG = mergeGeometries(crowns);
  const NT = 34, tI = new THREE.InstancedMesh(trunk, M(0x4a3426), NT), cI = new THREE.InstancedMesh(crownG, M(0x34502a, { flatShading: true }), NT);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const rr = rng(4242);
  for (let i = 0; i < NT; i++) {
    let x, z; do { x = (rr() - 0.5) * 220; z = (rr() - 0.5) * 220 - 40; } while (Math.hypot(x, z + 4) < 36 || (Math.abs(x) < 12 && z > 10));
    const s = 0.8 + rr() * 0.6;
    m4.compose(p.set(x, 0, z), q.setFromAxisAngle(up, rr() * 6.28), sc.set(s, s * (0.9 + rr() * 0.2), s));
    tI.setMatrixAt(i, m4); cI.setMatrixAt(i, m4);
  }
  tI.castShadow = cI.castShadow = true; cI.receiveShadow = true; g.add(tI, cI);
  // clôture en bois autour de l'enclos
  const RF = 31, NP = 64;
  const post = new THREE.CylinderGeometry(0.08, 0.1, 1.4, 5); post.translate(0, 0.7, 0);
  const pI = new THREE.InstancedMesh(post, M(0x6b4a32), NP);
  for (let i = 0; i < NP; i++) { const a = i / NP * Math.PI * 2; pI.setMatrixAt(i, m4.compose(p.set(Math.cos(a) * RF, 0, Math.sin(a) * RF), q.identity(), sc.set(1, 1, 1))); }
  pI.castShadow = true; g.add(pI);
  for (const y of [0.55, 1.1]) {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(RF, 0.045, 4, 128), M(0x7a5638));
    rail.rotation.x = Math.PI / 2; rail.position.y = y; rail.castShadow = true; g.add(rail);
  }
  // cortijo (ferme blanche, toit de tuiles)
  const farm = new THREE.Group(); farm.position.set(-26, 0, -40); farm.rotation.y = 0.5; g.add(farm);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(14, 4.2, 7), M(0xf2ebdc)); wall.position.y = 2.1; wall.castShadow = wall.receiveShadow = true; farm.add(wall);
  const roofG = new THREE.CylinderGeometry(0.01, 5, 2, 4, 1); roofG.rotateY(Math.PI / 4); roofG.scale(1.45, 1, 0.78); roofG.translate(0, 5.2, 0);
  const roof = new THREE.Mesh(roofG, M(0x9b4a2c, { flatShading: true })); roof.castShadow = true; farm.add(roof);
  for (const x of [-4.5, -1.5, 1.5, 4.5]) { const w = new THREE.Mesh(new THREE.BoxGeometry(1, 1.2, 0.1), M(0x2a1d16)); w.position.set(x, 2.6, 3.52); farm.add(w); }
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 0.1), M(0x5a2f1c)); door.position.set(0, 1.2, 3.53); farm.add(door);
  // abreuvoir
  const trough = new THREE.Mesh(new THREE.BoxGeometry(4, 0.6, 1), M(0x9c9a92)); trough.position.set(14, 0.3, -12); trough.castShadow = true; g.add(trough);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.75), M(0x4d6e7d, { roughness: 0.2, metalness: 0.1 })); water.rotation.x = -Math.PI / 2; water.position.set(14, 0.55, -12); g.add(water);
  // touffes d'herbe
  const tuft = new THREE.ConeGeometry(0.16, 0.45, 4); tuft.translate(0, 0.22, 0);
  const NG = 500, gI = new THREE.InstancedMesh(tuft, M(0x6c7a34), NG);
  for (let i = 0; i < NG; i++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * 60; gI.setMatrixAt(i, m4.compose(p.set(Math.cos(a) * d, 0, Math.sin(a) * d), q.identity(), sc.setScalar(0.6 + rr() * 0.9))); }
  g.add(gI);
  // panneau à l'entrée : nom de l'élevage et fer
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  const sign = new THREE.Group(); sign.position.set(0, 0, 30); g.add(sign);
  board.position.y = 2.6; board.castShadow = true; sign.add(board);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), M(0x5a3a26)); back.rotation.y = Math.PI; back.position.y = 2.6; sign.add(back);
  for (const x of [-1.9, 1.9]) { const ps = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.6, 6), M(0x5a3a26)); ps.position.set(x, 1.8, -0.05); ps.castShadow = true; sign.add(ps); }
  sign.rotation.y = Math.PI; // face à la caméra (qui regarde depuis l'entrée)

  return {
    group: g, herd: [], center: PAST,
    // panneau : nom + fer + devise
    paint(rc) {
      const c = cv.getContext('2d');
      c.fillStyle = '#6b4128'; c.fillRect(0, 0, 512, 256);
      c.strokeStyle = '#3d2416'; c.lineWidth = 10; c.strokeRect(5, 5, 502, 246);
      const [a, b] = divisaColors(rc.divisa);
      c.fillStyle = hex(a); c.fillRect(20, 20, 236, 18); c.fillStyle = hex(b); c.fillRect(256, 20, 236, 18);
      c.fillStyle = '#f4e3c0'; c.textAlign = 'center'; c.font = '700 40px Georgia, serif';
      const words = rc.name.split(' '), l1 = [], l2 = [];
      for (const w of words) (c.measureText([...l1, w].join(' ')).width < 330 ? l1 : l2).push(w);
      c.fillText(l1.join(' '), 300, 110); if (l2.length) c.fillText(l2.join(' '), 300, 160);
      tex.needsUpdate = true;
      const img = new Image();
      img.onload = () => { c.drawImage(img, 30, 70, 120, 120); tex.needsUpdate = true; };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(hierroSVG(rc, 120).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
    },
    // les bêtes du troupeau broutent (modèles du taureau, plus petits pour les vaches et les veaux)
    // make() : promesse d'un modèle neuf du taureau (un par bête)
    async setHerd(list, make) {
      const job = this.job = (this.job || 0) + 1;
      while (this.herd.length < Math.min(list.length, HERD_MAX)) {
        const gl = await make();
        if (job !== this.job) return; // une autre mise à jour a pris le relais
        // construit au centre de la scène (les cornes y sont mesurées), puis rangé dans le pâturage
        const b = new Bull(gl, g.parent);
        g.add(b.root);
        b.root.visible = true; b.state = 'graze';
        this.herd.push({ b, t: rr() * 3, mode: 'graze', tgt: new THREE.Vector3(), id: null });
      }
      this.herd.forEach((h, i) => {
        const a = list[i];
        h.b.root.visible = !!a;
        if (!a) { h.id = null; return; }
        if (h.id !== a.id) {
          h.id = a.id;
          h.b.setMutations(a.muts || []); h.b.setCoat(a.coat);
          const k = !a.adult ? 0.62 : a.sex === 'f' ? 0.84 : 1;
          h.b.root.scale.multiplyScalar(k);
          const ang = (i / Math.max(1, list.length)) * Math.PI * 2 + 0.4, d = 8 + (i % 3) * 6;
          h.b.pos.set(Math.cos(ang) * d, 0, Math.sin(ang) * d); h.b.yaw = rr() * 6.28;
          h.mode = 'graze'; h.t = 1 + rr() * 4;
        }
      });
    },
    animal(id) { return this.herd.find(h => h.id === id && h.b.root.visible)?.b; },
    update(dt) {
      if (!g.visible) return;
      for (const h of this.herd) {
        const b = h.b; if (!b.root.visible) continue;
        h.t -= dt;
        if (h.t <= 0) {
          if (h.mode === 'walk' || Math.random() < 0.45) { h.mode = Math.random() < 0.7 ? 'graze' : 'idle'; h.t = 3 + Math.random() * 6; }
          else { h.mode = 'walk'; h.t = 6; const a = Math.random() * 6.28, d = Math.random() * 25; h.tgt.set(Math.cos(a) * d, 0, Math.sin(a) * d); }
        }
        let sp = 0;
        if (h.mode === 'walk') {
          const dx = h.tgt.x - b.pos.x, dz = h.tgt.z - b.pos.z, d = Math.hypot(dx, dz);
          if (d < 0.8) { h.mode = 'graze'; h.t = 4; }
          else {
            const want = Math.atan2(dx, dz), dd = Math.atan2(Math.sin(want - b.yaw), Math.cos(want - b.yaw));
            b.yaw += THREE.MathUtils.clamp(dd, -dt * 0.9, dt * 0.9);
            sp = 0.9 * Math.max(0, Math.cos(dd));
          }
        }
        // ne pas se marcher dessus
        for (const o of this.herd) {
          if (o === h || !o.b.root.visible) continue;
          const dx = b.pos.x - o.b.pos.x, dz = b.pos.z - o.b.pos.z, d = Math.hypot(dx, dz);
          if (d < 2.6 && d > 1e-3) { b.pos.x += dx / d * (2.6 - d) * dt * 2; b.pos.z += dz / d * (2.6 - d) * dt * 2; }
        }
        b.speed = sp;
        b.pos.x += Math.sin(b.yaw) * sp * dt; b.pos.z += Math.cos(b.yaw) * sp * dt;
        b.root.rotation.y = b.yaw;
        const tw = { idle: h.mode === 'idle' ? 1 : 0, low: h.mode === 'graze' ? 1 : 0, walk: h.mode === 'walk' ? 1 : 0, gallop: 0 };
        for (const k in tw) { b.weights[k] += (tw[k] - b.weights[k]) * Math.min(1, dt * 3); b.act[k]?.setEffectiveWeight(b.weights[k]); }
        if (b.act.walk) b.act.walk.timeScale = 0.75;
        b.mixer.update(dt); b.mut.applyBones(); b.mut.update(dt);
      }
    },
  };
}
