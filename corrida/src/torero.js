// Torero : modèle « Man » (Quaternius) habillé en habit de lumière, montera, bras pilotés par IK.
import * as THREE from 'three';

const V = () => new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const ease = t => t * t * (3 - 2 * t);

// ---------- habit de lumière : motif doré procédural dans l'espace de la pose de référence
function traje(mat, kind, u) {
  const m = mat.clone();
  m.onBeforeCompile = sh => {
    sh.uniforms.uBindM = u;
    sh.vertexShader = 'uniform mat4 uBindM; varying vec3 vPB; varying vec3 vNB;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vPB = (uBindM * vec4(position, 1.0)).xyz; vNB = normalize(mat3(uBindM) * normal);`);
    sh.fragmentShader = `varying vec3 vPB; varying vec3 vNB;
      float goldMask(vec3 p, vec3 n) {
        float ar = sin(p.x * 55.0 + 2.0 * sin(p.y * 40.0)) * sin(p.y * 48.0 + 2.0 * sin(p.z * 45.0 + p.x * 20.0));
        float arab = smoothstep(0.55, 0.75, ar);
        float seq = smoothstep(0.8, 0.95, sin(p.x * 140.0) * sin(p.y * 140.0) * sin(p.z * 140.0 + 1.0));
        float g;
        ${kind === 'jacket' ? `
          float shoulder = smoothstep(1.36, 1.42, p.y) * (1.0 - smoothstep(0.32, 0.4, abs(p.x)));
          float hem = 1.0 - smoothstep(1.0, 1.05, p.y);
          float front = (1.0 - smoothstep(0.012, 0.03, abs(abs(p.x) - 0.085))) * step(0.2, n.z);
          g = max(max(arab * 0.85, shoulder * (0.7 + 0.3 * arab)), max(hem, front));` : kind === 'pants' ? `
          float side = smoothstep(0.62, 0.9, abs(n.x));
          float waist = smoothstep(0.98, 1.02, p.y);
          g = max(side * (0.6 + 0.4 * arab), waist * 0.9) + arab * 0.18;` : `
          g = 0.0;`}
        return clamp(g + seq * 0.35, 0.0, 1.0);
      }
      ` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 pm = vPB;
        float gold = goldMask(pm, normalize(vNB));
        ${kind === 'socks' ? 'float shoe = 1.0 - smoothstep(0.07, 0.09, pm.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), shoe);' : ''}
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.48, 0.12), gold);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.38, gold);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 1.0, gold);`);
  };
  m.customProgramCacheKey = () => 'traje-' + kind;
  return m;
}

function montera() {
  const g = new THREE.Group();
  const black = new THREE.MeshStandardMaterial({ color: 0x0c0b0b, roughness: 0.55 });
  const base = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), black);
  base.scale.set(1.0, 0.62, 0.92); g.add(base);
  for (const x of [-0.78, 0.78]) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), black);
    lobe.position.set(x, 0.12, -0.05); lobe.scale.set(1, 0.82, 0.95); g.add(lobe);
  }
  const top = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.12, 8, 24), black);
  top.rotation.x = Math.PI / 2; top.position.y = 0.48; top.scale.set(1.2, 1, 1); g.add(top);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- IK à deux os (bras), indépendant de l'orientation des os
const _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
function aimBone(bone, from, to) {
  bone.getWorldPosition(_a);
  _b.subVectors(from, _a).normalize();
  _c.subVectors(to, _a).normalize();
  if (_b.lengthSq() < 1e-8 || _c.lengthSq() < 1e-8) return;
  _q.setFromUnitVectors(_b, _c);
  bone.getWorldQuaternion(_q2);
  _q.multiply(_q2);
  bone.parent.getWorldQuaternion(_q2).invert();
  bone.quaternion.copy(_q2.multiply(_q));
  bone.updateMatrixWorld(true);
}
function twoBoneIK(up, low, end, target, pole) {
  const a = up.getWorldPosition(V()), b = low.getWorldPosition(V()), c = end.getWorldPosition(V());
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const dir = _d.subVectors(target, a);
  const dist = THREE.MathUtils.clamp(dir.length(), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.998);
  dir.normalize();
  const pd = _e.subVectors(pole, a); pd.addScaledVector(dir, -pd.dot(dir)).normalize();
  const cosA = THREE.MathUtils.clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1);
  const elbow = a.clone().addScaledVector(dir, l1 * cosA).addScaledVector(pd, l1 * Math.sqrt(1 - cosA * cosA));
  aimBone(up, b, elbow);
  low.getWorldPosition(b); end.getWorldPosition(c);
  aimBone(low, c, a.clone().addScaledVector(dir, dist));
}

export class Torero {
  constructor(gltf, scene) {
    this.root = new THREE.Group();
    scene.add(this.root);
    const m = gltf.scene;
    this.model = m;
    const box = new THREE.Box3().setFromObject(m);
    const h = box.max.y - box.min.y;
    this.scale = 1.78 / h;
    m.scale.setScalar(this.scale);
    m.position.y = -box.min.y * this.scale;
    this.root.add(m);
    m.updateMatrixWorld(true);
    m.traverse(o => {
      if (!o.isMesh) return;
      // matrice géométrie → mètres dans le repère du torero (pieds à y = 0), figée en pose de référence
      const u = { value: o.matrixWorld.clone() };
      o.castShadow = true; o.receiveShadow = true;
      o.frustumCulled = false;
      const mats = (Array.isArray(o.material) ? o.material : [o.material]).map(mt => {
        if (mt.name === 'Shirt') { const t = traje(mt, 'jacket', u); t.color.set(0x7d0a17); t.roughness = 0.5; return t; }
        if (mt.name === 'Pants') { const t = traje(mt, 'pants', u); t.color.set(0x7d0a17); t.roughness = 0.5; return t; }
        if (mt.name === 'Socks') { const t = traje(mt, 'socks', u); t.color.set(0xf2a3b8); t.roughness = 0.7; return t; }
        if (mt.name === 'Hair') { const t = mt.clone(); t.color.set(0x0d0907); return t; }
        return mt;
      });
      o.material = Array.isArray(o.material) ? mats : mats[0];
    });
    const bone = n => { let f = null; m.traverse(o => { if (!f && o.isBone && o.name === n) f = o; }); return f; };
    this.b = {
      head: bone('Head'), torso: bone('Torso'), abd: bone('Abdomen'), neck: bone('Neck'),
      uaL: bone('UpperArmL'), laL: bone('LowerArmL'), hL: bone('PalmL'),
      uaR: bone('UpperArmR'), laR: bone('LowerArmR'), hR: bone('PalmR'),
    };
    m.updateMatrixWorld(true);
    // côté gauche réel du modèle (on veut gauche = +X local)
    this.flipLR = this.b.hL.getWorldPosition(V()).x < 0;
    if (this.flipLR) { [this.b.uaL, this.b.uaR] = [this.b.uaR, this.b.uaL]; [this.b.laL, this.b.laR] = [this.b.laR, this.b.laL]; [this.b.hL, this.b.hR] = [this.b.hR, this.b.hL]; }
    // montera posée sur la tête puis rattachée à l'os de la tête
    const mt = montera();
    const hp = this.b.head.getWorldPosition(V());
    mt.scale.setScalar(0.105);
    mt.position.set(hp.x, box.max.y * this.scale - box.min.y * this.scale - 0.035, hp.z - 0.01);
    this.root.add(mt); this.b.head.attach(mt);

    // animations
    this.mixer = new THREE.AnimationMixer(m);
    const clip = re => gltf.animations.find(a => re.test(a.name));
    this.act = {};
    for (const [k, re] of [['idle', /Man_Idle/], ['walk', /Man_Walk/], ['run', /Man_Run$/], ['jump', /Man_Jump/], ['death', /Man_Death/], ['clap', /Man_Clapping/]]) {
      const c = clip(re); if (!c) continue;
      const a = this.mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); this.act[k] = a;
    }
    this.act.idle.setEffectiveWeight(1);
    for (const k of ['jump', 'death']) if (this.act[k]) { this.act[k].setLoop(THREE.LoopOnce); this.act[k].clampWhenFinished = true; this.act[k].stop(); }
    this.w = { idle: 1, walk: 0, run: 0 };

    this.pos = this.root.position;
    this.yaw = 0;
    this.vel = V();
    this.mode = 'stance';
    this.t = 0;
    this.side = 1;
    this.twist = 0;
    this.handL = V(); this.handR = V();
    this.invuln = 0;
    this.toss = { v: V(), spin: 0, ang: 0 };
    this.arms = 1; // 1 = les bras tiennent la cape (IK), 0 = animation libre
  }

  get busy() { return this.mode !== 'stance' && this.mode !== 'cite'; }
  get vulnerable() { return this.invuln <= 0 && !['tossed', 'down', 'getup'].includes(this.mode); }

  pass(side) {
    if (this.mode !== 'stance' && this.mode !== 'cite') return false;
    this.mode = 'pass'; this.t = 0; this.side = side; return true;
  }
  cite() { if (this.mode === 'stance') { this.mode = 'cite'; this.t = 0; } }
  desplante() { if (this.mode === 'stance' || this.mode === 'cite') { this.mode = 'desplante'; this.t = 0; return true; } return false; }
  dodge(dirWorld) {
    if (!this.vulnerable || this.mode === 'dodge' || this.mode === 'pass') return false;
    this.mode = 'dodge'; this.t = 0; this.invuln = 0.55;
    this.dodgeV = dirWorld.clone().setY(0).normalize().multiplyScalar(6.5);
    if (this.act.jump) { this.act.jump.reset().setEffectiveTimeScale(1.6).setEffectiveWeight(1).play(); }
    return true;
  }
  gore(awayDir) {
    this.mode = 'tossed'; this.t = 0;
    this.toss.v.copy(awayDir).setY(0).normalize().multiplyScalar(3.2).setY(6.2);
    this.toss.spin = (Math.random() < 0.5 ? -1 : 1) * 7.5; this.toss.ang = 0;
  }
  triumph() { this.mode = 'triumph'; this.t = 0; }
  reset(p, yaw) {
    this.pos.copy(p); this.yaw = yaw; this.mode = 'stance'; this.t = 0; this.vel.set(0, 0, 0);
    this.root.rotation.set(0, yaw, 0); this.invuln = 0;
    for (const k of ['jump', 'death']) this.act[k]?.stop();
  }

  // cible des mains en repère local (avant = +Z, gauche = +X)
  handTargets(outL, outR) {
    const t = this.t;
    let spread = 0.5, y = 1.06, fwd = 0.44, theta = 0, lift = 0, yR = 0, yL = 0;
    switch (this.mode) {
      case 'cite': {
        const k = Math.sin(Math.min(1, t / 0.45) * Math.PI);
        theta = Math.sin(t * 22) * 0.08 * k; fwd += 0.12 * k; break;
      }
      case 'pass': {
        const D = 0.9, R = 0.55;
        if (t < D) {
          const u = ease(t / D);
          theta = this.side * u * 1.95;
          fwd += 0.22 * Math.sin(Math.PI * Math.min(1, u * 1.2));
          lift = -0.1 * Math.sin(Math.PI * u);
          // la main qui mène monte, l'autre descend : la cape tourne comme une vague
          yL = this.side * 0.12 * Math.sin(Math.PI * u); yR = -yL;
        } else {
          const u = ease(Math.min(1, (t - D) / R));
          theta = this.side * 1.95 * (1 - u);
          lift = 0.08 * Math.sin(Math.PI * u);
        }
        break;
      }
      case 'desplante': case 'triumph': {
        const u = ease(Math.min(1, t / 0.5));
        spread = 0.5 + 0.3 * u; y = 1.06 + 0.62 * u; fwd = 0.44 - 0.3 * u; break;
      }
    }
    outL.set(spread, y + lift + yL, fwd);
    outR.set(-spread, y + lift + yR, fwd);
    if (theta) { outL.applyAxisAngle(UP, theta); outR.applyAxisAngle(UP, theta); }
    this.twist = theta * 0.4;
  }

  update(dt, move, faceTarget) {
    this.t += dt;
    this.invuln = Math.max(0, this.invuln - dt);
    const m = this.mode;
    // ---- déplacement
    let speed = 0;
    if (m === 'stance' || m === 'cite') {
      const target = move.clone().multiplyScalar(2.3);
      this.vel.lerp(target, Math.min(1, dt * 8));
      this.pos.addScaledVector(this.vel, dt);
      speed = this.vel.length();
    } else if (m === 'dodge') {
      const k = Math.max(0, 1 - this.t / 0.42);
      this.pos.addScaledVector(this.dodgeV, dt * k * 1.6);
      if (this.t > 0.55) { this.mode = 'stance'; this.act.jump?.fadeOut(0.2); }
    } else this.vel.multiplyScalar(0.8);
    if (m === 'pass' && this.t > 1.45) this.mode = 'stance';
    if (m === 'cite' && this.t > 0.45) this.mode = 'stance';
    if (m === 'desplante' && this.t > 1.7) this.mode = 'stance';

    // ---- orientation : toujours face au taureau (ou à la cible donnée)
    if (faceTarget && !['tossed', 'down', 'getup', 'pass'].includes(m)) {
      const want = Math.atan2(faceTarget.x - this.pos.x, faceTarget.z - this.pos.z) + (m === 'desplante' ? Math.PI : 0);
      let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, dt * (m === 'desplante' ? 5 : 6));
    }

    // ---- cogida : vol, chute, relevé
    if (m === 'tossed') {
      this.toss.v.y -= 16 * dt;
      this.pos.addScaledVector(this.toss.v, dt);
      this.toss.ang += this.toss.spin * dt;
      if (this.pos.y <= 0 && this.t > 0.2) {
        this.pos.y = 0; this.mode = 'down'; this.t = 0; this.toss.ang = 0;
        const d = this.act.death;
        if (d) { d.reset().setEffectiveWeight(1).setEffectiveTimeScale(1.6).play(); d.time = d.getClip().duration * 0.55; }
      }
    } else if (m === 'down') {
      if (this.t > 1.5) { this.mode = 'getup'; this.t = 0; this.act.death?.fadeOut(0.7); }
    } else if (m === 'getup') {
      if (this.t > 0.75) { this.mode = 'stance'; this.t = 0; this.invuln = 1.2; }
    }

    // ---- mélange des animations de jambes
    const wk = THREE.MathUtils.clamp(speed / 1.6, 0, 1), rn = THREE.MathUtils.clamp((speed - 2.6) / 1.5, 0, 1);
    const lying = m === 'down' || m === 'tossed';
    const targ = lying ? { idle: 0, walk: 0, run: 0 } : { idle: 1 - wk, walk: wk * (1 - rn), run: rn };
    for (const k of ['idle', 'walk', 'run']) {
      this.w[k] += (targ[k] - this.w[k]) * Math.min(1, dt * 8);
      this.act[k]?.setEffectiveWeight(this.w[k]);
    }
    if (this.act.walk) this.act.walk.timeScale = Math.max(0.6, speed / 1.5);
    this.mixer.update(dt);

    // ---- transforme racine
    this.root.rotation.set(0, this.yaw, 0);
    if (m === 'tossed') this.root.rotateX(this.toss.ang);
    this.root.updateMatrixWorld(true);

    // ---- bras : IK vers les mains de la cape
    const holdArms = !lying && m !== 'getup';
    this.arms += ((holdArms ? 1 : 0) - this.arms) * Math.min(1, dt * 6);
    const lL = V(), lR = V();
    this.handTargets(lL, lR);
    if (this.b.torso && holdArms) {
      this.b.torso.rotateY(this.twist * (this.flipLR ? -1 : 1));
      this.b.torso.updateMatrixWorld(true);
    }
    const wL = this.root.localToWorld(lL.clone()), wR = this.root.localToWorld(lR.clone());
    if (this.arms > 0.5) {
      const back = V(0, 0, -1).applyAxisAngle(UP, this.yaw);
      const sh = this.b.uaL.getWorldPosition(V());
      twoBoneIK(this.b.uaL, this.b.laL, this.b.hL, wL, sh.clone().add(V(0, -1, 0)).addScaledVector(back, 0.7).add(V(0.4, 0, 0).applyAxisAngle(UP, this.yaw)));
      const sr = this.b.uaR.getWorldPosition(V());
      twoBoneIK(this.b.uaR, this.b.laR, this.b.hR, wR, sr.clone().add(V(0, -1, 0)).addScaledVector(back, 0.7).add(V(-0.4, 0, 0).applyAxisAngle(UP, this.yaw)));
    }
    // positions réelles des mains → points d'accroche de la cape
    this.b.hL.getWorldPosition(this.handL);
    this.b.hR.getWorldPosition(this.handR);
  }

  capsule() {
    const p = this.pos;
    return { a: V().set(p.x, p.y + 0.25, p.z), b: V().set(p.x, p.y + 1.45, p.z), r: 0.2 };
  }
}
