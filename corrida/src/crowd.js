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

export function buildCrowd(scene, gltfs, quality) {
  const uniforms = { uTime: { value: 0 }, uExcite: { value: 0 }, uWave: { value: 0 } };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = `uniform float uTime; uniform float uExcite; attribute float cloth; attribute vec3 aTint;\n` + sh.vertexShader
      .replace('#include <color_vertex>', `#include <color_vertex>
        vColor.rgb = mix(color.rgb, aTint, cloth * 0.85);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = instanceMatrix[3].x * 0.73 + instanceMatrix[3].z * 1.31;
        float jump = uExcite * max(0.0, sin(uTime * 8.0 + ph * 3.0)) * 0.28;
        float sway = sin(uTime * 1.4 + ph) * 0.02 + uExcite * sin(uTime * 4.0 + ph) * 0.06;
        transformed.y += jump;
        transformed.x += sway * position.y;`);
  };

  const geos = [];
  if (gltfs.man) geos.push(bakePose(gltfs.man, /Man_Idle/, 0.4, 1.72));
  if (gltfs.human) geos.push(bakePose(gltfs.human, /Idle/, 0.3, 1.7));
  if (gltfs.woman) geos.push(bakePose(gltfs.woman, /\|Idle$/, 0.2, 1.66));
  const far = simpleFigure();

  const spacing = quality.high ? 0.95 : 1.2;
  const nearRows = quality.high ? 4 : 2;
  const slots = geos.map(() => []), farSlots = [], waveSlots = [];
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
      const yaw = Math.atan2(-x, -z) + (rnd() - 0.5) * 0.5;
      const s = 0.92 + rnd() * 0.16;
      const slot = { x, y, z, yaw, s, tint: TINTS[Math.floor(rnd() * TINTS.length)] };
      if (k < nearRows && geos.length) slots[Math.floor(rnd() * geos.length)].push(slot);
      else farSlots.push(slot);
      if (rnd() < 0.45) waveSlots.push({ ...slot, h: k < nearRows ? 1.95 : 1.4, side: rnd() < 0.5 ? -1 : 1 });
    }
  }
  const meshes = [];
  const build = (geo, list) => {
    if (!list.length) return;
    const g = geo.clone();
    const tint = new Float32Array(list.length * 3);
    const im = new THREE.InstancedMesh(g, mat, list.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    list.forEach((o, i) => {
      im.setMatrixAt(i, m4.compose(p.set(o.x, o.y, o.z), q.setFromAxisAngle(up, o.yaw), sc.setScalar(o.s)));
      c.set(o.tint); tint[i * 3] = c.r; tint[i * 3 + 1] = c.g; tint[i * 3 + 2] = c.b;
    });
    g.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
    im.receiveShadow = true;
    im.frustumCulled = false;
    scene.add(im); meshes.push(im);
  };
  geos.forEach((g, i) => build(g, slots[i]));
  build(far, farSlots);

  // Mouchoirs blancs agités pendant les triomphes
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
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  waveSlots.forEach((o, i) => {
    const rx = Math.cos(o.yaw) * 0.32 * o.side, rz = -Math.sin(o.yaw) * 0.32 * o.side;
    hand.setMatrixAt(i, m4.compose(p.set(o.x + rx, o.y + o.h, o.z + rz), q.setFromAxisAngle(up, o.yaw), one));
  });
  hand.frustumCulled = false;
  scene.add(hand);

  let excite = 0, exciteT = 0, wave = 0, waveT = 0;
  return {
    uniforms,
    cheer(level = 1, dur = 2.5) { excite = Math.max(excite, level); exciteT = Math.max(exciteT, dur); },
    wave(on) { waveT = on ? 1 : 0; },
    update(t, dt) {
      uniforms.uTime.value = t;
      exciteT -= dt;
      const target = exciteT > 0 ? excite : 0.08;
      uniforms.uExcite.value += (target - uniforms.uExcite.value) * Math.min(1, dt * 3);
      if (exciteT <= 0) excite = 0;
      wave += (waveT - wave) * Math.min(1, dt * 2.5);
      uniforms.uWave.value = wave;
      hand.visible = wave > 0.01;
    },
  };
}

function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
