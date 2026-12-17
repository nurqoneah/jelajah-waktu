// Pembangun geometri prosedural: semua bentuk statis satu dunia digabung
// menjadi satu mesh berwarna-per-titik supaya ringan digambar.
import * as THREE from 'three';

export function acak(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const G = {};
const unit = (nama, buat) => G[nama] || (G[nama] = buat());
const polos = (g) => (g.index ? g.toNonIndexed() : g);
const gKotak = () => unit('k', () => polos(new THREE.BoxGeometry(1, 1, 1)));
const gSil = (seg, atas) => unit(`s${seg}_${atas}`, () => polos(new THREE.CylinderGeometry(atas, 1, 1, seg)));
const gBola = (detail) => unit(`b${detail}`, () => polos(new THREE.IcosahedronGeometry(1, detail)));
// Atap: alas 1x1, tinggi 1, bubungan sepanjang sumbu x dengan panjang `rasio`
// (1 = pelana, 0 = limas runcing).
const gAtap = (rasio) => unit(`a${rasio}`, () => {
  const r = rasio / 2;
  const A = [-.5, 0, .5], Bq = [.5, 0, .5], C = [r, 1, 0], D = [-r, 1, 0], E = [.5, 0, -.5], F = [-.5, 0, -.5];
  const t = [A, Bq, C, A, C, D, E, F, D, E, D, C, Bq, E, C, F, A, D, A, F, E, A, E, Bq];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(t.flat(), 3));
  return g;
});

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _c = new THREE.Color();

export class Pembangun {
  constructor(seed = 1) {
    this.p = []; this.c = [];
    this.kol = []; this.peta = [];
    this.r = acak(seed);
  }
  // Semua koordinat di _tambah adalah titik pusat.
  _tambah(geo, x, y, z, sx, sy, sz, warna, o) {
    _e.set(o?.rx || 0, o?.rot || 0, o?.rz || 0);
    _q.setFromEuler(_e);
    _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    _c.set(warna);
    const jit = o?.jit ?? 0.06;
    const j = 1 + (this.r() - 0.5) * 2 * jit;
    const r = _c.r * j, g = _c.g * j, b = _c.b * j;
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      _v.fromBufferAttribute(a, i).applyMatrix4(_m);
      this.p.push(_v.x, _v.y, _v.z);
      this.c.push(r, g, b);
    }
    return this;
  }
  // y = alas (kecuali o.pusat).
  kotak(x, y, z, w, h, d, warna, o) {
    return this._tambah(gKotak(), x, o?.pusat ? y : y + h / 2, z, w, h, d, warna, o);
  }
  // Kotak padat: terlihat + menghalangi pemain + (opsional) tampil di peta mini.
  balok(x, y, z, w, h, d, warna, o) {
    this.kotak(x, y, z, w, h, d, warna, o);
    this.kol.push({ x1: x - w / 2, x2: x + w / 2, z1: z - d / 2, z2: z + d / 2, y0: y, y1: y + h });
    if (o?.peta) this.petaKotak(x - w / 2, z - d / 2, x + w / 2, z + d / 2, o.peta);
    return this;
  }
  sil(x, y, z, r, h, warna, o) {
    const oo = o?.balik ? { ...o, rx: Math.PI } : o;
    return this._tambah(gSil(o?.seg || 8, o?.atas ?? 1), x, o?.pusat ? y : y + h / 2, z, r, h, r, warna, oo);
  }
  tiang(x, y, z, r, h, warna, o) {
    this.sil(x, y, z, r, h, warna, o);
    this.kol.push({ x, z, r, y0: y, y1: y + h });
    return this;
  }
  bola(x, y, z, rx, ry, rz, warna, detail = 0, o) {
    return this._tambah(gBola(detail), x, y, z, rx, ry, rz, warna, o);
  }
  atap(x, y, z, w, h, d, warna, o) {
    const sumbuZ = o?.sumbu === 'z';
    return this._tambah(gAtap(o?.rasio ?? 1), x, y, z, sumbuZ ? d : w, h, sumbuZ ? w : d, warna,
      { ...o, rot: (o?.rot || 0) + (sumbuZ ? Math.PI / 2 : 0) });
  }
  kolider(x1, z1, x2, z2, y0 = 0, y1 = 12) { this.kol.push({ x1, z1, x2, z2, y0, y1 }); return this; }
  lingkar(x, z, r, y0 = 0, y1 = 12) { this.kol.push({ x, z, r, y0, y1 }); return this; }
  petaKotak(x1, z1, x2, z2, warna) { this.peta.push({ x1, z1, x2, z2, warna }); return this; }

  // Hamparan tanah setebal `tebal` dengan lubang (kolam/kanal).
  tanah(x1, z1, x2, z2, lubang, warna, tebal = 3) {
    const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
    const xs = [x1, x2], zs = [z1, z2];
    for (const l of lubang) { xs.push(jepit(l.x1, x1, x2), jepit(l.x2, x1, x2)); zs.push(jepit(l.z1, z1, z2), jepit(l.z2, z1, z2)); }
    const urut = (a) => [...new Set(a)].sort((p, q) => p - q);
    const X = urut(xs), Z = urut(zs);
    for (let i = 0; i < X.length - 1; i++) for (let k = 0; k < Z.length - 1; k++) {
      const cx = (X[i] + X[i + 1]) / 2, cz = (Z[k] + Z[k + 1]) / 2;
      if (lubang.some(l => cx > l.x1 && cx < l.x2 && cz > l.z1 && cz < l.z2)) continue;
      this.kotak(cx, -tebal, cz, X[i + 1] - X[i], tebal, Z[k + 1] - Z[k], warna, { jit: 0 });
    }
    return this;
  }
  // Jalur tipis di atas tanah + jejak di peta mini.
  jalan(x1, z1, x2, z2, warna, y = 0.03, petaWarna) {
    this.kotak((x1 + x2) / 2, 0, (z1 + z2) / 2, x2 - x1, y, z2 - z1, warna, { jit: 0.02 });
    if (petaWarna) this.petaKotak(x1, z1, x2, z2, petaWarna);
    return this;
  }
  // Deretan jendela/pintu kecil sepanjang garis lurus sejajar sumbu.
  jendela(x1, z1, x2, z2, y, n, w, h, warna, tebal = 0.1) {
    const sepanjangX = Math.abs(x2 - x1) > Math.abs(z2 - z1);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t;
      this.kotak(x, y, z, sepanjangX ? w : tebal, h, sepanjangX ? tebal : w, warna, { jit: 0.03 });
    }
    return this;
  }
  // Orang statis (dipanggang ke mesh gabungan), dipakai untuk kerumunan.
  orang(x, z, arah, g, y = 0) {
    const ca = Math.cos(arah), sa = Math.sin(arah);
    const b = (w, h, d, lx, ly, lz, warna) =>
      this.kotak(x + lx * ca + lz * sa, y + ly - h / 2, z - lx * sa + lz * ca, w, h, d, warna, { rot: arah, jit: 0.04 });
    if (g.rok) b(.44, .82, .3, 0, .41, 0, g.bawah);
    else { b(.17, .82, .19, -.11, .41, 0, g.bawah); b(.17, .82, .19, .11, .41, 0, g.bawah); }
    b(.46, .6, .27, 0, 1.12, 0, g.baju);
    b(.13, .6, .15, -.3, 1.1, 0, g.lengan ?? g.baju);
    b(.13, .6, .15, .3, 1.1, 0, g.lengan ?? g.baju);
    b(.27, .28, .27, 0, 1.57, 0, g.kulit);
    if (g.topi === 'peci') b(.29, .14, .29, 0, 1.77, 0, g.topiWarna ?? 0x15151a);
    else if (g.topi === 'kerudung') b(.32, .32, .3, 0, 1.6, -.03, g.topiWarna ?? 0xe8e0d0);
    else { b(.29, .09, .29, 0, 1.74, 0, g.rambut ?? 0x1a1410); b(.29, .18, .08, 0, 1.62, -.12, g.rambut ?? 0x1a1410); }
    if (g.topi === 'sanggul') b(.16, .16, .14, 0, 1.6, -.2, g.rambut ?? 0x1a1410);
    return this;
  }

  jadi() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.userData.segitiga = this.p.length / 9;
    this.p = []; this.c = [];
    return mesh;
  }
}

// ---------- Tumbuhan ----------
export function pohon(B, x, z, s = 1, warna = 0x4f8a3c, padat = true) {
  const r = B.r;
  B.sil(x, 0, z, .24 * s, 2.4 * s, 0x6b4a2e, { seg: 6, atas: .65 });
  B.bola(x, 3.4 * s, z, 1.8 * s, 1.5 * s, 1.8 * s, warna, 0, { rot: r() * 3 });
  B.bola(x + .9 * s, 2.8 * s, z + .5 * s, 1.15 * s, 1 * s, 1.15 * s, warna, 0, { rot: r() * 3, jit: .12 });
  B.bola(x - .8 * s, 3 * s, z - .6 * s, 1.25 * s, 1.05 * s, 1.25 * s, warna, 0, { rot: r() * 3, jit: .12 });
  if (padat) B.lingkar(x, z, .32 * s, 0, 2.4 * s);
}
export function palem(B, x, z, s = 1, padat = true) {
  const r = B.r, mx = (r() - .5) * .5, mz = (r() - .5) * .5;
  let tx = x, tz = z;
  for (let i = 0; i < 5; i++) {
    B.sil(tx, i * 1.3 * s, tz, .17 * s, 1.35 * s, 0x7a6248, { seg: 6, atas: .9 });
    tx += mx * s * .35; tz += mz * s * .35;
  }
  const ty = 6.5 * s;
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + r();
    B.kotak(tx + Math.cos(a) * 1.15 * s, ty - .3 * s, tz - Math.sin(a) * 1.15 * s, 2.5 * s, .07, .55 * s, i % 2 ? 0x3f7d34 : 0x4a8c3a,
      { pusat: true, rot: a, rz: -0.42 });
  }
  B.bola(tx, ty - .1 * s, tz, .3 * s, .3 * s, .3 * s, 0x6a5a30);
  if (padat) B.lingkar(x, z, .25 * s, 0, 5 * s);
}
export function beringin(B, x, z, s = 1) {
  const r = B.r;
  B.sil(x, 0, z, 1.2 * s, 4.2 * s, 0x5e4630, { seg: 8, atas: .7 });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2, d = 2.6 * s;
    B.bola(x + Math.cos(a) * d, (6 + r() * 1.2) * s, z + Math.sin(a) * d, 3.1 * s, 2.3 * s, 3.1 * s, i % 2 ? 0x3d7a36 : 0x47863c, 1, { rot: r() * 3 });
    B.sil(x + Math.cos(a) * d * .8, 0, z + Math.sin(a) * d * .8, .07 * s, 5 * s, 0x6a543c, { seg: 4 });
  }
  B.bola(x, 7.6 * s, z, 3.6 * s, 2.6 * s, 3.6 * s, 0x427f38, 1);
  B.lingkar(x, z, 1.3 * s, 0, 5);
}
export function semak(B, x, z, s = 1, warna = 0x5b9440) {
  B.bola(x, .35 * s, z, .7 * s, .5 * s, .7 * s, warna, 0, { rot: B.r() * 3, jit: .12 });
}

// ---------- Orang (dinamis) ----------
const KOTAK = new THREE.BoxGeometry(1, 1, 1);
const KERUCUT = new THREE.ConeGeometry(1, 1, 8);
const MAT = new Map();
export function bahan(warna) {
  let m = MAT.get(warna);
  if (!m) { m = new THREE.MeshLambertMaterial({ color: warna }); MAT.set(warna, m); }
  return m;
}
export function buatOrang(g) {
  const grup = new THREE.Group(), u = {};
  const bag = (w, h, d, x, y, z, warna, induk = grup) => {
    const m = new THREE.Mesh(KOTAK, bahan(warna));
    m.scale.set(w, h, d); m.position.set(x, y, z); m.castShadow = true; induk.add(m); return m;
  };
  const pivot = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); grup.add(p); return p; };
  if (g.rok) bag(.44, .82, .3, 0, .41, 0, g.bawah);
  else {
    u.kakiL = pivot(-.11, .82); bag(.17, .82, .19, 0, -.41, 0, g.bawah, u.kakiL);
    u.kakiR = pivot(.11, .82); bag(.17, .82, .19, 0, -.41, 0, g.bawah, u.kakiR);
  }
  bag(.46, .6, .27, 0, 1.12, 0, g.baju);
  if (g.selendang) bag(.48, .13, .29, 0, 1.3, 0, g.selendang);
  if (g.tas) bag(.2, .26, .12, .2, .95, -.18, g.tas);
  u.tanganL = pivot(-.3, 1.4); bag(.13, .6, .15, 0, -.3, 0, g.lengan ?? g.baju, u.tanganL);
  u.tanganR = pivot(.3, 1.4); bag(.13, .6, .15, 0, -.3, 0, g.lengan ?? g.baju, u.tanganR);
  bag(.27, .28, .27, 0, 1.57, 0, g.kulit);
  const rambut = g.rambut ?? 0x1a1410, tw = g.topiWarna;
  if (g.topi === 'peci') bag(.29, .14, .29, 0, 1.77, 0, tw ?? 0x15151a);
  else if (g.topi === 'kerudung') bag(.32, .32, .3, 0, 1.6, -.03, tw ?? 0xe8e0d0);
  else { bag(.29, .09, .29, 0, 1.74, 0, rambut); bag(.29, .18, .08, 0, 1.62, -.12, rambut); }
  if (g.topi === 'sanggul') bag(.16, .16, .14, 0, 1.6, -.2, rambut);
  if (g.topi === 'ikat') bag(.31, .09, .31, 0, 1.7, 0, tw ?? 0x7a2a2a);
  if (g.topi === 'lebar') { bag(.56, .04, .56, 0, 1.78, 0, tw ?? 0x2a2420); bag(.28, .16, .28, 0, 1.86, 0, tw ?? 0x2a2420); }
  if (g.topi === 'caping') {
    const m = new THREE.Mesh(KERUCUT, bahan(tw ?? 0xc9a862));
    m.scale.set(.46, .24, .46); m.position.set(0, 1.86, 0); m.castShadow = true; grup.add(m);
  }
  grup.userData.u = u;
  return grup;
}
export function animasiOrang(grup, fase, kuat) {
  const u = grup.userData.u, s = Math.sin(fase) * kuat;
  if (u.kakiL) { u.kakiL.rotation.x = s * .75; u.kakiR.rotation.x = -s * .75; }
  u.tanganL.rotation.x = -s * .6; u.tanganR.rotation.x = s * .6;
}

// ---------- Label teks 3D ----------
export function label(teks, o = {}) {
  const baris = teks.split('\n');
  const c = document.createElement('canvas');
  c.width = 512; c.height = 64 + baris.length * 56;
  const x = c.getContext('2d');
  x.fillStyle = o.latar ?? 'rgba(20,14,8,.72)';
  x.beginPath(); x.roundRect(6, 6, c.width - 12, c.height - 12, 26); x.fill();
  x.strokeStyle = o.garis ?? 'rgba(232,196,110,.9)'; x.lineWidth = 4; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  baris.forEach((b, i) => {
    x.font = `${i === 0 ? 'bold 46px' : '34px'} Georgia, "Times New Roman", serif`;
    x.fillStyle = i === 0 ? (o.warna ?? '#ffe9b0') : '#e6dccb';
    x.fillText(b, c.width / 2, 32 + 28 + i * 56, c.width - 40);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, toneMapped: false }));
  const lebar = o.lebar ?? 4;
  sp.scale.set(lebar, lebar * c.height / c.width, 1);
  return sp;
}
