// Présidence : la loge du président dans les gradins (avec ses assesseurs et le clarinero),
// les mouchoirs qu'il montre, et le jugement détaillé de chaque taureau.
import * as THREE from 'three';
import { R } from './arena.js';

export const PALCO_ANGLE = Math.PI; // en face du toril
const FRONT = R + 1.6 + 9 * 0.85;     // rang 9 des gradins
const FLOOR = 8.3;

// couleurs des mouchoirs : blanc = oreille (et avis), bleu = honneur au taureau, orange = grâce (indulto)
const PANUELO = { white: 0xf7f5ef, blue: 0x1f5fbf, orange: 0xff8a1e };

export function buildPalco(scene) {
  const g = new THREE.Group();
  g.position.set(Math.cos(PALCO_ANGLE) * FRONT, 0, Math.sin(PALCO_ANGLE) * FRONT);
  g.lookAt(0, 0, 0); // +z local regarde le centre du ruedo
  scene.add(g);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
  const plaster = M(0xf4ead6, { roughness: 0.95 }), red = M(0x8d1420, { roughness: 0.9 }), gold = M(0xd7a531, { metalness: 0.7, roughness: 0.35 });
  const wood = M(0x5a2f1c, { roughness: 0.6 }), dark = M(0x3a0d12);
  const box = (w, h, d, m, x, y, z, parent = g) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  };
  const W = 5.4, D = 4.6;
  // socle, plancher, murs, colonnes, toit
  box(W, FLOOR - 5.4, 0.45, plaster, 0, 5.4 + (FLOOR - 5.4) / 2, -0.22);
  box(W, 0.16, D, wood, 0, FLOOR, -D / 2);
  box(W, 3.6, 0.2, dark, 0, FLOOR + 1.8, -D + 0.1);
  for (const s of [-1, 1]) {
    box(0.22, 3.6, D, plaster, s * (W / 2 - 0.11), FLOOR + 1.8, -D / 2);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 3.0, 12), plaster);
    col.position.set(s * (W / 2 - 0.3), FLOOR + 1.6, -0.25); col.castShadow = true; g.add(col);
    box(0.36, 0.14, 0.36, gold, s * (W / 2 - 0.3), FLOOR + 3.12, -0.25);
  }
  box(W + 0.5, 0.22, D + 0.4, plaster, 0, FLOOR + 3.3, -D / 2 + 0.1);
  box(W + 0.6, 0.1, 0.1, gold, 0, FLOOR + 3.18, 0.32);
  // fronton avec un écusson doré
  box(2.2, 0.75, 0.2, plaster, 0, FLOOR + 3.75, 0.1);
  const crest = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24), gold);
  crest.position.set(0, FLOOR + 3.75, 0.21); g.add(crest);
  // balustrade + tenture de velours rouge brodée d'or (colgadura)
  box(W - 0.3, 0.1, 0.16, wood, 0, FLOOR + 0.98, -0.12);
  for (let i = 0; i < 11; i++) box(0.06, 0.9, 0.06, gold, -W / 2 + 0.3 + i * (W - 0.6) / 10, FLOOR + 0.5, -0.12);
  const drape = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.4, 1.9, 16, 4), M(0x9d0f1f, { roughness: 1, side: THREE.DoubleSide }));
  const dp = drape.geometry.attributes.position;
  for (let i = 0; i < dp.count; i++) dp.setZ(i, Math.sin(dp.getX(i) * 6) * 0.03 * (0.5 - dp.getY(i) / 1.9));
  drape.geometry.computeVertexNormals();
  drape.position.set(0, FLOOR + 1.0 - 0.95, 0.05); drape.castShadow = true; g.add(drape);
  box(W - 0.4, 0.08, 0.03, gold, 0, FLOOR + 0.98, 0.08);
  box(W - 0.4, 0.12, 0.03, gold, 0, FLOOR - 0.88, 0.09);
  const emb = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.32, 24), gold);
  emb.position.set(0, FLOOR + 0.1, 0.1); g.add(emb);

  // le président (au centre), deux assesseurs, le clarinero
  const skin = M(0xc8946e), suit = M(0x1d1f26), shirt = M(0xf2efe8), grey = M(0x9a958c), black = M(0x16120f);
  const people = [];
  const person = (x, body, hair, hat) => {
    const p = new THREE.Group(); p.position.set(x, FLOOR + 0.08, -0.85); g.add(p);
    box(0.5, 0.62, 0.3, body, 0, 0.95, 0, p);
    box(0.14, 0.32, 0.02, shirt, 0, 1.12, 0.16, p);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), skin); head.position.set(0, 1.42, 0); head.scale.set(1, 1.15, 1); p.add(head);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hair); h.position.set(0, 1.45, -0.01); p.add(h);
    if (hat) {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.02, 20), black); brim.position.set(0, 1.56, 0); p.add(brim);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.12, 20), black); crown.position.set(0, 1.63, 0); p.add(crown);
    }
    // bras droit (pivot à l'épaule) : sert à lever le mouchoir
    const arm = new THREE.Group(); arm.position.set(0.3, 1.2, 0); p.add(arm);
    box(0.13, 0.5, 0.13, body, 0, -0.22, 0.05, arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), skin); hand.position.set(0, -0.5, 0.06); arm.add(hand);
    box(0.13, 0.5, 0.13, body, -0.6, 0.98, 0.05, p);
    people.push({ p, arm, head });
    return { p, arm, hand };
  };
  const pres = person(0, suit, grey, false);
  person(-1.25, suit, black, false);
  person(1.25, M(0x3b3f4a), grey, false);
  const clar = person(2.1, M(0x7d1a1a), black, true);
  clar.p.position.z = -1.6;
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.55, 12, 1, true), gold);
  horn.rotation.x = Math.PI / 2; horn.position.set(-0.3, 1.38, 0.35); clar.p.add(horn);

  // mouchoirs : posés sur la balustrade, ils pendent devant la tenture
  const cloths = [];
  for (let i = 0; i < 4; i++) {
    const geo = new THREE.PlaneGeometry(0.5, 0.5, 4, 4); geo.translate(0, -0.25, 0);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x222222 }));
    m.visible = false; m.castShadow = true; g.add(m);
    cloths.push({ m, t: 0, dur: 0, x: 0 });
  }
  const focus = new THREE.Vector3(0, FLOOR + 1.1, 0).applyMatrix4(g.matrixWorld.compose(g.position, g.quaternion, new THREE.Vector3(1, 1, 1)));
  let armT = 0, nod = 0;

  return {
    group: g, focus,
    // montre une liste de mouchoirs (['white','white','blue']…) pendant dur secondes
    show(list, dur = 4.5) {
      list = list.slice(0, cloths.length);
      const n = list.length;
      list.forEach((c, i) => {
        const o = cloths[i];
        o.m.material.color.set(PANUELO[c] || PANUELO.white);
        o.x = (i - (n - 1) / 2) * 0.62; o.t = -i * 0.45; o.dur = dur; o.m.visible = true;
      });
      armT = 1.2 + n * 0.45;
    },
    // le président hoche la tête (avis, entrée du taureau…)
    nod() { nod = 1; },
    update(t, dt) {
      armT = Math.max(0, armT - dt);
      pres.arm.rotation.x = -THREE.MathUtils.smoothstep(armT, 0, 0.3) * 2.3;
      nod = Math.max(0, nod - dt * 1.5);
      people[0].head.rotation.x = Math.sin(nod * Math.PI * 2) * 0.25 * nod;
      for (const o of cloths) {
        if (!o.m.visible) continue;
        o.t += dt;
        if (o.t < 0) { o.m.scale.setScalar(0.001); continue; }
        if (o.t > o.dur) { o.m.visible = false; continue; }
        const inn = Math.min(1, o.t / 0.35), out = Math.min(1, (o.dur - o.t) / 0.4);
        o.m.scale.set(1, inn * out, 1);
        o.m.position.set(o.x, FLOOR + 1.04, 0.12);
        o.m.rotation.set(Math.sin(t * 3 + o.x * 4) * 0.12, 0, Math.sin(t * 2.2 + o.x) * 0.08);
      }
    },
  };
}

// ---------- jugement d'un taureau
// st : statistiques de la faena ; sev : sévérité de la présidence (0 = indulgente, 1 = très sévère)
export const sevLabel = s => s < 0.2 ? 'indulgente' : s < 0.45 ? 'juste' : s < 0.75 ? 'exigeante' : 'très sévère';

export function judge({ st, ovation, res, sev, avisos, info }) {
  const qa = st.passes ? st.q / (st.passes * 3) : 0;
  const variety = (st.chic > 0) + (st.desp > 0) + (st.quiebros > 0);
  let note = (Math.min(100, ovation) / 100) * 4 + qa * 3 + Math.min(1, st.bestCombo / 5) * 1.6 + variety * 0.45
    - st.cogidas * 0.8 - avisos * 0.55 - Math.min(1.5, st.miss * 0.2);
  note = Math.round(Math.max(0, Math.min(10, note)) * 10) / 10;
  const petition = res === 'triumph' || res === 'ovation';
  const need1 = 5.0 + sev * 1.8, need2 = 7.3 + sev * 1.5;
  let ears = 0;
  if (petition && avisos < 3 && note >= need1) ears = 1;
  if (ears && res === 'triumph' && note >= need2 && st.cogidas <= 1) ears = 2;
  const rabo = ears === 2 && note >= 9.2 + sev * 0.5 && st.cogidas === 0 && avisos === 0;
  const brave = info.legend || info.temper === 'brave' || info.temper === 'vif' || (info.muts || []).length >= 2;
  const blue = brave && st.charges >= 10 && note >= 6;
  const orange = (info.legend || info.temper === 'brave') && st.charges >= 14 && note >= (info.legend ? 8.2 : 8.7) && st.cogidas === 0 && avisos < 2;
  const refused = petition && ears === 0 && avisos < 3; // la foule demandait, le président refuse
  const notes = [];
  if (st.bestCombo >= 5) notes.push(`série de ${st.bestCombo} passes`);
  else if (st.bestCombo >= 3) notes.push(`séries de ${st.bestCombo}`);
  if (st.ole) notes.push(`${st.ole} « olé »`);
  if (st.chic) notes.push('chicuelinas');
  if (st.quiebros) notes.push(`${st.quiebros} quiebro${st.quiebros > 1 ? 's' : ''}`);
  if (st.desp) notes.push('desplante');
  if (st.cogidas) notes.push(`${st.cogidas} coup${st.cogidas > 1 ? 's' : ''} de corne`);
  if (avisos) notes.push(`${avisos} avis`);
  if (refused) notes.push('oreille refusée');
  const flags = [];
  for (let i = 0; i < ears; i++) flags.push('white');
  if (orange) flags.push('orange'); else if (blue) flags.push('blue');
  return { note, ears, rabo, blue: blue && !orange, orange, refused, flags, notes, qa };
}

export function trophyTitle(j, res) {
  if (j.orange) return '¡Indulto!';
  if (j.rabo) return 'Deux oreilles et la queue !';
  if (j.ears === 2) return 'Deux oreilles !';
  if (j.ears === 1) return 'Une oreille !';
  return null;
}
export const trophyShort = j => j.rabo ? '2 oreilles + queue' : j.ears === 2 ? '2 oreilles' : j.ears === 1 ? '1 oreille' : '';
