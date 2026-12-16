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
  const dust = new Dust(scene);
  const mote = motes(scene);
  const petals = new Petals(scene);
  const audio = new Audio();

  // ---------- état du jeu
  const G = {
    state: 'loading', score: 0, best: 0, hearts: 3, round: 1, combo: 0, ovation: 0, passes: 0, oles: 0,
    timeScale: 1, slowT: 0, slowTo: 1, pending: 0, desplante: false, shake: 0, red: 0, charges: 0,
  };
  let torero, bull, cape, crowd;
  const timers = [];
  const later = (s, fn) => timers.push({ t: s, fn });

  // ---------- caméra
  const cam = { mode: 'orbit', pos: V(30, 12, 0), look: V(0, 2, 0), yaw: 0, yawV: 0, fov: 50, t: 0, from: null, cine: 0, cineSide: V(), shot: 0, shotT: 0, fwd: V() };
  function gameCamTarget(outPos, outLook, dt) {
    const T = torero.pos;
    const B = bull.root.visible ? bull.pos : V(0, 0, 0);
    const dx = T.x - B.x, dz = T.z - B.z;
    const dist0 = Math.hypot(dx, dz);
    const freeze = bull.root.visible && ((bull.state === 'charge' && dist0 < 8) || (bull.state === 'runout' && bull.t < 1.4) || dist0 < 3);
    if (dist0 > 1.5 && !freeze) {
      // la caméra ne tourne que si le taureau sort d'un cône de ±25° autour de l'axe de visée
      const want = Math.atan2(dx, dz);
      const d = Math.atan2(Math.sin(want - cam.yaw), Math.cos(want - cam.yaw));
      const dz0 = 0.42, ex = Math.abs(d) > dz0 ? d - Math.sign(d) * dz0 : 0;
      cam.yawV += (THREE.MathUtils.clamp(ex * 2.4, -1.7, 1.7) - cam.yawV) * Math.min(1, dt * 4);
    } else cam.yawV *= Math.max(0, 1 - dt * 5);
    cam.yaw += cam.yawV * dt;
    const bx = Math.sin(cam.yaw), bz = Math.cos(cam.yaw);
    const rx = bz, rz = -bx;
    const pt = camera.aspect < 0.9, dist = pt ? 6.4 : 4.4;
    outPos.set(T.x + bx * dist + rx * (pt ? 0.5 : 0.85), pt ? 2.5 : 2.05, T.z + bz * dist + rz * (pt ? 0.5 : 0.85));
    outLook.set(T.x - bx * 6 + rx * 0.2, 1.1, T.z - bz * 6 + rz * 0.2);
    // garder la caméra dans l'arène
    const r = Math.hypot(outPos.x, outPos.z);
    if (r > R - 0.4) { outPos.x *= (R - 0.4) / r; outPos.z *= (R - 0.4) / r; outPos.y += (r - (R - 0.4)) * 0.4; }
  }
  const _p = V(), _l = V();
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
      const head = bull.head(V());
      const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
      if (bull.state === 'charge') fov = 50 - THREE.MathUtils.clamp((10 - D) / 10, 0, 1) * 6;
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
    const key = [G.hearts, G.score, G.combo, G.round, Math.round(G.ovation)].join('|');
    if (key === lastHud) return; lastHud = key;
    $('hearts').innerHTML = [0, 1, 2].map(i => heartSvg(i < G.hearts)).join('');
    $('score').textContent = G.score.toLocaleString('fr-FR');
    $('combo').textContent = G.combo >= 2 ? `Série ×${mult()}` : '';
    $('round').textContent = `Manche ${G.round}`;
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
  function roundParams(r) {
    bull.vmax = Math.min(14, 8.6 + (r - 1) * 1.25);
    bull.prep = Math.max(0.9, 2.3 - (r - 1) * 0.35);
  }
  function leftOf(yaw) { return V(Math.cos(yaw), 0, -Math.sin(yaw)); }
  const WIN = [0.85, 0.48, 0.27]; // fenêtres (s avant l'impact) : Bien, Superbe, ¡Olé!

  function doPass(side) {
    if (G.state !== 'play' || !torero) return;
    const charging = bull.state === 'charge' && !bull.lured;
    if (charging && !torero.canMove) { G.buffer = { side, t: 0.22 }; return; }
    if (!charging) {
      if (torero.mode === 'stance') {
        torero.cite(); audio.whoosh(0.4);
        if (bull.state === 'prepare') bull.t = Math.max(bull.t, bull.prep - 0.45);
      }
      return;
    }
    if (!torero.pass(side)) return;
    audio.whoosh(1);
    const head = bull.head(V());
    const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
    const tti = (D - 0.85) / Math.max(bull.speed, 4);
    if (tti > WIN[0]) { G.pending = 0; feedback('Trop tôt !', 'Esquive avec Espace', true); G.ovation = Math.max(0, G.ovation - 5); return; }
    G.pending = tti <= WIN[2] ? 3 : tti <= WIN[1] ? 2 : 1;
    G.passA0 = Math.max(0.5, V().subVectors(torero.pos, head).dot(bull.fwd));
    bull.lure(leftOf(torero.yaw).multiplyScalar(side));
  }
  function doDodge() {
    if (G.state !== 'play') return;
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
    G.desplante = true;
    const pts = 150 * mult();
    G.score += pts; G.ovation += 10;
    crowd.cheer(0.8, 2.5); audio.cheer(1, 3);
    feedback('Desplante !', `+${pts}`);
    checkTriumph();
  }

  const ctx = {
    get torero() { return torero; },
    onPrepare() { if (G.round === 1 && G.charges < 3) hint('Il gratte le sol… attends sa charge'); },
    onPaw(p) { dust.emit(p, 8, 0.25, 0.7, 0.8); if (Math.random() < 0.5) audio.snort(); },
    onCharge() {
      G.charges++; audio.snort();
      if (G.round === 1 && G.charges < 4) hint(coarse ? 'Il charge ! Touche ◀ ou ▶ quand il entre dans le cercle doré' : 'Il charge ! J / L (ou clic) quand il entre dans le cercle doré');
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
        const close = lat < 1.45;
        G.combo++; G.passes++; if (q === 3) G.oles++;
        const pts = Math.round([0, 100, 250, 500][q] * (close ? 1.3 : 1) * mult());
        G.score += pts;
        G.ovation += [0, 9, 15, 24][q] + (close ? 3 : 0);
        G.desplante = false;
        const label = ['', 'Bien', 'Superbe !', '¡Olé!'][q];
        feedback(label, `+${pts}${close ? ' · au ras de la cape' : ''}${G.combo >= 2 ? ` · série ×${mult()}` : ''}`);
        if (q >= 2) { audio.ole(q === 3 ? 1.2 : 0.8); crowd.cheer(q === 3 ? 1 : 0.6, q === 3 ? 3 : 2); }
        else { audio.cheer(0.5, 1.5); crowd.cheer(0.3, 1.2); }
        checkTriumph();
      } else if (!lured) {
        G.combo = 0; feedback('Esquivé', 'La foule siffle un peu', true); G.ovation = Math.max(0, G.ovation - 4);
      }
    },
    onGore(dir) {
      G.pending = 0;
      torero.gore(dir);
      G.hearts--; G.combo = 0; G.ovation = Math.max(0, G.ovation - 18);
      G.shake = 1; G.red = 1;
      audio.thud(); audio.gasp();
      slowmo(0.35, 0.7);
      feedback('¡Cogida!', G.hearts > 0 ? 'Relève-toi !' : '', true);
      dust.emit(torero.pos, 40, 0.8, 1.5, 1.4);
      later(0.45, () => { dust.emit(torero.pos, 30, 0.7, 1.0, 1.3); audio.thud(); });
      if (G.hearts <= 0) { G.state = 'ending'; hint(''); later(2.2, gameOver); }
    },
    onExited() { arena.setToril(false); },
  };

  function checkTriumph() {
    if (G.ovation < 100 || G.state !== 'play') return;
    G.ovation = 100; G.state = 'triumph';
    hint('');
    later(1.2, () => {
      const T = torero.pos;
      bull.exit(arena.torilPos);
      arena.setToril(true);
      torero.triumph();
      crowd.wave(true); crowd.cheer(1, 7);
      petals.burst(T, 240);
      audio.clarin('triumph'); audio.cheer(1.2, 5);
      cam.mode = 'triumph'; cam.t = 0; cam.yaw = Math.atan2(cam.pos.x - T.x, cam.pos.z - T.z);
      bars(true);
      const titles = ['Ovation', 'Vuelta al ruedo', 'Une oreille !', 'Deux oreilles !', 'Puerta grande !'];
      banner('¡Triunfo!', `${titles[Math.min(G.round - 1, titles.length - 1)]} · manche ${G.round}`, 4.5);
      G.score += 1000 * G.round;
    });
    later(7.2, () => { crowd.wave(false); bars(false); nextRound(); });
  }
  function nextRound() {
    G.round++; G.ovation = 0; G.combo = 0; G.desplante = false;
    G.hearts = Math.min(3, G.hearts + 1);
    G.state = 'play';
    torero.mode = 'stance';
    cam.mode = 'game';
    startBull();
  }
  function startBull() {
    roundParams(G.round);
    bull.setCoat(G.round - 1);
    arena.setToril(true);
    audio.clarin('call');
    banner(`Manche ${G.round}`, ['Un toro noble pour commencer', 'Plus rapide, plus nerveux', 'Il charge sans prévenir', 'Un toro de légende'][Math.min(G.round - 1, 3)]);
    later(1.6, () => {
      const aim = V().copy(torero.pos).add(V(2.5, 0, 5));
      bull.enter(arena.torilPos.clone(), aim);
      audio.cheer(0.7, 2);
      if (!reduced && cam.mode !== 'toGame') { cam.mode = 'entrance'; cam.t = 0; bars(true); later(2.9, () => bars(false)); }
    });
    later(4.5, () => arena.setToril(false));
  }

  function startGame() {
    audio.start();
    Object.assign(G, { state: 'play', score: 0, hearts: 3, round: 1, combo: 0, ovation: 0, passes: 0, oles: 0, pending: 0, desplante: false, charges: 0 });
    timers.length = 0;
    petals.clear();
    bull.state = 'hidden'; bull.root.visible = false;
    torero.reset(V(-3, 0, 0), Math.PI / 2);
    cape.pinWeight = 1;
    torero.update(0, V(), null);
    cape.reset(torero.handL, torero.handR);
    cam.mode = 'toGame'; cam.t = 0; cam.yawV = 0; cam.from = { p: cam.pos.clone(), l: cam.look.clone() };
    G.buffer = null;
    cam.yaw = Math.atan2(torero.pos.x - arena.torilPos.x, torero.pos.z - arena.torilPos.z);
    ['title', 'over', 'help', 'credits', 'pause'].forEach(id => show(id, false));
    show('hud', true); show('pauseBtn', true); show('touch', coarse);
    lastHud = ''; hint('');
    startBull();
  }
  function gameOver() {
    G.state = 'over';
    cam.mode = 'over'; cam.t = 0;
    audio.clarin('fail');
    if (G.score > G.best) { G.best = G.score; try { localStorage.setItem('ole.best', String(G.best)); } catch {} }
    later(1.6, () => {
      $('overScore').textContent = G.score.toLocaleString('fr-FR');
      $('overSub').textContent = `Manche ${G.round} · ${G.passes} passe${G.passes > 1 ? 's' : ''} · ${G.oles} « ¡Olé! » · record : ${G.best.toLocaleString('fr-FR')}`;
      show('over', true); show('hud', false); show('touch', false); show('pauseBtn', false);
      bull.exit(arena.torilPos); arena.setToril(true);
    });
  }
  function toTitle() {
    G.state = 'title'; cam.mode = 'orbit';
    ['over', 'pause', 'hud', 'touch', 'pauseBtn'].forEach(id => show(id, false));
    show('title', true);
    $('bestLine').textContent = G.best ? `Ton record : ${G.best.toLocaleString('fr-FR')} points` : '';
    bars(false);
  }
  let paused = false;
  function pause(on) {
    if (G.state !== 'play' && G.state !== 'triumph' && !paused) return;
    paused = on; show('pause', on);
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
      if (e.code === 'Space') { doDodge(); e.preventDefault(); }
      if (e.code === 'KeyE') doDesplante();
    }
    if (e.code === 'Escape' || e.code === 'KeyP') pause(!paused);
    if (e.code === 'Enter' && G.state === 'title' && $('help').hidden && $('credits').hidden) startGame();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  const sprinting = () => keys.has('ShiftLeft') || keys.has('ShiftRight');
  addEventListener('blur', () => { keys.clear(); if (G.state === 'play') pause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G.state === 'play') pause(true); });
  $('c').addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || paused) return;
    if (e.button === 0) doPass(1); else if (e.button === 2) doPass(-1);
  });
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
  tap('tL', () => doPass(1)); tap('tR', () => doPass(-1)); tap('tD', doDodge); tap('tE', doDesplante);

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
  $('play').onclick = startGame;
  $('again').onclick = startGame;
  $('toTitle').onclick = toTitle;
  $('quit').onclick = () => { paused = false; audio.ctx?.resume?.(); toTitle(); };
  $('resume').onclick = () => pause(false);
  $('pauseBtn').onclick = () => pause(true);
  $('helpBtn').onclick = () => { show('help', true); show('title', false); };
  $('helpClose').onclick = () => { show('help', false); show('title', true); };
  $('credBtn').onclick = () => { show('credits', true); show('title', false); };
  $('credClose').onclick = () => { show('credits', false); show('title', true); };
  $('muteBtn').onclick = () => { audio.setMuted(!audio.muted); $('muteBtn').textContent = audio.muted ? 'Remettre le son' : 'Couper le son'; };

  const sizeDust = () => { dust.mat.uniforms.uScale.value = innerHeight * 0.6; };
  sizeDust();
  if (coarse) document.body.classList.add('touch');
  addEventListener('resize', () => {
    sizeDust();
    renderer.setSize(innerWidth, innerHeight, false);
    composer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  });

  // ---------- collisions : barrière, burladeros, corps du taureau
  function collide() {
    const T = torero.pos;
    if (torero.mode === 'tossed') return;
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
  function updateRings(dt) {
    const on = G.state === 'play' && bull.state === 'charge' && !bull.lured && torero.canMove && cam.mode === 'game';
    ringA += ((on ? 1 : 0) - ringA) * Math.min(1, dt * (on ? 6 : 10));
    const v = Math.max(bull.speed, 4), head = bull.head(V());
    const D = Math.hypot(torero.pos.x - head.x, torero.pos.z - head.z);
    [WIN[1], WIN[2]].forEach((w, i) => {
      const rad = 0.85 + v * w, ring = rings[i];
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
      const mv = G.state === 'play' ? readMove() : V();
      const face = bull.root.visible ? bull.pos : (G.state === 'play' ? arena.torilPos : null);
      const bd = bull.root.visible ? Math.hypot(bull.pos.x - torero.pos.x, bull.pos.z - torero.pos.z) : 99;
      const lockFacing = bull.root.visible && (bd < 3 || (bull.state === 'runout' && bull.t < 0.9) || (bull.state === 'charge' && bull.lured));
      // la passe suit la course du taureau : la cape reste devant les cornes
      if (torero.mode === 'pass' && torero.phase === 'sweep') {
        if (bull.state === 'charge' && bull.lured) {
          const a = V().subVectors(torero.pos, bull.head(V())).dot(bull.fwd);
          torero.passDrive = THREE.MathUtils.clamp((G.passA0 - a) / (G.passA0 + 1.7), 0, 1);
        } else if (bull.state === 'runout') torero.passDrive = Math.min(1, torero.passU + dt * 2.2);
        else torero.passDrive = null;
      }
      torero.sprint = sprinting();
      torero.update(dt, mv, face, { lockFacing });
      if (G.buffer) { G.buffer.t -= rdt; if (torero.canMove) { const b = G.buffer; G.buffer = null; doPass(b.side); } else if (G.buffer.t <= 0) G.buffer = null; }
      bull.update(dt, ctx);
      collide();
      const down = ['tossed', 'down'].includes(torero.mode);
      cape.pinWeight = down ? 0 : Math.min(1, cape.pinWeight + dt * (cape.pinWeight > 0.95 ? 10 : 2.2));
      cape.capsules = [...torero.capsules(), ...(bull.root.visible ? bull.capsules() : [])];
      updateRings(dt);
      cape.update(dt, torero.handL, torero.handR, time);
      crowd.update(time, dt);
      audio.crowdLevel(Math.min(1, G.ovation / 100));
    }
    dust.update(dt); petals.update(dt); mote.update(time);
    arena.update(time); arena.animateToril(dt);
    G.red = Math.max(0, G.red - rdt * 1.2);
    grade.uniforms.uRed.value = G.red; grade.uniforms.uTime.value = time;
    if (torero) updateCamera(rdt, time);
    if (G.state === 'play' || G.state === 'triumph') hud();
  }

  // ---------- chargement
  const gl = new GLTFLoader(manager);
  // les modèles sont livrés en JSON ({ glb: base64 }) car l'hébergeur ne sert pas les .glb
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
    try { G.best = Number(localStorage.getItem('ole.best')) || 0; } catch {}
    G.best = Math.max(G.best, data?.best || 0);
    window.claude?.hot?.snapshot?.(() => ({ best: G.best }));
    frame();
    try {
      const [tor, man2, taureau, woman, human] = await Promise.all(['torero', 'torero', 'taureau', 'spectatrice', 'spectateur'].map(loadModel));
      crowd = buildCrowd(scene, { man: man2, woman, human }, quality);
      torero = new Torero(tor, scene);
      bull = new Bull(taureau, scene);
      cape = new Cape(scene, quality.high ? {} : { cols: 30, rows: 17 });
      torero.reset(V(-3, 0, 0), Math.PI / 2);
      torero.update(0, V(), arena.torilPos);
      cape.reset(torero.handL, torero.handR);
      // pré-compilation des shaders pour éviter les saccades
      renderer.compile(scene, camera);
      show('loading', false);
      toTitle();
      window.__ole = { G, torero, bull, cape, cam, startGame, doPass, doDesplante, scene, camera, sim(sec, h = 1 / 60, onStep) { for (let t = 0; t < sec; t += h) { step(h); onStep?.(); } } };
    } catch (err) {
      $('loadTxt').textContent = 'Impossible de charger l’arène. Recharge la page.';
      console.error(err);
    }
  }
  if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
}
