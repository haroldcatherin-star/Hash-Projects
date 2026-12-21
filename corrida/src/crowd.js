// Foule : modèles Quaternius figés dans une pose (« bake »), répétés en instances.
// Les rangs proches utilisent les vrais modèles, les rangs lointains des silhouettes simples.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { standRow } from './arena.js';

export function bakePose(gltf, clipRe, time, height) {
  const root = gltf.scene;
  const clip = gltf.animations.find(a => clipRe.test(a.name));
  if (clip) {
    const mixer = new THREE.AnimationMixer(root);
    mixer.clipAction(clip).play();
    mixer.setTime(time);
  }
  root.updateMatrixWorld(true);
  const pos = [], col = [], cloth = [];
  const v = new THREE.Vector3();
  root.traverse(o => {
    if (!o.isMesh) return;
    if (o.isSkinnedMesh) o.skeleton.update();
    const geo = o.geometry, idx = geo.index, vc = geo.attributes.color;
    const total = idx ? idx.count : geo.attributes.position.count;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const groups = geo.groups.length ? geo.groups : [{ start: 0, count: total, materialIndex: 0 }];
    for (const gr of groups) {
      const mat = mats[gr.materialIndex] || mats[0];
      const isCloth = /skin|eye|hair/i.test(mat.name) ? 0 : 1;
      for (let i = gr.start; i < gr.start + gr.count; i++) {
        const vi = idx ? idx.getX(i) : i;
        o.getVertexPosition(vi, v);
        v.applyMatrix4(o.matrixWorld);
        pos.push(v.x, v.y, v.z);
        let r = mat.color.r, g = mat.color.g, b = mat.color.b;
        if (vc) { r *= vc.getX(vi); g *= vc.getY(vi); b *= vc.getZ(vi); }
        col.push(r, g, b);
        cloth.push(isCloth);
      }
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('cloth', new THREE.Float32BufferAttribute(cloth, 1));
  geo.computeBoundingBox();
  const bb = geo.boundingBox, c = new THREE.Vector3();
  bb.getCenter(c);
  const s = height / (bb.max.y - bb.min.y);
  geo.translate(-c.x, -bb.min.y, -c.z);
  geo.scale(s, s, s);
  geo.computeVertexNormals();
  return geo;
}

function simpleFigure() {
  const parts = [];
  const body = new THREE.CylinderGeometry(0.2, 0.24, 0.75, 7, 1); body.translate(0, 0.62, 0);
  const legs = new THREE.CylinderGeometry(0.2, 0.17, 0.3, 7, 1); legs.translate(0, 0.15, 0);
  const head = new THREE.IcosahedronGeometry(0.13, 1); head.translate(0, 1.13, 0.02);
  const arms = new THREE.BoxGeometry(0.62, 0.12, 0.12); arms.translate(0, 0.86, 0.06);
  const add = (g, rgb, clothF) => {
    g = g.toNonIndexed();
    const n = g.attributes.position.count;
    g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(n).fill(0).flatMap(() => rgb), 3));
    g.setAttribute('cloth', new THREE.Float32BufferAttribute(new Array(n).fill(clothF), 1));
    g.deleteAttribute('uv');
    parts.push(g);
  };
  add(body, [0.8, 0.8, 0.8], 1); add(arms, [0.8, 0.8, 0.8], 1);
  add(legs, [0.06, 0.05, 0.05], 0); add(head, [0.42, 0.25, 0.15], 0);
  const geo = mergeGeometries(parts);
  geo.computeVertexNormals();
  return geo;
}

const TINTS = [0xf5f2ea, 0x1d1d22, 0xb3221f, 0x24508f, 0xd8c39a, 0xd9a21b, 0x4f6b3a, 0xe36d4a, 0x7a3e8e, 0x87b5d6, 0xffffff, 0x2f2f2f, 0xc94f6d];
// soleil (même direction que dans arena.js) : les gradins qui lui font face sont au « sol », les autres à la « sombra »
const SUN = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(57), THREE.MathUtils.degToRad(215));
const BAND = [0.32, 0.5]; // secteur de la fanfare (angle), rangs 8 à 10

// Mouvement commun à tous les spectateurs (et à ce qu'ils portent) : assis / debout, saut, ola, balancement.
// ip = position de l'instance ; renvoie (décalage vertical, balancement)
const MOVE = `uniform float uTime; uniform float uExcite; uniform float uStand; uniform float uOla; uniform float uOlaOn;
vec3 crowdMove(vec3 ip) {
  float h = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
  float ph = ip.x * 0.73 + ip.z * 1.31;
  float st = clamp(uStand * 1.8 - h * 0.8, 0.0, 1.0);
  float d = mod(atan(ip.z, ip.x) - uOla + 3.14159, 6.28318) - 3.14159;
  float ola = uOlaOn * exp(-d * d * 7.0);
  st = max(max(st, ola), step(0.975, h));
  float jump = uExcite * max(0.0, sin(uTime * 8.0 + ph * 3.0)) * 0.26 * st + ola * 0.3;
  float sway = sin(uTime * 1.4 + ph) * 0.02 + uExcite * sin(uTime * 4.0 + ph) * 0.06;
  return vec3(-(1.0 - st) * 0.36 + jump, sway, 1.0 - st);
}
`;
const moveVertex = `#include <begin_vertex>
  vec3 mv = crowdMove(instanceMatrix[3].xyz);
  transformed.y += mv.x;
  transformed.x += mv.y * position.y;`;

export function buildCrowd(scene, gltfs, quality) {
  const uniforms = { uTime: { value: 0 }, uExcite: { value: 0 }, uWave: { value: 0 }, uStand: { value: 0 }, uOla: { value: 0 }, uOlaOn: { value: 0 } };
  const hook = (m, extra = '') => {
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, uniforms);
      sh.vertexShader = MOVE + sh.vertexShader.replace('#include <begin_vertex>', moveVertex + extra);
    };
    return m;
  };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = MOVE + `attribute float cloth; attribute vec3 aTint;\n` + sh.vertexShader
      .replace('#include <color_vertex>', `#include <color_vertex>
        vColor.rgb = mix(color.rgb, aTint, cloth * 0.85);`)
      .replace('#include <begin_vertex>', moveVertex + `
        // assis : les jambes se plient vers l'avant
        float th = clamp(0.86 - position.y, 0.0, 0.4); // cuisse : devient horizontale, le tibia reste vertical
        transformed.y += th * mv.z;
        transformed.z += th * 0.95 * mv.z;`);
  };

  const geos = [], kinds = [];
  if (gltfs.man) { geos.push(bakePose(gltfs.man, /Man_Idle/, 0.4, 1.72)); kinds.push({ k: 'man', top: 1.72 }); }
  if (gltfs.human) { geos.push(bakePose(gltfs.human, /Idle/, 0.3, 1.7)); kinds.push({ k: 'human', top: 1.7 }); }
  if (gltfs.woman) { geos.push(bakePose(gltfs.woman, /\|Idle$/, 0.2, 1.66)); kinds.push({ k: 'woman', top: 1.66 }); }
  const far = simpleFigure();

  const spacing = quality.high ? 0.95 : 1.2;
  const nearRows = quality.high ? 4 : 2;
  const slots = geos.map(() => []), farSlots = [], waveSlots = [];
  const acc = { cordobes: [], straw: [], peineta: [], fan: [], umbrella: [], instr: [] };
  const rnd = mulberry(7);
  for (let k = 0; k < 15; k++) {
    const { r, y } = standRow(k);
    const n = Math.floor((2 * Math.PI * r) / spacing);
    for (let i = 0; i < n; i++) {
      if (rnd() < 0.14) continue;
      const a = (i / n) * Math.PI * 2 + (k % 2) * 0.5 * (Math.PI * 2 / n);
      const aa = Math.atan2(Math.sin(a), Math.cos(a));
      if (Math.abs(aa) < 0.09 && k < 2) continue; // au-dessus du toril
      if (Math.PI - Math.abs(aa) < 0.11 && k >= 7) continue; // loge du président
      const x = Math.cos(a) * (r + (rnd() - 0.5) * 0.15), z = Math.sin(a) * (r + (rnd() - 0.5) * 0.15);
      const band = aa > BAND[0] && aa < BAND[1] && k >= 8 && k <= 10;
      const yaw = Math.atan2(-x, -z) + (band ? 0 : (rnd() - 0.5) * 0.5);
      const s = 0.92 + rnd() * 0.16;
      const sol = (Math.cos(a) * SUN.x + Math.sin(a) * SUN.z) < -0.25; // gradins face au soleil
      const slot = { x, y, z, yaw, s, tint: band ? 0x1d2a4a : TINTS[Math.floor(rnd() * TINTS.length)] };
      const near = k < nearRows && geos.length;
      let kind;
      if (near) { const gi = Math.floor(rnd() * geos.length); slots[gi].push(slot); kind = kinds[gi]; }
      else { farSlots.push(slot); kind = { k: 'far', top: 1.26 }; }
      slot.top = kind.top;
      // accessoires
      const r2 = rnd();
      if (band) acc.instr.push(slot);
      else if (kind.k === 'woman' && r2 < 0.3) acc.peineta.push(slot);
      else if (sol && r2 < 0.07) acc.umbrella.push({ ...slot, tint: [0xf2b705, 0xb3121f, 0xf6f1e7, 0x2f7d5b, 0xe36d4a][Math.floor(rnd() * 5)] });
      else if (r2 < (sol ? 0.42 : 0.22)) acc[sol && rnd() < 0.7 ? 'straw' : 'cordobes'].push(slot);
      if (!band && rnd() < (kind.k === 'woman' ? 0.45 : sol ? 0.18 : 0.06)) acc.fan.push({ ...slot, tint: TINTS[Math.floor(rnd() * TINTS.length)] });
      if (!band && rnd() < 0.45) waveSlots.push({ ...slot, h: near ? 1.95 : 1.4, side: rnd() < 0.5 ? -1 : 1 });
    }
  }
  const meshes = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  const place = (im, list, colorOf) => {
    list.forEach((o, i) => {
      im.setMatrixAt(i, m4.compose(p.set(o.x, o.y, o.z), q.setFromAxisAngle(up, o.yaw), sc.setScalar(o.s)));
      if (colorOf) im.setColorAt(i, c.set(colorOf(o)));
    });
    im.frustumCulled = false; scene.add(im); meshes.push(im);
  };
  const build = (geo, list) => {
    if (!list.length) return;
    const g = geo.clone();
    const tint = new Float32Array(list.length * 3);
    const im = new THREE.InstancedMesh(g, mat, list.length);
    list.forEach((o, i) => { c.set(o.tint); tint[i * 3] = c.r; tint[i * 3 + 1] = c.g; tint[i * 3 + 2] = c.b; });
    g.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
    im.receiveShadow = true;
    place(im, list);
  };
  geos.forEach((g, i) => build(g, slots[i]));
  build(far, farSlots);

  // ---- accessoires : la géométrie est à hauteur de tête (1 = taille du spectateur)
  // chaque instance utilise la même matrice que son spectateur, la hauteur est ajustée par instance via l'échelle Y
  const accMesh = (geo, list, mtl, colorOf) => {
    if (!list.length) return;
    // une instance par spectateur ; la géométrie est mise à la hauteur de sa tête
    const byTop = {};
    for (const o of list) (byTop[o.top] = byTop[o.top] || []).push(o);
    for (const top in byTop) {
      const g = geo(Number(top));
      const im = new THREE.InstancedMesh(g, mtl, byTop[top].length);
      im.castShadow = false; im.receiveShadow = true;
      place(im, byTop[top], colorOf);
    }
  };
  const dark = hook(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }));
  accMesh(top => { // sombrero cordobés : bord plat, calotte plate
    const b = new THREE.CylinderGeometry(0.2, 0.2, 0.018, 16); b.translate(0, top - 0.09, 0);
    const cr = new THREE.CylinderGeometry(0.105, 0.115, 0.1, 16); cr.translate(0, top - 0.035, 0);
    return mergeGeometries([b, cr]);
  }, acc.cordobes, dark, () => [0x161412, 0x3a2a20, 0x1c2233][Math.floor(Math.random() * 3)]);
  accMesh(top => { // canotier de paille
    const b = new THREE.CylinderGeometry(0.19, 0.19, 0.014, 16); b.translate(0, top - 0.085, 0);
    const cr = new THREE.CylinderGeometry(0.11, 0.11, 0.075, 16); cr.translate(0, top - 0.045, 0);
    const rib = new THREE.CylinderGeometry(0.112, 0.112, 0.02, 16); rib.translate(0, top - 0.07, 0);
    return mergeGeometries([b, cr, rib]);
  }, acc.straw, dark, () => 0xe6cf8f);
  accMesh(top => { // peineta + mantille noire
    const comb = new THREE.CircleGeometry(0.15, 12, 0, Math.PI); comb.translate(0, top - 0.02, -0.07);
    const lace = new THREE.PlaneGeometry(0.34, 0.42); lace.translate(0, top - 0.25, -0.1);
    return mergeGeometries([comb, lace]);
  }, acc.peineta, hook(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide })), () => 0x121010);
  accMesh(top => { // ombrelle (côté soleil)
    const canopy = new THREE.ConeGeometry(0.55, 0.22, 10, 1, true); canopy.translate(0, top + 0.42, 0);
    const stick = new THREE.CylinderGeometry(0.012, 0.012, 0.7, 5); stick.translate(0.08, top + 0.05, 0.05);
    return mergeGeometries([canopy.toNonIndexed(), stick.toNonIndexed()]);
  }, acc.umbrella, hook(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide })), o => o.tint);
  // éventails : ils s'agitent devant le visage
  accMesh(top => { const f = new THREE.CircleGeometry(0.14, 10, 0, Math.PI); f.translate(0, 0.02, 0); f.rotateX(-0.3); f.translate(0.12, top - 0.28, 0.18); return f; },
    acc.fan, hook(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide }), `
      float fp = fract(sin(dot(instanceMatrix[3].xz, vec2(3.1, 7.7))) * 917.0) * 6.28;
      transformed.x += sin(uTime * (7.0 + uExcite * 6.0) + fp) * 0.05 * (position.y - 1.0);`), o => o.tint);
  // fanfare : instruments dorés
  accMesh(top => {
    const tube = new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6); tube.rotateX(Math.PI / 2); tube.translate(0, top - 0.2, 0.25);
    const bell = new THREE.CylinderGeometry(0.08, 0.025, 0.12, 10, 1, true); bell.rotateX(Math.PI / 2); bell.translate(0, top - 0.2, 0.44);
    return mergeGeometries([tube, bell]);
  }, acc.instr, hook(new THREE.MeshStandardMaterial({ color: 0xd7a531, metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide })));

  // Mouchoirs blancs : pétition des trophées, triomphes
  const hMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x332f2a });
  hMat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = `uniform float uTime; uniform float uWave;\n` + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph = instanceMatrix[3].x * 0.9 + instanceMatrix[3].z * 1.7;
      transformed *= uWave;
      float sw = sin(uTime * 11.0 + ph) * 0.9;
      transformed.x += sw * (0.5 - uv.y) * 0.35 * uWave;
      transformed.z += cos(uTime * 13.0 + ph) * (0.5 - uv.y) * 0.15 * uWave;`);
  };
  const hGeo = new THREE.PlaneGeometry(0.42, 0.42, 3, 3);
  const hand = new THREE.InstancedMesh(hGeo, hMat, waveSlots.length);
  const one = new THREE.Vector3(1, 1, 1);
  waveSlots.forEach((o, i) => {
    const rx = Math.cos(o.yaw) * 0.32 * o.side, rz = -Math.sin(o.yaw) * 0.32 * o.side;
    hand.setMatrixAt(i, m4.compose(p.set(o.x + rx, o.y + o.h, o.z + rz), q.setFromAxisAngle(up, o.yaw), one));
  });
  hand.frustumCulled = false;
  scene.add(hand);

  let excite = 0, exciteT = 0, wave = 0, waveT = 0, olaT = 0, stand = 0;
  return {
    uniforms,
    bandPos: (() => { const a = (BAND[0] + BAND[1]) / 2, { r, y } = standRow(9); return new THREE.Vector3(Math.cos(a) * r, y + 1, Math.sin(a) * r); })(),
    cheer(level = 1, dur = 2.5) { excite = Math.max(excite, level); exciteT = Math.max(exciteT, dur); },
    wave(on) { waveT = on ? 1 : 0; },
    // ola : la vague fait le tour des gradins
    ola(dur = 6) { olaT = Math.max(olaT, dur); },
    update(t, dt) {
      uniforms.uTime.value = t;
      exciteT -= dt;
      const target = exciteT > 0 ? excite : 0.08;
      uniforms.uExcite.value += (target - uniforms.uExcite.value) * Math.min(1, dt * 3);
      if (exciteT <= 0) excite = 0;
      wave += (waveT - wave) * Math.min(1, dt * 2.5);
      uniforms.uWave.value = wave;
      hand.visible = wave > 0.01;
      // tout le monde se lève sur les grands « olé » et pour agiter les mouchoirs
      const sTarget = Math.max(exciteT > 0 ? Math.min(1, (excite - 0.35) * 1.6) : 0, wave);
      stand += (sTarget - stand) * Math.min(1, dt * (sTarget > stand ? 3 : 0.7));
      uniforms.uStand.value = stand;
      olaT -= dt;
      uniforms.uOlaOn.value += ((olaT > 0 ? 1 : 0) - uniforms.uOlaOn.value) * Math.min(1, dt * 1.5);
      uniforms.uOla.value += dt * 1.7;
    },
  };
}

function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
