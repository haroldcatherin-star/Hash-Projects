// Objets lancés des gradins pendant le tour d'honneur : roses, foulards, éventails, chapeaux, œillets d'or.
// Ils volent en cloche, tombent sur le sable et le torero les ramasse en passant dessus.
import * as THREE from 'three';
import { R } from './arena.js';

const G = 9.8;

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,240,200,.55)'); gr.addColorStop(1, 'rgba(255,220,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Throwables {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });
    const stem = new THREE.CylinderGeometry(0.008, 0.008, 0.34, 5); stem.rotateZ(Math.PI / 2); stem.translate(0.17, 0, 0);
    const green = std(0x2f6b2a);
    // chaque objet est une petite maquette posée « à plat » (y = 0 au sol)
    this.make = {
      rose: () => {
        const g = new THREE.Group();
        const bloom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 1), std(0xb0102b, { roughness: 0.5 }));
        bloom.scale.set(1, 0.85, 1); bloom.position.y = 0.04;
        const st = new THREE.Mesh(stem, green); st.position.y = 0.02;
        g.add(bloom, st); return g;
      },
      clavel: () => {
        const g = new THREE.Group();
        const bloom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.065, 0), std(0xffcf4a, { metalness: 1, roughness: 0.25, emissive: 0x6a4300 }));
        bloom.position.y = 0.05;
        const st = new THREE.Mesh(stem, std(0xc9a13a, { metalness: 1, roughness: 0.35 })); st.position.y = 0.02;
        g.add(bloom, st); return g;
      },
      panuelo: () => {
        const geo = new THREE.PlaneGeometry(0.38, 0.38, 4, 4);
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, (Math.random() - 0.3) * 0.035);
        geo.rotateX(-Math.PI / 2); geo.translate(0, 0.02, 0); geo.computeVertexNormals();
        return new THREE.Mesh(geo, std(0xf6f1e6, { side: THREE.DoubleSide, roughness: 0.85 }));
      },
      abanico: () => {
        const geo = new THREE.CircleGeometry(0.24, 14, 0, Math.PI).toNonIndexed();
        const col = [], c1 = new THREE.Color(0xa3141f), c2 = new THREE.Color(0x1d1210);
        for (let f = 0; f < geo.attributes.position.count / 3; f++) for (let k = 0; k < 3; k++) { const c = f % 2 ? c1 : c2; col.push(c.r, c.g, c.b); }
        geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
        geo.rotateX(-Math.PI / 2); geo.translate(0, 0.015, 0.08); geo.computeVertexNormals();
        return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide }));
      },
      sombrero: () => {
        const g = new THREE.Group(), black = std(0x141110, { roughness: 0.75 });
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 28), black); brim.position.y = 0.006;
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.1, 0.1, 22), black); crown.position.y = 0.062;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.101, 0.102, 0.018, 22), std(0x5a0d14)); band.position.y = 0.022;
        g.add(brim, crown, band); return g;
      },
    };
    // un modèle par type, copié à chaque lancer (géométries et matériaux partagés)
    this.proto = {};
    for (const k in this.make) { this.proto[k] = this.make[k](); this.proto[k].traverse(o => { if (o.isMesh) o.castShadow = true; }); }
    this.glow = new THREE.SpriteMaterial({ map: glowTexture(), color: 0xfff0c8, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85 });
    this.glowRare = this.glow.clone(); this.glowRare.color.set(0xffc23a);
    this._v = new THREE.Vector3();
  }

  // lance un objet depuis les gradins vers un point du sable
  throw(type, near) {
    const mesh = this.proto[type].clone();
    const holder = new THREE.Group(); holder.add(mesh);
    const glow = new THREE.Sprite(type === 'clavel' ? this.glowRare : this.glow);
    glow.scale.setScalar(type === 'clavel' ? 0.75 : 0.5); glow.position.y = 0.12; glow.visible = false;
    holder.add(glow);
    this.scene.add(holder);
    // point de chute : le plus souvent près de la barrière, parfois autour du torero
    let to;
    if (near && Math.random() < 0.35) {
      const a = Math.random() * Math.PI * 2, r = 1.5 + Math.random() * 3.5;
      to = new THREE.Vector3(near.x + Math.cos(a) * r, 0, near.z + Math.sin(a) * r);
    } else {
      const a = Math.random() * Math.PI * 2, r = R - 1.6 - Math.random() * 5;
      to = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
    }
    const rr = Math.hypot(to.x, to.z); if (rr > R - 1.5) to.multiplyScalar((R - 1.5) / rr);
    const fa = Math.atan2(to.z, to.x) + (Math.random() - 0.5) * 0.5, fr = R + 2.5 + Math.random() * 4;
    const from = new THREE.Vector3(Math.cos(fa) * fr, 3.5 + Math.random() * 2.5, Math.sin(fa) * fr);
    const tf = 1.1 + Math.random() * 0.6;
    const v = new THREE.Vector3().subVectors(to, from).multiplyScalar(1 / tf);
    v.y = (to.y - from.y) / tf + 0.5 * G * tf;
    holder.position.copy(from);
    const it = { type, holder, mesh, glow, v, state: 'air', t: 0, spin: new THREE.Vector3(Math.random() * 9, Math.random() * 9, Math.random() * 9), yaw: Math.random() * Math.PI * 2 };
    this.items.push(it);
    return it;
  }

  // onLand(pos) : poussière ; onPick(type) : objet ramassé
  update(dt, time, picker, onLand, onPick) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i], h = it.holder;
      it.t += dt;
      if (it.state === 'air') {
        it.v.y -= G * dt;
        h.position.addScaledVector(it.v, dt);
        it.mesh.rotation.x += it.spin.x * dt; it.mesh.rotation.y += it.spin.y * dt; it.mesh.rotation.z += it.spin.z * dt;
        if (h.position.y <= 0 && it.v.y < 0) {
          h.position.y = 0; it.state = 'ground'; it.t = 0;
          it.mesh.rotation.set(0, it.yaw, 0);
          it.glow.visible = true;
          onLand?.(h.position);
        }
      } else if (it.state === 'ground') {
        const k = 0.75 + 0.25 * Math.sin(time * 5 + i);
        it.glow.material.opacity = 0.85; it.glow.scale.setScalar((it.type === 'clavel' ? 0.75 : 0.5) * k);
        if (picker && Math.hypot(picker.x - h.position.x, picker.z - h.position.z) < 0.95) {
          it.state = 'pick'; it.t = 0; it.from = h.position.clone(); it.target = picker; it.glow.visible = false;
          onPick?.(it.type);
        }
      } else if (it.state === 'pick') {
        // l'objet saute dans la main du torero
        const u = Math.min(1, it.t / 0.3);
        this._v.copy(it.target).setY(1.2);
        h.position.lerpVectors(it.from, this._v, u); h.position.y += Math.sin(u * Math.PI) * 0.5;
        h.scale.setScalar(1 - u * 0.8);
        if (u >= 1) this.remove(i);
      } else if (it.state === 'fade') {
        const u = Math.min(1, it.t / 0.5);
        h.scale.setScalar(1 - u);
        if (u >= 1) this.remove(i);
      }
    }
  }
  get onGround() { return this.items.filter(i => i.state === 'ground').length; }
  fadeAll() { for (const it of this.items) if (it.state !== 'pick') { it.state = 'fade'; it.t = 0; it.glow.visible = false; } }
  remove(i) {
    const it = this.items[i];
    this.scene.remove(it.holder);
    this.items.splice(i, 1);
  }
  clear() { for (let i = this.items.length - 1; i >= 0; i--) this.remove(i); }
}
