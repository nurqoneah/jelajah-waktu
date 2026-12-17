// Jelajah Waktu — mesin utama: pemain, tabrakan, kamera, suasana, HUD,
// dialog, artefak, misi, kuis, dan perpindahan antar-dunia.
import * as THREE from 'three';
import { DUNIA, URUTAN, HUB } from './data.js';
import { Pembangun, buatOrang, animasiOrang, label } from './bangun.js';
import { Suara } from './suara.js';
import { hub } from './dunia/hub.js';
import { trowulan } from './dunia/trowulan.js';
import { batavia } from './dunia/batavia.js';
import { jakarta } from './dunia/jakarta.js';

const PEMBUAT = { hub, trowulan, batavia, jakarta };
const $ = (id) => document.getElementById(id);
const jepit = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- simpanan
const KUNCI = 'jelajahWaktu.v1';
const SETELAN_AWAL = { kualitas: 'sedang', bayangan: true, pandang: 1, volume: 0.6, peka: 1, fps: false };
function muatSimpanan() {
  try {
    const s = JSON.parse(localStorage.getItem(KUNCI) || '{}');
    return { artefak: s.artefak || {}, misi: s.misi || {}, kuis: s.kuis || {}, setelan: { ...SETELAN_AWAL, ...(s.setelan || {}) } };
  } catch { return { artefak: {}, misi: {}, kuis: {}, setelan: { ...SETELAN_AWAL } }; }
}
let simpan = muatSimpanan();
const tulis = () => { try { localStorage.setItem(KUNCI, JSON.stringify(simpan)); } catch { /* penyimpanan penuh/diblokir */ } };

// ---------------------------------------------------------------- render
const kanvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfdcf5, 40, 260);
const kamera = new THREE.PerspectiveCamera(66, 1, 0.1, 1200);
const hemi = new THREE.HemisphereLight(0xffffff, 0x8f8270, 1);
const matahari = new THREE.DirectionalLight(0xffffff, 2);
matahari.shadow.camera.left = -46; matahari.shadow.camera.right = 46;
matahari.shadow.camera.top = 46; matahari.shadow.camera.bottom = -46;
matahari.shadow.camera.near = 1; matahari.shadow.camera.far = 220;
matahari.shadow.bias = -0.0006; matahari.shadow.normalBias = 0.06;
scene.add(hemi, matahari, matahari.target);

// Kubah langit, bintang, matahari, bulan, awan
const KUBAH_R = 700;
const kubah = new THREE.Mesh(new THREE.SphereGeometry(KUBAH_R, 24, 14),
  new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
kubah.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(kubah.geometry.attributes.position.count * 3), 3));
kubah.renderOrder = -10; kubah.frustumCulled = false; scene.add(kubah);
const bintang = (() => {
  const n = 500, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, e = Math.asin(Math.random() * 0.98 + 0.02);
    p[i * 3] = Math.cos(a) * Math.cos(e) * 650; p[i * 3 + 1] = Math.sin(e) * 650; p[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 650;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  m.renderOrder = -9; m.frustumCulled = false; scene.add(m); return m;
})();
const cakram = (warna, r) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: warna, fog: false, depthWrite: false, transparent: true })); m.renderOrder = -8; m.frustumCulled = false; scene.add(m); return m; };
const cakramMatahari = cakram(0xfff2c0, 26), cakramBulan = cakram(0xe8ecff, 16);
const awan = (() => {
  const B = new Pembangun(77), r = B.r;
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, j = 180 + r() * 380, x = Math.cos(a) * j, z = Math.sin(a) * j, y = 130 + r() * 60;
    for (let k = 0; k < 4; k++) B.bola(x + (k - 1.5) * 22 + r() * 8, y + r() * 6, z + r() * 20, 22 + r() * 14, 7 + r() * 4, 16 + r() * 10, 0xffffff, 1, { jit: 0.02 });
  }
  const m = B.jadi();
  m.material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, fog: false, depthWrite: false });
  m.castShadow = false; m.receiveShadow = false; m.renderOrder = -7; m.frustumCulled = false; scene.add(m); return m;
})();

// ---------------------------------------------------------------- keadaan
const S = { mode: 'judul', dunia: null, id: null, jam: 8, t: 0, modal: null, target: null, misi: null, memuat: false, bingkai: 0, fps: 0 };
const P = { x: 0, y: 0, z: 0, vy: 0, yaw: 0, pitch: -0.2, arah: 0, fase: 0, tanah: true, orangPertama: false, jarakKam: 5.2, aman: [0, 0, 0], amanLama: [0, 0, 0], tAman: 0, langkah: 0 };
const T = {};       // tombol yang sedang ditekan
const R_PEMAIN = 0.36, LANGKAH = 0.45;
const suara = new Suara();
suara.volume = simpan.setelan.volume;

const pemain = buatOrang({ kulit: 0xc99a6a, baju: 0x3f6f7a, bawah: 0x5a4a34, selendang: 0xc9a44a, tas: 0x8a5a2a, rambut: 0x1a1410 });
scene.add(pemain);
const suar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 60, 8, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.22, fog: false, depthWrite: false, side: THREE.DoubleSide }));
suar.visible = false; scene.add(suar);

// bahan bersama untuk artefak
const haloTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(0.3, 'rgba(255,210,110,.5)'); g.addColorStop(1, 'rgba(255,200,80,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const geoArtefak = new THREE.OctahedronGeometry(0.3, 0);
const matArtefak = new THREE.MeshBasicMaterial({ color: 0xffd76a });
const matHalo = new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const geoApi = new THREE.OctahedronGeometry(0.16, 0);
const matApi = new THREE.MeshBasicMaterial({ color: 0xffa030 });

// ---------------------------------------------------------------- kualitas
const KUALITAS = { rendah: { pr: 0.7, peta: 0, jauh: 0.75 }, sedang: { pr: 1.25, peta: 1024, jauh: 1 }, tinggi: { pr: 2, peta: 2048, jauh: 1.2 } };
function terapkanSetelan() {
  const st = simpan.setelan, q = KUALITAS[st.kualitas] || KUALITAS.sedang;
  const dpr = window.devicePixelRatio || 1;
  renderer.setPixelRatio(st.kualitas === 'rendah' ? Math.min(dpr, 1) * q.pr : Math.min(dpr, q.pr));
  const bayang = st.bayangan && q.peta > 0;
  matahari.castShadow = bayang;
  if (bayang && matahari.shadow.mapSize.x !== q.peta) {
    matahari.shadow.mapSize.set(q.peta, q.peta);
    matahari.shadow.map?.dispose(); matahari.shadow.map = null;
  }
  if (S.dunia) { scene.fog.near = S.dunia.kabut[0]; scene.fog.far = S.dunia.kabut[1] * q.jauh * st.pandang; }
  suara.aturVolume(st.volume);
  $('hFps').hidden = !st.fps;
  ukur();
}
function ukur() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  kamera.aspect = w / Math.max(1, h); kamera.updateProjectionMatrix();
}
window.addEventListener('resize', ukur);

// ---------------------------------------------------------------- suasana (waktu-hari)
//            jam  langit atas  cakrawala  cahaya     kuatM  kuatH
const KF = [[0, 0x05081a, 0x0e1634, 0x8fa0ff, 0.22, 0.42], [4.6, 0x070b22, 0x161d40, 0x8fa0ff, 0.22, 0.42],
  [5.9, 0x2a3a6e, 0xf0a070, 0xffb070, 0.7, 0.55], [7.4, 0x4a90d8, 0xcfe3f2, 0xfff0d8, 1.7, 0.85],
  [12, 0x3f8fe0, 0xbfdcf5, 0xffffff, 2.2, 0.95], [16, 0x4a90d8, 0xd0e2ee, 0xfff0d8, 1.9, 0.9],
  [17.8, 0x44508c, 0xf59a5a, 0xff9a50, 0.9, 0.6], [19, 0x0d1230, 0x2a2548, 0x8fa0ff, 0.25, 0.42], [24, 0x05081a, 0x0e1634, 0x8fa0ff, 0.22, 0.42]];
const cA = new THREE.Color(), cB = new THREE.Color(), cAtas = new THREE.Color(), cCakra = new THREE.Color(), cCahaya = new THREE.Color();
const arahM = new THREE.Vector3();
function terapkanSuasana() {
  const d = S.dunia; if (!d) return;
  let kuatM, kuatH, malam = 0;
  if (d.langit) {
    cAtas.set(d.langit.atas); cCakra.set(d.langit.cakrawala); cCahaya.set(d.langit.matahari);
    kuatM = d.langit.kuatMatahari; kuatH = d.langit.kuatHemi; malam = d.langit.bintang;
    arahM.set(0.35, 0.8, 0.45).normalize();
    cakramMatahari.visible = false; cakramBulan.visible = false;
  } else {
    let i = 0; while (i < KF.length - 2 && S.jam >= KF[i + 1][0]) i++;
    const a = KF[i], b = KF[i + 1], t = (S.jam - a[0]) / (b[0] - a[0]);
    cAtas.set(a[1]).lerp(cB.set(b[1]), t); cCakra.set(a[2]).lerp(cB.set(b[2]), t); cCahaya.set(a[3]).lerp(cB.set(b[3]), t);
    kuatM = a[4] + (b[4] - a[4]) * t; kuatH = (a[5] + (b[5] - a[5]) * t) * 1.6;
    const s = (S.jam - 6) / 12 * Math.PI, tinggi = Math.sin(s);
    malam = jepit((-tinggi + 0.12) * 5, 0, 1);
    const sb = s + Math.PI;
    if (tinggi > -0.05) arahM.set(Math.cos(s) * 0.85, Math.max(0.12, tinggi), 0.42).normalize();
    else arahM.set(Math.cos(sb) * 0.6, Math.max(0.3, Math.sin(sb)), -0.4).normalize();
    cakramMatahari.visible = tinggi > -0.12;
    cakramMatahari.position.set(Math.cos(s) * 0.85, tinggi, 0.42).normalize().multiplyScalar(620).add(kamera.position);
    cakramMatahari.lookAt(kamera.position);
    cakramMatahari.material.color.set(0xfff2c0).lerp(cB.set(0xff8a40), jepit(1 - tinggi * 3, 0, 1));
    cakramBulan.visible = tinggi < 0.1;
    cakramBulan.position.set(Math.cos(sb) * 0.6, Math.max(0.2, Math.sin(sb)), -0.4).normalize().multiplyScalar(620).add(kamera.position);
    cakramBulan.lookAt(kamera.position);
  }
  S.malam = malam;
  scene.fog.color.copy(cCakra);
  hemi.color.copy(cAtas).lerp(cB.set(0xffffff), 0.55); hemi.intensity = kuatH;
  matahari.color.copy(cCahaya); matahari.intensity = kuatM;
  matahari.position.set(P.x + arahM.x * 100, P.y + arahM.y * 100, P.z + arahM.z * 100);
  matahari.target.position.set(P.x, P.y, P.z);
  bintang.material.opacity = malam * 0.9; bintang.visible = malam > 0.02;
  awan.material.color.copy(cCakra).lerp(cB.set(0xffffff), 0.6 - malam * 0.45).multiplyScalar(1 - malam * 0.6);
  awan.visible = !d.langit;
  if (S.bingkai % 6 === 0 || S.paksaLangit) {
    S.paksaLangit = false;
    const pos = kubah.geometry.attributes.position, col = kubah.geometry.attributes.color;
    for (let i = 0; i < pos.count; i++) {
      const t = Math.pow(jepit(pos.getY(i) / KUBAH_R, 0, 1), 0.55);
      cA.copy(cCakra).lerp(cAtas, t); col.setXYZ(i, cA.r, cA.g, cA.b);
    }
    col.needsUpdate = true;
  }
  kubah.position.copy(kamera.position); bintang.position.copy(kamera.position);
  awan.position.set(kamera.position.x + ((S.t * 1.5) % 200) - 100, 0, kamera.position.z);
}
const FASE = [[4.5, 'Malam', '🌙'], [6, 'Subuh', '🌅'], [11, 'Pagi', '☀️'], [15, 'Siang', '☀️'], [17.6, 'Sore', '🌤️'], [19, 'Senja', '🌇'], [24.1, 'Malam', '🌙']];

// ---------------------------------------------------------------- tabrakan
function terhalang(x, z, y) {
  const kol = S.dunia.kolider;
  for (let i = 0; i < kol.length; i++) {
    const c = kol[i];
    if (c.y1 <= y + LANGKAH || c.y0 >= y + 1.7) continue;
    if (c.r !== undefined) {
      const dx = x - c.x, dz = z - c.z, rr = c.r + R_PEMAIN;
      if (dx * dx + dz * dz < rr * rr) return true;
    } else {
      const dx = x - jepit(x, c.x1, c.x2), dz = z - jepit(z, c.z1, c.z2);
      if (dx * dx + dz * dz < R_PEMAIN * R_PEMAIN) return true;
    }
  }
  return false;
}
function lantai(x, z, y) {
  const d = S.dunia, kol = d.kolider;
  let h = d.tinggi(x, z);
  for (let i = 0; i < kol.length; i++) {
    const c = kol[i];
    if (c.y1 <= h || c.y1 > y + LANGKAH + 0.01) continue;
    if (c.r !== undefined) { const dx = x - c.x, dz = z - c.z; if (dx * dx + dz * dz <= c.r * c.r) h = c.y1; }
    else if (x >= c.x1 - 0.05 && x <= c.x2 + 0.05 && z >= c.z1 - 0.05 && z <= c.z2 + 0.05) h = c.y1;
  }
  return h;
}
function titikPadat(x, y, z) {
  const d = S.dunia, kol = d.kolider;
  if (y < d.tinggi(x, z) + 0.2 && d.tinggi(x, z) > -5) return true;
  for (let i = 0; i < kol.length; i++) {
    const c = kol[i];
    if (y < c.y0 - 0.15 || y > c.y1 + 0.15) continue;
    if (c.r !== undefined) { const dx = x - c.x, dz = z - c.z, rr = c.r + 0.2; if (dx * dx + dz * dz < rr * rr) return true; }
    else if (x > c.x1 - 0.2 && x < c.x2 + 0.2 && z > c.z1 - 0.2 && z < c.z2 + 0.2) return true;
  }
  return false;
}

// ---------------------------------------------------------------- pemain
function gerakPemain(dt) {
  const d = S.dunia;
  let mx = 0, mz = 0;
  if (!S.modal) {
    if (T.KeyW || T.ArrowUp) mz += 1;
    if (T.KeyS || T.ArrowDown) mz -= 1;
    if (T.KeyA) mx -= 1;
    if (T.KeyD) mx += 1;
    if (T.ArrowLeft) P.yaw += 1.9 * dt;
    if (T.ArrowRight) P.yaw -= 1.9 * dt;
  }
  const lari = T.ShiftLeft || T.ShiftRight, v = lari ? 7.6 : 4.3;
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  let dx = fx * mz - fz * mx, dz = fz * mz + fx * mx;
  const L = Math.hypot(dx, dz);
  let gerak = 0;
  if (L > 0) {
    dx /= L; dz /= L;
    const jarak = v * dt, n = Math.ceil(jarak / 0.2);
    for (let i = 0; i < n; i++) {
      const sx = dx * jarak / n, sz = dz * jarak / n;
      if (!terhalang(P.x + sx, P.z, P.y)) { P.x += sx; gerak += Math.abs(sx); }
      if (!terhalang(P.x, P.z + sz, P.y)) { P.z += sz; gerak += Math.abs(sz); }
    }
    let da = Math.atan2(dx, dz) - P.arah;
    while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
    P.arah += da * Math.min(1, dt * 12);
  }
  if (d.batas) { P.x = jepit(P.x, d.batas.x1, d.batas.x2); P.z = jepit(P.z, d.batas.z1, d.batas.z2); }
  if (d.radius) { const j = Math.hypot(P.x, P.z); if (j > d.radius) { P.x *= d.radius / j; P.z *= d.radius / j; } }

  if (!S.modal && T.Space && P.tanah) { P.vy = 7.6; P.tanah = false; }
  P.vy -= 22 * dt; P.y += P.vy * dt;
  const h = lantai(P.x, P.z, P.y);
  if (P.y <= h) { P.y = h; P.vy = 0; P.tanah = true; } else if (P.y - h > 0.06) P.tanah = false;

  // tercebur ke air atau jatuh
  const dasar = d.tinggi(P.x, P.z);
  if (dasar < -0.5 && P.y < -0.45) {
    P.x = P.amanLama[0]; P.y = P.amanLama[1]; P.z = P.amanLama[2]; P.vy = 0;
    toast('Byur! Kamu tercebur dan kembali ke tepi.'); suara.efek('cebur');
  } else if (P.tanah && dasar >= 0) {
    P.tAman += dt;
    if (P.tAman > 0.6) { P.tAman = 0; P.amanLama = P.aman; P.aman = [P.x, P.y, P.z]; }
  }
  const bergerak = gerak > 0.0005 && P.tanah;
  if (bergerak) { P.fase += dt * (lari ? 13 : 9); P.langkah += dt * (lari ? 13 : 9); if (P.langkah > Math.PI) { P.langkah = 0; suara.efek('langkah'); } }
  animasiOrang(pemain, P.fase, bergerak ? 1 : 0);
  pemain.position.set(P.x, P.y, P.z); pemain.rotation.y = P.arah;
  pemain.visible = !P.orangPertama;
}
function perbaruiKamera(dt) {
  const ty = P.y + 1.55, cp = Math.cos(P.pitch), sp = Math.sin(P.pitch);
  const lx = -Math.sin(P.yaw) * cp, ly = sp, lz = -Math.cos(P.yaw) * cp;
  if (P.orangPertama) {
    kamera.position.set(P.x, ty + 0.08, P.z);
    kamera.lookAt(P.x + lx, ty + 0.08 + ly, P.z + lz);
    return;
  }
  let jarak = 5.4;
  for (let i = 1; i <= 14; i++) {
    const s = i / 14 * 5.4;
    if (titikPadat(P.x - lx * s, ty + 0.25 - ly * s, P.z - lz * s)) { jarak = Math.max(0.7, s - 0.5); break; }
  }
  P.jarakKam += (jarak - P.jarakKam) * Math.min(1, dt * (jarak < P.jarakKam ? 30 : 4));
  kamera.position.set(P.x - lx * P.jarakKam, ty + 0.25 - ly * P.jarakKam, P.z - lz * P.jarakKam);
  kamera.lookAt(P.x, ty + 0.25, P.z);
}

// ---------------------------------------------------------------- pembuatan dunia
const tunda = (ms = 25) => new Promise((r) => setTimeout(r, ms));
function buatKonteks(id) {
  const B = new Pembangun(id.length * 7919 + 13);
  const grup = new THREE.Group();
  const d = { id, grup, kolider: B.kol, npc: [], artefak: [], barang: [], zona: [], gerbang: [], interaksi: [], dinamis: [], api: [], air: [],
    lubang: [], petaFn: [], tinggi: () => 0, kabut: [40, 260], jamAwal: 9, siklus: true, petaLatar: '#888', suara: {}, mulai: { x: 0, z: 0, arah: 0 } };
  const data = DUNIA[id];
  const K = {
    THREE, B, grup, d,
    tanah(x1, z1, x2, z2, lubang, warna) {
      B.tanah(x1, z1, x2, z2, lubang, warna, 3.2);
      d.lubang = lubang;
      d.tinggi = (x, z) => { for (const l of lubang) if (x > l.x1 && x < l.x2 && z > l.z1 && z < l.z2) return -1.6; return 0; };
      if (lubang.length) B.kotak(0, -3.4, 0, 560, 0.2, 560, 0x3a4a44, { jit: 0 });
    },
    air(x1, z1, x2, z2, y, warna) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x2 - x1, z2 - z1), new THREE.MeshLambertMaterial({ color: warna, transparent: true, opacity: 0.86 }));
      m.rotation.x = -Math.PI / 2; m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2); m.receiveShadow = true; m.userData.y = y;
      grup.add(m); d.air.push(m);
    },
    zona(nama, x1, z1, x2, z2) { d.zona.push({ nama, x1, z1, x2, z2 }); },
    peta(fn) { d.petaFn.push(fn); },
    artefak(aid, x, z, y = 0) {
      const info = data.artefak.find(a => a.id === aid);
      const g = new THREE.Group();
      const inti = new THREE.Mesh(geoArtefak, matArtefak); g.add(inti);
      const halo = new THREE.Sprite(matHalo); halo.scale.set(1.9, 1.9, 1); g.add(halo);
      g.position.set(x, y + 1.0, z); grup.add(g);
      const a = { id: aid, info, x, y, z, grup: g, inti, diambil: !!simpan.artefak[id + ':' + aid] };
      g.visible = !a.diambil; d.artefak.push(a);
    },
    npc(nid, x, z, arah, gaya, rute, dataLain) {
      const info = dataLain || data.npc[nid];
      const g = buatOrang(gaya); g.position.set(x, 0, z); g.rotation.y = arah; grup.add(g);
      const n = { id: nid, info, grup: g, x, y: 0, z, arah, arahAwal: arah, rute: rute || null, i: 0, tunggu: 0, fase: Math.random() * 6, k: 0, laju: 1.25 };
      if (info) { const lb = label(info.nama, { lebar: 1.9 }); lb.position.set(0, 2.25, 0); g.add(lb); n.label = lb; }
      d.npc.push(n); return n;
    },
    warga(x, z, gaya, rute) { const n = K.npc(null, x, z, 0, gaya, rute, null); n.info = null; n.laju = 1.1 + Math.random() * 0.5; return n; },
    barang(x, z, y = 0) { d.barang.push({ x, y, z, diambil: false, grup: null }); },
    api(x, y, z, s = 1) { const m = new THREE.Mesh(geoApi, matApi); m.position.set(x, y, z); m.scale.setScalar(s); grup.add(m); d.api.push(m); },
    gerbangPulang(x, z, rot = 0) {
      const c = Math.cos(rot), s = Math.sin(rot);
      for (const k of [-1, 1]) {
        const px = x + c * 2.1 * k, pz = z - s * 2.1 * k;
        B.kotak(px, 0, pz, 1.2, 0.5, 1.4, 0x4a4468, { rot }); B.kotak(px, 0.5, pz, 0.9, 4.6, 1.1, 0x6a6294, { rot }); B.lingkar(px, pz, 0.7);
      }
      B.kotak(x, 5.1, z, 5.8, 0.7, 1.3, 0x4a4468, { rot }); B.kotak(x, 5.8, z, 3.4, 0.5, 1.1, 0xc9a44a, { rot });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.6),
        new THREE.MeshBasicMaterial({ color: 0xb8a8ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, fog: false }));
      m.position.set(x, 2.8, z); m.rotation.y = rot; grup.add(m);
      d.dinamis.push((dt, t) => { m.material.opacity = 0.45 + Math.sin(t * 2) * 0.14; });
      const lb = label('Gerbang Pulang\nAula Waktu', { lebar: 4 }); lb.position.set(x, 7.6, z); grup.add(lb);
      B.kolider(x - 1.4 * Math.abs(c) - 0.3 * Math.abs(s), z - 1.4 * Math.abs(s) - 0.3 * Math.abs(c), x + 1.4 * Math.abs(c) + 0.3 * Math.abs(s), z + 1.4 * Math.abs(s) + 0.3 * Math.abs(c), 0, 5);
      d.gerbang.push({ x, z, r: 3.6, tujuan: 'hub', otomatis: false });
      d.petaFn.push((cx, sk) => { cx.fillStyle = '#b8a8ff'; cx.beginPath(); cx.arc(x * sk, z * sk, 6, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.stroke(); });
    },
  };
  return K;
}
function buatPeta(d, B) {
  const SK = 2, b = d.batas ? { x1: d.batas.x1 - 16, z1: d.batas.z1 - 16, x2: d.batas.x2 + 16, z2: d.batas.z2 + 16 } : { x1: -40, z1: -40, x2: 40, z2: 40 };
  const c = document.createElement('canvas'); c.width = (b.x2 - b.x1) * SK; c.height = (b.z2 - b.z1) * SK;
  const x = c.getContext('2d');
  x.fillStyle = d.petaLatar; x.fillRect(0, 0, c.width, c.height);
  x.translate(-b.x1 * SK, -b.z1 * SK);
  for (const p of B.peta) { x.fillStyle = p.warna; x.fillRect(p.x1 * SK, p.z1 * SK, (p.x2 - p.x1) * SK, (p.z2 - p.z1) * SK); }
  for (const fn of d.petaFn) fn(x, SK);
  d.petaKanvas = c; d.petaAsal = b;
}
function buangDunia() {
  const d = S.dunia; if (!d) return;
  scene.remove(d.grup);
  d.grup.traverse((o) => {
    if (o.geometry && ![geoArtefak, geoApi].includes(o.geometry) && !o.geometry.userData.bersama && o.geometry.type !== 'BoxGeometry' && o.geometry.type !== 'ConeGeometry') o.geometry.dispose();
    if (o.isSprite && o.material !== matHalo) { o.material.map?.dispose(); o.material.dispose(); }
  });
  S.dunia = null; S.target = null;
}

async function masuk(id) {
  if (S.memuat) return;
  S.memuat = true; S.mode = 'muat'; S.target = null;
  for (const k in T) T[k] = false;
  document.exitPointerLock?.();
  const D = DUNIA[id];
  $('pudar').classList.add('gelap');
  suara.efek('portal');
  await tunda(420);
  $('hud').hidden = true; $('judul').hidden = true;
  $('mIkon').textContent = D ? D.ikon : '🕰️';
  $('mJudul').textContent = D ? D.judul : HUB.nama;
  $('mSub').textContent = D ? D.pengantar : 'Tempat semua zaman bertemu.';
  $('mTip').textContent = D ? 'Tahukah kamu? ' + D.tip : 'Dekati salah satu gerbang untuk masuk ke zamannya.';
  $('mIsi').style.width = '0%'; $('mLangkah').textContent = 'Menyiapkan…';
  $('muat').hidden = false; $('pudar').classList.remove('gelap');
  await tunda(60);
  try {
    buangDunia();
    const K = buatKonteks(id), langkah = PEMBUAT[id](K), d = K.d;
    for (let i = 0; i < langkah.length; i++) {
      $('mLangkah').textContent = langkah[i][0] + '…';
      $('mIsi').style.width = Math.round(i / (langkah.length + 1) * 100) + '%';
      await tunda(30);
      langkah[i][1]();
    }
    $('mLangkah').textContent = 'Menyalakan cahaya…';
    $('mIsi').style.width = Math.round(langkah.length / (langkah.length + 1) * 100) + '%';
    await tunda(30);
    buatPeta(d, K.B);
    const mesh = K.B.jadi(); d.grup.add(mesh); d.segitiga = mesh.userData.segitiga;
    // barang misi
    if (d.bentukBarang) {
      const Bm = new Pembangun(5); d.bentukBarang(Bm); const mb = Bm.jadi();
      for (const b of d.barang) {
        const g = new THREE.Group(); const m = new THREE.Mesh(mb.geometry, mb.material); m.castShadow = true; g.add(m);
        const halo = new THREE.Sprite(matHalo); halo.scale.set(1.6, 1.6, 1); halo.position.y = 1.5; g.add(halo);
        g.position.set(b.x, b.y, b.z); g.visible = false; d.grup.add(g); b.grup = g;
      }
    }
    scene.add(d.grup);
    S.dunia = d; S.id = id; S.jam = d.jamAwal;
    for (const n of d.npc) { n.y = lantai(n.x, n.z, 0.6); n.grup.position.y = n.y; }
    P.x = d.mulai.x; P.z = d.mulai.z; P.y = lantai(P.x, P.z, 1); P.vy = 0; P.yaw = d.mulai.arah; P.pitch = -0.16; P.arah = P.yaw + Math.PI;
    P.aman = [P.x, P.y, P.z]; P.amanLama = [P.x, P.y, P.z]; P.jarakKam = 5.4;
    // misi
    S.misi = null;
    if (D) {
      S.misi = { i: 0, kumpul: 0, selesai: !!simpan.misi[id] };
      if (S.misi.selesai) { d.sudahSelesai = true; d.saatMisiSelesai?.(true); }
    }
    suara.aturDunia(d.suara);
    terapkanSetelan(); S.paksaLangit = true; terapkanSuasana();
    perbaruiHUDTetap(); perbaruiMisiHUD();
    renderer.compile(scene, kamera);
    $('mIsi').style.width = '100%'; $('mLangkah').textContent = 'Siap!';
    await tunda(260);
    $('pudar').classList.add('gelap');
    await tunda(380);
    $('muat').hidden = true; $('hud').hidden = false;
    S.mode = 'main'; S.memuat = false;
    perbarui(0.016); gambar();
    $('pudar').classList.remove('gelap');
    if (D) {
      toast(`${D.ikon} ${D.judul} — ${D.tahun}`);
      if (!S.misi.selesai) setTimeout(() => S.id === id && S.misi && S.misi.i === 0 && !S.misi.selesai && toast('Misi: ' + D.misi.langkah[0].teks), 2600);
    } else if (!Object.keys(simpan.artefak).length) toast('Bicaralah dengan Penjaga Waktu, lalu pilih gerbang.');
  } catch (e) {
    console.error(e);
    S.memuat = false; $('pudar').classList.remove('gelap');
    $('mLangkah').textContent = 'Gagal memuat: ' + e.message;
  }
}

// ---------------------------------------------------------------- NPC & benda
function perbaruiNPC(dt) {
  for (const n of S.dunia.npc) {
    const dx = P.x - n.x, dz = P.z - n.z, jp = Math.hypot(dx, dz);
    let jalan = 0, arahTuju = null;
    if (n.info && jp < 4.2) arahTuju = Math.atan2(dx, dz);
    else if (n.rute) {
      if (n.tunggu > 0) n.tunggu -= dt;
      else {
        const [tx, tz] = n.rute[n.i], ex = tx - n.x, ez = tz - n.z, j = Math.hypot(ex, ez);
        if (j < 0.3) { n.i = (n.i + 1) % n.rute.length; n.tunggu = 0.6 + Math.random() * 2.5; }
        else if (!(jp < 1.1)) { n.x += ex / j * n.laju * dt; n.z += ez / j * n.laju * dt; arahTuju = Math.atan2(ex, ez); jalan = 1; }
      }
    } else if (n.info) arahTuju = n.arahAwal;
    if (arahTuju !== null) {
      let da = arahTuju - n.arah; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
      n.arah += da * Math.min(1, dt * 6);
    }
    if (jalan) { n.fase += dt * 7; n.y = lantai(n.x, n.z, n.y + 0.2); }
    animasiOrang(n.grup, n.fase, jalan ? 0.8 : 0);
    n.grup.position.set(n.x, n.y, n.z); n.grup.rotation.y = n.arah;
    if (n.label) n.label.visible = jp < 13;
  }
}
function perbaruiBenda(dt) {
  const d = S.dunia, t = S.t;
  for (const a of d.artefak) if (!a.diambil) {
    a.inti.rotation.y = t * 1.6 + a.x; a.inti.rotation.x = 0.4;
    a.grup.position.y = a.y + 1.0 + Math.sin(t * 2 + a.z) * 0.12;
  }
  for (const b of d.barang) if (b.grup.visible) b.grup.children[1].scale.setScalar(1.5 + Math.sin(t * 4) * 0.25);
  for (let i = 0; i < d.api.length; i++) { const m = d.api[i]; const s = (0.85 + Math.sin(t * 13 + i * 2.1) * 0.2) * (0.8 + (S.malam || 0) * 0.8); m.scale.set(s, s * 1.5, s); m.rotation.y = t * 3 + i; }
  for (const m of d.air) m.position.y = m.userData.y + Math.sin(t * 0.8) * 0.03;
  for (const fn of d.dinamis) fn(dt, t);
}
function targetMisi() {
  const d = S.dunia, D = DUNIA[S.id], m = S.misi;
  if (!D || !m || m.selesai) return [];
  const L = D.misi.langkah[m.i];
  if (L.jenis === 'bicara') { const n = d.npc.find(n => n.id === L.npc); return n ? [n] : []; }
  if (L.jenis === 'kumpul') return d.barang.filter(b => !b.diambil);
  if (L.jenis === 'zona') return [{ x: L.x, z: L.z, y: 0 }];
  return [];
}
function cariInteraksi() {
  const d = S.dunia;
  let terbaik = null, jb = 1e9;
  const cek = (o, r, jenis, teks) => {
    const j = Math.hypot(o.x - P.x, o.z - P.z);
    if (j < r && j < jb && Math.abs((o.y || 0) - P.y) < 2.6) { jb = j; terbaik = { jenis, o, teks }; }
  };
  for (const n of d.npc) if (n.info) cek(n, 2.7, 'npc', 'Bicara dengan ' + n.info.nama);
  for (const a of d.artefak) if (!a.diambil) cek(a, 2.1, 'artefak', 'Ambil artefak');
  for (const b of d.barang) if (b.grup.visible) cek(b, 2.1, 'barang', 'Ambil');
  for (const g of d.gerbang) {
    if (g.otomatis) { if (Math.hypot(g.x - P.x, g.z - P.z) < g.r && !S.modal) { masuk(g.tujuan); return; } }
    else cek(g, g.r, 'gerbang', 'Gunakan Gerbang Pulang');
  }
  for (const it of d.interaksi) cek(it, it.r, 'aksi', it.teks);
  S.target = S.modal ? null : terbaik;
  $('petunjuk').hidden = !S.target;
  if (S.target) $('petunjukTeks').textContent = S.target.teks;

  // isyarat artefak terdekat
  let dekat = 1e9;
  for (const a of d.artefak) if (!a.diambil) dekat = Math.min(dekat, Math.hypot(a.x - P.x, a.z - P.z));
  $('isyarat').hidden = !(dekat < 15 && dekat > 2.1) || !!S.modal;

  // langkah misi berjenis zona
  const D = DUNIA[S.id], m = S.misi;
  if (D && m && !m.selesai && !S.modal) {
    const L = D.misi.langkah[m.i];
    if (L.jenis === 'zona' && Math.hypot(L.x - P.x, L.z - P.z) < L.r) {
      picuSelesai(d);
      bukaDialog('Catatan Sejarah', '17 Agustus 1945', L.narasi, majuMisi);
    }
  }
  // suar penunjuk tujuan misi
  const tj = targetMisi();
  let ts = null, js = 1e9;
  for (const o of tj) { const j = Math.hypot(o.x - P.x, o.z - P.z); if (j < js) { js = j; ts = o; } }
  suar.visible = !!ts && js > 6;
  if (ts) suar.position.set(ts.x, 30, ts.z);
}
function interaksi() {
  const t = S.target; if (!t || S.modal || S.mode !== 'main') return;
  const d = S.dunia, D = DUNIA[S.id];
  if (t.jenis === 'npc') {
    const n = t.o, m = S.misi, L = D && m && !m.selesai ? D.misi.langkah[m.i] : null;
    if (L && L.jenis === 'bicara' && L.npc === n.id) bukaDialog(n.info.nama, n.info.peran, L.dialog, majuMisi);
    else { const set = n.info.dialog[n.k % n.info.dialog.length]; n.k++; bukaDialog(n.info.nama, n.info.peran, set); }
  } else if (t.jenis === 'artefak') {
    const a = t.o; a.diambil = true; a.grup.visible = false;
    simpan.artefak[S.id + ':' + a.id] = true; tulis();
    suara.efek('ambil'); perbaruiHUDTetap(); bukaKartu(a.info);
  } else if (t.jenis === 'barang') {
    const b = t.o; b.diambil = true; b.grup.visible = false; suara.efek('ambil');
    S.misi.kumpul++;
    const L = D.misi.langkah[S.misi.i];
    if (S.misi.kumpul >= L.jumlah) majuMisi(); else { toast(`Terkumpul ${S.misi.kumpul}/${L.jumlah}`); perbaruiMisiHUD(); }
  } else if (t.jenis === 'gerbang') bukaGerbang();
  else if (t.jenis === 'aksi' && t.o.aksi === 'buku') bukaBuku();
}
function picuSelesai(d) { if (!d.sudahSelesai) { d.sudahSelesai = true; d.saatMisiSelesai?.(false); } }
function majuMisi() {
  const D = DUNIA[S.id], m = S.misi, d = S.dunia;
  m.i++; m.kumpul = 0;
  if (m.i >= D.misi.langkah.length) {
    m.selesai = true; simpan.misi[S.id] = true; tulis();
    suara.efek('misi'); toast('⭐ ' + D.misi.selesai);
    picuSelesai(d);
  } else {
    const L = D.misi.langkah[m.i];
    toast('Misi: ' + L.teks); suara.efek('klik');
  }
  perbaruiMisiHUD();
}
function perbaruiMisiHUD() {
  const D = DUNIA[S.id], m = S.misi, d = S.dunia;
  $('misi').hidden = !D;
  if (!D) return;
  $('misiJudul').textContent = D.misi.judul;
  const el = $('misiLangkah');
  if (m.selesai) { el.textContent = '✓ Selesai. Kuis tersedia di Gerbang Pulang.'; el.className = 'selesai'; }
  else {
    const L = D.misi.langkah[m.i];
    el.className = '';
    el.textContent = `▸ ${L.teks}` + (L.jenis === 'kumpul' ? ` (${m.kumpul}/${L.jumlah})` : '');
  }
  const aktif = !m.selesai && D.misi.langkah[m.i].jenis === 'kumpul';
  for (const b of d.barang) if (b.grup) b.grup.visible = aktif && !b.diambil;
}

// ---------------------------------------------------------------- HUD
function hitungArtefak(id) { return DUNIA[id].artefak.filter(a => simpan.artefak[id + ':' + a.id]).length; }
function perbaruiHUDTetap() {
  const D = DUNIA[S.id];
  $('hZaman').textContent = D ? `${D.zaman} · ${D.abad}` : HUB.zaman;
  $('hTahun').textContent = D ? D.tahun : 'Pilih sebuah gerbang';
  if (D) $('hJumlah').textContent = `${hitungArtefak(S.id)}/${D.artefak.length}`;
  else $('hJumlah').textContent = `${URUTAN.reduce((s, id) => s + hitungArtefak(id), 0)}/${URUTAN.reduce((s, id) => s + DUNIA[id].artefak.length, 0)}`;
}
const ctxPeta = $('peta').getContext('2d');
let tHUD = 0;
function perbaruiHUD(dt) {
  tHUD -= dt;
  const d = S.dunia;
  if (tHUD <= 0) {
    tHUD = 0.25;
    let nama = d.nama || DUNIA[S.id]?.nama || '';
    for (const z of d.zona) if (P.x >= z.x1 && P.x <= z.x2 && P.z >= z.z1 && P.z <= z.z2) { nama = z.nama; break; }
    $('hLokasi').textContent = nama;
    if (d.langit) { $('hPukul').textContent = '—'; $('hFase').textContent = 'Tanpa waktu'; $('hIkonJam').textContent = '✨'; }
    else {
      const j = Math.floor(S.jam), mn = Math.floor((S.jam - j) * 60);
      $('hPukul').textContent = String(j).padStart(2, '0') + '.' + String(mn).padStart(2, '0');
      const f = FASE.find(f => S.jam < f[0]); $('hFase').textContent = f[1]; $('hIkonJam').textContent = f[2];
    }
    if (simpan.setelan.fps) $('hFps').textContent = `${S.fps.toFixed(0)} fps · ${(renderer.info.render.triangles / 1000).toFixed(0)}k segitiga`;
    $('kunciTetikus').hidden = !!document.pointerLockElement || !!S.modal;
  }
  // peta mini
  const c = ctxPeta, W = 180, M = 1.5, pk = d.petaKanvas, o = d.petaAsal;
  c.save(); c.clearRect(0, 0, W, W);
  c.beginPath(); c.arc(W / 2, W / 2, W / 2, 0, 7); c.clip();
  c.fillStyle = d.petaLatar; c.fillRect(0, 0, W, W);
  c.drawImage(pk, (o.x1 - P.x) * M + W / 2, (o.z1 - P.z) * M + W / 2, pk.width * M / 2, pk.height * M / 2);
  const titik = (x, z, warna, r) => { c.fillStyle = warna; c.beginPath(); c.arc((x - P.x) * M + W / 2, (z - P.z) * M + W / 2, r, 0, 7); c.fill(); };
  for (const n of d.npc) if (n.info) titik(n.x, n.z, '#ffe08a', 3.2); else titik(n.x, n.z, 'rgba(255,255,255,.7)', 1.8);
  for (const a of d.artefak) if (a.diambil) titik(a.x, a.z, 'rgba(255,215,106,.45)', 2);
  for (const tj of targetMisi()) {
    let px = (tj.x - P.x) * M, pz = (tj.z - P.z) * M; const j = Math.hypot(px, pz);
    if (j > 82) { px *= 82 / j; pz *= 82 / j; }
    c.strokeStyle = '#ff5a3a'; c.lineWidth = 2.5; c.beginPath(); c.arc(px + W / 2, pz + W / 2, 5 + Math.sin(S.t * 5) * 1.5, 0, 7); c.stroke();
  }
  c.translate(W / 2, W / 2); c.rotate(-P.yaw);
  c.fillStyle = '#fff'; c.strokeStyle = '#222'; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(0, -8); c.lineTo(5.5, 6); c.lineTo(0, 3); c.lineTo(-5.5, 6); c.closePath(); c.fill(); c.stroke();
  c.restore();
}
function toast(teks) {
  const el = document.createElement('div'); el.textContent = teks; $('toast').appendChild(el);
  while ($('toast').children.length > 3) $('toast').firstChild.remove();
  setTimeout(() => el.remove(), 4200);
}

// ---------------------------------------------------------------- modal
function bukaModal(id) {
  if (S.modal && S.modal !== id) $(S.modal).hidden = true;
  S.modal = id; $(id).hidden = false;
  document.exitPointerLock?.();
  for (const k in T) T[k] = false;
  $('petunjuk').hidden = true;
}
function tutupModal(kunci = true) {
  if (!S.modal) return;
  $(S.modal).hidden = true; S.modal = null;
  if (kunci) kunciTetikus();
}
function kunciTetikus() {
  if (S.mode !== 'main' || S.modal || document.pointerLockElement) return;
  try { const p = kanvas.requestPointerLock?.(); p?.catch?.(() => {}); } catch { /* tidak didukung */ }
}
let dlg = null;
function bukaDialog(nama, peran, baris, selesai) {
  dlg = { baris, i: 0, selesai };
  $('dNama').textContent = nama; $('dPeran').textContent = peran; $('dTeks').textContent = baris[0];
  bukaModal('dialog'); suara.efek('bicara');
}
function lanjutDialog() {
  if (!dlg) return;
  dlg.i++;
  if (dlg.i < dlg.baris.length) { $('dTeks').textContent = dlg.baris[dlg.i]; suara.efek('bicara'); return; }
  const cb = dlg.selesai; dlg = null; tutupModal(); cb?.();
}
$('dialog').addEventListener('click', lanjutDialog);
function bukaKartu(a) {
  $('kIkon').textContent = a.ikon; $('kJudul').textContent = a.judul; $('kTag').textContent = a.tag; $('kTeks').textContent = a.teks;
  bukaModal('kartu');
  const D = DUNIA[S.id];
  if (hitungArtefak(S.id) === D.artefak.length) setTimeout(() => toast(`🏆 Semua artefak ${D.nama} sudah ditemukan!`), 500);
}
$('kTutup').addEventListener('click', () => tutupModal());

let tabBuku = URUTAN[0];
function bukaBuku() {
  if (DUNIA[S.id]) tabBuku = S.id;
  gambarBuku(); bukaModal('buku'); suara.efek('klik');
}
function gambarBuku() {
  const total = URUTAN.reduce((s, id) => s + DUNIA[id].artefak.length, 0), punya = URUTAN.reduce((s, id) => s + hitungArtefak(id), 0);
  $('bRingkas').textContent = `${punya} dari ${total} artefak ditemukan`;
  const tab = $('bTab'); tab.textContent = '';
  for (const id of URUTAN) {
    const D = DUNIA[id], b = document.createElement('button');
    b.textContent = `${D.ikon} ${D.nama} (${hitungArtefak(id)}/${D.artefak.length})`;
    if (id === tabBuku) b.className = 'aktif';
    b.addEventListener('click', () => { tabBuku = id; gambarBuku(); });
    tab.appendChild(b);
  }
  const D = DUNIA[tabBuku], isi = $('bIsi'); isi.textContent = '';
  const st = document.createElement('div'); st.className = 'status';
  const cap = (teks, ya) => { const s = document.createElement('span'); s.textContent = teks; if (ya) s.className = 'ya'; st.appendChild(s); };
  cap(`${D.judul} · ${D.tahun}`, false);
  cap(simpan.misi[tabBuku] ? `✓ Misi “${D.misi.judul}” selesai` : `Misi “${D.misi.judul}” belum selesai`, !!simpan.misi[tabBuku]);
  cap(simpan.kuis[tabBuku] !== undefined ? `Kuis: ${simpan.kuis[tabBuku]}/${D.kuis.length}` : 'Kuis belum diikuti', simpan.kuis[tabBuku] !== undefined);
  isi.appendChild(st);
  for (const a of D.artefak) {
    const e = document.createElement('div'), ada = simpan.artefak[tabBuku + ':' + a.id];
    e.className = 'entri' + (ada ? '' : ' kosong');
    if (ada) {
      const ik = document.createElement('span'); ik.className = 'ik'; ik.textContent = a.ikon;
      const j = document.createElement('b'); j.textContent = a.judul;
      const t = document.createElement('span'); t.textContent = a.teks;
      e.append(ik, j, t);
    } else e.textContent = '❔ Belum ditemukan';
    isi.appendChild(e);
  }
}
function bukaGerbang() {
  const D = DUNIA[S.id], sudah = simpan.kuis[S.id] !== undefined;
  $('gTeks').textContent = `${hitungArtefak(S.id)}/${D.artefak.length} artefak ditemukan. ` +
    (S.misi.selesai ? 'Misi selesai. ' : 'Misi belum selesai. ') + (sudah ? `Nilai kuis terbaik: ${simpan.kuis[S.id]}/${D.kuis.length}.` : 'Kuis belum diikuti.');
  $('gKuis').textContent = sudah ? 'Ulangi kuis zaman ini' : 'Ikuti kuis zaman ini';
  bukaModal('gerbang');
}
$('gKuis').addEventListener('click', () => bukaKuis(S.id));
$('gPulang').addEventListener('click', () => { tutupModal(false); masuk('hub'); });

let kuis = null;
function bukaKuis(id) {
  kuis = { id, i: 0, skor: 0, selesai: false };
  bukaModal('kuis'); tampilSoal();
}
function tampilSoal() {
  const D = DUNIA[kuis.id], q = D.kuis[kuis.i];
  $('qKepala').textContent = `Kuis ${D.nama} · Soal ${kuis.i + 1} dari ${D.kuis.length}`;
  $('qTanya').textContent = q.t; $('qUmpan').textContent = ''; $('qLanjut').hidden = true;
  const wadah = $('qPilihan'); wadah.textContent = '';
  q.p.forEach((teks, k) => {
    const b = document.createElement('button'); b.textContent = `${'ABCD'[k]}. ${teks}`;
    b.addEventListener('click', () => jawab(k));
    wadah.appendChild(b);
  });
}
function jawab(k) {
  const D = DUNIA[kuis.id], q = D.kuis[kuis.i], tombol = [...$('qPilihan').children];
  if (tombol[0].disabled) return;
  tombol.forEach((b, i) => { b.disabled = true; if (i === q.b) b.classList.add('benar'); else if (i === k) b.classList.add('salah'); });
  const benar = k === q.b; if (benar) kuis.skor++;
  suara.efek(benar ? 'benar' : 'salah');
  $('qUmpan').textContent = (benar ? '✓ Benar! ' : '✗ Belum tepat. ') + q.j;
  $('qLanjut').textContent = kuis.i < D.kuis.length - 1 ? 'Soal berikutnya' : 'Lihat hasil';
  $('qLanjut').hidden = false;
}
$('qLanjut').addEventListener('click', () => {
  const D = DUNIA[kuis.id];
  if (kuis.selesai) { tutupModal(); return; }
  kuis.i++;
  if (kuis.i < D.kuis.length) { tampilSoal(); return; }
  kuis.selesai = true;
  simpan.kuis[kuis.id] = Math.max(simpan.kuis[kuis.id] ?? 0, kuis.skor); tulis();
  $('qKepala').textContent = `Kuis ${D.nama} · Hasil`;
  $('qTanya').textContent = `Nilaimu ${kuis.skor} dari ${D.kuis.length}`;
  $('qPilihan').textContent = '';
  $('qUmpan').textContent = kuis.skor === D.kuis.length ? 'Sempurna! Kamu benar-benar menyimak zaman ini.'
    : kuis.skor >= 3 ? 'Bagus! Baca lagi kartu artefak di Buku Catatan untuk melengkapinya.' : 'Coba cari lebih banyak artefak, lalu ulangi kuisnya.';
  $('qLanjut').textContent = 'Selesai';
  suara.efek('misi');
});

function bukaJeda() {
  const st = simpan.setelan;
  $('sKualitas').value = st.kualitas; $('sBayangan').checked = st.bayangan; $('sPandang').value = st.pandang;
  $('sVolume').value = st.volume; $('sPeka').value = st.peka; $('sFps').checked = st.fps;
  $('jAula').hidden = S.id === 'hub';
  bukaModal('jeda');
}
$('jLanjut').addEventListener('click', () => tutupModal());
$('jBuku').addEventListener('click', bukaBuku);
$('jAula').addEventListener('click', () => { tutupModal(false); masuk('hub'); });
$('jHapus').addEventListener('click', () => {
  if (!confirm('Hapus semua artefak, misi, dan nilai kuis yang tersimpan?')) return;
  simpan = { artefak: {}, misi: {}, kuis: {}, setelan: simpan.setelan }; tulis();
  tutupModal(false); masuk('hub');
});
const ubah = (id, kunci, baca) => $(id).addEventListener('input', (e) => { simpan.setelan[kunci] = baca(e.target); tulis(); terapkanSetelan(); });
ubah('sKualitas', 'kualitas', (t) => t.value); ubah('sBayangan', 'bayangan', (t) => t.checked); ubah('sPandang', 'pandang', (t) => +t.value);
ubah('sVolume', 'volume', (t) => +t.value); ubah('sPeka', 'peka', (t) => +t.value); ubah('sFps', 'fps', (t) => t.checked);
document.querySelectorAll('[data-tutup]').forEach((b) => b.addEventListener('click', () => tutupModal()));

// ---------------------------------------------------------------- masukan
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') { if (e.code !== 'Escape') return; }
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
  if (S.mode !== 'main') return;
  if (e.repeat) return;
  if (S.modal) {
    if (S.modal === 'dialog') { if (['KeyE', 'Space', 'Enter'].includes(e.code)) lanjutDialog(); return; }
    if (e.code === 'Escape' || (e.code === 'KeyB' && S.modal === 'buku') || (e.code === 'KeyP' && S.modal === 'jeda')) { if (S.modal !== 'kuis') tutupModal(); }
    else if (S.modal === 'kartu' && ['KeyE', 'Enter'].includes(e.code)) tutupModal();
    return;
  }
  T[e.code] = true;
  if (e.code === 'KeyE') interaksi();
  else if (e.code === 'KeyB') bukaBuku();
  else if (e.code === 'KeyV') P.orangPertama = !P.orangPertama;
  else if (e.code === 'Escape' || e.code === 'KeyP') bukaJeda();
});
window.addEventListener('keyup', (e) => { T[e.code] = false; });
window.addEventListener('blur', () => { for (const k in T) T[k] = false; });
let seret = false, pernahTerkunci = false;
kanvas.addEventListener('mousedown', () => { if (S.mode === 'main' && !S.modal) { seret = true; kunciTetikus(); } });
window.addEventListener('mouseup', () => { seret = false; });
window.addEventListener('mousemove', (e) => {
  if (S.mode !== 'main' || S.modal) return;
  if (document.pointerLockElement === kanvas || seret) {
    const k = 0.0023 * simpan.setelan.peka;
    P.yaw -= e.movementX * k;
    P.pitch = jepit(P.pitch - e.movementY * k, -1.25, 0.9);
  }
});
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === kanvas) pernahTerkunci = true;
  else if (pernahTerkunci && S.mode === 'main' && !S.modal) bukaJeda();   // Esc melepas kunci tetikus
});

// ---------------------------------------------------------------- putaran utama
function perbarui(dt) {
  S.t += dt; S.bingkai++;
  if (S.mode !== 'main' || !S.dunia) return;
  if (S.dunia.siklus) S.jam = (S.jam + dt * 24 / 720 * (T.KeyT && !S.modal ? 60 : 1)) % 24;
  gerakPemain(dt);
  perbaruiNPC(dt);
  perbaruiBenda(dt);
  perbaruiKamera(dt);
  terapkanSuasana();
  cariInteraksi();
  if (S.mode !== 'main') return;
  perbaruiHUD(dt);
  suara.perbarui(dt, S.dunia.langit ? 12 : S.jam);
}
function gambar() { if (S.dunia) renderer.render(scene, kamera); }
let lalu = performance.now(), akumFps = 0, nFps = 0;
function bingkai(kini) {
  requestAnimationFrame(bingkai);
  const mentah = (kini - lalu) / 1000; lalu = kini;
  akumFps += mentah; nFps++;
  if (akumFps > 0.5) { S.fps = nFps / akumFps; akumFps = 0; nFps = 0; }
  perbarui(Math.min(0.05, mentah));
  if (S.mode === 'main') gambar();
}

$('tMulai').addEventListener('click', () => { suara.mulai(); masuk('hub'); });
window.addEventListener('error', (e) => { const g = $('tGalat'); g.hidden = false; g.textContent = 'Galat: ' + e.message; });
terapkanSetelan();
requestAnimationFrame(bingkai);

// Alat bantu uji (dipakai untuk memeriksa game tanpa animasi waktu nyata).
window.__jw = {
  S, P, T, renderer, scene, kamera,
  get simpan() { return simpan; },
  masuk,
  langkah(n = 1, dt = 1 / 30) { for (let i = 0; i < n; i++) perbarui(dt); gambar(); },
  pindah(x, z, y) { P.x = x; P.z = z; P.y = y ?? lantai(x, z, 3); P.vy = 0; P.aman = [P.x, P.y, P.z]; P.amanLama = [P.x, P.y, P.z]; },
  interaksi, lanjutDialog, tutupModal, bukaBuku, bukaKuis, jawab, bukaJeda, terhalang, lantai,
  info() {
    const d = S.dunia;
    return { mode: S.mode, dunia: S.id, modal: S.modal, jam: +S.jam.toFixed(2), pos: [+P.x.toFixed(2), +P.y.toFixed(2), +P.z.toFixed(2)],
      target: S.target ? S.target.jenis + ':' + (S.target.o.id || S.target.teks) : null,
      misi: S.misi ? { ...S.misi } : null, segitiga: d?.segitiga, kolider: d?.kolider.length, npc: d?.npc.length,
      artefak: d?.artefak.map(a => a.id + (a.diambil ? '✓' : '')), panggilan: renderer.info.render.calls, keadaan: d?.keadaan?.() };
  },
};
