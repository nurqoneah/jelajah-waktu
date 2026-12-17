// Aula Waktu: pelataran batu melayang dengan tiga gerbang zaman.
import { DUNIA, URUTAN, HUB } from '../data.js';
import { label } from '../bangun.js';

export function hub(K) {
  const { B, THREE, grup, d } = K;
  const R = 22;
  return [
    ['Menyusun lantai aula', () => {
      d.nama = HUB.nama; d.radius = R - 0.9; d.siklus = false; d.jamAwal = 21;
      d.langit = { atas: 0x0a0a24, cakrawala: 0x2b1f4d, bintang: 1, matahari: 0xb8a8ff, kuatMatahari: 1.7, kuatHemi: 1.7 };
      d.kabut = [30, 160];
      d.mulai = { x: 0, z: 13, arah: 0 };
      d.petaLatar = '#15122a';
      d.tinggi = (x, z) => (x * x + z * z < R * R ? 0 : -60);
      d.suara = { dengung: 1, angin: 0.5 };
      B.sil(0, -1.2, 0, R, 1.2, 0x3b3556, { seg: 40 });
      B.sil(0, 0, 0, R - 1, 0.02, 0x4a4468, { seg: 40, jit: 0 });
      B.sil(0, 0.02, 0, 15, 0.02, 0x55507a, { seg: 40, jit: 0 });
      B.sil(0, 0.04, 0, 8, 0.02, 0x6a6294, { seg: 40, jit: 0 });
      B.sil(0, 0.06, 0, 3.2, 0.02, 0xc9a44a, { seg: 24, jit: 0 });
      // jalur ke tiap gerbang
      B.sil(0, -9.2, 0, R * 0.92, 8, 0x2a2540, { seg: 12, atas: 0.25, balik: true });
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        B.kotak(Math.cos(a) * 11.5, 0.05, Math.sin(a) * 11.5, 0.5, 0.02, 0.5, 0xc9a44a, { rot: -a, jit: 0 });
      }
      K.peta((c, s) => {
        c.fillStyle = '#3b3556'; c.beginPath(); c.arc(0, 0, R * s, 0, 7); c.fill();
        c.strokeStyle = '#c9a44a'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 8 * s, 0, 7); c.stroke();
      });
    }],
    ['Mendirikan tiang', () => {
      const n = 12, r = 20.2;
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) / n * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r;
        B.sil(x, 0, z, 0.8, 0.5, 0x6a6294, { seg: 8 });
        B.sil(x, 0.5, z, 0.48, 7, 0x8a82b4, { seg: 8, atas: 0.85 });
        B.sil(x, 7.5, z, 0.75, 0.4, 0xc9a44a, { seg: 8 });
        B.lingkar(x, z, 0.8);
        const am = (i + 1) / n * Math.PI * 2, rm = r * Math.cos(Math.PI / n);
        B.kotak(Math.cos(am) * rm, 7.9, Math.sin(am) * rm, 2 * r * Math.sin(Math.PI / n) + 0.4, 0.6, 0.9, 0x55507a, { rot: Math.PI / 2 - am });
      }
      // batu melayang di kejauhan
      const rr = B.r;
      for (let i = 0; i < 26; i++) {
        const a = rr() * Math.PI * 2, j = 34 + rr() * 60, s = 1 + rr() * 3.5;
        B.bola(Math.cos(a) * j, -8 + rr() * 28, Math.sin(a) * j, s, s * (0.6 + rr() * .6), s, i % 3 ? 0x3b3556 : 0x5a4f88, 0, { rot: rr() * 3, rx: rr() });
      }
    }],
    ['Membuka gerbang waktu', () => {
      const gaya = {
        trowulan: { batu: 0xa5482e, hias: 0x8a3a24, cahaya: 0xffa24a },
        batavia: { batu: 0xe6e0d2, hias: 0xb5452e, cahaya: 0x5ab8ff },
        jakarta: { batu: 0xf2efe8, hias: 0xc8242c, cahaya: 0xff5a5a },
      };
      URUTAN.forEach((id, i) => {
        const th = (-90 + (i - 1) * 56) * Math.PI / 180, rg = 16.5;
        const px = Math.cos(th) * rg, pz = Math.sin(th) * rg, rot = Math.PI / 2 - th;
        const tx = -Math.sin(th), tz = Math.cos(th), g = gaya[id];
        for (const s of [-1, 1]) {
          const x = px + tx * 2.1 * s, z = pz + tz * 2.1 * s;
          B.kotak(x, 0, z, 1.3, 0.5, 1.5, g.hias, { rot });
          B.kotak(x, 0.5, z, 1, 4.7, 1.2, g.batu, { rot });
          B.lingkar(x, z, 0.75);
        }
        B.kotak(px, 5.2, pz, 6, 0.7, 1.4, g.hias, { rot });
        if (id === 'trowulan') {
          for (let k = 0; k < 4; k++) B.kotak(px, 5.9 + k * 0.6, pz, 4.6 - k * 1.1, 0.6, 1.2 - k * 0.15, k % 2 ? g.hias : g.batu, { rot });
        } else if (id === 'batavia') {
          B.atap(px, 5.9, pz, 6, 1.6, 1.4, g.batu, { rot, rasio: 0 });
          B.kotak(px, 5.9, pz, 0.5, 2.1, 0.5, g.hias, { rot });
        } else {
          B.kotak(px, 5.9, pz, 5, 0.45, 1.1, 0xc8242c, { rot, jit: 0 });
          B.kotak(px, 6.35, pz, 5, 0.45, 1.1, 0xf5f5f0, { rot, jit: 0 });
        }
        // bidang portal
        const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.7),
          new THREE.MeshBasicMaterial({ color: g.cahaya, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, fog: false }));
        m.position.set(px, 2.85, pz); m.rotation.y = rot; grup.add(m);
        const m2 = m.clone(); m2.material = m.material.clone(); m2.material.opacity = 0.25; m2.scale.set(0.7, 0.8, 1);
        m2.position.set(px - Math.cos(th) * 0.15, 2.85, pz - Math.sin(th) * 0.15); grup.add(m2);
        d.dinamis.push((dt, t) => { m.material.opacity = 0.5 + Math.sin(t * 2 + i) * 0.14; m2.scale.y = 0.8 + Math.sin(t * 1.3 + i * 2) * 0.08; });
        const D = DUNIA[id];
        const lb = label(`${D.nama}\n${D.zaman} · ${D.abad}`, { lebar: 5.4, warna: D.warna });
        lb.position.set(px - Math.cos(th) * 0.8, id === 'trowulan' ? 9.4 : 8.6, pz - Math.sin(th) * 0.8); grup.add(lb);
        d.gerbang.push({ x: px, z: pz, r: 1.5, tujuan: id, otomatis: true });
        K.peta((c, s) => { c.fillStyle = D.warna; c.beginPath(); c.arc(px * s, pz * s, 5, 0, 7); c.fill(); });
      });
    }],
    ['Menyalakan bintang', () => {
      // alas buku di tengah
      B.sil(0, 0.08, 0, 1.1, 0.25, 0x55507a, { seg: 8 });
      B.tiang(0, 0.33, 0, 0.45, 0.85, 0x8a82b4, { seg: 8 });
      B.kotak(0, 1.2, 0, 1.0, 0.1, 0.7, 0x6b3a22, { rx: 0.3 });
      B.kotak(-0.24, 1.28, 0.01, 0.46, 0.06, 0.62, 0xf1e6c8, { rx: 0.3, rz: 0.08 });
      B.kotak(0.24, 1.28, 0.01, 0.46, 0.06, 0.62, 0xf1e6c8, { rx: 0.3, rz: -0.08 });
      d.interaksi.push({ x: 0, z: 0, y: 0, r: 2.6, teks: 'Buka Buku Catatan Sejarah', aksi: 'buku' });
      // cincin waktu berputar di atas
      const cincin = new THREE.Group();
      const mat = new THREE.MeshLambertMaterial({ color: 0xc9a44a, emissive: 0x5a4010 });
      [3.2, 2.5, 1.8].forEach((r, i) => {
        const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 6, 40), mat);
        t.rotation.x = i * 1.1; cincin.add(t);
        d.dinamis.push((dt) => { t.rotation.x += dt * (0.2 + i * 0.15); t.rotation.y += dt * (0.3 - i * 0.1); });
      });
      const inti = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), new THREE.MeshBasicMaterial({ color: 0xffe9b0 }));
      cincin.add(inti);
      cincin.position.set(0, 10.5, 0); grup.add(cincin);
      const lampu = new THREE.PointLight(0xffd58a, 60, 40, 1.6); lampu.position.set(0, 4.5, 0); grup.add(lampu);

      K.npc('penjaga', 3.2, 8.5, -0.3,
        { kulit: 0xc9976b, baju: 0x5a4fa8, bawah: 0x43398a, rok: true, selendang: 0xc9a44a, topi: 'ikat', topiWarna: 0xc9a44a, rambut: 0xd8d8e0 }, null, HUB.penjaga);
    }],
  ];
}
