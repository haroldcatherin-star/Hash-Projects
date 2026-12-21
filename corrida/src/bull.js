// Taureau : modèle « Bull » (Quaternius), IA de charge qui suit le leurre (la cape).
import * as THREE from 'three';
import { R } from './arena.js';
import { Mutator, combine, COAT_EXTRA } from './mutations.js';

const V = () => new THREE.Vector3();
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

export const COATS = [
  { name: 'negro', main: 0x161414, light: 0x2a2724 },
  { name: 'castaño', main: 0x3a1f12, light: 0x5c3a24 },
  { name: 'cárdeno', main: 0x3c3d3f, light: 0x6b6b6b },
  { name: 'colorado', main: 0x5a1c0e, light: 0x7d3a20 },
];

export class Bull {
  constructor(gltf, scene) {
    this.root = new THREE.Group();
    scene.add(this.root);
    const m = gltf.scene;
    const box = new THREE.Box3().setFromObject(m);
    const s = 1.65 / (box.max.y - box.min.y);
    m.scale.setScalar(s);
    m.position.set(-((box.max.x + box.min.x) / 2) * s, -box.min.y * s, -((box.max.z + box.min.z) / 2) * s);
    this.len = (box.max.z - box.min.z) * s;
    this.root.add(m);
    this.mats = {};
    m.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
      const arr = (Array.isArray(o.material) ? o.material : [o.material]).map(mt => {
        const c = mt.clone(); c.roughness = /Horn/.test(mt.name) ? 0.45 : 0.62;
        if (/Main/.test(mt.name)) { c.roughness = 0.5; }
        this.mats[mt.name] = c; return c;
      });
      o.material = Array.isArray(o.material) ? arr : arr[0];
    });
    this.mixer = new THREE.AnimationMixer(m);
    const find = n => gltf.animations.find(a => a.name === n) || gltf.animations.find(a => a.name.endsWith('|' + n));
    this.act = {};
    for (const [k, n] of [['idle', 'Idle'], ['low', 'Idle_Headlow'], ['walk', 'Walk'], ['gallop', 'Gallop'], ['attack', 'Attack_Headbutt'], ['hitL', 'Idle_HitReact_Left'], ['hitR', 'Idle_HitReact_Right']]) {
      const c = find(n); if (!c) continue;
      const a = this.mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); this.act[k] = a;
    }
    this.act.attack?.setLoop(THREE.LoopOnce);
    this.weights = { idle: 1, low: 0, walk: 0, gallop: 0 };
    this.pos = this.root.position;
    this.yaw = 0; this.speed = 0;
    this.state = 'hidden'; this.t = 0;
    this.vmax = 9; this.prep = 2.2; this.root.visible = false;
    this.lured = false; this.lureSide = V(); this.nearFired = false;
    this.attackT = 0; this.pawT = 0; this.stepT = 0;
    this.on = {};
    this.fwd = V();
    this.temper = { prep: [2, 2.3], hook: 1, feint: 0, stubborn: false, rebound: 1 };
    this.feinted = false;
    // mutations : cornes refaites par le code, mesurées sur la pose de repos
    this.baseLen = this.len; this.size = 1;
    this.act.idle?.setEffectiveWeight(1); this.mixer.update(0);
    this.mut = new Mutator(this);
    this.setMutations([]);
  }

  // applique une liste de mutations (apparence + réglages de jeu)
  setMutations(keys = []) {
    const { mod, look } = combine(keys);
    this.muts = keys.slice(); this.mod = mod; this.chargeN = 0;
    const mu = this.mut;
    mu.reset();
    mu.setBody({ scale: look.scale, slim: look.slim, morrillo: look.morrillo });
    mu.setHorns(look.shape, { colors: look.colors, goldTip: look.goldTip, scale: look.hornScale, sides: look.sides });
    mu.setScars(look.scars); mu.setEmberEyes(look.ember); mu.setSteam(look.steam);
    this.size = look.scale;
    this.len = this.baseLen * look.scale * (1 + 0.04 * look.slim);
    this.prep = this.temper.prep[0] * mod.prep;
  }
  // distance tête-torero à laquelle la corne touche (dépend des cornes, et du côté pour le bizco)
  goreR(T) {
    let r = 0.85 + this.mod.reach;
    if (this.mod.reachSide && T) {
      const lx = Math.cos(this.yaw), lz = -Math.sin(this.yaw);
      if ((T.x - this.pos.x) * lx + (T.z - this.pos.z) * lz < 0) r += this.mod.reachSide;
    }
    return r;
  }
  // vitesse max du moment (l'astifino se fatigue à chaque charge)
  vmaxNow() { return this.vmax * Math.max(0.8, 1 - this.mod.tire * this.chargeN); }
  startCharge(ctx) { this.state = 'charge'; this.t = 0; this.lured = false; this.nearFired = false; this.chargeN++; this.sense = Math.min(0.7, (this.sense || 0) + (this.learn || 0)); ctx.onCharge?.(); }

  // caractère : temps de préparation, feintes, virage sur le torero, retour rapide
  setTemper(t) { this.temper = t; this.prep = t.prep[0] * (this.mod?.prep || 1); }
  rollPrep() { const [a, b] = this.temper.prep; this.prep = (a + Math.random() * (b - a)) * (this.mod?.prep || 1); this.feinted = false; }

  // robe : un numéro (robes de base) ou un nom de robe rare (jabonero, berrendo, salpicado)
  setCoat(i) {
    const c = typeof i === 'string' && COAT_EXTRA[i] ? { name: i, ...COAT_EXTRA[i] } : COATS[(typeof i === 'number' ? i : 0) % COATS.length];
    this.mut ? this.mut.setCoat(c) : (this.mats.Main?.color.set(c.main), this.mats.Main_Light?.color.set(c.light));
    this.coat = c;
  }

  enter(from, aim) {
    this.root.visible = true;
    this.pos.copy(from); this.yaw = Math.atan2(aim.x - from.x, aim.z - from.z);
    this.speed = 7; this.state = 'enter'; this.t = 0; this.lured = false;
  }
  exit(to) { this.state = 'exit'; this.exitTo = to.clone(); this.t = 0; }
  lure(sideWorld) { if (this.state === 'charge' && !this.lured) { this.lured = true; this.lureSide.copy(sideWorld); this.nearFired = false; } }

  head(out) { return out.copy(this.pos).addScaledVector(this.fwd, this.len * 0.46).setY(1.0 * this.size); }
  capsules() {
    const k = this.size, kr = Math.pow(k, 0.85);
    const a = V().copy(this.pos).addScaledVector(this.fwd, -this.len * 0.35).setY(1.0 * k);
    const b = V().copy(this.pos).addScaledVector(this.fwd, this.len * 0.42).setY(0.95 * k);
    const h = V().copy(this.pos).addScaledVector(this.fwd, this.len * 0.5).setY(1.35 * k);
    // pattes : une capsule basse le long du corps
    const la = V().copy(this.pos).addScaledVector(this.fwd, -this.len * 0.3).setY(0.32 * k);
    const lb = V().copy(this.pos).addScaledVector(this.fwd, this.len * 0.36).setY(0.32 * k);
    return [{ a, b, r: 0.42 * kr }, { a: b, b: h, r: 0.26 * kr }, { a: la, b: lb, r: 0.2 * kr }];
  }

  steer(target, rate, dt) {
    const want = Math.atan2(target.x - this.pos.x, target.z - this.pos.z);
    const d = wrap(want - this.yaw);
    this.yaw += THREE.MathUtils.clamp(d, -rate * dt, rate * dt);
    return Math.abs(d);
  }

  update(dt, ctx) {
    if (this.state === 'hidden') { this.mut.update(dt); return; }
    this.t += dt;
    const T = ctx.torero.pos;
    this.fwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const head = this.head(V());
    const D = Math.hypot(T.x - head.x, T.z - head.z);
    let anim = 'idle';

    switch (this.state) {
      case 'enter': {
        anim = 'gallop';
        this.speed = Math.min(this.speed + 6 * dt, 8.5);
        if (this.pos.length() < R - 7) { this.state = 'runout'; this.t = 0; }
        break;
      }
      case 'runout': {
        this.speed = Math.max(1.0, this.speed - 7.5 * dt);
        anim = this.speed > 3 ? 'gallop' : 'walk';
        this.speed = Math.max(1.0, this.speed - 7.5 * (this.temper.rebound - 1) * dt);
        if (this.speed <= 1.05 && this.t > 0.6 / this.temper.rebound) { this.state = 'recover'; this.t = 0; }
        break;
      }
      case 'recover': {
        anim = 'walk';
        const dist = this.pos.distanceTo(T);
        if (dist < 7.5 / Math.sqrt(this.temper.rebound) && this.t < 4) {
          // trop près : s'éloigne un peu avant de se retourner
          const away = V().subVectors(this.pos, T).add(this.pos).setY(0);
          this.steer(away, 1.8, dt); this.speed = 1.4;
        } else {
          const d = this.steer(T, 1.7 * this.temper.rebound, dt);
          this.speed = d > 0.3 ? 1.1 : 0.5;
          if (d < 0.2) { this.state = 'prepare'; this.t = 0; this.rollPrep(); ctx.onPrepare?.(); }
        }
        break;
      }
      case 'prepare': {
        anim = 'low'; this.speed = Math.max(0, this.speed - 4 * dt);
        this.steer(T, 1.2, dt);
        this.pawT -= dt;
        if (this.pawT <= 0) { this.pawT = 0.55; ctx.onPaw?.(V().copy(this.pos).addScaledVector(this.fwd, this.len * 0.3)); }
        if (this.t > this.prep) {
          // le méfiant fait parfois une fausse charge avant la vraie
          if (!this.feinted && Math.random() < Math.min(0.85, this.temper.feint + this.mod.feint)) { this.feinted = true; this.state = 'feint'; this.t = 0; ctx.onFeint?.(); }
          else this.startCharge(ctx);
        }
        break;
      }
      case 'feint': {
        // départ au galop… puis freinage net et retour à la préparation
        anim = this.t < 0.55 ? 'gallop' : 'low';
        this.speed = this.t < 0.55 ? Math.min(6, this.speed + 12 * dt) : Math.max(0, this.speed - 16 * dt);
        this.steer(T, 1.2, dt);
        if (D < 3.2) { this.startCharge(ctx); break; }
        if (this.t > 1.0 && this.speed < 0.2) { this.state = 'prepare'; this.t = this.prep * 0.45; }
        break;
      }
      case 'charge': {
        anim = 'gallop';
        this.speed = Math.min(this.vmaxNow(), this.speed + 10 * this.mod.accel * dt);
        if (this.lured) {
          const tgt = V().copy(T).addScaledVector(this.lureSide, 1.75 + this.mod.reach * 0.8 + (this.size - 1) * 0.8).addScaledVector(this.fwd, 4);
          this.steer(tgt, 3.6 * this.mod.steer, dt);
          if (!this.nearFired && D < 2.0) { this.nearFired = true; ctx.onNear?.(); }
        } else {
          this.steer(V().copy(T).addScaledVector(V().subVectors(T, this.pos).normalize(), 0.4), 1.15 * this.temper.hook * this.mod.steer * this.mod.straight, dt);
          if (D < this.goreR(T) && ctx.torero.vulnerable) {
            this.act.attack?.reset().setEffectiveWeight(1).play(); this.attackT = 0.6;
            ctx.onGore?.(this.fwd.clone());
            if (this.state === 'charge') { this.state = 'runout'; this.t = 0; }
            break;
          }
        }
        const rel = V().subVectors(T, head);
        if (rel.dot(this.fwd) < -0.2) {
          const lat = Math.abs(this.fwd.x * (T.z - this.pos.z) - this.fwd.z * (T.x - this.pos.x));
          ctx.onPassed?.(lat, this.lured);
          // (la passe a pu terminer le combat : le taureau sort alors au lieu de repartir)
          if (this.state === 'charge') { this.state = 'runout'; this.t = 0; }
          break;
        }
        if (this.t > 5) { this.state = 'runout'; this.t = 0; }
        break;
      }
      case 'exit': {
        anim = 'gallop';
        // ralentit pour tourner s'il doit faire demi-tour (sinon il tourne en rond autour de la porte)
        const turn = this.steer(this.exitTo, 2.5, dt);
        this.speed = Math.min(this.speed + 6 * dt, turn > 0.7 ? 3 : 8);
        if (this.t > 9) { this.state = 'hidden'; this.root.visible = false; ctx.onExited?.(); break; }
        if (this.pos.distanceTo(this.exitTo) < 1.2) { this.state = 'hidden'; this.root.visible = false; ctx.onExited?.(); }
        break;
      }
    }

    // éviter la barrière (sauf entrée/sortie)
    if (this.state !== 'enter' && this.state !== 'exit') {
      const r = Math.hypot(this.pos.x, this.pos.z);
      if (r > R - 3.5 && this.fwd.x * this.pos.x + this.fwd.z * this.pos.z > 0) this.steer(V(0, 0, 0), 2.4 + (r - (R - 3.5)), dt);
    }
    this.pos.addScaledVector(this.fwd, this.speed * dt);
    if (this.state !== 'enter' && this.state !== 'exit') {
      const r = Math.hypot(this.pos.x, this.pos.z);
      if (r > R - 1.4) this.pos.multiplyScalar((R - 1.4) / r);
    }
    this.root.rotation.y = this.yaw;

    // poussière sous les sabots au galop
    if (anim === 'gallop' && this.speed > 4) {
      this.stepT -= dt;
      if (this.stepT <= 0) { this.stepT = 0.07; ctx.onHoof?.(V().copy(this.pos).addScaledVector(this.fwd, (Math.random() - 0.5) * this.len * 0.6), this.speed); }
    }

    // mélange des animations
    this.attackT -= dt;
    const tw = { idle: 0, low: 0, walk: 0, gallop: 0 };
    tw[anim] = 1;
    for (const k in tw) {
      this.weights[k] += (tw[k] - this.weights[k]) * Math.min(1, dt * 6);
      this.act[k]?.setEffectiveWeight(this.weights[k] * (this.attackT > 0 ? 0.3 : 1));
    }
    if (this.attackT <= 0 && this.act.attack?.isRunning()) this.act.attack.fadeOut(0.2);
    if (this.act.gallop) this.act.gallop.timeScale = THREE.MathUtils.clamp(this.speed / 8, 0.7, 1.5);
    if (this.act.walk) this.act.walk.timeScale = THREE.MathUtils.clamp(this.speed / 1.2, 0.6, 1.4);
    this.mixer.update(dt);
    this.mut.applyBones();
    this.mut.update(dt);
  }
}
