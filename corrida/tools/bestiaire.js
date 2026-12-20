// Planche « bestiaire » : rend le taureau du jeu avec chaque mutation proposée (outil, pas dans le jeu).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Bull, COATS } from '../src/bull.js';
import { Mutator, COAT_EXTRA } from '../src/mutations.js';

const coat = n => COATS.find(c => c.name === n) || COAT_EXTRA[n];
const VARIANTS = [
  ['Cornes', [
    { name: 'Classique', tag: 'référence', fx: 'Le taureau actuel du jeu.', horns: 'classique' },
    { name: 'Cornalón', tag: 'rare', fx: 'Zone dangereuse plus large · passe serrée +30 % de points.', horns: 'cornalon' },
    { name: 'Veleto', tag: 'commune', fx: 'Cornes dressées · projette plus haut.', horns: 'veleto' },
    { name: 'Corne en lyre', tag: 'rare', fx: 'Très large · il faut passer plus loin.', horns: 'lyre' },
    { name: 'Bizco', tag: 'commune', fx: 'Une corne basse · un côté plus dangereux.', horns: 'classique', sides: { 1: 'classique', '-1': 'gacho' } },
    { name: 'Astifino', tag: 'commune', fx: 'Fines et pointues · coup rapide, se fatigue vite.', horns: 'astifino', colors: 'claires' },
    { name: 'Cornes d’ébène', tag: 'rare', fx: 'Noires et brillantes · visuel seulement.', horns: 'classique', colors: 'ebene' },
  ]],
  ['Corps', [
    { name: 'Colosse', tag: 'rare', fx: '+25 % de taille · tourne lentement, choc plus violent.', body: { scale: 1.25 } },
    { name: 'Morrillo', tag: 'commune', fx: 'Cou énorme · charge tête basse, plus droit.', body: { morrillo: 1 }, pose: 'low' },
    { name: 'Sec et nerveux', tag: 'commune', fx: 'Fin, haut sur pattes · rapide, tourne serré.', body: { slim: 1 } },
    { name: 'Cicatrices', tag: 'commune', fx: 'Vieux taureau · plus méfiant, plus de feintes.', scars: true },
  ]],
  ['Pelages', [
    { name: 'Negro', tag: 'robe', fx: 'Noir, la robe classique.', coat: 'negro' },
    { name: 'Colorado', tag: 'robe', fx: 'Rouge-brun.', coat: 'colorado' },
    { name: 'Cárdeno', tag: 'robe', fx: 'Gris mêlé.', coat: 'cárdeno' },
    { name: 'Jabonero', tag: 'robe rare', fx: 'Couleur crème.', coat: 'jabonero' },
    { name: 'Berrendo', tag: 'robe rare', fx: 'Noir à grandes taches blanches.', coat: 'berrendo' },
    { name: 'Salpicado', tag: 'robe rare', fx: 'Moucheté de clair.', coat: 'salpicado' },
  ]],
  ['Rares et légendes', [
    { name: 'Souffle de vapeur', tag: 'rare', fx: 'Buée aux naseaux avant la charge.', steam: true, pose: 'low' },
    { name: 'Yeux de braise', tag: 'très rare', fx: 'Regard rougeoyant · charge sans prévenir.', ember: true, pose: 'low' },
    { name: 'Taureau légendaire', tag: 'unique', fx: 'Très grand, lyre à pointes dorées · une fois par carrière.', horns: 'lyre', hornScale: 1.25, goldTip: true, body: { scale: 1.3, morrillo: 0.6 }, steam: true, far: 1.18 },
    { name: 'Défi sans fin : 10e taureau', tag: 'exemple', fx: 'Mutations cumulées : cornalón + colosse + morrillo + cicatrices + berrendo.', horns: 'cornalon', body: { scale: 1.2, morrillo: 0.8 }, scars: true, coat: 'berrendo', pose: 'low' },
  ]],
];

let bytes;
async function loadModel(name) {
  if (!bytes) {
    const { glb } = await (await fetch(`../models/${name}.json`)).json();
    const bin = atob(glb); bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  }
  return new GLTFLoader().parseAsync(bytes.slice().buffer, '');
}

function floorTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, '#c98d55'); gr.addColorStop(0.55, '#a96f40'); gr.addColorStop(1, 'rgba(60,30,16,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,230,190' : '70,40,20'},${Math.random() * 0.08})`; g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const W = 520, H = 340;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(2); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
const ftex = floorTex();

function stage() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x24140d);
  scene.add(new THREE.HemisphereLight(0xffe7c4, 0x4a2a18, 0.9));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.4); key.position.set(5, 3, 6); scene.add(key);
  const sun = new THREE.DirectionalLight(0xffd9a6, 2.6);
  sun.position.set(4, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sun.shadow.bias = -0.0005;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xffb070, 1.6); rim.position.set(-5, 3, -4); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ map: ftex, transparent: true, roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return scene;
}
const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 50);
// deux cadrages : gros plan sur la tête (cornes) et taureau entier (corps, pelages, légendes)
const SHOTS = {
  head: { pos: [1.55, 1.72, 2.75], look: [0.05, 1.32, 0.85] },
  full: { pos: [3.7, 1.65, 4.9], look: [0.15, 1.0, 0.1] },
};

(async () => {
  const out = document.getElementById('sheet');
  for (const [title, list] of VARIANTS) {
    const sec = document.createElement('section');
    sec.innerHTML = `<h2>${title}</h2><div class="grid"></div>`;
    out.appendChild(sec);
    for (const v of list) {
      const scene = stage();
      const bull = new Bull(await loadModel('taureau'), scene);
      bull.root.visible = true; bull.yaw = 0;
      bull.root.rotation.y = title === 'Cornes' ? 0.25 : -0.5;
      const shot = SHOTS[title === 'Cornes' ? 'head' : 'full'];
      camera.position.set(...shot.pos);
      if (v.far) camera.position.sub(new THREE.Vector3(...shot.look)).multiplyScalar(v.far).add(new THREE.Vector3(...shot.look)).add(new THREE.Vector3(0, 0.25, 0));
      camera.lookAt(shot.look[0], shot.look[1] + (v.far ? 0.25 : 0), shot.look[2]);
      bull.setCoat(0);
      const pose = bull.act[v.pose || 'idle'];
      for (const a of Object.values(bull.act)) a.setEffectiveWeight(0);
      pose.setEffectiveWeight(1); bull.mixer.update(0.6);
      const mu = new Mutator(bull);
      if (v.coat) mu.setCoat(coat(v.coat));
      mu.setBody(v.body || {});
      mu.setHorns(v.horns || 'classique', { colors: v.colors, goldTip: v.goldTip, scale: v.hornScale || 1, sides: v.sides });
      mu.setScars(!!v.scars); window._bad = mu.bad || 0; window._frame = JSON.stringify(mu.frame);
      if (v.ember) mu.setEmberEyes(true);
      if (v.steam) mu.setSteam(true);
      renderer.render(scene, camera);
      const fig = document.createElement('figure');
      fig.innerHTML = `<img src="${renderer.domElement.toDataURL('image/jpeg', 0.92)}" alt=""><figcaption><b>${v.name}</b><i>${v.tag}</i><span>${v.fx}</span></figcaption>`;
      sec.querySelector('.grid').appendChild(fig);
      scene.traverse(o => { o.geometry?.dispose?.(); });
    }
  }
  document.body.dataset.done = '1 bad=' + (window._bad || 0);
})().catch(e => { document.body.dataset.done = 'err'; document.body.insertAdjacentHTML('beforeend', `<pre>${e.stack}</pre>`); });
