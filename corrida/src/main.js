// ¡Olé! — boucle de jeu, caméra cinématique, règles, interface.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildArena, R } from './arena.js';
import { buildCrowd } from './crowd.js';
import { Cape } from './cape.js';
import { Torero } from './torero.js';
import { Bull } from './bull.js';
import { Dust, motes, Petals, makeComposer } from './fx.js';
import { Audio } from './audio.js';
import { CORRIDAS, TEMPERS, ITEMS, RESULTS, bullsOf, endlessBull, resultFor, loadSave, writeSave, mutLabel } from './career.js';
import { MUTS } from './mutations.js';
import { PAST, HERD_MAX, BREED_COST, DIVISA, SHAPES, ensureRanch, tickRanch, stars, role, breed, market, buy as buyAnimal, salePrice, sell, injectSold, soldOutcome, tientaResult, hierroSVG, divisaCSS, divisaColors, buildPasture } from './ranch.js';
import { buildPalco, judge, trophyTitle, trophyShort, sevLabel } from './presidency.js';
import { Throwables } from './collect.js';
import { Blood } from './blood.js';
import { loadPhysics, physicsReady } from './physrag.js';
import { SHOP, CATS, DEFAULT_LOOK, item, owns, blocker, buy, lookOf, css, randomApodo } from './wardrobe.js';

{
  const $ = id => document.getElementById(id);
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const coarse = matchMedia('(pointer: coarse)').matches;
  const quality = { high: !coarse && (navigator.hardwareConcurrency || 4) >= 4 };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- rendu
  const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' });
  let pr = Math.min(devicePixelRatio, quality.high ? 1.75 : 1.5);
  renderer.setPixelRatio(pr);
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 2000);
  camera.position.set(30, 12, 0);
  const { composer, grade, bokeh } = makeComposer(renderer, scene, camera, quality);

  const manager = new THREE.LoadingManager();
  manager.onProgress = (url, done, total) => {
    $('loadBar').style.width = Math.round((done / total) * 100) + '%';
    $('loadTxt').textContent = `Chargement ${done} / ${total}…`;
  };
  const texLoader = new THREE.TextureLoader(manager);
  const arena = buildArena(scene, renderer, texLoader, quality);
  const palco = buildPalco(scene);
  const dust = new Dust(scene);
  const blood = new Blood(scene, quality.high ? {} : { maxDrops: 240, maxSplats: 150 });
  const mote = motes(scene);
  const petals = new Petals(scene);
  const audio = new Audio();
  const throwables = new Throwables(scene);
  const save = loadSave();
  save.look = Object.assign({ ...DEFAULT_LOOK }, save.look); save.owned = save.owned || {}; save.apodo = save.apodo || 'El Novato';

  // ---------- état du jeu
  const G = {
    state: 'loading', score: 0, best: 0, hearts: 3, round: 1, combo: 0, ovation: 0, passes: 0, oles: 0,
    timeScale: 1, slowT: 0, slowTo: 1, pending: 0, desplante: false, shake: 0, red: 0, charges: 0,
    mode: 'endless', ci: 0, bulls: null, info: null, faenaT: 0, avisos: 0, results: [], got: {}, vueltaT: 0, toThrow: 0,
  };
  // durée d'une faena (carrière) : deux avis de la présidence, puis le taureau rentre au toril
  const FAENA = 100, AVISO1 = 68, AVISO2 = 86, TIENTA = 60;
  let torero, bull, cape, crowd, pasture, divisa;
  const timers = [];
  const later = (s, fn) => timers.push({ t: s, fn });

  // ---------- caméra
  const cam = { mode: 'orbit', pos: V(30, 12, 0), look: V(0, 2, 0), yaw: 0, yawV: 0, pitch: 0, zoom: 1, manualT: 99, fov: 50, t: 0, from: null, cine: 0, cineSide: V(), shot: 0, shotT: 0, fwd: V() };
  // ne jamais entrer dans le taureau (sinon il disparaît de l'image le temps de passer)
  function keepOutOfBull(P) {
    if (!bull.root.visible) return;
    const f = bull.fwd, L = bull.len, k = bull.size;
    const ax = bull.pos.x - f.x * L * 0.5, az = bull.pos.z - f.z * L * 0.5;
    const px = P.x - ax, pz = P.z - az;
    const u = THREE.MathUtils.clamp((px * f.x + pz * f.z) / L, 0, 1);
    const qx = px - f.x * L * u, qz = pz - f.z * L * u, d = Math.hypot(qx, qz) || 1e-4;
    const minD = 1.1 * k + 0.35;
    if (d < minD && P.y < 2.2 * k) { P.x += qx / d * (minD - d); P.z += qz / d * (minD - d); P.y += (minD - d) * 0.6; }
  }
  let bullOff = 0; // temps passé par le taureau hors du cadre
  function gameCamTarget(outPos, outLook, dt) {
    const T = torero.pos;
    // tour d'honneur : la caméra suit le torero de dos, dans le sens de sa course
    const vu = G.state === 'vuelta' || G.state === 'between';
    const B = vu ? V(Math.sin(torero.yaw), 0, Math.cos(torero.yaw)).multiplyScalar(6).add(T) : bull.root.visible ? bull.pos : V(0, 0, 0);
    const dx = T.x - B.x, dz = T.z - B.z;
    const dist0 = Math.hypot(dx, dz);
    const lost = bullOff > 0.3; // taureau hors du cadre : la caméra le rattrape plus vite
    const freeze = !vu && bull.root.visible && ((bull.state === 'charge' && dist0 < 8) || (bull.state === 'runout' && bull.t < 0.9) || (dist0 < 3 && !lost));
    // c'est le joueur qui vise avec la souris (le torero se tourne avec la caméra).
    // Sans souris (clavier seul, téléphone), la caméra suit le taureau toute seule ;
    // avec la souris, elle n'aide que si le taureau, hors du cadre, s'apprête à charger.
    cam.manualT += dt;
    const danger = lost && ['prepare', 'feint', 'charge'].includes(bull.state);
    const assist = vu || !cam.mouseUsed || danger;
    const hold = danger ? 0.6 : 1.5;
    if (cam.manualT < hold || !assist) cam.yawV *= Math.max(0, 1 - dt * 8);
    else if (dist0 > 1.5 && !freeze) {
      // la caméra ne tourne que si le taureau sort d'un cône de ±25° autour de l'axe de visée
      const want = Math.atan2(dx, dz);
      const d = Math.atan2(Math.sin(want - cam.yaw), Math.cos(want - cam.yaw));
      const dz0 = 0.42, ex = Math.abs(d) > dz0 ? d - Math.sign(d) * dz0 : 0;
      const mx = lost ? 2.6 : 1.7;
      cam.yawV += (THREE.MathUtils.clamp(ex * (lost ? 3.5 : 2.4), -mx, mx) - cam.yawV) * Math.min(1, dt * 4);
    } else cam.yawV *= Math.max(0, 1 - dt * 5);
    cam.yaw += cam.yawV * dt;
    const bx = Math.sin(cam.yaw), bz = Math.cos(cam.yaw);
    const rx = bz, rz = -bx;
    const pt = camera.aspect < 0.9, dist = (pt ? 6.4 : 4.4) * cam.zoom;
    // inclinaison : vers le haut, la caméra monte et regarde plus bas (et inversement)
    const h = (pt ? 2.5 : 2.05) * (0.75 + 0.25 * cam.zoom) + cam.pitch * 2.6 * cam.zoom;
    outPos.set(T.x + bx * dist + rx * (pt ? 0.5 : 0.85), h, T.z + bz * dist + rz * (pt ? 0.5 : 0.85));
    outLook.set(T.x - bx * 6 + rx * 0.2, 1.1 - cam.pitch * 1.6, T.z - bz * 6 + rz * 0.2);
    keepOutOfBull(outPos);
    // garder la caméra dans l'arène
    const r = Math.hypot(outPos.x, outPos.z);
    if (r > R - 0.4) { outPos.x *= (R - 0.4) / r; outPos.z *= (R - 0.4) / r; outPos.y += (r - (R - 0.4)) * 0.4; }
  }
  const _p = V(), _l = V(), _wp = V();
  function updateCamera(dt, t) {
    let fov = 50;
    if (cam.mode === 'orbit') {
      const a = t * 0.045;
      _p.set(Math.cos(a) * 27, 9 + Math.sin(t * 0.1) * 1.5, Math.sin(a) * 27); _l.set(0, 2.5, 0);
      cam.pos.lerp(_p, Math.min(1, dt * 2)); cam.look.lerp(_l, Math.min(1, dt * 2));
    } else if (cam.mode === 'toGame') {
      cam.t += dt;
      const u = Math.min(1, cam.t / 2.4), e = u * u * (3 - 2 * u);
      gameCamTarget(_p, _l, dt);
      cam.pos.lerpVectors(cam.from.p, _p, e); cam.look.lerpVectors(cam.from.l, _l, e);
      // arc au-dessus de l'arène pendant la descente
      cam.pos.y += Math.sin(e * Math.PI) * 4;
      if (u >= 1) cam.mode = 'game';
    } else if (cam.mode === 'game') {
      gameCamTarget(_p, _l, dt);
      const k = 1 - Math.exp(-dt * 6);
      cam.pos.lerp(_p, k); cam.look.lerp(_l, 1 - Math.exp(-dt * 8));
      keepOutOfBull(cam.pos);
      const head = bull.head(V());
      const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
      if (bull.state === 'charge') fov = 50 - THREE.MathUtils.clamp((10 - D) / 10, 0, 1) * 6;
    } else if (cam.mode === 'cogida') {
      cam.t += dt;
      const P = torero.rag.active ? torero.rag.get('pelvis', V()) : V().copy(torero.pos).setY(0.8);
      const at = s => V(P.x + s.x * 4.4 - cam.cogDir.x * 1.6, 1.8, P.z + s.z * 4.4 - cam.cogDir.z * 1.6);
      let c = at(cam.cogSide);
      if (Math.hypot(c.x, c.z) > R - 0.7) { const o = at(V().copy(cam.cogSide).negate()); if (Math.hypot(o.x, o.z) < Math.hypot(c.x, c.z)) { cam.cogSide.negate(); c = o; } }
      _p.copy(c); _l.set(P.x, Math.max(0.35, P.y * 0.7), P.z);
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 3.5)); cam.look.lerp(_l, 1 - Math.exp(-dt * 8));
      fov = 44;
      if ((torero.mode === 'stance' && cam.t > 0.5) || !['play', 'ending'].includes(G.state)) cam.mode = 'game';
    } else if (cam.mode === 'cine') {
      cam.cine -= dt; cam.shotT += dt;
      const T = torero.pos, S = cam.cineSide, F = cam.fwd, k = cam.shotT;
      if (cam.shot === 0) { // plan rasant de côté, léger travelling
        _p.set(T.x - S.x * 4.2 + F.x * (1.8 - k * 0.6), 0.75, T.z - S.z * 4.2 + F.z * (1.8 - k * 0.6));
        _l.set(T.x + S.x * 0.7, 1.05, T.z + S.z * 0.7); fov = 38;
      } else if (cam.shot === 1) { // face au taureau, il arrive sur nous
        _p.set(T.x + F.x * 5.2 - S.x * 1.4, 0.55, T.z + F.z * 5.2 - S.z * 1.4);
        _l.set(T.x + S.x * 0.5 - F.x * 1.5, 1.15, T.z + S.z * 0.5 - F.z * 1.5); fov = 34;
      } else { // plongée qui tourne autour de la passe
        const a = Math.atan2(-F.x, -F.z) + k * 0.5;
        _p.set(T.x + Math.sin(a) * 3.6, 5.2, T.z + Math.cos(a) * 3.6);
        _l.set(T.x + S.x * 0.6, 0.4, T.z + S.z * 0.6); fov = 46;
      }
      if (cam.shotT < dt * 1.5) { cam.pos.copy(_p); cam.look.copy(_l); cam.fov = fov; } // coupe franche
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 10)); cam.look.lerp(_l, 1 - Math.exp(-dt * 10));
      if (cam.cine <= 0) cam.mode = 'game';
    } else if (cam.mode === 'entrance') {
      cam.t += dt;
      const P = arena.torilPos, n = V(-P.x, 0, -P.z).normalize(), sd = V(-n.z, 0, n.x);
      _p.copy(P).addScaledVector(n, 7).addScaledVector(sd, 3.2).setY(0.9);
      _l.copy(bull.root.visible ? bull.pos : P).setY(1.1);
      if (cam.t < dt * 1.5) { cam.pos.copy(_p); cam.look.copy(_l); }
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 3)); cam.look.lerp(_l, 1 - Math.exp(-dt * 6));
      fov = 40;
      if (cam.t > 3.0) cam.mode = 'game';
    } else if (cam.mode === 'triumph') {
      cam.t += dt;
      const a = cam.t * 0.32 + cam.yaw, T = torero.pos;
      _p.set(T.x + Math.sin(a) * 5.2, 1.6 + Math.sin(cam.t * 0.4) * 0.3, T.z + Math.cos(a) * 5.2); _l.set(T.x, 1.35, T.z);
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 3)); cam.look.lerp(_l, 1 - Math.exp(-dt * 4));
      fov = 42;
    } else if (cam.mode === 'palco') {
      // plan serré sur la loge du président
      cam.t += dt;
      const F = palco.focus, n = V(-F.x, 0, -F.z).normalize(), sd = V(-n.z, 0, n.x);
      _p.copy(F).addScaledVector(n, 13 - cam.t * 0.5).addScaledVector(sd, 1.6).setY(F.y - 3.2);
      _l.copy(F).setY(F.y + 0.1);
      if (cam.t < dt * 1.5) { cam.pos.copy(_p); cam.look.copy(_l); cam.fov = 24; }
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 6)); cam.look.lerp(_l, 1 - Math.exp(-dt * 6));
      fov = 24;
    } else if (cam.mode === 'ranch') {
      // pâturage : on tourne autour du troupeau, ou autour de la bête choisie
      if (!cam.drag) cam.wa += dt * 0.05;
      const fb = RN.focus != null ? pasture.animal(RN.focus) : null;
      const C = fb ? V().copy(fb.pos).add(PAST) : PAST, d = fb ? 6.5 : 30, h = fb ? 2.2 : 9;
      _p.set(C.x + Math.sin(cam.wa) * d, h, C.z + Math.cos(cam.wa) * d); _l.set(C.x, fb ? 0.9 : 1.5, C.z);
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 2.5)); cam.look.lerp(_l, 1 - Math.exp(-dt * 3));
      fov = camera.aspect < 0.9 ? 40 : 44;
    } else if (cam.mode === 'wardrobe') {
      // vitrine : la caméra tourne doucement autour du torero (ou suit le doigt)
      if (!cam.drag) cam.wa += dt * 0.16;
      const T = torero.pos, tall = camera.aspect < 0.9 || innerWidth <= 700, d = tall ? 8.6 : 4.4;
      _p.set(T.x + Math.sin(cam.wa) * d, 1.4, T.z + Math.cos(cam.wa) * d); _l.set(T.x, 0.98, T.z);
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 5)); cam.look.lerp(_l, 1 - Math.exp(-dt * 5));
      fov = tall ? 36 : 34;
    } else if (cam.mode === 'over') {
      cam.t += dt;
      const T = torero.pos;
      _p.set(T.x + 3 + cam.t * 0.4, 2 + cam.t * 1.4, T.z + 3); _l.set(T.x, 0.5, T.z);
      cam.pos.lerp(_p, 1 - Math.exp(-dt * 1.5)); cam.look.lerp(_l, 1 - Math.exp(-dt * 3));
    }
    if (camera.aspect < 0.9) fov *= 1.25;
    // ne jamais traverser le taureau
    if (bull?.root.visible && cam.mode !== 'cine') {
      const bp = bull.pos, ddx = cam.pos.x - bp.x, ddz = cam.pos.z - bp.z, dd = Math.hypot(ddx, ddz);
      if (dd < 2.2) cam.pos.y += (2.2 - dd) * 0.6 * Math.min(1, dt * 10);
    }
    bokeh.enabled = quality.high && cam.mode === 'cine';
    if (bokeh.enabled) bokeh.uniforms.focus.value = cam.pos.distanceTo(torero.pos);
    cam.fov += (fov - cam.fov) * Math.min(1, dt * 4);
    camera.fov = cam.fov; camera.updateProjectionMatrix();
    camera.position.copy(cam.pos);
    if (G.shake > 0 && !reduced) {
      camera.position.x += (Math.random() - 0.5) * G.shake * 0.35;
      camera.position.y += (Math.random() - 0.5) * G.shake * 0.35;
      G.shake = Math.max(0, G.shake - dt * 1.8);
    }
    camera.lookAt(cam.look);
  }

  // ---------- interface
  const heartSvg = on => `<svg viewBox="0 0 24 24" class="${on ? '' : 'off'}" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" fill="#c2185b" stroke="#ffe2a8" stroke-width="1.4"/></svg>`;
  let lastHud = '';
  function hud() {
    const left = Math.max(0, Math.ceil((G.mode === 'tienta' ? TIENTA : FAENA) - G.faenaT));
    const key = [G.hearts, G.score, G.combo, G.round, Math.round(G.ovation), G.mode, left].join('|');
    if (key === lastHud) return; lastHud = key;
    $('hearts').innerHTML = [0, 1, 2].map(i => heartSvg(i < G.hearts)).join('');
    $('score').textContent = G.score.toLocaleString('fr-FR');
    $('combo').textContent = G.combo >= 2 ? `Série ×${mult()}` : '';
    if (G.mode === 'career') {
      $('round').textContent = `Taureau ${G.round}/3 · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      $('round').classList.toggle('late', G.avisos > 0);
    } else if (G.mode === 'tienta') { const l = Math.max(0, Math.ceil(TIENTA - G.faenaT)); $('round').textContent = `Tienta · ${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`; $('round').classList.toggle('late', l < 15); }
    else { $('round').textContent = `Manche ${G.round}`; $('round').classList.remove('late'); }
    $('meter').style.width = Math.min(100, G.ovation) + '%';
  }
  function feedback(text, sub = '', bad = false) {
    const el = $('fb');
    el.innerHTML = '';
    el.append(text);
    if (sub) { const s = document.createElement('small'); s.textContent = sub; el.append(s); }
    el.className = bad ? 'bad' : '';
    void el.offsetWidth; el.classList.add('show');
  }
  function banner(title, sub, dur = 2.4) {
    $('bTitle').textContent = title; $('bSub').textContent = sub || '';
    $('banner').classList.add('on'); later(dur, () => $('banner').classList.remove('on'));
  }
  let hintTxt = '';
  function hint(t) { if (t === hintTxt) return; hintTxt = t; $('hint').textContent = t; $('hint').style.opacity = t ? 1 : 0; }
  const show = (id, on) => { $(id).hidden = !on; };
  const mult = () => Math.min(5, 1 + Math.floor(G.combo / 2));
  const bars = on => $('bars').classList.toggle('on', on);

  function slowmo(scale, realDur) { G.slowTo = scale; G.slowT = realDur; }

  // ---------- règles
  // caractère et vitesse du taureau (selon la corrida, ou la manche du défi)
  function applyBull(info) {
    const t = TEMPERS[info.temper];
    const base = G.mode === 'career' ? 8.6 + CORRIDAS[G.ci].speed : Math.min(13, 8.6 + (G.round - 1) * 0.9);
    bull.setMutations(info.muts || []);
    bull.sense = 0; bull.learn = G.diff === 'aficionado' ? 0.1 : 0.05; G.senseMsg = false;
    bull.vmax = Math.min(15, (base + t.vmax) * bull.mod.vmax);
    bull.setTemper(t);
    bull.setCoat(info.coat);
  }
  function leftOf(yaw) { return V(Math.cos(yaw), 0, -Math.sin(yaw)); }
  // fenêtres (s avant l'impact) : Bien, Superbe, ¡Olé! — plus courtes en Aficionado
  const WINS = { novice: [0.85, 0.48, 0.27], aficionado: [0.7, 0.38, 0.19] };
  let WIN = WINS.novice;

  function doPass(side, kind = 'veronica') {
    if (G.chicArmed) { kind = 'chic'; }
    if (G.state !== 'play' || !torero) return;
    if (G.capeLost) { hint('Ramasse d’abord ta cape : marche dessus'); return; }
    const charging = bull.state === 'charge' && !bull.lured;
    if (charging && !torero.canMove) { G.buffer = { side, t: 0.22 }; return; }
    if (!charging) {
      if (torero.mode === 'stance') {
        torero.cite(); audio.whoosh(0.4);
        if (bull.state === 'prepare') bull.t = Math.max(bull.t, bull.prep - 0.45);
      }
      return;
    }
    const fy = Math.atan2(bull.pos.x - torero.pos.x, bull.pos.z - torero.pos.z);
    if (!torero.pass(side, fy, kind)) return;
    G.passKind = kind; G.chicArmed = false; $('tC')?.classList.remove('on');
    audio.whoosh(1);
    const head = bull.head(V());
    const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
    const tti = (D - bull.goreR(torero.pos)) / Math.max(bull.speed, 4);
    G.idleT = 0;
    if (tti > WIN[0]) { G.pending = 0; G.bs.miss++; audio.whistles(0.25, 1.2); feedback('Trop tôt !', 'Esquive avec Espace', true); G.ovation = Math.max(0, G.ovation - 5); return; }
    G.pending = tti <= WIN[2] ? 3 : tti <= WIN[1] ? 2 : 1;
    // le taureau apprend : plus la faena dure, plus il risque de voir l'homme derrière une cape mal placée
    if (Math.random() < bull.sense * [0, 0.6, 0.25, 0.08][G.pending]) {
      G.pending = 0; G.combo = 0;
      feedback('¡Cuidado!', 'Il a vu l’homme derrière la cape : esquive !', true);
      hint(coarse ? 'Touche Esquive !' : 'ESPACE !');
      return;
    }
    G.passA0 = Math.max(0.5, V().subVectors(torero.pos, head).dot(bull.fwd));
    bull.lure(leftOf(fy).multiplyScalar(side));
  }
  function doDodge() {
    if (G.state !== 'play') return;
    if (torero.mode === 'pass' && bull.lured) return; // la passe est bonne : pas besoin de fuir
    const away = V().subVectors(torero.pos, bull.pos).setY(0).normalize();
    const side = V(-away.z, 0, away.x).multiplyScalar(move.lengthSq() > 0.1 && move.dot(V(-away.z, 0, away.x)) < 0 ? -1 : 1);
    if (torero.dodge(side.addScaledVector(away, 0.3))) { audio.whoosh(0.6); dust.emit(torero.pos, 12, 0.4, 0.8); }
  }
  function doDesplante() {
    if (G.state !== 'play') return;
    const far = bull.pos.distanceTo(torero.pos) > 6 && ['prepare', 'recover', 'runout'].includes(bull.state);
    if (G.combo < 2) { feedback('Pas encore', 'Enchaîne 2 passes avant de saluer', true); return; }
    if (!far || G.desplante) return;
    if (!torero.desplante()) return;
    G.desplante = true; G.bs.desp++;
    const pts = 150 * mult();
    G.score += pts; G.ovation += 10;
    crowd.cheer(0.8, 2.5); audio.cheer(1, 3);
    feedback('Desplante !', `+${pts}`);
    checkTriumph();
  }

  const ctx = {
    get torero() { return torero; },
    onPrepare() {
      // sans cape, le taureau ne laisse pas le temps de souffler
      if (G.capeLost) { bull.prep = Math.min(bull.prep, 1.1); hint(coarse ? 'Sans cape ! Il va charger : touche Esquive' : 'Sans cape ! Il va charger : ESPACE pour esquiver'); return; }
      const tut = G.round === 1 && G.charges < 3 && (G.mode === 'endless' || G.ci === 0);
      if (tut) hint('Il gratte le sol… attends sa charge');
      else if (!G.hinted && G.info && G.info.temper !== 'noble') {
        G.hinted = true;
        const t = TEMPERS[G.info.temper];
        hint(t.stubborn ? `${t.label} : provoque-le avec ${coarse ? '◀ ou ▶' : 'J ou L'} pour qu'il charge` : `${t.label} : ${t.desc.toLowerCase()}`);
      }
    },
    onFeint() { audio.snort(); dust.emit(bull.pos, 10, 0.3, 0.8, 0.9); if (!G.feintHint) { G.feintHint = true; hint('Fausse charge ! Attends la vraie'); } },
    onPaw(p) { dust.emit(p, 8, 0.25, 0.7, 0.8); if (Math.random() < 0.5) audio.snort(); },
    onCharge() {
      G.charges++; G.bs.charges++; audio.snort(); G.dodgeSlow = false;
      if (bull.sense > 0.3 && !G.senseMsg && !G.capeLost) { G.senseMsg = true; later(0.1, () => feedback('Il apprend…', 'Termine ta faena avant qu’il devienne trop malin', true)); }
      if (G.capeLost) hint(coarse ? 'Il charge ! Esquive au dernier moment' : 'Il charge ! ESPACE au dernier moment');
      else if (G.round === 1 && G.charges < 4 && (G.mode === 'endless' || G.ci === 0)) hint(coarse ? 'Il charge ! Touche ◀ ou ▶ quand il entre dans le cercle doré' : 'Il charge ! J / L (ou clic) quand il entre dans le cercle doré');
      else hint('');
    },
    onHoof(p, sp) {
      dust.emit(p, 3, 0.35, 1.0, 1.0, 2.0);
      const d = p.distanceTo(camera.position);
      if (Math.random() < 0.55) audio.hoof(Math.min(1, 8 / (d + 2)) * (sp / 10));
    },
    onNear() {
      if (G.pending === 3 && !reduced) {
        slowmo(0.28, 1.15);
        cam.mode = 'cine'; cam.cine = 1.25; cam.cineSide.copy(bull.lureSide); cam.fwd.copy(bull.fwd);
        cam.shotT = 0; cam.shot = (cam.shot + 1 + Math.floor(Math.random() * 2)) % 3;
        bars(true); later(1.0, () => { if (G.state === 'play') bars(false); });
      }
    },
    onPassed(lat, lured) {
      hint('');
      if (lured && G.pending) {
        const q = G.pending; G.pending = 0;
        const close = lat < 1.45 + bull.mod.reach + (bull.size - 1) * 0.8;
        G.combo++; G.passes++; if (q === 3) G.oles++;
        const chic = G.passKind === 'chic';
        const bs = G.bs; bs.passes++; bs.q += q; if (q === 3) bs.ole++; if (chic) bs.chic++; bs.bestCombo = Math.max(bs.bestCombo, G.combo);
        const pts = Math.round([0, 100, 250, 500][q] * (close ? 1.3 * bull.mod.close : 1) * mult() * (G.diff === 'aficionado' ? 1.25 : 1) * (chic ? 1.5 : 1));
        G.score += pts;
        G.ovation += [0, 9, 15, 24][q] + (close ? 3 : 0);
        G.desplante = false;
        const label = chic ? ['', 'Chicuelina', 'Belle chicuelina !', '¡Chicuelina, olé!'][q] : ['', 'Bien', 'Superbe !', '¡Olé!'][q];
        feedback(label, `+${pts}${close ? ' · au ras de la cape' : ''}${G.combo >= 2 ? ` · série ×${mult()}` : ''}`);
        if (q >= 2) { audio.ole(q === 3 ? 1.2 : 0.8); crowd.cheer(q === 3 ? 1 : 0.6, q === 3 ? 3 : 2); }
        if (G.combo === 4 && !bs.chant) { bs.chant = true; later(1.4, () => audio.chant(1, 0.8)); }
        if (G.combo === 6 && !bs.ola) { bs.ola = true; crowd.ola(7); }
        else { audio.cheer(0.5, 1.5); crowd.cheer(0.3, 1.2); }
        checkTriumph();
      } else if (!lured && G.capeLost) {
        // esquive sans cape : la foule adore
        G.bs.quiebros++; G.ovation += 6; G.score += 150; feedback('¡Quiebro!', '+150 · cours chercher ta cape'); audio.cheer(0.8, 2); crowd.cheer(0.6, 1.6);
      } else if (!lured) {
        G.combo = 0; G.bs.miss++; audio.whistles(0.35, 1.4); feedback('Esquivé', 'La foule siffle un peu', true); G.ovation = Math.max(0, G.ovation - 4);
      }
    },
    onGore(dir) {
      G.pending = 0;
      // la corne frappe : jet de sang, la poupée physique s'envole
      const w = torero.gore(dir, Math.min(1.5, (0.95 + Math.min(0.25, bull.speed / 40)) * bull.mod.power));
      G.wound = w; G.bleed = 1; G.pooled = false; G.capeLost = true; G.capeMsg = false; G.capeGrace = 1.4;
      // caméra de côté qui suit la chute (du côté où elle se trouve déjà)
      const td = torero.tossDir, sdv = V(-td.z, 0, td.x);
      if (sdv.dot(V().subVectors(cam.pos, torero.pos)) < 0) sdv.negate();
      cam.mode = 'cogida'; cam.t = 0; cam.cogSide = sdv; cam.cogDir = td.clone();
      if (save.blood === false) torero.clearWounds();
      const wp = torero.woundPos(w, V());
      blood.burst(wp, V().copy(dir).setY(0.9), 70, 5.5, 0.5);
      blood.burst(wp, V(0, 1, 0), 25, 3, 0.8);
      G.hearts--; G.combo = 0; G.ovation = Math.max(0, G.ovation - 18); G.bs.cogidas++;
      G.shake = 1; G.red = 1;
      audio.thud(); audio.gasp();
      slowmo(0.35, 0.7);
      feedback('¡Cogida!', G.hearts > 0 ? 'Relève-toi !' : '', true);
      dust.emit(torero.pos, 40, 0.8, 1.5, 1.4);
      if (G.hearts <= 0) { G.state = 'ending'; hint(''); later(2.2, G.mode === 'career' ? () => finishCorrida(true) : G.mode === 'tienta' ? () => endTienta('cogida') : gameOver); }
    },
    onExited() { arena.setToril(false); },
  };

  // ---------- fin d'un taureau : verdict de la foule, tour d'honneur, taureau suivant
  function checkTriumph() {
    if (G.ovation < 100 || G.state !== 'play') return;
    G.ovation = 100;
    endBull('triumph');
  }
  const sevNow = () => G.mode === 'career' ? CORRIDAS[G.ci].sev : Math.min(1, (G.round - 1) * 0.12);
  const freshStats = () => ({ passes: 0, q: 0, ole: 0, bestCombo: 0, chic: 0, quiebros: 0, desp: 0, cogidas: 0, miss: 0, charges: 0 });
  function meetBull(info) {
    const k = info.name + '|' + info.ranch;
    if (!save.bullsMet.some(b => b.k === k)) save.bullsMet.push({ k, name: info.name, ranch: info.ranch, temper: info.temper, coat: info.coat, kg: info.kg, muts: info.muts || [] });
  }
  function endBull(res) {
    if (G.mode === 'tienta') { endTienta(res); return; }
    G.state = 'triumph'; hint(''); G.buffer = null;
    const j = judge({ st: G.bs, ovation: G.ovation, res, sev: sevNow(), avisos: G.avisos, info: G.info });
    G.results.push({ info: G.info, res, j, st: { ...G.bs } });
    G.ears = (G.ears || 0) + j.ears + (j.rabo ? 1 : 0);
    meetBull(G.info);
    if (j.orange) pardon(G.info);
    const so = soldOutcome(save, G.info, j);
    if (so) { writeSave(save); later(petitionDelay(res, j) + 1.5, () => feedback(`Ton toro : ${so.msg || 'combat terminé'}`, so.prime ? `+${fmt(so.prime)} pesetas pour ton élevage` : '')); }
    const R0 = RESULTS[res], title = trophyTitle(j);
    G.score += j.ears * 600 * G.round + (j.rabo ? 1500 : 0) + (j.blue ? 300 : 0) + (j.orange ? 2500 : 0);
    bull.exit(arena.torilPos); arena.setToril(true);
    // la foule agite ses mouchoirs blancs pour demander les trophées, puis le président tranche
    const petition = res === 'triumph' || res === 'ovation' || j.flags.length > 0;
    const t0 = petition ? 3.0 : 0;
    if (petition) {
      crowd.wave(true); crowd.cheer(0.7, 3); audio.cheer(0.8, 3);
      banner('La foule réclame', 'Les mouchoirs blancs s’agitent vers la présidence…', 1.4);
      later(1.1, () => {
        palco.show(j.flags.length ? j.flags : [], 5);
        if (!reduced) { cam.mode = 'palco'; cam.t = 0; bars(true); }
        if (!j.flags.length) audio.gasp();
        if (j.ears) audio.clarin('call');
      });
      later(2.0, () => {
        const sub = [`Note ${j.note.toFixed(1)}/10`, j.blue ? 'mouchoir bleu : honneur au taureau' : '', j.orange ? `${G.info.name} retourne vivant à l’élevage` : ''].filter(Boolean).join(' · ');
        if (title) banner(title, sub, 3.2);
        else banner(j.refused ? 'Le président refuse' : G.avisos >= 3 ? 'Troisième avis' : R0.label, j.refused ? `${sub} · la foule siffle la présidence` : sub, 3);
        if (j.refused) { crowd.cheer(0.4, 2); audio.whistles(1, 3); }
        if (j.ears) later(1.2, () => audio.chant(2, 1));
      });
    }
    later(t0, () => {
      if (res === 'triumph' || j.ears) {
        const T = torero.pos;
        torero.triumph();
        crowd.wave(true); crowd.cheer(1, 7);
        petals.burst(T, 120 + 80 * j.ears);
        audio.clarin('triumph'); audio.cheer(1.2, 5);
        cam.mode = 'triumph'; cam.t = 0; cam.yaw = Math.atan2(cam.pos.x - T.x, cam.pos.z - T.z);
        bars(true);
        if (!petition) banner('¡Triunfo!', `${G.info.name} · ${R0.sub}`, 3.6);
        G.score += 1000 * G.round;
        later(3.8, () => { bars(false); startVuelta(res, j); });
      } else {
        if (cam.mode === 'palco') cam.mode = 'game';
        bars(false);
        if (!petition) banner(R0.label, `${G.info.name} · ${R0.sub} · note ${j.note.toFixed(1)}/10`, 2.8);
        if (res === 'silence') { audio.clarin('fail'); audio.whistles(G.avisos >= 3 ? 1 : 0.7, 2.5); later(3.4, nextBull); }
        else {
          crowd.cheer(res === 'ovation' ? 0.8 : 0.5, 3); audio.cheer(res === 'ovation' ? 1 : 0.6, 3);
          later(2.6, () => startVuelta(res, j));
        }
      }
    });
  }
  const petitionDelay = (res, j) => (res === 'triumph' || res === 'ovation' || j.flags.length) ? 3 : 0;
  // taureau gracié : il rentre à l'élevage (il servira d'étalon)
  function pardon(info) {
    save.indultos = save.indultos || [];
    if (!save.indultos.some(b => b.name === info.name && b.ranch === info.ranch)) save.indultos.push({ name: info.name, ranch: info.ranch, temper: info.temper, coat: info.coat, kg: info.kg, muts: info.muts || [] });
    writeSave(save);
  }
  function pickItem(res) {
    const r = Math.random();
    if (res === 'palmas') return r < 0.85 ? 'rose' : 'panuelo';
    if (res === 'ovation') return r < 0.62 ? 'rose' : r < 0.84 ? 'panuelo' : r < 0.94 ? 'abanico' : 'sombrero';
    return r < 0.48 ? 'rose' : r < 0.65 ? 'panuelo' : r < 0.81 ? 'abanico' : r < 0.98 ? 'sombrero' : 'clavel';
  }
  // tour d'honneur : la foule lance des objets, le torero court les ramasser
  function startVuelta(res, j) {
    const R0 = RESULTS[res], ears = j ? j.ears + (j.rabo ? 1 : 0) : 0;
    const dur = Math.max(R0.vuelta, ears ? 9 + ears * 3 : 0);
    G.state = 'vuelta'; G.vueltaT = dur; G.vueltaMax = dur;
    torero.mode = 'stance'; torero.t = 0;
    cam.mode = 'game'; cam.yawV = 0;
    crowd.wave(true); crowd.cheer(0.7, R0.vuelta); if (ears) crowd.ola(8);
    hint(coarse ? 'Tour d’honneur : ramasse ce que la foule te lance !' : 'Tour d’honneur : cours (Maj) ramasser ce que la foule te lance !');
    const n = R0.throw + ears * 5, span = Math.min(4.5, dur * 0.45);
    G.toThrow = n;
    for (let i = 0; i < n; i++) later(0.3 + i * (span / n) + Math.random() * 0.2, () => {
      if (G.state !== 'vuelta') return;
      G.toThrow--;
      throwables.throw(pickItem(ears >= 2 ? 'triumph' : ears ? 'ovation' : res), torero.pos);
    });
    show('vuelta', true); vueltaHud();
  }
  function onPick(type) {
    G.got[type] = (G.got[type] || 0) + 1;
    audio.pick(type === 'clavel');
    if (type === 'clavel') feedback('Œillet d’or !', `objet rare · +${ITEMS.clavel.value} pesetas`);
    vueltaHud(type);
  }
  function vueltaHud(bump) {
    $('vuT').textContent = `${Math.max(0, Math.ceil(G.vueltaT))} s`;
    const html = b => Object.keys(ITEMS).filter(k => G.got[k]).map(k => `<span class="${k === b ? 'bump' : ''}">${icon(k)}${G.got[k]}</span>`).join('');
    const base = html(), el = $('vuItems');
    if (bump) { el.innerHTML = html(bump); el.dataset.h = base; }
    else if (el.dataset.h !== base) { el.innerHTML = base; el.dataset.h = base; }
  }
  function endVuelta() {
    G.state = 'between';
    throwables.fadeAll(); crowd.wave(false); hint(''); show('vuelta', false);
    later(0.9, nextBull);
  }
  function nextBull() {
    if (G.mode === 'career' && G.round >= 3) { finishCorrida(false); return; }
    G.round++; G.ovation = 0; G.combo = 0; G.desplante = false; G.faenaT = 0; G.avisos = 0;
    G.hearts = Math.min(3, G.hearts + 1);
    G.state = 'play';
    torero.mode = 'stance';
    cam.mode = 'game';
    startBull();
  }
  function startBull() {
    G.info = G.mode === 'career' ? G.bulls[G.round - 1] : G.mode === 'tienta' ? G.tienta.info : endlessBull(G.round);
    G.hinted = false; G.feintHint = false; G.faenaT = 0; G.avisos = 0; G.capeLost = false; G.bs = freshStats(); G.idleT = 0;
    applyBull(G.info);
    if (G.info.tienta) { const k = G.info.sex === 'f' ? 0.84 : 0.92; bull.root.scale.multiplyScalar(k); bull.size *= k; bull.len *= k; }
    setDivisa(G.info);
    arena.setToril(true);
    audio.clarin('call');
    const t = TEMPERS[G.info.temper], mu = (G.info.muts || []).filter(k => k !== 'legende');
    if (G.info.legend) {
      banner(`${G.info.name}, le légendaire`, `${t.label} · ${G.info.kg} kg · ${G.info.ranch}`, 3.6);
      later(3.2, () => feedback('Taureau légendaire !', MUTS.legende.desc));
      save.legendMet = true; writeSave(save);
    } else if (G.info.tienta) banner(`Tienta : ${G.info.name}`, `${t.label} · montre sa bravoure en 1 minute`, 3);
    else if (G.info.mine) banner(G.info.name, `Ton toro ! ${t.label} · ${G.info.kg} kg · ${G.info.ranch}`, 3.2);
    else banner(G.info.name, `${t.label} · ${G.info.kg} kg · ${G.info.ranch}${mu.length ? ' · ' + mu.slice(-3).map(mutLabel).join(', ') + (mu.length > 3 ? ` +${mu.length - 3}` : '') : ''}`, 3);
    // défi sans fin : annonce la nouvelle mutation de la manche
    if (G.mode === 'endless' && G.info.fresh) later(3.1, () => feedback(`Mutation : ${mutLabel(G.info.fresh)} !`, MUTS[G.info.fresh].desc));
    later(1.6, () => {
      const aim = V().copy(torero.pos).add(V(2.5, 0, 5));
      bull.enter(arena.torilPos.clone(), aim);
      audio.cheer(0.7, 2);
      if (!reduced && cam.mode !== 'toGame') { cam.mode = 'entrance'; cam.t = 0; bars(true); later(2.9, () => bars(false)); }
    });
    later(4.5, () => arena.setToril(false));
  }

  function startGame(mode = 'endless', ci = 0) {
    audio.start();
    Object.assign(G, {
      mode, ci, bulls: mode === 'career' ? injectSold(save, ci, bullsOf(ci, !save.legendMet)) : null, results: [], got: {}, faenaT: 0, avisos: 0, info: null,
      ears: 0, bs: freshStats(),
      state: 'play', score: 0, hearts: 3, round: 1, combo: 0, ovation: 0, passes: 0, oles: 0, pending: 0, desplante: false, charges: 0,
      diff: save.diff === 'aficionado' ? 'aficionado' : 'novice',
    });
    WIN = WINS[G.diff];
    G.bandT = mode === 'career' ? 7 : 0; G.idleT = 0;
    timers.length = 0;
    petals.clear(); throwables.clear(); crowd.wave(false); blood.clear(); torero.clearWounds(); G.wound = null;
    bull.state = 'hidden'; bull.root.visible = false;
    torero.reset(V(-3, 0, 0), Math.PI / 2);
    cape.pinWeight = 1;
    torero.update(0, V(), null);
    cape.reset(torero.handL, torero.handR);
    cam.mode = 'toGame'; cam.t = 0; cam.yawV = 0; cam.from = { p: cam.pos.clone(), l: cam.look.clone() };
    G.buffer = null;
    cam.yaw = Math.atan2(torero.pos.x - arena.torilPos.x, torero.pos.z - arena.torilPos.z);
    ['title', 'over', 'help', 'credits', 'pause', 'career', 'results', 'vuelta', 'wardrobe', 'ranch'].forEach(id => show(id, false));
    $('resAgain').hidden = false;
    show('hud', true); show('pauseBtn', true); show('touch', coarse);
    lastHud = ''; hint(''); bars(false);
    cam.pitch = 0; cam.manualT = 99;
    lockMouse();
    if (!coarse) later(mode === 'career' ? 3 : 1.2, () => { if (G.state === 'play' && !hintTxt) { hint('Bouge la souris pour tourner la caméra · molette : zoom'); later(4, () => { if (hintTxt.startsWith('Bouge la souris')) hint(''); }); } });
    if (mode === 'career') {
      const c = CORRIDAS[ci];
      banner(c.name, `${save.apodo} · ${c.place} · présidence ${sevLabel(c.sev)}`, 2.4);
      later(2.5, startBull);
    } else startBull();
  }
  const itemsValue = got => Object.keys(got).reduce((s, k) => s + got[k] * ITEMS[k].value, 0);
  const fmt = n => n.toLocaleString('fr-FR');
  function bankItems() { for (const k in G.got) save.items[k] = (save.items[k] || 0) + G.got[k]; }

  // fin de la corrida : bilan, cachet, objets, déblocage de la suivante
  function finishCorrida(failed) {
    if (G.state === 'results') return;
    audio.band(false);
    G.state = 'results';
    const c = CORRIDAS[G.ci];
    if (failed && G.info && G.results.length < G.round) { G.results.push({ info: G.info, res: 'cogida' }); meetBull(G.info); }
    const fee = failed ? Math.round(c.fee / 2) : c.fee, pts = Math.round(G.score / 20), obj = itemsValue(G.got);
    const ears = G.ears || 0, trophies = Math.round(ears * c.fee * 0.3);
    const total = fee + pts + obj + trophies;
    const tri = G.results.filter(r => r.res === 'triumph').length, grande = !failed && ears >= 2;
    const before = save.unlocked;
    save.money += total; bankItems();
    save.corridas++; save.triumphs += tri; save.record = Math.max(save.record, G.score); G.best = save.record;
    const b = save.best[c.id] || { tri: 0, score: 0, done: false };
    save.best[c.id] = { tri: Math.max(b.tri, tri), score: Math.max(b.score, G.score), done: b.done || !failed };
    if (!failed) save.unlocked = Math.max(save.unlocked, Math.min(CORRIDAS.length, G.ci + 2));
    writeSave(save);
    hint(''); show('vuelta', false);
    if (failed) { cam.mode = 'over'; cam.t = 0; audio.clarin('fail'); bull.exit(arena.torilPos); arena.setToril(true); }
    else {
      const T = torero.pos;
      if (tri || ears) { torero.triumph(); crowd.wave(true); crowd.cheer(1, 5); audio.clarin('triumph'); if (grande) { petals.burst(T, 260); audio.chant(3, 1.1); crowd.ola(10); } }
      cam.mode = 'triumph'; cam.t = 0; cam.yaw = Math.atan2(cam.pos.x - T.x, cam.pos.z - T.z);
    }
    later(1.5, () => {
      $('resNext').textContent = 'Continuer'; $('resAgain').hidden = false;
      $('resTitle').textContent = failed ? 'À l’infirmerie' : grande ? 'Sortie par la grande porte !' : ears || tri ? 'Belle corrida' : 'Corrida terminée';
      $('resPlace').textContent = `${save.apodo} · ${c.name} · ${c.place}`;
      $('resBulls').innerHTML = G.results.map(r => {
        const R0 = RESULTS[r.res], j = r.j;
        const tro = j ? (j.orange ? 'Indulto' : trophyShort(j)) : '';
        const head = `<span><b>${r.info.name}</b> <small>${TEMPERS[r.info.temper].label} · ${r.info.kg} kg</small></span><em class="r${tro ? 3 : R0.rank}">${tro || R0.label}${j ? ` <i class="nt">${j.note.toFixed(1)}</i>` : ''}</em>`;
        const flags = j ? j.flags.map(f => `<i class="pz ${f}" title="mouchoir"></i>`).join('') : '';
        const det = j && r.res !== 'cogida' ? `<div class="jd">${flags}${j.notes.length ? j.notes.join(' · ') : 'faena sans relief'}</div>` : '';
        return `<li>${head}${det}</li>`;
      }).join('');
      const items = Object.keys(ITEMS).filter(k => G.got[k]);
      $('resItems').innerHTML = items.length ? items.map(k => `<span>${icon(k)} ${G.got[k]} ${G.got[k] > 1 ? ITEMS[k].plural.toLowerCase() : ITEMS[k].label.toLowerCase()}</span>`).join('') : '<span class="none">Aucun objet ramassé</span>';
      $('resMoney').innerHTML = `<li><span>Cachet${failed ? ' (moitié)' : ''}</span><b>${fmt(fee)}</b></li><li><span>Points (${fmt(G.score)})</span><b>${fmt(pts)}</b></li><li><span>Objets</span><b>${fmt(obj)}</b></li>${trophies ? `<li><span>Trophées (${ears} oreille${ears > 1 ? 's' : ''})</span><b>${fmt(trophies)}</b></li>` : ''}<li class="tot"><span>Total</span><b>+${fmt(total)} pesetas</b></li>`;
      $('resUnlock').textContent = save.unlocked > before ? `Nouvelle corrida débloquée : ${CORRIDAS[save.unlocked - 1].name}` : failed ? 'Termine les 3 taureaux pour débloquer la corrida suivante.' : '';
      show('results', true); show('hud', false); show('touch', false); show('pauseBtn', false);
      $('resNext').focus();
    });
  }
  function gameOver() {
    audio.band(false);
    G.state = 'over';
    cam.mode = 'over'; cam.t = 0;
    audio.clarin('fail');
    const earned = Math.round(G.score / 20) + itemsValue(G.got);
    save.money += earned; bankItems();
    if (G.score > G.best) { G.best = G.score; try { localStorage.setItem('ole.best', String(G.best)); } catch {} }
    save.record = Math.max(save.record, G.best);
    writeSave(save);
    later(1.6, () => {
      $('overScore').textContent = fmt(G.score);
      $('overSub').textContent = `Manche ${G.round} · ${G.passes} passe${G.passes > 1 ? 's' : ''} · ${G.oles} « ¡Olé! » · record : ${fmt(G.best)}`;
      $('overMoney').textContent = `+${fmt(earned)} pesetas`;
      show('over', true); show('hud', false); show('touch', false); show('pauseBtn', false);
      bull.exit(arena.torilPos); arena.setToril(true);
    });
  }
  function toTitle() {
    audio.band(false);
    G.state = 'title'; cam.mode = 'orbit';
    timers.length = 0; throwables.clear(); crowd.wave(false);
    ['over', 'pause', 'hud', 'touch', 'pauseBtn', 'career', 'results', 'vuelta', 'wardrobe', 'ranch'].forEach(id => show(id, false));
    show('title', true);
    $('bestLine').textContent = [save.apodo, G.best ? `Record : ${fmt(G.best)} points` : '', save.money ? `${fmt(save.money)} pesetas` : ''].filter(Boolean).join(' · ');
    bars(false); hint('');
  }

  // ---------- vestiaire : essayer, acheter, porter
  const W = { tab: 'traje', sel: null, from: 'title' };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function applyLook(sel) { const l = lookOf(sel); torero.setLook(l.torero); cape.setColors(l.cape.front, l.cape.back); }
  const MOTIF_SVG = {
    0: '<path d="M4 30c6-12 12 2 18-8s12 0 14-6M6 14c5 4 10-6 15-1s9 8 14 3" stroke="#e7b53f" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    1: [[12, 12], [32, 14], [20, 30], [36, 34], [6, 34]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="2.6" ry="4.6" transform="rotate(${a}) translate(0 -4)" fill="#e7b53f"/>`).join('')}<circle r="1.8" fill="#7a0c16"/></g>`).join(''),
    2: [6, 18, 30].map(x => `<path d="M${x} 40c-5-8 2-12 0-22 6 6 9 14 4 22z" fill="#e7b53f"/>`).join(''),
    3: '<path d="M0 22 11 11 22 22 33 11 44 22M0 22l11 11 11-11 11 11 11-11M11 0 0 11M33 0l11 11M11 44 0 33M33 44l11-11" stroke="#e7b53f" stroke-width="2.4" fill="none"/>',
  };
  function chip(cat, it) {
    if (cat === 'traje' || cat === 'peau') return `<span class="chip" style="background:${it.hex}"></span>`;
    if (cat === 'bordado') return `<span class="chip" style="background:linear-gradient(135deg,${css(it.rgb.map(v => v * 2.2 + 0.05))},${css(it.rgb)} 55%,${css(it.rgb.map(v => v * 0.35))})"></span>`;
    if (cat === 'cape') return `<span class="chip" style="background:linear-gradient(135deg,${css(it.front)} 50%,${css(it.back)} 50%)"></span>`;
    if (cat === 'motif') return `<svg class="chip" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="#7d0a17"/>${MOTIF_SVG[it.n]}</svg>`;
    // montera
    return `<svg class="chip" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="#3a2a22"/><path d="M8 30q0-14 14-14t14 14z" fill="#0c0b0b"/><circle cx="10" cy="27" r="6" fill="#0c0b0b"/><circle cx="34" cy="27" r="6" fill="#0c0b0b"/>${it.trim >= 1 ? '<path d="M6 30h32" stroke="#e7b53f" stroke-width="2.6"/>' : ''}${it.trim >= 2 ? '<circle cx="5" cy="29" r="3.4" fill="#e7b53f"/><circle cx="39" cy="29" r="3.4" fill="#e7b53f"/>' : ''}</svg>`;
  }
  function priceTxt(it) { return [it.price ? `${fmt(it.price)} pesetas` : '', it.clavel ? `${it.clavel} œillets d’or` : ''].filter(Boolean).join(' + ') || 'Gratuit'; }
  function wardrobeFrame(on) {
    if (!on) { camera.clearViewOffset(); return; }
    const W0 = innerWidth, H0 = innerHeight;
    if (W0 <= 700 || W0 / H0 < 0.9) camera.setViewOffset(W0, H0, 0, H0 * 0.28, W0, H0);
    else camera.setViewOffset(W0, H0, (Math.min(430, W0 * 0.42) + 16) / 2, 0, W0, H0);
  }
  function openWardrobe(from) {
    audio.start();
    W.from = from; W.sel = { ...save.look };
    G.state = 'wardrobe';
    ['title', 'career', 'results', 'over'].forEach(id => show(id, false));
    timers.length = 0; throwables.clear(); crowd.wave(false);
    bull.state = 'hidden'; bull.root.visible = false;
    torero.reset(V(0, 0, 0), 2.2); torero.clearWounds(); blood.clear(); G.wound = null;
    torero.mode = 'show';
    torero.update(0, V(), null); cape.pinWeight = 1; cape.reset(torero.handL, torero.handR);
    cam.mode = 'wardrobe'; cam.wa = torero.yaw + 0.45; cam.drag = null;
    wardrobeFrame(true);
    show('wardrobe', true);
    renderWardrobe();
    $('wBack').focus();
  }
  function closeWardrobe() {
    applyLook(save.look); wardrobeFrame(false); torero.mode = 'stance';
    show('wardrobe', false); cam.drag = null;
    if (W.from === 'career') { cam.mode = 'orbit'; openCareer(); } else toTitle();
  }
  function renderWardrobe() {
    $('wMoney').textContent = `${fmt(save.money)} pesetas`;
    $('wClavel').innerHTML = `${icon('clavel')} ${save.items.clavel || 0} œillet${(save.items.clavel || 0) > 1 ? 's' : ''} d’or`;
    $('wTabs').innerHTML = [...CATS, 'apodo'].map(k => `<button role="tab" aria-selected="${k === W.tab}" data-t="${k}">${k === 'apodo' ? 'Surnom' : SHOP[k].label}${k !== 'apodo' && !owns(save, k, W.sel[k]) ? '<i class="trial" title="Essai pas encore acheté"></i>' : ''}</button>`).join('');
    if (W.tab === 'apodo') {
      $('wGrid').innerHTML = `<label class="wap">Ton nom de torero<input id="wApodo" maxlength="24" value="${esc(save.apodo)}" autocomplete="off"></label>
        <button class="ghost wrand" id="wRand">Un surnom au hasard</button>
        <p class="wnote">Il est annoncé au début de chaque corrida et figure sur ton bilan.</p>`;
      $('wApodo').addEventListener('input', e => { save.apodo = e.target.value.trim().slice(0, 24) || 'El Novato'; writeSave(save); });
      $('wRand').onclick = () => { save.apodo = randomApodo(); $('wApodo').value = save.apodo; writeSave(save); };
      $('wBuy').hidden = true;
      return;
    }
    const cat = W.tab;
    $('wGrid').innerHTML = SHOP[cat].items.map(it => {
      const own = owns(save, cat, it.id), worn = save.look[cat] === it.id, sel = W.sel[cat] === it.id;
      const st = worn ? 'Porté' : own ? 'À toi' : priceTxt(it);
      return `<button class="sw${sel ? ' on' : ''}${own ? '' : ' lock'}" data-id="${it.id}" aria-pressed="${sel}">${chip(cat, it)}<b>${it.name}</b><small>${st}</small></button>`;
    }).join('');
    const it = item(cat, W.sel[cat]);
    if (owns(save, cat, it.id)) { $('wBuy').hidden = true; return; }
    const why = blocker(save, it);
    $('wBuy').hidden = false;
    $('wBuyName').textContent = `${it.name} · ${priceTxt(it)}`;
    $('wWhy').textContent = why || 'Essayé : achète-le pour le garder';
    $('wWhy').classList.toggle('ok', !why);
    $('wBuyBtn').textContent = 'Acheter'; $('wBuyBtn').disabled = !!why;
  }
  $('wTabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; W.tab = b.dataset.t; renderWardrobe(); });
  $('wGrid').addEventListener('click', e => {
    const b = e.target.closest('.sw'); if (!b) return;
    const cat = W.tab, id = b.dataset.id;
    W.sel[cat] = id; applyLook(W.sel);
    if (owns(save, cat, id) && save.look[cat] !== id) { save.look[cat] = id; writeSave(save); }
    audio.whoosh(0.25);
    renderWardrobe();
  });
  $('wBuyBtn').onclick = () => {
    const cat = W.tab, it = item(cat, W.sel[cat]);
    if (!buy(save, cat, it)) return;
    save.look[cat] = it.id; writeSave(save);
    audio.pick(true); audio.cheer(0.5, 1.5);
    renderWardrobe();
  };
  $('wBack').onclick = closeWardrobe;
  // glisser sur l'arène pour tourner autour du torero
  $('c').addEventListener('pointerdown', e => { if (G.state === 'wardrobe' || G.state === 'ranch') { cam.drag = { x: e.clientX, a: cam.wa }; $('c').setPointerCapture(e.pointerId); } });
  $('c').addEventListener('pointermove', e => { if ((G.state === 'wardrobe' || G.state === 'ranch') && cam.drag) cam.wa = cam.drag.a - (e.clientX - cam.drag.x) * 0.009; });
  const endDrag = () => { cam.drag = null; };
  $('c').addEventListener('pointerup', endDrag); $('c').addEventListener('pointercancel', endDrag);

  // ---------- élevage (ganadería)
  const RN = { tab: 'herd', focus: null, sellFor: null };
  function sunAt(P) {
    arena.sun.target.position.copy(P); arena.sun.position.copy(P).addScaledVector(arena.sunDir, 80);
    arena.sun.target.updateMatrixWorld();
  }
  function openRanch() {
    audio.start();
    tickRanch(save); writeSave(save);
    G.state = 'ranch';
    ['title', 'career', 'results', 'over', 'wardrobe'].forEach(id => show(id, false));
    timers.length = 0; throwables.clear(); crowd.wave(false);
    bull.state = 'hidden'; bull.root.visible = false;
    if (!pasture) pasture = buildPasture(scene);
    pasture.group.visible = true;
    pasture.paint(save.ranch); pasture.setHerd(save.ranch.herd, freshBull);
    sunAt(PAST);
    audio.crowdGain?.gain.setTargetAtTime(0.0, audio.ctx.currentTime, 0.5);
    G.bellT = 1;
    cam.mode = 'ranch'; cam.wa = 0.3; cam.drag = null; RN.focus = null; RN.sellFor = null;
    wardrobeFrame(true);
    show('ranch', true);
    renderRanch();
    $('rBack').focus();
  }
  function closeRanch(to = 'career') {
    pasture.group.visible = false; sunAt(V(0, 0, 0));
    wardrobeFrame(false); show('ranch', false); cam.drag = null;
    audio.crowdLevel(0);
    cam.mode = 'orbit';
    if (to === 'career') openCareer();
  }
  const muChips = a => (a.muts || []).map(k => `<i class="${a.fresh === k ? 'new' : ''}">${mutLabel(k)}</i>`).join('');
  function renderRanch() {
    const rc = save.ranch;
    $('rName').textContent = rc.name;
    $('rHierro').innerHTML = hierroSVG(rc, 44, '#e7b53f');
    $('rMoney').textContent = `${fmt(save.money)} pesetas`;
    $('rInfo').innerHTML = `<span class="dv" style="display:inline-block;width:30px;height:11px;border-radius:3px;background:${divisaCSS(rc.divisa)}"></span> ${rc.herd.length}/${HERD_MAX} bêtes · prestige ${rc.prestige}`;
    const tabs = { herd: 'Troupeau', breed: 'Croiser', market: 'Marché', brand: 'Fer & devise' };
    $('rTabs').innerHTML = Object.keys(tabs).map(k => `<button role="tab" aria-selected="${k === RN.tab}" data-t="${k}">${tabs[k]}</button>`).join('');
    const B = $('rBody');
    if (RN.tab === 'herd') {
      const opts = CORRIDAS.map((c, i) => i < save.unlocked ? `<option value="${i}">${c.name}</option>` : '').join('');
      B.innerHTML = rc.herd.map(a => {
        const acts = [];
        if (a.adult && !a.tested) acts.push(`<button data-act="tienta" data-id="${a.id}">Tienta</button>`);
        if (a.adult && a.sex === 'm' && a.tested && !a.stud && a.bravura >= 0.55) acts.push(`<button class="ghost" data-act="stud" data-id="${a.id}">Garder comme étalon</button>`);
        if (a.adult && a.sex === 'm' && !a.stud) acts.push(RN.sellFor === a.id
          ? `<select data-id="${a.id}" id="rSellSel">${opts}</select><button data-act="sellgo" data-id="${a.id}">Vendre</button>`
          : `<button class="ghost" data-act="sell" data-id="${a.id}">Vendre à une arène</button>`);
        if (rc.herd.length > 2) acts.push(`<button class="ghost" data-act="cull" data-id="${a.id}">Réformer (+60)</button>`);
        return `<div class="rcard${RN.focus === a.id ? ' on' : ''}" data-id="${a.id}">
          <div class="rtop"><b>${esc(a.name)}</b><span class="st" title="bravoure">${a.tested ? stars(a.bravura) : 'bravoure ?'}</span></div>
          <small>${role(a)} · ${TEMPERS[a.temper].label} · ${a.kg} kg · ${esc(a.origin)}${a.adult ? '' : ' · adulte après la prochaine corrida'}</small>
          ${a.muts.length ? `<div class="mu">${muChips(a)}</div>` : ''}
          ${acts.length ? `<div class="racts">${acts.join('')}</div>` : ''}
        </div>`;
      }).join('') + (rc.sold.length ? `<p class="rnote">En route vers l’arène : ${rc.sold.map(x => `${esc(x.info.name)} (${CORRIDAS.find(c => c.id === x.cid).name})`).join(', ')}. Tu l’affronteras en premier taureau de cette corrida.</p>` : '')
        + '<p class="rnote">La tienta révèle la bravoure. Les bons mâles deviennent étalons ou sont vendus ; un taureau gracié à l’arène revient ici comme étalon.</p>';
      if (RN.sellFor != null) {
        const sel = $('rSellSel'), a = rc.herd.find(x => x.id === RN.sellFor);
        const upd = () => { const b = sel.nextElementSibling; b.textContent = `Vendre ${fmt(salePrice(a, +sel.value, rc.prestige))} pesetas`; };
        sel.value = String(save.unlocked - 1); sel.onchange = upd; upd();
      }
    } else if (RN.tab === 'breed') {
      const studs = rc.herd.filter(a => a.adult && a.sex === 'm' && a.stud), cows = rc.herd.filter(a => a.adult && a.sex === 'f');
      const free = cows.filter(a => a.bredAt !== save.corridas);
      B.innerHTML = `<div class="rform">
        <label>Étalon<select id="rSire">${studs.map(a => `<option value="${a.id}">${esc(a.name)} · ${TEMPERS[a.temper].label} · ${a.tested ? stars(a.bravura) : '?'}${a.muts.length ? ' · ' + a.muts.map(mutLabel).join(', ') : ''}</option>`).join('')}</select></label>
        <label>Vache<select id="rDam">${free.map(a => `<option value="${a.id}">${esc(a.name)} · ${TEMPERS[a.temper].label} · ${a.tested ? stars(a.bravura) : '?'}${a.muts.length ? ' · ' + a.muts.map(mutLabel).join(', ') : ''}</option>`).join('')}</select></label>
        <button id="rBreed"${!studs.length || !free.length || rc.herd.length >= HERD_MAX || save.money < BREED_COST ? ' disabled' : ''}>Croiser · ${BREED_COST} pesetas</button>
        <p class="rnote">${!studs.length ? 'Il te faut un étalon (un mâle testé à la tienta, ou un taureau gracié). ' : ''}${cows.length && !free.length ? 'Tes vaches ont déjà été croisées : attends la prochaine corrida. ' : ''}${rc.herd.length >= HERD_MAX ? 'Troupeau complet : vends ou réforme une bête. ' : ''}Le veau prend le caractère d’un parent. Chaque mutation d’un parent a une chance sur deux de passer, et parfois une nouvelle apparaît. Il devient adulte après la prochaine corrida.</p>
      </div>`;
    } else if (RN.tab === 'market') {
      B.innerHTML = market(save).map((o, i) => `<div class="rcard"><div class="rtop"><b>${esc(o.a.name)}</b><span class="st">bravoure ?</span></div>
        <small>${o.a.sex === 'f' ? 'Vache' : 'Toro'} · ${TEMPERS[o.a.temper].label}</small>${o.a.muts.length ? `<div class="mu">${muChips(o.a)}</div>` : ''}
        <div class="racts"><button data-act="buy" data-i="${i}"${o.sold || save.money < o.price || rc.herd.length >= HERD_MAX ? ' disabled' : ''}>${o.sold ? 'Acheté' : `Acheter · ${fmt(o.price)} pesetas`}</button></div></div>`).join('')
        + '<p class="rnote">De nouvelles bêtes arrivent après chaque corrida.</p>';
    } else {
      const sw = (n) => DIVISA.map((c, i) => `<button data-sw="${n}" data-c="${i}" class="${rc.divisa[n] === i ? 'on' : ''}" style="background:#${c.toString(16).padStart(6, '0')}" aria-label="couleur ${i + 1}"></button>`).join('');
      B.innerHTML = `<div class="rform">
        <label>Nom de l’élevage<input id="rNameIn" maxlength="32" value="${esc(rc.name)}" autocomplete="off"></label>
        <label>Lettre du fer<input id="rLetter" maxlength="2" value="${esc(rc.letter)}" autocomplete="off"></label>
        <div><b>Forme du fer</b><div class="shp">${Object.keys(SHAPES).map(k => `<button data-shape="${k}" class="${rc.shape === k ? 'on' : ''}">${SHAPES[k]}</button>`).join('')}</div></div>
        <div><b>Devise : 1re couleur</b><div class="swr">${sw(0)}</div></div>
        <div><b>Devise : 2e couleur</b><div class="swr">${sw(1)}</div></div>
        <p class="rnote">La devise est le ruban que portent tes taureaux à l’arène. Le fer et le nom sont sur le panneau du pâturage.</p>
      </div>`;
      const nm = $('rNameIn'), lt = $('rLetter');
      nm.addEventListener('input', () => { rc.name = nm.value.trim().slice(0, 32) || 'Ganadería'; writeSave(save); $('rName').textContent = rc.name; });
      nm.addEventListener('change', () => pasture.paint(rc));
      lt.addEventListener('input', () => { rc.letter = lt.value.trim().slice(0, 2).toUpperCase() || 'M'; writeSave(save); $('rHierro').innerHTML = hierroSVG(rc, 44, '#e7b53f'); pasture.paint(rc); });
    }
  }
  $('rTabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; RN.tab = b.dataset.t; RN.sellFor = null; renderRanch(); });
  $('rBack').onclick = () => closeRanch('career');
  $('rBody').addEventListener('click', e => {
    const rc = save.ranch;
    const shape = e.target.closest('[data-shape]'); if (shape) { rc.shape = shape.dataset.shape; writeSave(save); pasture.paint(rc); renderRanch(); return; }
    const swb = e.target.closest('[data-sw]');
    if (swb) { rc.divisa[+swb.dataset.sw] = +swb.dataset.c; writeSave(save); pasture.paint(rc); renderRanch(); return; }
    if (e.target.closest('#rBreed')) {
      const sire = rc.herd.find(a => a.id === +$('rSire').value), dam = rc.herd.find(a => a.id === +$('rDam').value);
      const calf = sire && dam && breed(save, sire, dam);
      if (calf) {
        writeSave(save); audio.pick(true); pasture.setHerd(rc.herd, freshBull);
        RN.tab = 'herd'; RN.focus = calf.id; renderRanch();
        feedback(`Naissance : ${calf.name}`, calf.fresh ? `Nouvelle mutation : ${mutLabel(calf.fresh)} !` : `${calf.sex === 'f' ? 'Une velle' : 'Un veau'} · ${TEMPERS[calf.temper].label}`);
      }
      return;
    }
    const act = e.target.closest('[data-act]');
    if (act) {
      const a = rc.herd.find(x => x.id === +act.dataset.id), k = act.dataset.act;
      if (k === 'tienta' && a) { closeRanch(null); startTienta(a); return; }
      if (k === 'stud' && a) { a.stud = true; audio.pick(); }
      if (k === 'sell' && a) { RN.sellFor = a.id; }
      if (k === 'sellgo' && a) { const ci = +$('rSellSel').value, pr = sell(save, a, ci); audio.pick(true); RN.sellFor = null; feedback(`${a.name} vendu`, `+${fmt(pr)} pesetas · il t’attend à « ${CORRIDAS[ci].name} »`); pasture.setHerd(rc.herd, freshBull); }
      if (k === 'cull' && a) { rc.herd = rc.herd.filter(x => x !== a); save.money += 60; pasture.setHerd(rc.herd, freshBull); if (RN.focus === a.id) RN.focus = null; }
      if (k === 'buy') { const o = market(save)[+act.dataset.i], b = buyAnimal(save, o); if (b) { audio.pick(true); pasture.setHerd(rc.herd, freshBull); RN.focus = b.id; feedback(`${b.name} rejoint ton élevage`, ''); } }
      writeSave(save); renderRanch(); return;
    }
    if (e.target.closest('select')) return;
    const card = e.target.closest('.rcard[data-id]');
    if (card) { RN.focus = RN.focus === +card.dataset.id ? null : +card.dataset.id; renderRanch(); }
  });
  // tienta : on teste une jeune bête à l'arène (une minute, sans public qui compte)
  function startTienta(a) {
    G.tienta = { id: a.id, info: { temper: a.temper, name: a.name, ranch: save.ranch.name, kg: a.kg, coat: a.coat, muts: a.muts.slice(), tienta: true, sex: a.sex, mine: true, divisa: save.ranch.divisa.slice() } };
    startGame('tienta');
  }
  function endTienta(res) {
    if (G.state === 'results') return;
    G.state = 'results'; hint(''); audio.band(false);
    const a = save.ranch?.herd.find(x => x.id === G.tienta.id);
    const st = G.bs, perf = Math.min(1, st.charges / 10) * 0.45 + Math.min(1, G.ovation / 100) * 0.3 + Math.min(1, st.passes / 8) * 0.25;
    const bv = a ? tientaResult(a, perf) : 0;
    writeSave(save);
    bull.exit(arena.torilPos); arena.setToril(true);
    cam.mode = 'over'; cam.t = 0;
    later(1.2, () => {
      $('resTitle').textContent = 'Tienta terminée';
      $('resPlace').textContent = `${a ? a.name : ''} · ${save.ranch.name}`;
      const verdict = bv >= 0.75 ? 'Très brave ! ' + (a.sex === 'f' ? 'Une mère idéale pour ton élevage.' : 'Un étalon de rêve, ou un toro à vendre cher.')
        : bv >= 0.55 ? 'Brave. ' + (a.sex === 'f' ? 'Bonne pour l’élevage.' : 'Il peut devenir étalon.')
        : bv >= 0.35 ? 'Correct, sans plus.' : 'Manso : il fuit le combat. Mieux vaut le réformer.';
      $('resBulls').innerHTML = `<li><span><b>Bravoure</b> <small>${st.charges} charges · ${st.passes} passes</small></span><em class="r3" style="letter-spacing:2px">${stars(bv)}</em><div class="jd">${verdict}${res === 'cogida' ? ' (tienta interrompue : trop de coups)' : ''}</div></li>`;
      $('resItems').innerHTML = ''; $('resMoney').innerHTML = ''; $('resUnlock').textContent = '';
      $('resNext').textContent = 'Retour à l’élevage'; $('resAgain').hidden = true;
      show('results', true); show('hud', false); show('touch', false); show('pauseBtn', false);
      $('resNext').focus();
    });
  }
  // devise : ruban aux couleurs de l'élevage planté sur le garrot du taureau
  function setDivisa(info) {
    if (!divisa) {
      divisa = new THREE.Group();
      const mk = () => new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide });
      const r1 = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.46), mk()), r2 = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.46), mk());
      r1.position.set(-0.06, 0.2, 0); r1.rotation.set(0, 0.75, 0.4); r2.position.set(0.06, 0.2, 0); r2.rotation.set(0, -0.75, -0.4);
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mk());
      divisa.add(r1, r2, knot); divisa.r = [r1, r2, knot];
      bull.root.add(divisa);
    }
    let d = info.divisa;
    if (!d) { let h = 0; for (const ch of info.ranch || '') h = (h * 31 + ch.charCodeAt(0)) >>> 0; d = [h % DIVISA.length, (h >> 4) % DIVISA.length]; if (d[0] === d[1]) d[1] = (d[1] + 3) % DIVISA.length; }
    const [c1, c2] = divisaColors(d);
    divisa.r[0].material.color.set(c1); divisa.r[1].material.color.set(c2); divisa.r[2].material.color.set(c1);
    if (!bull.withers) {
      // point le plus haut du dos, sur l'avant (le garrot), mesuré une fois sur le modèle
      const body = bull.mut.body, v = V(), best = V(0, 1.5, 0.3);
      bull.root.updateMatrixWorld(true); body.skeleton?.update();
      for (let i = 0; i < body.geometry.attributes.position.count; i++) {
        body.getVertexPosition(i, v); v.applyMatrix4(body.matrixWorld); bull.root.worldToLocal(v);
        if (isFinite(v.y) && Math.abs(v.x) < 0.15 && v.z > 0 && v.z < bull.baseLen * 0.3 && v.y > best.y) best.copy(v);
      }
      bull.withers = best;
    }
    divisa.position.copy(bull.withers).setX(0).add(V(0, -0.02, -0.05)); divisa.rotation.set(-0.35, 0, 0);
  }

  // ---------- écran de carrière : les affiches des corridas
  const ICONS = {
    rose: '<path d="M12 13v9" stroke="#4c9a3f" stroke-width="2"/><circle cx="12" cy="8.5" r="6" fill="#d0163a"/><path d="M8.6 8c1.6-2.2 5.2-2.2 6.8 0M10 11c1.2 1 2.8 1 4 0" stroke="#7a0c16" stroke-width="1.3" fill="none"/>',
    panuelo: '<path d="M4 6.5 18 4l2 14-14 2.5z" fill="#f6f1e6" stroke="#b9a27b" stroke-width="1.2"/>',
    abanico: '<path d="M2 18a10 10 0 0 1 20 0z" fill="#c4122f" stroke="#ffe2a8" stroke-width="1"/><path d="M12 18 4.2 11M12 18 8.6 8.6M12 18l3.4-9.4M12 18l7.8-7" stroke="#1d1210" stroke-width="1.5"/>',
    sombrero: '<ellipse cx="12" cy="17" rx="10" ry="3" fill="#1d1614" stroke="#e7d3a8" stroke-width="1"/><path d="M7 16.5V9.5q0-1.5 1.5-1.5h7q1.5 0 1.5 1.5v7" fill="#1d1614" stroke="#e7d3a8" stroke-width="1"/><path d="M7 13.2h10" stroke="#c4122f" stroke-width="2"/>',
    clavel: '<path d="M12 13v9" stroke="#c9a13a" stroke-width="2"/><circle cx="12" cy="8.5" r="6.2" fill="#ffcf4a"/><circle cx="12" cy="8.5" r="2.6" fill="#e0901c"/>',
  };
  const icon = (k, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  function openCareer() {
    audio.start();
    G.state = 'career';
    ['title', 'over', 'results', 'help', 'credits'].forEach(id => show(id, false));
    if (cam.mode !== 'orbit') cam.mode = 'orbit';
    $('money').textContent = `${fmt(save.money)} pesetas`;
    $('coll').innerHTML = Object.keys(ITEMS).map(k => `<span title="${ITEMS[k].plural}">${icon(k)}${save.items[k] || 0}</span>`).join('');
    $('clist').innerHTML = CORRIDAS.map((c, i) => {
      const locked = i >= save.unlocked, b = save.best[c.id];
      const bulls = injectSold(save, i, bullsOf(i, !save.legendMet));
      return `<button class="poster${locked ? ' locked' : ''}" data-i="${i}"${locked ? ' disabled' : ''}>
        <span class="pm">${c.month} · ${c.place}</span>
        <span class="pn">${c.name}</span>
        <span class="pi">${locked ? 'Termine la corrida précédente pour l’ouvrir.' : c.intro}</span>
        <span class="pb">${bulls.map(x => `<i class="t-${x.temper}${x.legend ? ' legend' : ''}${x.mine ? ' mine' : ''}"${x.muts.length ? ` title="${x.muts.map(mutLabel).join(', ')}"` : ''}>${x.legend ? '★ ' : ''}${x.mine ? 'Ton toro · ' : ''}${TEMPERS[x.temper].label}${!x.legend && x.muts.length ? ` <b>✦${x.muts.length}</b>` : ''}</i>`).join('')}</span>
        <span class="pf"><span>Cachet ${fmt(c.fee)} pesetas</span><span class="ps" aria-label="${b ? b.tri : 0} triomphe(s) sur 3">${[0, 1, 2].map(k => icon('rose', b && k < b.tri ? '' : 'off')).join('')}</span></span>
      </button>`;
    }).join('');
    show('career', true);
    const open = $('clist').querySelectorAll('.poster:not(.locked)'); open[open.length - 1]?.focus();
  }
  $('clist').addEventListener('click', e => { const p = e.target.closest('.poster'); if (p && !p.disabled) startGame('career', +p.dataset.i); });
  let paused = false;
  function pause(on) {
    if (!['play', 'triumph', 'vuelta', 'between'].includes(G.state) && !paused) return;
    paused = on; show('pause', on);
    if (on) audio.band(false);
    if (on && mouseLocked()) document.exitPointerLock?.();
    if (on) audio.ctx?.suspend?.(); else audio.ctx?.resume?.();
  }

  // ---------- entrées
  const keys = new Set();
  const move = V();
  addEventListener('keydown', e => {
    if (e.repeat) return;
    keys.add(e.code);
    if (G.state === 'play' && !paused) {
      if (e.code === 'KeyJ') doPass(1);
      if (e.code === 'KeyL') doPass(-1);
      if (e.code === 'KeyU') doPass(1, 'chic');
      if (e.code === 'KeyO') doPass(-1, 'chic');
      if (e.code === 'Space') { doDodge(); e.preventDefault(); }
      if (e.code === 'KeyE') doDesplante();
    }
    // (Échap qui vient de libérer la souris a déjà mis la pause : on ne la retire pas aussitôt)
    if ((e.code === 'Escape' && performance.now() - unlockedAt > 250) || e.code === 'KeyP') pause(!paused);
    if (e.code === 'Enter' && G.state === 'title' && $('help').hidden && $('credits').hidden) { e.preventDefault(); openCareer(); }
    if (e.code === 'Escape' && G.state === 'career') toTitle();
    if (e.code === 'Escape' && G.state === 'wardrobe') closeWardrobe();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  const sprinting = () => keys.has('ShiftLeft') || keys.has('ShiftRight');
  const live = () => G.state === 'play' || G.state === 'vuelta';
  addEventListener('blur', () => { keys.clear(); if (live()) pause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && live()) pause(true); });
  $('c').addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || paused) return;
    // premier clic sans souris capturée : on la capture (sans faire de passe)
    if (live() && !mouseLocked() && lockWanted) { lockMouse(); if (lockOk) return; }
    if (e.button === 0) doPass(1); else if (e.button === 2) doPass(-1);
  });
  // ---------- caméra à la souris : souris capturée (pointer lock) ; si le navigateur refuse,
  // on utilise simplement le déplacement du curseur
  let lockWanted = !coarse, lockOk = true;
  const SENS = 0.0026;
  const mouseLocked = () => document.pointerLockElement === $('c');
  function lockMouse() {
    if (!lockWanted || !lockOk || mouseLocked()) return;
    try { const r = $('c').requestPointerLock?.(); r?.catch?.(() => { lockOk = false; }); } catch { lockOk = false; }
  }
  document.addEventListener('pointerlockerror', () => { lockOk = false; });
  let unlockedAt = 0;
  document.addEventListener('pointerlockchange', () => {
    // Échap libère la souris : on met en pause pour que le curseur serve au menu
    if (!mouseLocked()) { unlockedAt = performance.now(); if (live() && !paused) pause(true); }
  });
  const camLive = () => cam.mode === 'game' && ['play', 'vuelta', 'triumph', 'between'].includes(G.state) && !paused;
  function turnCam(dx, dy, mouse = true) {
    cam.yaw -= dx * SENS;
    cam.pitch = THREE.MathUtils.clamp(cam.pitch + dy * SENS * 0.8, -0.28, 0.55);
    // un petit tremblement de souris ne coupe pas le suivi automatique du taureau
    if (Math.abs(dx) + Math.abs(dy) > 3) { cam.manualT = 0; if (mouse) cam.mouseUsed = true; }
  }
  addEventListener('mousemove', e => {
    if (!camLive() || coarse) return;
    if (mouseLocked() || !lockOk) turnCam(e.movementX || 0, e.movementY || 0);
  });
  $('c').addEventListener('wheel', e => {
    if (!camLive()) return;
    e.preventDefault();
    cam.zoom = THREE.MathUtils.clamp(cam.zoom * Math.exp(e.deltaY * 0.0012), 0.65, 1.8);
  }, { passive: false });
  // téléphone : glisser le doigt sur l'arène (hors joystick et boutons) tourne la caméra
  const drag = { id: null, x: 0, y: 0 };
  $('c').addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && camLive() && drag.id === null) { drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; } });
  $('c').addEventListener('pointermove', e => { if (e.pointerId === drag.id && camLive()) { turnCam((e.clientX - drag.x) * 1.4, (e.clientY - drag.y) * 1.4, false); drag.x = e.clientX; drag.y = e.clientY; } });
  const dragEnd = e => { if (e.pointerId === drag.id) drag.id = null; };
  $('c').addEventListener('pointerup', dragEnd); $('c').addEventListener('pointercancel', dragEnd);
  $('c').addEventListener('contextmenu', e => e.preventDefault());

  // joystick tactile
  const stick = { id: null, x: 0, y: 0 };
  const st = $('stick'), knob = st.querySelector('i');
  st.addEventListener('pointerdown', e => { stick.id = e.pointerId; st.setPointerCapture(e.pointerId); stickMove(e); });
  st.addEventListener('pointermove', e => { if (e.pointerId === stick.id) stickMove(e); });
  const stickEnd = e => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; };
  st.addEventListener('pointerup', stickEnd); st.addEventListener('pointercancel', stickEnd);
  function stickMove(e) {
    const r = st.getBoundingClientRect();
    let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    stick.x = x; stick.y = y;
    knob.style.transform = `translate(${x * 40}px,${y * 40}px)`;
  }
  const tap = (id, fn) => $(id).addEventListener('pointerdown', e => { e.preventDefault(); fn(); });
  tap('tL', () => doPass(1)); tap('tR', () => doPass(-1));
  tap('tC', () => { G.chicArmed = !G.chicArmed; $('tC').classList.toggle('on', G.chicArmed); }); tap('tD', doDodge); tap('tE', doDesplante);

  function readMove() {
    let x = 0, y = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
    x += stick.x; y += stick.y;
    const f = V().subVectors(cam.look, cam.pos).setY(0).normalize();
    const r = V(-f.z, 0, f.x);
    move.set(0, 0, 0).addScaledVector(r, x).addScaledVector(f, -y);
    if (move.length() > 1) move.normalize();
    return move;
  }

  // boutons
  $('play').onclick = openCareer;
  $('endless').onclick = () => startGame('endless', 0);
  // niveau : Novice (cercles de timing) ou Aficionado (sans cercles, timing plus court, +25 % de points)
  const diffLabel = () => { $('diffBtn').textContent = save.diff === 'aficionado' ? 'Niveau : Aficionado' : 'Niveau : Novice'; $('diffBtn').title = save.diff === 'aficionado' ? 'Sans cercles, timing plus court, taureaux qui apprennent vite · +25 % de points' : 'Cercles de timing au sol, taureaux plus patients'; };
  $('diffBtn').onclick = () => { save.diff = save.diff === 'aficionado' ? 'novice' : 'aficionado'; writeSave(save); diffLabel(); };
  diffLabel();
  $('again').onclick = () => startGame('endless', 0);
  $('careerBack').onclick = toTitle;
  $('wardBtn').onclick = () => openWardrobe('title');
  $('careerWard').onclick = () => openWardrobe('career');
  $('resNext').onclick = () => G.mode === 'tienta' ? openRanch() : openCareer();
  $('resAgain').onclick = () => startGame('career', G.ci);
  $('careerRanch').onclick = () => openRanch();
  $('toTitle').onclick = toTitle;
  $('quit').onclick = () => { paused = false; audio.ctx?.resume?.(); toTitle(); };
  $('resume').onclick = () => { pause(false); lockMouse(); };
  $('pauseBtn').onclick = () => pause(true);
  $('helpBtn').onclick = () => { show('help', true); show('title', false); };
  $('helpClose').onclick = () => { show('help', false); show('title', true); };
  $('credBtn').onclick = () => { show('credits', true); show('title', false); };
  $('credClose').onclick = () => { show('credits', false); show('title', true); };
  const bloodLabel = () => { $('bloodBtn').textContent = save.blood === false ? 'Remettre le sang' : 'Masquer le sang'; };
  blood.setEnabled(save.blood !== false); bloodLabel();
  $('bloodBtn').onclick = () => { save.blood = save.blood === false; writeSave(save); blood.setEnabled(save.blood); if (!save.blood) torero?.clearWounds(); bloodLabel(); };
  $('muteBtn').onclick = () => { audio.setMuted(!audio.muted); $('muteBtn').textContent = audio.muted ? 'Remettre le son' : 'Couper le son'; };

  const sizeDust = () => { dust.mat.uniforms.uScale.value = innerHeight * 0.6; };
  sizeDust();
  if (coarse) document.body.classList.add('touch');
  addEventListener('resize', () => {
    sizeDust();
    renderer.setSize(innerWidth, innerHeight, false);
    composer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    if (G.state === 'wardrobe') wardrobeFrame(true);
  });

  // ---------- collisions : barrière, burladeros, corps du taureau
  function collide() {
    const T = torero.pos;
    if (torero.rag.active) return;
    let r = Math.hypot(T.x, T.z);
    if (r > R - 0.9) { T.x *= (R - 0.9) / r; T.z *= (R - 0.9) / r; }
    for (const b of arena.burladeros) {
      const px = T.x - b.x, pz = T.z - b.z;
      const s = THREE.MathUtils.clamp(px * b.tx + pz * b.tz, -1, 1);
      const qx = px - b.tx * s, qz = pz - b.tz * s, d = Math.hypot(qx, qz);
      if (d < 0.45 && d > 1e-4) torero.push(qx / d * (0.45 - d), qz / d * (0.45 - d));
    }
    if (!bull.root.visible) return;
    // segment du corps du taureau (croupe → tête)
    const f = bull.fwd, L = bull.len;
    const ax = bull.pos.x - f.x * L * 0.4, az = bull.pos.z - f.z * L * 0.4;
    const bx = f.x * L * 0.85, bz = f.z * L * 0.85;
    const px = T.x - ax, pz = T.z - az;
    const s = THREE.MathUtils.clamp((px * bx + pz * bz) / (bx * bx + bz * bz), 0, 1);
    const qx = px - bx * s, qz = pz - bz * s, d = Math.hypot(qx, qz) || 1e-4;
    const minD = 0.78;
    if (d < minD) {
      if (bull.state === 'charge' && bull.lured) {
        // pendant une passe réussie, c'est le taureau qui s'écarte (le torero reste planté)
        bull.pos.x -= qx / d * (minD - d); bull.pos.z -= qz / d * (minD - d);
      } else torero.push(qx / d * (minD - d), qz / d * (minD - d));
    }
  }

  // cercles de timing sur le sable : blanc = Superbe, doré = ¡Olé!
  const ringMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4 });
  const rings = [ringMat(0xffffff), ringMat(0xffc23a)].map(m => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 96), m);
    r.rotation.x = -Math.PI / 2; r.position.y = 0.03; scene.add(r); return r;
  });
  let ringA = 0;
  // flèche au bord de l'écran quand le taureau est hors du cadre (on ne le perd jamais de vue)
  const arrowEl = $('bullArrow'), _ap = V();
  function updateArrow(dt) {
    let on = false;
    if (bull.root.visible && ['play', 'between'].includes(G.state) && !['enter', 'exit', 'hidden'].includes(bull.state)) {
      _ap.copy(bull.pos).setY(0.9 * bull.size).project(camera);
      let x = _ap.x, y = _ap.y;
      if (_ap.z > 1) { x = -x; y = -y; if (Math.abs(x) + Math.abs(y) < 1e-3) y = -1; }
      const out = _ap.z > 1 || Math.abs(x) > 1 || Math.abs(y) > 1;
      bullOff = out ? bullOff + dt : 0;
      if (out) {
        on = true;
        const k = 1 / Math.max(Math.abs(x) / 0.9, Math.abs(y) / 0.84);
        x *= k; y *= k;
        const a = Math.atan2(-y * innerHeight, x * innerWidth);
        arrowEl.style.transform = `translate(${(x * 0.5 + 0.5) * innerWidth}px, ${(-y * 0.5 + 0.5) * innerHeight}px) translate(-50%, -50%) rotate(${a}rad)`;
        // plus rouge quand il charge
        arrowEl.classList.toggle('hot', bull.state === 'charge' || bull.state === 'prepare');
      }
    } else bullOff = 0;
    arrowEl.classList.toggle('on', on);
  }
  function updateRings(dt) {
    const on = G.state === 'play' && bull.state === 'charge' && !bull.lured && torero.canMove && cam.mode === 'game' && G.diff !== 'aficionado';
    ringA += ((on ? 1 : 0) - ringA) * Math.min(1, dt * (on ? 6 : 10));
    const v = Math.max(bull.speed, 4), head = bull.head(V());
    const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
    [WIN[1], WIN[2]].forEach((w, i) => {
      const rad = bull.goreR(torero.pos) + v * w, ring = rings[i];
      ring.position.set(torero.pos.x, 0.03, torero.pos.z);
      ring.scale.setScalar(rad);
      const inside = D <= rad;
      ring.material.opacity = ringA * (inside ? (i ? 0.95 : 0.5) : (i ? 0.35 : 0.18)) * (inside && i ? 0.75 + 0.25 * Math.sin(time * 40) : 1);
      ring.visible = ringA > 0.01;
    });
  }

  // ---------- boucle
  const clock = new THREE.Clock();
  let time = 0, perfT = 0, perfN = 0;
  function frame() {
    requestAnimationFrame(frame);
    const rdt = Math.min(clock.getDelta(), 1 / 20);
    if (paused) { composer.render(); return; }
    step(rdt);
    composer.render();
    // qualité adaptative
    perfT += rdt; perfN++;
    if (perfT > 3) {
      const ms = (perfT / perfN) * 1000;
      if (ms > 26 && pr > 0.85) { pr = Math.max(0.85, pr - 0.25); renderer.setPixelRatio(pr); composer.setPixelRatio?.(pr); composer.setSize(innerWidth, innerHeight); }
      perfT = 0; perfN = 0;
    }
  }
  function step(rdt) {
    // ralenti
    if (G.slowT > 0) { G.slowT -= rdt; G.timeScale += (G.slowTo - G.timeScale) * Math.min(1, rdt * 14); }
    else G.timeScale += (1 - G.timeScale) * Math.min(1, rdt * 5);
    const dt = rdt * G.timeScale;
    time += dt;
    for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].fn; timers.splice(i, 1); f(); } }

    if (torero) {
      const vu = G.state === 'vuelta';
      const mv = G.state === 'play' || vu ? readMove() : V();
      // tour d'honneur : le torero regarde là où il court
      // en jeu, le torero se tourne là où regarde la caméra (caméra toujours dans son dos) ;
      // sa tête, elle, suit le taureau
      const camF = V(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
      const face = vu ? (mv.lengthSq() > 0.02 ? V().copy(torero.pos).addScaledVector(mv, 4) : null)
        : G.state === 'play' ? V().copy(torero.pos).addScaledVector(camF, 5)
        : bull.root.visible ? bull.pos : null;
      const lookAt = bull.root.visible ? bull.pos : null;
      const lockFacing = false;
      // la passe suit la course du taureau : la cape reste devant les cornes
      if (torero.mode === 'pass' && torero.phase === 'sweep') {
        if (bull.state === 'charge' && bull.lured) {
          const a = V().subVectors(torero.pos, bull.head(V())).dot(bull.fwd);
          torero.passDrive = THREE.MathUtils.clamp((G.passA0 - a) / (G.passA0 + 1.7), 0, 1);
        } else if (bull.state === 'runout') torero.passDrive = Math.min(1, torero.passU + dt * 2.2);
        else torero.passDrive = null;
      }
      torero.sprint = sprinting(); torero.noCape = !!G.capeLost;
      torero.update(dt, mv, face, { lockFacing, lookAt, faceRate: G.state === 'play' ? 6 : 2.6, obstacles: bull.root.visible ? bull.capsules() : null, ringR: R - 0.3 });
      // le sang coule de la blessure : traînée en l'air, flaque au sol, quelques gouttes ensuite
      if (G.wound) {
        const wp = torero.woundPos(G.wound, _wp);
        if (torero.mode === 'tossed') blood.trail(wp, V(0, 0.3, 0), 45, dt);
        else if (torero.mode === 'down') {
          blood.trail(wp, V(), 9, dt);
          if (!G.pooled && torero.t > 0.35) { G.pooled = true; blood.pool(wp.x, wp.z, 0.6 + Math.random() * 0.3, 4); }
        } else if (G.bleed > 0) { G.bleed = Math.max(0, G.bleed - dt / 30); blood.trail(wp, V(0, -0.1, 0), 4 * G.bleed, dt); }
      }
      if (G.buffer) { G.buffer.t -= rdt; if (torero.canMove) { const b = G.buffer; G.buffer = null; doPass(b.side); } else if (G.buffer.t <= 0) G.buffer = null; }
      bull.update(dt, ctx);
      collide();
      const down = ['tossed', 'down'].includes(torero.mode) || (torero.mode === 'getup' && torero.t < 0.75);
      // cape perdue pendant la cogida : elle reste au sol jusqu'à ce qu'il marche dessus ;
      // pendant ce temps le taureau charge le torero désarmé, qui doit esquiver
      if (G.capeLost && torero.mode === 'stance') {
        const c = cape.center(_wp), d = Math.hypot(c.x - torero.pos.x, c.z - torero.pos.z);
        if (d < 1.1 || G.state !== 'play') { G.capeLost = false; hint(''); if (G.state === 'play') audio.whoosh(0.3); }
        else {
          const charging = bull.state === 'charge' && !bull.lured;
          hint(charging ? (coarse ? 'Il charge ! touche Esquive au dernier moment' : 'Il charge ! ESPACE au dernier moment') : 'Ramasse ta cape : marche dessus');
          if (!G.capeMsg) { G.capeMsg = true; feedback('Ta cape !', 'Va la ramasser', true); }
          // un court répit après s'être relevé, puis le taureau charge : il faut esquiver (Espace)
          if (G.capeGrace > 0) { G.capeGrace -= dt; if (bull.state === 'prepare') bull.t = Math.min(bull.t, 0.3); }
          if (bull.state === 'charge' && !bull.lured && torero.vulnerable && !G.dodgeSlow && !reduced && G.diff !== 'aficionado') {
            const h = bull.head(_wp), tti = (Math.hypot(torero.pos.x - h.x, torero.pos.z - h.z) - bull.goreR(torero.pos)) / Math.max(bull.speed, 4);
            if (tti < 0.4) { G.dodgeSlow = true; slowmo(0.45, 0.45); }
          }
        }
      }
      cape.pinWeight = down || G.capeLost ? 0 : Math.min(1, cape.pinWeight + dt * (cape.pinWeight > 0.95 ? 10 : 2.2));
      cape.capsules = [...torero.capsules(), ...(bull.root.visible ? bull.capsules() : [])];
      updateRings(dt);
      updateArrow(dt);
      cape.update(dt, torero.handL, torero.handR, time);
      // objets lancés par la foule
      throwables.update(dt, time, vu ? torero.pos : null, p => dust.emit(p, 5, 0.2, 0.5, 0.6), onPick);
      if (vu) {
        G.vueltaT -= dt; vueltaHud();
        const allDone = G.toThrow <= 0 && throwables.items.length === 0 && G.vueltaMax - G.vueltaT > 2;
        if (G.vueltaT <= 0 || allDone) endVuelta();
      }
      if (G.state === 'play' && G.mode === 'tienta' && bull.root.visible && bull.state !== 'enter') {
        G.faenaT += dt;
        if (G.faenaT > TIENTA && !['charge', 'feint'].includes(bull.state) && torero.canMove) endBull(resultFor(G.ovation));
      }
      // faena chronométrée (carrière) : deux avis, puis le taureau rentre
      if (G.state === 'play' && G.mode === 'career' && bull.root.visible && bull.state !== 'enter') {
        G.faenaT += dt;
        if (G.avisos === 0 && G.faenaT > AVISO1) { G.avisos = 1; audio.clarin('call'); palco.show(['white'], 2.5); palco.nod(); banner('Premier avis', `Encore ${FAENA - AVISO1} secondes`, 2); }
        if (G.avisos === 1 && G.faenaT > AVISO2) { G.avisos = 2; audio.clarin('call'); palco.show(['white'], 2.5); palco.nod(); banner('Deuxième avis', 'Dernières passes !', 2); }
        if (G.faenaT > FAENA && !['charge', 'feint'].includes(bull.state) && torero.canMove) {
          // troisième avis : le taureau est renvoyé au toril, pas de trophée
          G.avisos = 3; audio.clarin('fail'); palco.show(['white'], 2.5); audio.whistles(0.8, 2.5);
          endBull(resultFor(Math.min(G.ovation, 59)));
        }
      }
      crowd.update(time, dt);
      palco.update(time, dt);
      // la fanfare joue pendant le paseíllo, les grandes faenas et le tour d'honneur
      G.bandT = Math.max(0, (G.bandT || 0) - dt);
      const faenaGood = G.state === 'play' && bull.root.visible && G.ovation >= (audio.bandOn ? 40 : 55);
      const wantBand = !paused && (G.bandT > 0 || faenaGood || G.state === 'vuelta' || (G.state === 'triumph' && (G.ears || 0) > 0));
      if (wantBand && !audio.bandOn && faenaGood && !G.bs.musica) { G.bs.musica = true; feedback('¡Música, maestro!', 'La fanfare joue pour ta faena'); }
      audio.band(wantBand);
      // la foule s'impatiente si on ne fait rien
      if (G.state === 'play' && bull.root.visible && !['enter', 'hidden'].includes(bull.state) && !G.capeLost) {
        G.idleT = (G.idleT || 0) + dt;
        if (G.idleT > 18) { G.idleT = 6; audio.whistles(0.5, 2); G.ovation = Math.max(0, G.ovation - 4); feedback('La foule s’impatiente', 'Cite le taureau !', true); }
      }
      audio.crowdLevel(Math.min(1, G.ovation / 100));
    }
    dust.update(dt); petals.update(dt); mote.update(time); blood.update(dt);
    if (G.state === 'ranch' && pasture) {
      pasture.update(dt);
      G.bellT -= dt; if (G.bellT <= 0) { G.bellT = 2 + Math.random() * 5; audio.bell(0.4 + Math.random() * 0.6); }
    }
    // hors du jeu (menus, bilan, vestiaire) la souris est rendue
    if (mouseLocked() && !['play', 'vuelta', 'triumph', 'between'].includes(G.state)) document.exitPointerLock?.();
    arena.update(time); arena.animateToril(dt);
    G.red = Math.max(0, G.red - rdt * 1.2);
    grade.uniforms.uRed.value = G.red; grade.uniforms.uTime.value = time;
    if (torero) updateCamera(rdt, time);
    if (['play', 'triumph', 'vuelta', 'between'].includes(G.state)) hud();
  }

  // ---------- chargement
  const gl = new GLTFLoader(manager);
  // les modèles sont livrés en JSON ({ glb: base64 }) car l'hébergeur ne sert pas les .glb
  // nouvelle copie du taureau (pour le pâturage) : on relit le fichier, gardé en mémoire
  let bullBytes = null;
  async function freshBull() {
    if (!bullBytes) {
      const { glb } = await (await fetch('models/taureau.json')).json();
      const bin = atob(glb); bullBytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bullBytes[i] = bin.charCodeAt(i);
    }
    return new GLTFLoader().parseAsync(bullBytes.slice().buffer, '');
  }
  async function loadModel(name) {
    const url = `models/${name}.json`;
    manager.itemStart(url);
    try {
      const { glb } = await (await fetch(url)).json();
      const bin = atob(glb), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return await gl.parseAsync(bytes.buffer, '');
    } finally { manager.itemEnd(url); }
  }
  async function boot(data) {
    G.best = Math.max(save.record, data?.best || 0);
    window.claude?.hot?.snapshot?.(() => ({ best: G.best }));
    frame();
    try {
      const [tor, man2, taureau, woman, human] = await Promise.all(['torero', 'torero', 'taureau', 'spectatrice', 'spectateur'].map(loadModel));
      loadPhysics(); // moteur physique en arrière-plan (la poupée simple sert en attendant)
      crowd = buildCrowd(scene, { man: man2, woman, human }, quality);
      torero = new Torero(tor, scene);
      bull = new Bull(taureau, scene);
      cape = new Cape(scene, quality.high ? {} : { cols: 30, rows: 17 });
      applyLook(save.look);
      // chute : bruit sourd, poussière, petite secousse
      torero.rag.onImpact = (sp, p, part) => {
        audio.thud(); dust.emit(p, Math.min(36, 8 + sp * 4), 0.6, 0.9, 1.3);
        G.shake = Math.max(G.shake, Math.min(0.6, sp * 0.08));
        if (part !== 'head' && G.wound) blood.splat(p.x + (Math.random() - 0.5) * 0.3, p.z + (Math.random() - 0.5) * 0.3, 0.12 + Math.random() * 0.1);
      };
      torero.reset(V(-3, 0, 0), Math.PI / 2);
      torero.update(0, V(), arena.torilPos);
      cape.reset(torero.handL, torero.handR);
      // pré-compilation des shaders pour éviter les saccades
      renderer.compile(scene, camera);
      show('loading', false);
      toTitle();
      window.__ole = { doDodge, physicsReady, G, torero, bull, cape, cam, startGame, doPass, doDesplante, scene, camera, save, throwables, blood, ctx, endBull, openCareer, finishCorrida, toTitle, openWardrobe, closeWardrobe, applyLook, W, crowd, audio, palco, openRanch, closeRanch, RN, get pasture() { return pasture; }, startTienta, sim(sec, h = 1 / 60, onStep) { for (let t = 0; t < sec; t += h) { step(h); onStep?.(); } } };
    } catch (err) {
      $('loadTxt').textContent = 'Impossible de charger l’arène. Recharge la page.';
      console.error(err);
    }
  }
  if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
}
