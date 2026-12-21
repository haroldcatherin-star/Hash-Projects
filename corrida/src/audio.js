// Sons synthétisés (aucun fichier) : foule, « olé », sabots, souffle, cape, trompette.
export class Audio {
  constructor() { this.ctx = null; this.muted = false; }

  start() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.9;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp).connect(c.destination);
    // bruit (rose approximatif)
    const len = c.sampleRate * 3, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
    this.noise = buf;
    // brouhaha de foule continu
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.6;
    this.crowdGain = c.createGain(); this.crowdGain.gain.value = 0.14;
    src.connect(bp).connect(this.crowdGain).connect(this.master); src.start();
    // vent léger
    const w = c.createBufferSource(); w.buffer = buf; w.loop = true; w.playbackRate.value = 0.5;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
    const wg = c.createGain(); wg.gain.value = 0.05; w.connect(lp).connect(wg).connect(this.master); w.start();
  }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05); }

  _noise(t, dur, { f = 800, q = 1, type = 'bandpass', gain = 0.3, attack = 0.02, f2, rate = 1 } = {}) {
    const c = this.ctx; if (!c) return;
    const s = c.createBufferSource(); s.buffer = this.noise; s.playbackRate.value = rate;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(this.master); s.start(t, Math.random() * 2); s.stop(t + dur + 0.05);
  }

  // « ¡Olé! » : chœur de voix synthétiques passant de la voyelle « o » à « é »
  ole(power = 1) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + 0.02;
    const out = c.createGain(); out.gain.value = 0.11 * power; out.connect(this.master);
    const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 5;
    const f2 = c.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 6;
    f1.frequency.setValueAtTime(480, t); f1.frequency.linearRampToValueAtTime(420, t + 0.35); f1.frequency.linearRampToValueAtTime(430, t + 0.5);
    f2.frequency.setValueAtTime(850, t); f2.frequency.linearRampToValueAtTime(1900, t + 0.38); f2.frequency.linearRampToValueAtTime(2100, t + 0.6);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(1, t + 0.08);
    env.gain.setValueAtTime(0.75, t + 0.3); env.gain.exponentialRampToValueAtTime(1.2, t + 0.42); env.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    f1.connect(env); f2.connect(env); env.connect(out);
    for (let i = 0; i < 18; i++) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      const base = 120 + Math.random() * 160;
      o.frequency.setValueAtTime(base, t); o.frequency.linearRampToValueAtTime(base * 1.18, t + 0.4); o.frequency.linearRampToValueAtTime(base * 1.1, t + 1.2);
      o.detune.value = (Math.random() - 0.5) * 40;
      const g = c.createGain(); g.gain.value = 0.25;
      o.connect(g); g.connect(f1); g.connect(f2);
      const st = t + Math.random() * 0.07; o.start(st); o.stop(t + 1.6);
    }
    this._noise(t, 2.2, { f: 1000, q: 0.5, gain: 0.32 * power, attack: 0.15 });
  }
  cheer(power = 1, dur = 2.5) { if (this.ctx) this._noise(this.ctx.currentTime, dur, { f: 900, q: 0.4, gain: 0.35 * power, attack: 0.25 }); }
  gasp() { if (this.ctx) { const t = this.ctx.currentTime; this._noise(t, 1.6, { f: 600, f2: 260, q: 1.2, gain: 0.45, attack: 0.05 }); } }
  whoosh(power = 1) { if (this.ctx) this._noise(this.ctx.currentTime, 0.55, { f: 300, f2: 1600, q: 1.4, gain: 0.35 * power, attack: 0.12 }); }
  snort() { if (this.ctx) this._noise(this.ctx.currentTime, 0.5, { f: 500, f2: 180, q: 2, gain: 0.25, attack: 0.03, rate: 0.6 }); }
  hoof(power = 1) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35 * power, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.2);
    this._noise(t, 0.12, { f: 1800, q: 0.8, gain: 0.08 * power, attack: 0.003 });
  }
  thud() {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(30, t + 0.3);
    g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.45);
  }
  // sonnerie de trompette (clarín) : mélodie originale en mode phrygien
  clarin(seq = 'call') {
    const c = this.ctx; if (!c) return;
    const E = 329.63, r = s => E * Math.pow(2, s / 12);
    const tunes = {
      call: [[7, 0.18], [7, 0.18], [12, 0.5], [8, 0.18], [7, 0.18], [5, 0.18], [4, 0.6]],
      triumph: [[0, 0.16], [4, 0.16], [7, 0.16], [12, 0.45], [11, 0.16], [12, 0.16], [13, 0.3], [12, 0.16], [8, 0.16], [7, 0.7], [4, 0.2], [5, 0.2], [7, 0.9]],
      fail: [[7, 0.3], [5, 0.3], [4, 0.3], [1, 0.9]],
    };
    let t = c.currentTime + 0.05;
    const out = c.createGain(); out.gain.value = 0.16; out.connect(this.master);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = 2; lp.connect(out);
    for (const [s, d] of tunes[seq]) {
      for (const det of [-6, 5]) {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = r(s); o.detune.value = det;
        const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.5; vg.gain.value = d > 0.3 ? 4 : 0; vib.connect(vg).connect(o.detune);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.03); g.gain.setValueAtTime(0.42, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.98);
        o.connect(g).connect(lp); o.start(t); o.stop(t + d); vib.start(t); vib.stop(t + d);
      }
      t += d;
    }
  }
  // petit carillon quand le torero ramasse un objet
  pick(rare = false) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime;
    (rare ? [880, 1108.7, 1318.5, 1760] : [987.8, 1318.5]).forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), s = t + i * 0.07;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(rare ? 0.3 : 0.22, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.4);
      o.connect(g).connect(this.master); o.start(s); o.stop(s + 0.45);
    });
  }
  // ---- fanfare : un paso doble original (couplet en la mineur, trio en do majeur), 2/4
  band(on) {
    const c = this.ctx; if (!c) return;
    if (on === !!this.bandOn) return;
    this.bandOn = on;
    if (!on) { if (this.bandOut) this.bandOut.gain.setTargetAtTime(0.0001, c.currentTime, 0.4); clearInterval(this.bandTimer); this.bandTimer = null; return; }
    const out = this.bandOut = c.createGain(); out.gain.value = 0.0001; out.gain.setTargetAtTime(0.13, c.currentTime, 0.3);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; out.connect(lp).connect(this.master);
    // mélodie : [demi-tons depuis La4, durée en croches] ; null = silence
    const A = 440, f = n => A * Math.pow(2, n / 12);
    const MEL = [
      [7, 1.5], [7, 0.5], [7, 1], [8, 0.5], [7, 0.5], [5, 1], [3, 1], [2, 1.5], [3, 0.5], [5, 1], [7, 1], [8, 1], [7, 1], [5, 3], [null, 1],
      [12, 1.5], [10, 0.5], [8, 1], [7, 0.5], [8, 0.5], [7, 1], [5, 1], [3, 1], [2, 1], [0, 1], [-1, 1], [2, 1], [-1, 1], [0, 3], [null, 1],
      [3, 1.5], [7, 0.5], [10, 2], [15, 2], [14, 1], [12, 1], [10, 1.5], [8, 0.5], [7, 1], [5, 1], [7, 3], [null, 1],
      [8, 1.5], [12, 0.5], [15, 2], [14, 1], [12, 1], [10, 1], [8, 1], [7, 1], [5, 1], [2, 1], [5, 1], [3, 3], [null, 1],
    ];
    // accords par mesure (4 croches) : [racine en demi-tons depuis La, mineur ?]
    const CH = [[0, 1], [5, 1], [7, 0], [0, 1], [5, 1], [0, 1], [7, 0], [0, 1], [3, 0], [0, 1], [10, 0], [3, 0], [8, 0], [10, 0], [10, 0], [3, 0]];
    const TRIO = 32;
    const e8 = 60 / 116 / 2; // durée d'une croche
    const total = MEL.reduce((a, m) => a + m[1], 0);
    let t0 = c.currentTime + 0.1, next = 0; // next = position (croches) déjà programmée
    const voice = (freq, t, d, type, g, vib) => {
      const o = c.createOscillator(), gg = c.createGain(); o.type = type; o.frequency.value = freq;
      if (vib) { const v = c.createOscillator(), vg = c.createGain(); v.frequency.value = 5.5; vg.gain.value = 5; v.connect(vg).connect(o.detune); v.start(t); v.stop(t + d); }
      gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(g, t + 0.025); gg.gain.setValueAtTime(g * 0.8, t + d * 0.75); gg.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.97);
      o.connect(gg).connect(out); o.start(t); o.stop(t + d);
    };
    const schedule = () => {
      const now = c.currentTime;
      while (t0 + next * e8 < now + 0.6) {
        // mélodie (trompettes : deux voix légèrement désaccordées, plus une tierce en dessous au trio)
        let pos = next % total, acc = 0;
        for (const [n, d] of MEL) {
          if (Math.abs(acc - pos) < 1e-6 && n !== null) {
            const t = t0 + next * e8, dd = d * e8;
            voice(f(n), t, dd, 'sawtooth', 0.22, d > 1); voice(f(n) * 1.004, t, dd, 'sawtooth', 0.16, d > 1);
            if (pos >= TRIO) voice(f(n - 4), t, dd, 'square', 0.06, false);
          }
          acc += d;
        }
        // basse (tuba) et contretemps (cors) : une croche sur deux
        const bar = Math.floor(pos / 4) % CH.length, beat = Math.floor(pos) % 4, frac = pos - Math.floor(pos);
        if (frac < 1e-6) {
          const [root, minor] = CH[bar], t = t0 + next * e8;
          if (beat === 0) voice(110 * Math.pow(2, root / 12) / 2, t, e8 * 0.9, 'triangle', 0.5, false);
          if (beat === 2) voice(110 * Math.pow(2, (root + 7) / 12) / 2, t, e8 * 0.9, 'triangle', 0.45, false);
          if (beat % 2 === 1) for (const iv of [0, minor ? 3 : 4, 7]) voice(220 * Math.pow(2, (root + iv) / 12), t, e8 * 0.5, 'square', 0.035, false);
          if (beat % 2 === 1) this._noise(t, 0.09, { f: 5200, q: 0.7, type: 'highpass', gain: 0.07, attack: 0.002 }); // caisse claire
          if (beat === 0 && bar % 4 === 0) this._noise(t, 0.9, { f: 6500, q: 0.4, type: 'highpass', gain: 0.05, attack: 0.004 }); // cymbale
        }
        next += 0.5;
      }
    };
    schedule();
    this.bandTimer = setInterval(schedule, 120);
  }
  // chœur de foule sur une voyelle (formants f1/f2), utilisé pour « ¡To-re-ro! »
  _chorus(t, dur, f1v, f2v, pitch, power) {
    const c = this.ctx;
    const out = c.createGain(); out.gain.value = 0.09 * power; out.connect(this.master);
    const a = c.createBiquadFilter(); a.type = 'bandpass'; a.Q.value = 5; a.frequency.value = f1v;
    const b = c.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = 6; b.frequency.value = f2v;
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(1, t + 0.04); env.gain.setValueAtTime(0.8, t + dur * 0.6); env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    a.connect(env); b.connect(env); env.connect(out);
    for (let i = 0; i < 14; i++) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      o.frequency.value = pitch * (0.75 + Math.random() * 0.6); o.detune.value = (Math.random() - 0.5) * 50;
      const g = c.createGain(); g.gain.value = 0.25; o.connect(g); g.connect(a); g.connect(b);
      const st = t + Math.random() * 0.05; o.start(st); o.stop(t + dur + 0.05);
    }
  }
  // « ¡Torero, torero! » scandé par la foule
  chant(times = 2, power = 1) {
    const c = this.ctx; if (!c) return;
    let t = c.currentTime + 0.05;
    for (let k = 0; k < times * 2; k++) {
      // to (grave) · RE (aigu, accentué) · ro (moyen)
      this._noise(t, 0.05, { f: 3500, q: 1, gain: 0.08 * power, attack: 0.003 });
      this._chorus(t, 0.22, 450, 800, 170, power * 0.8);
      this._chorus(t + 0.24, 0.3, 420, 1950, 215, power * 1.15);
      this._chorus(t + 0.56, 0.38, 460, 820, 190, power * 0.9);
      t += k % 2 ? 1.35 : 1.0;
    }
  }
  // sifflets (pitos) : la foule désapprouve
  whistles(power = 1, dur = 2) {
    const c = this.ctx; if (!c) return;
    const n = Math.round(6 + power * 14);
    for (let i = 0; i < n; i++) {
      const t = c.currentTime + Math.random() * dur * 0.7, d = 0.25 + Math.random() * 0.6;
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sine';
      const f0 = 2100 + Math.random() * 1400;
      o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * (Math.random() < 0.5 ? 1.25 : 0.8), t + d);
      const v = c.createOscillator(), vg = c.createGain(); v.frequency.value = 25 + Math.random() * 20; vg.gain.value = 40; v.connect(vg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035 * power, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(this.master); o.start(t); o.stop(t + d + 0.02); v.start(t); v.stop(t + d + 0.02);
    }
    this._noise(c.currentTime, dur, { f: 350, q: 0.7, gain: 0.18 * power, attack: 0.2 }); // bronca grave
  }
  // sonnaille (cencerro) d'une bête au pâturage
  bell(power = 1) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + 0.02, f = 480 + Math.random() * 160;
    for (const [k, g] of [[1, 0.12], [1.48, 0.07], [2.3, 0.04]]) {
      const o = c.createOscillator(), gg = c.createGain(), bp = c.createBiquadFilter();
      o.type = 'square'; o.frequency.value = f * k; bp.type = 'bandpass'; bp.frequency.value = f * k; bp.Q.value = 8;
      gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(g * power, t + 0.005); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(bp).connect(gg).connect(this.master); o.start(t); o.stop(t + 0.5);
    }
  }
  crowdLevel(v) { if (this.crowdGain) this.crowdGain.gain.setTargetAtTime(0.1 + v * 0.18, this.ctx.currentTime, 0.4); }
}
