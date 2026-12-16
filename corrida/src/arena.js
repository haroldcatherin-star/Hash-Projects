// Arène : ciel, lumière, sable, barrière, gradins, galerie à arcades, drapeaux.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export const R = 20; // rayon du ruedo (m)
const CALLEJON = 1.6;
const ROWS = 15, STEP_D = 0.85, STEP_H = 0.45, WALL_H = 2.2;
export const standRow = k => ({ r: R + CALLEJON + k * STEP_D + STEP_D * 0.5, y: WALL_H + k * STEP_H });
export const TORIL_ANGLE = 0; // porte du toril sur +X

function tex(loader, url, rep, srgb) {
  const t = loader.load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep[0], rep[1]);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function pbr(loader, name, rep, opts = {}) {
  return new THREE.MeshStandardMaterial({
    map: tex(loader, `textures/${name}_diff.jpg`, rep, true),
    normalMap: tex(loader, `textures/${name}_nor_gl.jpg`, rep, false),
    roughness: 0.9, metalness: 0, ...opts,
  });
}

export function buildArena(scene, renderer, loader, quality) {
  const g = new THREE.Group();
  scene.add(g);

  // ---- Ciel (fin d'après-midi) + environnement pour les reflets
  const sky = new Sky();
  sky.scale.setScalar(1500);
  const u = sky.material.uniforms;
  u.turbidity.value = 7; u.rayleigh.value = 2.4; u.mieCoefficient.value = 0.006; u.mieDirectionalG.value = 0.86;
  const sunSky = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 7), THREE.MathUtils.degToRad(215));
  u.sunPosition.value.copy(sunSky);
  scene.add(sky);
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const sky2 = sky.clone(); envScene.add(sky2);
  const groundEnv = new THREE.Mesh(new THREE.SphereGeometry(500, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6b4a30, side: THREE.BackSide }));
  envScene.add(groundEnv);
  scene.environment = pm.fromScene(envScene, 0.02).texture;
  scene.environmentIntensity = 0.55;
  scene.fog = new THREE.Fog(0xe9b98a, 90, 420);

  // ---- Lumières : soleil chaud assez haut pour que les gradins ombrent une partie du ruedo (sol y sombra)
  const sun = new THREE.DirectionalLight(0xffc996, 3.4);
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 33), THREE.MathUtils.degToRad(215));
  sun.position.copy(sunDir).multiplyScalar(80);
  sun.castShadow = true;
  const sm = quality.high ? 4096 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  const sc = sun.shadow.camera;
  sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42; sc.near = 20; sc.far = 170;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xbcd4ff, 0xb5784a, 0.75));

  // ---- Sable (albero)
  const sandMat = pbr(loader, 'red_sand', [14, 14], { color: new THREE.Color().setRGB(1.2, 1.18, 0.82), roughness: 1, normalScale: new THREE.Vector2(0.8, 0.8) });
  const sand = new THREE.Mesh(new THREE.CircleGeometry(R + CALLEJON + 0.2, 128), sandMat);
  sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; g.add(sand);
  // Les deux cercles blancs tracés à la chaux
  for (const rr of [R - 7, R - 9.5]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(rr - 0.07, rr + 0.07, 160),
      new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 1, transparent: true, opacity: 0.55, polygonOffset: true, polygonOffsetFactor: -2 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; ring.receiveShadow = true; g.add(ring);
  }

  // ---- Barrière (barrera) en planches peintes en rouge, avec un liseré crème
  const plankMat = pbr(loader, 'weathered_planks', [40, 1], { color: 0xa01c1c, roughness: 0.75, side: THREE.DoubleSide });
  const GAP = 1.65 / R, TS = Math.PI / 2 + GAP, TL = Math.PI * 2 - 2 * GAP; // ouverture du toril
  const barrera = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 1.5, 160, 1, true, TS, TL), plankMat);
  barrera.position.y = 0.75; barrera.castShadow = barrera.receiveShadow = true; g.add(barrera);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.12, 0.12, 160, 1, true, TS, TL), new THREE.MeshStandardMaterial({ color: 0xf1e2c0, roughness: 0.6, side: THREE.DoubleSide }));
  cap.position.y = 1.5; g.add(cap);
  const capTop = new THREE.Mesh(new THREE.RingGeometry(R - 0.02, R + 0.14, 160, 1, GAP, TL), cap.material);
  capTop.rotation.x = -Math.PI / 2; capTop.position.y = 1.56; g.add(capTop);
  const estribo = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.16, R - 0.16, 0.09, 160, 1, true, TS, TL), new THREE.MeshStandardMaterial({ color: 0xf1e2c0, roughness: 0.7, side: THREE.DoubleSide }));
  estribo.position.y = 0.4; g.add(estribo);

  // Burladeros (refuges)
  const burladeros = [];
  for (const a of [Math.PI * 0.5, Math.PI, Math.PI * 1.5, Math.PI * 0.25, Math.PI * 1.25]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.55, 0.14), pbr(loader, 'weathered_planks', [1.5, 1], { color: 0xa01c1c, roughness: 0.75 }));
    b.position.set(Math.cos(a) * (R - 0.8), 0.78, Math.sin(a) * (R - 0.8));
    b.lookAt(0, 0.78, 0); b.castShadow = b.receiveShadow = true; g.add(b);
    burladeros.push({ x: b.position.x, z: b.position.z, tx: -Math.sin(a), tz: Math.cos(a) });
    const t = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.1, 0.18), cap.material);
    t.position.copy(b.position); t.position.y = 1.58; t.quaternion.copy(b.quaternion); g.add(t);
  }

  // Porte du toril (deux battants)
  const toril = new THREE.Group();
  toril.position.set(Math.cos(TORIL_ANGLE) * R, 0, Math.sin(TORIL_ANGLE) * R);
  toril.lookAt(0, 0, 0);
  const doorMat = pbr(loader, 'weathered_planks', [1.2, 1], { color: 0x7d1414, roughness: 0.8 });
  const doors = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.x = s * 1.6; toril.add(pivot);
    const d = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 0.12), doorMat);
    d.position.set(-s * 0.8, 0.8, 0.02); d.castShadow = true; pivot.add(d);
    doors.push({ pivot, s });
  }
  // trou sombre derrière la porte
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ color: 0x120806 }));
  hole.position.set(0, 0.8, -0.3); toril.add(hole);
  g.add(toril);

  // ---- Mur du callejón + gradins (profil en escalier tourné autour de l'axe)
  const plasterMat = pbr(loader, 'white_plaster_rough_01', [60, 6], { color: 0xf3e6cf, roughness: 0.95, side: THREE.DoubleSide });
  const pts = [new THREE.Vector2(R + CALLEJON, 0), new THREE.Vector2(R + CALLEJON, WALL_H)];
  for (let k = 0; k < ROWS; k++) {
    const r0 = R + CALLEJON + k * STEP_D, y0 = WALL_H + k * STEP_H;
    pts.push(new THREE.Vector2(r0 + STEP_D, y0), new THREE.Vector2(r0 + STEP_D, y0 + STEP_H));
  }
  const rTop = R + CALLEJON + ROWS * STEP_D, yTop = WALL_H + ROWS * STEP_H;
  pts.push(new THREE.Vector2(rTop + 0.6, yTop));
  const stands = new THREE.Mesh(new THREE.LatheGeometry(pts, 160), plasterMat);
  stands.castShadow = stands.receiveShadow = true; g.add(stands);
  // bande rouge sur le mur du callejón
  const band = new THREE.Mesh(new THREE.CylinderGeometry(R + CALLEJON - 0.01, R + CALLEJON - 0.01, 0.5, 160, 1, true), new THREE.MeshStandardMaterial({ color: 0x8e1b1b, roughness: 0.8, side: THREE.DoubleSide }));
  band.position.y = WALL_H - 0.25; g.add(band);
  const callejon = new THREE.Mesh(new THREE.RingGeometry(R, R + CALLEJON, 160), new THREE.MeshStandardMaterial({ color: 0x9c6a45, roughness: 1 }));
  callejon.rotation.x = -Math.PI / 2; callejon.position.y = 0.01; callejon.receiveShadow = true; g.add(callejon);

  // ---- Galerie à arcades en brique (style néo-mudéjar)
  const N = 56, rG = rTop + 0.3, archH = 4.2;
  const width = (2 * Math.PI * rG) / N + 0.05;
  const shp = new THREE.Shape();
  shp.moveTo(-width / 2, 0); shp.lineTo(width / 2, 0); shp.lineTo(width / 2, archH); shp.lineTo(-width / 2, archH); shp.closePath();
  const aw = width * 0.34, ah = archH * 0.55;
  const holeP = new THREE.Path();
  holeP.moveTo(-aw, 0.35); holeP.lineTo(-aw, ah); holeP.absarc(0, ah, aw, Math.PI, 0, true); holeP.lineTo(aw, 0.35); holeP.closePath();
  shp.holes.push(holeP);
  const archGeo = new THREE.ExtrudeGeometry(shp, { depth: 0.5, bevelEnabled: false, curveSegments: 10 });
  const brickMat = pbr(loader, 'red_brick_03', [0.5, 0.5], { color: 0xffc7a8, roughness: 0.9 });
  const arches = new THREE.InstancedMesh(archGeo, brickMat, N);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    p.set(Math.cos(a) * rG, yTop, Math.sin(a) * rG);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a - Math.PI / 2);
    arches.setMatrixAt(i, m4.compose(p, q, one));
  }
  arches.castShadow = arches.receiveShadow = true; g.add(arches);
  // toit en tuiles + mur extérieur
  const roof = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(rG - 0.6, yTop + archH), new THREE.Vector2(rG + 3.4, yTop + archH + 1.1), new THREE.Vector2(rG + 3.6, yTop + archH + 0.9)], 160),
    new THREE.MeshStandardMaterial({ color: 0x9b4a2c, roughness: 0.85, side: THREE.DoubleSide }));
  roof.castShadow = roof.receiveShadow = true; g.add(roof);
  const back = new THREE.Mesh(new THREE.CylinderGeometry(rG + 3, rG + 3, archH + 1, 120, 1, true), brickMat.clone());
  back.material.map = back.material.map.clone(); back.material.map.repeat.set(70, 3);
  back.material.normalMap = back.material.normalMap.clone(); back.material.normalMap.repeat.set(70, 3);
  back.material.side = THREE.BackSide; back.material.color.set(0xd9a080);
  back.position.y = yTop + (archH + 1) / 2; g.add(back);
  const gFloor = new THREE.Mesh(new THREE.RingGeometry(rTop, rG + 3, 120), plasterMat);
  gFloor.rotation.x = -Math.PI / 2; gFloor.position.y = yTop + 0.01; gFloor.receiveShadow = true; g.add(gFloor);

  // ---- Drapeaux qui flottent sur le toit
  const NF = 28;
  const flagGeo = new THREE.PlaneGeometry(1.6, 1.0, 12, 6); flagGeo.translate(0.8, 0, 0);
  const flagMat = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide });
  const flagU = { uTime: { value: 0 } };
  flagMat.onBeforeCompile = sh => {
    sh.uniforms.uTime = flagU.uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph = instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.17;
      float k = uv.x;
      transformed.z += (sin(uTime * 5.0 - uv.x * 6.0 + ph) * 0.22 + sin(uTime * 8.3 - uv.x * 9.0 + ph) * 0.06) * k;
      transformed.y += sin(uTime * 3.0 - uv.x * 4.0 + ph) * 0.05 * k;`);
  };
  const flags = new THREE.InstancedMesh(flagGeo, flagMat, NF);
  const poleGeo = new THREE.CylinderGeometry(0.04, 0.05, 3.2, 6); poleGeo.translate(0, 1.6, 0);
  const poles = new THREE.InstancedMesh(poleGeo, new THREE.MeshStandardMaterial({ color: 0xd9c7a0, metalness: 0.6, roughness: 0.4 }), NF);
  const fCols = [0xb3121f, 0xf2b705, 0xf6f1e7, 0xb3121f, 0x0e4c92, 0xf2b705];
  const wind = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.6);
  for (let i = 0; i < NF; i++) {
    const a = (i / NF) * Math.PI * 2 + 0.05;
    const rr = rG + 1.4, yy = yTop + archH + 0.8;
    p.set(Math.cos(a) * rr, yy, Math.sin(a) * rr);
    poles.setMatrixAt(i, m4.compose(p, new THREE.Quaternion(), one));
    p.y += 2.6;
    flags.setMatrixAt(i, m4.compose(p, wind, one));
    flags.setColorAt(i, new THREE.Color(fCols[i % fCols.length]));
  }
  flags.castShadow = true; g.add(flags, poles);

  // ---- Sol extérieur (au cas où) et collines lointaines
  const outside = new THREE.Mesh(new THREE.CircleGeometry(600, 32), new THREE.MeshStandardMaterial({ color: 0x8f6a45, roughness: 1 }));
  outside.rotation.x = -Math.PI / 2; outside.position.y = -0.05; g.add(outside);

  return {
    group: g, sun, sunDir, doors, burladeros,
    update(t) { flagU.uTime.value = t; },
    setToril(open) { for (const d of doors) d.target = open ? d.s * 1.9 : 0; },
    animateToril(dt) { for (const d of doors) { const tg = d.target || 0; d.pivot.rotation.y += (tg - d.pivot.rotation.y) * Math.min(1, dt * 4); } },
    torilPos: new THREE.Vector3(Math.cos(TORIL_ANGLE) * (R + 1.5), 0, Math.sin(TORIL_ANGLE) * (R + 1.5)),
  };
}
