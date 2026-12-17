// Suara ambien dan efek sederhana, seluruhnya disintesis dengan Web Audio
// (tanpa berkas audio).
export class Suara {
  constructor() { this.ctx = null; this.volume = 0.6; this.lapis = []; this.cfg = {}; this.jadwal = {}; }

  mulai() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.utama = this.ctx.createGain();
      this.utama.gain.value = this.volume;
      this.utama.connect(this.ctx.destination);
      const n = this.ctx.sampleRate * 2;
      this.derau = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
      const d = this.derau.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.aturDunia(this.cfg);
    } catch { this.ctx = null; }
  }
  aturVolume(v) {
    this.volume = v;
    if (this.ctx) this.utama.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }
  _lapisDerau(jenis, frek, q, kuat) {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.derau; s.loop = true;
    f.type = jenis; f.frequency.value = frek; f.Q.value = q;
    g.gain.value = 0;
    g.gain.setTargetAtTime(kuat, c.currentTime, 1.2);
    // LFO pelan supaya tidak datar
    const l = c.createOscillator(), lg = c.createGain();
    l.frequency.value = 0.08 + Math.random() * 0.1; lg.gain.value = kuat * 0.5;
    l.connect(lg).connect(g.gain);
    s.connect(f).connect(g).connect(this.utama);
    s.start(); l.start();
    this.lapis.push({ s, l, g });
  }
  // cfg: { angin, air, ramai, burung, jangkrik, gamelan, lonceng, dengung }
  aturDunia(cfg) {
    this.cfg = cfg || {};
    this.jadwal = {};
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const k of this.lapis) {
      k.g.gain.cancelScheduledValues(t); k.g.gain.setTargetAtTime(0, t, 0.3);
      k.s.stop(t + 1.5); k.l.stop(t + 1.5);
    }
    this.lapis = [];
    if (this.cfg.angin) this._lapisDerau('lowpass', 380, 0.4, 0.05 * this.cfg.angin);
    if (this.cfg.air) this._lapisDerau('bandpass', 900, 0.6, 0.035 * this.cfg.air);
    if (this.cfg.ramai) this._lapisDerau('bandpass', 420, 1.2, 0.03 * this.cfg.ramai);
    if (this.cfg.dengung) {
      const c = this.ctx, g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(0.03, t, 2);
      const o = c.createOscillator(), o2 = c.createOscillator();
      o.type = 'sine'; o.frequency.value = 98; o2.type = 'sine'; o2.frequency.value = 147.3;
      o.connect(g); o2.connect(g); g.connect(this.utama); o.start(); o2.start();
      this.lapis.push({ s: o, l: o2, g });
    }
  }
  _nada(frek, lama, kuat, jenis = 'sine', kapan = 0, geser = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + kapan, o = c.createOscillator(), g = c.createGain();
    o.type = jenis; o.frequency.setValueAtTime(frek, t);
    if (geser) o.frequency.exponentialRampToValueAtTime(frek * geser, t + lama);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(kuat, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
    o.connect(g).connect(this.utama);
    o.start(t); o.stop(t + lama + 0.05);
  }
  _acara(nama, dt, jedaMin, jedaMaks, fn) {
    this.jadwal[nama] = (this.jadwal[nama] ?? jedaMin * Math.random()) - dt;
    if (this.jadwal[nama] <= 0) { fn(); this.jadwal[nama] = jedaMin + Math.random() * (jedaMaks - jedaMin); }
  }
  perbarui(dt, jam) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const siang = jam > 5.5 && jam < 18.2, c = this.cfg;
    if (c.burung && siang) this._acara('burung', dt, 1.5, 6, () => {
      const f = 2200 + Math.random() * 1800, n = 2 + (Math.random() * 3 | 0);
      for (let i = 0; i < n; i++) this._nada(f * (1 + Math.random() * .1), 0.09, 0.02 * c.burung, 'sine', i * 0.13, 1.25);
    });
    if (c.jangkrik && !siang) this._acara('jangkrik', dt, 0.5, 1.6, () => {
      for (let i = 0; i < 5; i++) this._nada(4300, 0.035, 0.012 * c.jangkrik, 'sine', i * 0.06);
    });
    if (c.gamelan) this._acara('gamelan', dt, 1.2, 4.5, () => {
      const laras = [294, 337, 386, 446, 510, 588, 674];
      const f = laras[Math.random() * laras.length | 0];
      this._nada(f, 2.4, 0.035 * c.gamelan, 'sine');
      this._nada(f * 2.76, 1.1, 0.01 * c.gamelan, 'sine');
    });
    if (c.lonceng) this._acara('lonceng', dt, 25, 60, () => {
      for (let i = 0; i < 3; i++) { this._nada(620, 2.2, 0.03, 'sine', i * 1.1); this._nada(620 * 2.4, 1.2, 0.012, 'sine', i * 1.1); }
    });
  }
  efek(nama) {
    if (!this.ctx) return;
    if (nama === 'ambil') [660, 880, 1100, 1320].forEach((f, i) => this._nada(f, 0.5, 0.07, 'triangle', i * 0.08));
    else if (nama === 'klik') this._nada(520, 0.07, 0.05, 'triangle');
    else if (nama === 'bicara') this._nada(300 + Math.random() * 120, 0.09, 0.04, 'triangle');
    else if (nama === 'benar') [523, 659, 784].forEach((f, i) => this._nada(f, 0.35, 0.07, 'triangle', i * 0.09));
    else if (nama === 'salah') this._nada(200, 0.4, 0.07, 'sawtooth', 0, 0.7);
    else if (nama === 'portal') { this._nada(180, 1.4, 0.08, 'sine', 0, 5); this._nada(360, 1.4, 0.04, 'triangle', 0, 4); }
    else if (nama === 'misi') [392, 523, 659, 784, 1047].forEach((f, i) => this._nada(f, 0.6, 0.07, 'triangle', i * 0.12));
    else if (nama === 'cebur') this._nada(500, 0.5, 0.08, 'sine', 0, 0.2);
    else if (nama === 'langkah') this._nada(90 + Math.random() * 30, 0.06, 0.035, 'triangle', 0, 0.6);
  }
}
