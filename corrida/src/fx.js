// Effets : poussière, poussières dorées dans la lumière, pétales, post-traitement cinéma.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';

function softSprite() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Dust {
  constructor(scene, max = 900) {
    this.max = max; this.n = 0; this.i = 0;
    this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3);
    this.life = new Float32Array(max); this.age = new Float32Array(max); this.size = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage));
    this.geo = geo;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: softSprite() }, uColor: { value: new THREE.Color(0xd9a878) }, uScale: { value: 400 } },
      vertexShader: `attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = aAlpha * smoothstep(1.2, 4.0, -mv.z); gl_PointSize = min(aSize * uScale / -mv.z, uScale * 0.25); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 uColor; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(uColor, t.a * vA); }`,
      transparent: true, depthWrite: false,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }
  emit(pos, count, spread = 0.4, up = 1.2, size = 0.9, life = 1.8) {
    for (let k = 0; k < count; k++) {
      const i = this.i; this.i = (this.i + 1) % this.max;
      this.p[i * 3] = pos.x + (Math.random() - 0.5) * spread;
      this.p[i * 3 + 1] = pos.y + 0.05 + Math.random() * 0.15;
      this.p[i * 3 + 2] = pos.z + (Math.random() - 0.5) * spread;
      const a = Math.random() * Math.PI * 2, s = Math.random() * spread * 2;
      this.v[i * 3] = Math.cos(a) * s; this.v[i * 3 + 1] = up * (0.4 + Math.random() * 0.8); this.v[i * 3 + 2] = Math.sin(a) * s;
      this.life[i] = life * (0.7 + Math.random() * 0.6); this.age[i] = 0; this.size[i] = size * (0.6 + Math.random() * 0.8);
    }
  }
  update(dt) {
    const al = this.geo.attributes.aAlpha.array, sz = this.geo.attributes.aSize.array;
    for (let i = 0; i < this.max; i++) {
      if (this.age[i] >= this.life[i]) { al[i] = 0; continue; }
      this.age[i] += dt;
      const k = this.age[i] / this.life[i];
      this.v[i * 3] *= 0.97; this.v[i * 3 + 1] = this.v[i * 3 + 1] * 0.95 - 0.15 * dt; this.v[i * 3 + 2] *= 0.97;
      this.p[i * 3] += this.v[i * 3] * dt; this.p[i * 3 + 1] += this.v[i * 3 + 1] * dt; this.p[i * 3 + 2] += this.v[i * 3 + 2] * dt;
      al[i] = Math.sin(Math.min(1, k) * Math.PI) * 0.26;
      sz[i] = this.size[i] * (0.6 + k * 1.8);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

// grains de poussière dorés qui flottent dans le soleil
export function motes(scene) {
  const n = 380, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 18;
    p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = 0.3 + Math.random() * 6; p[i * 3 + 2] = Math.sin(a) * r;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const mat = new THREE.PointsMaterial({ size: 0.05, map: softSprite(), color: 0xffd9a0, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  return { update(t) { pts.rotation.y = t * 0.01; pts.position.y = Math.sin(t * 0.3) * 0.15; } };
}

// pétales de roses lancés par la foule
export class Petals {
  constructor(scene, n = 260) {
    this.n = n;
    const geo = new THREE.PlaneGeometry(0.09, 0.07);
    const mat = new THREE.MeshStandardMaterial({ color: 0xc4122f, roughness: 0.6, side: THREE.DoubleSide });
    this.mesh = new THREE.InstancedMesh(geo, mat, n);
    this.mesh.frustumCulled = false; this.mesh.visible = false;
    scene.add(this.mesh);
    this.s = Array.from({ length: n }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3(), on: false }));
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.one = new THREE.Vector3(1, 1, 1); this.zero = new THREE.Vector3();
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) this.mesh.setColorAt(i, c.setHSL(Math.random() < 0.8 ? 0.98 : 0.1, 0.85, Math.random() < 0.8 ? 0.4 : 0.85));
  }
  burst(center, count = 200) {
    this.mesh.visible = true;
    for (let i = 0; i < Math.min(count, this.n); i++) {
      const s = this.s[i];
      const a = Math.random() * Math.PI * 2, r = 16 + Math.random() * 4;
      s.p.set(Math.cos(a) * r, 4 + Math.random() * 4, Math.sin(a) * r);
      const to = new THREE.Vector3(center.x + (Math.random() - 0.5) * 8, 0, center.z + (Math.random() - 0.5) * 8);
      s.v.subVectors(to, s.p).multiplyScalar(0.25).setY(4 + Math.random() * 3);
      s.r.set(Math.random() * 6, Math.random() * 6, 0); s.w.set(Math.random() * 8, Math.random() * 8, Math.random() * 4); s.on = true;
    }
  }
  update(dt) {
    if (!this.mesh.visible) return;
    let any = false;
    for (let i = 0; i < this.n; i++) {
      const s = this.s[i];
      if (s.on) {
        any = true;
        if (s.p.y > 0.02) {
          s.v.y -= 9.8 * dt * 0.35; s.v.multiplyScalar(0.985);
          s.p.addScaledVector(s.v, dt);
          s.r.x += s.w.x * dt; s.r.y += s.w.y * dt; s.r.z += s.w.z * dt;
        } else { s.p.y = 0.02; s.r.x = -Math.PI / 2; }
      }
      this.m4.compose(s.p, this.q.setFromEuler(s.r), s.on ? this.one : this.zero);
      this.mesh.setMatrixAt(i, this.m4);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (!any) this.mesh.visible = false;
  }
  clear() { for (const s of this.s) s.on = false; }
}

// étalonnage « cinéma » : vignette, chaleur, grain, flash rouge de cogida
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uRed: { value: 0 }, uSat: { value: 1.08 }, uVig: { value: 1 }, uWarm: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uRed, uSat, uVig, uWarm; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat);
      c *= mix(vec3(1.0), vec3(1.06, 1.0, 0.9), uWarm);
      c = mix(c, c * vec3(0.92, 0.97, 1.08), smoothstep(0.35, 0.0, l) * 0.6); // ombres légèrement froides
      vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 1.25 * uVig;
      c *= v;
      c = mix(c, c * vec3(1.5, 0.35, 0.3), uRed * smoothstep(0.1, 0.6, length(d) * 1.4));
      c *= 1.0 + (h(vUv * 911.0 + fract(uTime) * 37.0) - 0.5) * 0.05;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export function makeComposer(renderer, scene, camera, quality) {
  const size = renderer.getSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: quality.high ? 4 : 2 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  // profondeur de champ, activée seulement pendant les plans cinéma (ordinateur)
  const bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.00035, maxblur: 0.009 });
  bokeh.enabled = false;
  composer.addPass(bokeh);
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.22, 0.5, 1.05);
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  composer.addPass(new OutputPass());
  return { composer, bloom, grade, bokeh };
}
