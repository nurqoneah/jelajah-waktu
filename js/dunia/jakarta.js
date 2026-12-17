// Jakarta, pagi 17 Agustus 1945, sekitar Jalan Pegangsaan Timur 56.
// Rumah, jalan, dan lingkungan adalah rekonstruksi artistik, bukan denah akurat.
import { pohon, palem, semak, buatOrang, label } from '../bangun.js';

const PUTIH = 0xeee8d8, PUTIH2 = 0xd9d2bf, GENTING = 0xa8492c, GENTING2 = 0x8f3d26, KAYU = 0x6b4a2e, KAYU2 = 0x4a3524;
const ASPAL = 0x5a5650, TROTOAR = 0xb5ad98, RUMPUT = 0x7da55a, HIJAU = 0x3f6a4a;

export function jakarta(K) {
  const { B, d, grup, THREE } = K;
  const r = B.r;

  const pagar = (x1, z1, x2, z2, h = 0.95, warna = PUTIH2) => {
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, w = Math.abs(x2 - x1) || 0.3, dd = Math.abs(z2 - z1) || 0.3;
    B.balok(cx, 0, cz, w, h, dd, warna);
    const n = Math.max(1, Math.round(Math.max(w, dd) / 4));
    for (let i = 0; i <= n; i++) { const t = i / n - 0.5; B.kotak(cx + (w > dd ? t * w : 0), 0, cz + (w > dd ? 0 : t * dd), 0.45, h + 0.3, 0.45, warna); }
  };
  // Rumah tinggal satu lantai bergaya Hindia; `hadap` +1 = menghadap selatan (+z), -1 = utara.
  const rumah = (x, z, w, dd, hadap, warna = PUTIH, atap = GENTING) => {
    B.balok(x, 0, z, w + 0.6, 0.5, dd + 0.6, 0x9a9486);
    B.balok(x, 0.5, z, w, 3.6, dd, warna, { peta: '#d8d0bc' });
    B.atap(x, 4.1, z, w + 2, 2.8, dd + 2, atap, { rasio: 0.5 });
    const fz = z + hadap * (dd / 2);
    B.balok(x, 0, fz + hadap * 1.4, w * 0.5, 0.5, 2.8, 0x9a9486);
    for (const s of [-1, 1]) B.tiang(x + s * (w * 0.25 - 0.3), 0.5, fz + hadap * 2.5, 0.16, 2.7, PUTIH2, { seg: 6 });
    B.atap(x, 3.2, fz + hadap * 1.5, w * 0.5 + 0.8, 0.9, 3.4, atap, { rasio: 0.9 });
    B.balok(x, 0, fz + hadap * 3.05, 2, 0.25, 0.5, 0x9a9486);
    B.kotak(x, 0.5, fz + hadap * 0.05, 1.2, 2.3, 0.12, HIJAU);
    B.jendela(x - w / 2, fz + hadap * 0.05, x - w * 0.25, fz + hadap * 0.05, 1.5, 1, 1.3, 1.5, HIJAU);
    B.jendela(x + w * 0.25, fz + hadap * 0.05, x + w / 2, fz + hadap * 0.05, 1.5, 1, 1.3, 1.5, HIJAU);
    for (const s of [-1, 1]) B.jendela(x + s * (w / 2 + 0.03), z - dd / 2, x + s * (w / 2 + 0.03), z + dd / 2, 1.5, 2, 1.2, 1.5, HIJAU);
  };
  const sepeda = (x, z, rot = 0) => {
    const c = Math.cos(rot), s = Math.sin(rot);
    for (const t of [-0.55, 0.55]) B.sil(x + c * t, 0.36, z - s * t, 0.36, 0.05, 0x1a1a1a, { seg: 10, pusat: true, rx: Math.PI / 2, rot });
    B.kotak(x, 0.62, z, 1.1, 0.06, 0.06, 0x2a2a2a, { rot, pusat: true }); B.kotak(x - c * 0.25, 0.78, z + s * 0.25, 0.06, 0.4, 0.06, 0x2a2a2a, { pusat: true });
    B.kotak(x - c * 0.25, 1.0, z + s * 0.25, 0.3, 0.07, 0.16, 0x4a3524, { rot, pusat: true }); B.kotak(x + c * 0.5, 0.9, z - s * 0.5, 0.06, 0.6, 0.06, 0x2a2a2a, { pusat: true });
    B.kotak(x + c * 0.5, 1.18, z - s * 0.5, 0.06, 0.06, 0.6, 0x2a2a2a, { rot, pusat: true });
  };
  const lampu = (x, z) => { B.tiang(x, 0, z, 0.09, 4.2, 0x2f3a34, { seg: 6 }); B.kotak(x, 4.2, z, 0.9, 0.08, 0.08, 0x2f3a34); B.kotak(x + 0.4, 3.95, z, 0.3, 0.3, 0.3, 0xf2e6b0, { jit: 0 }); };

  return [
    ['Membentang jalan kota', () => {
      d.batas = { x1: -80, z1: -58, x2: 80, z2: 62 };
      d.mulai = { x: -62, z: 22, arah: -Math.PI / 2 };
      d.jamAwal = 9.6; d.siklus = false; d.kabut = [50, 280]; d.petaLatar = '#86a860';
      d.suara = { angin: 0.6, burung: 1, ramai: 1 };
      K.tanah(-240, -240, 240, 240, [], RUMPUT);
      B.jalan(-240, 18, 240, 26, ASPAL, 0.04, '#6a665e');
      B.jalan(50, -240, 57, 240, ASPAL, 0.04, '#6a665e');
      for (const z of [16, 26]) { B.jalan(-240, z, 50, z + 2, TROTOAR, 0.1, '#c9c2ac'); B.jalan(57, z, 240, z + 2, TROTOAR, 0.1, '#c9c2ac'); }
      for (const x of [48, 57]) { B.jalan(x, -240, x + 2, 16, TROTOAR, 0.1, '#c9c2ac'); B.jalan(x, 28, x + 2, 240, TROTOAR, 0.1, '#c9c2ac'); }
      for (let x = -78; x < 80; x += 6) if (x < 48 || x > 58) B.kotak(x, 0.04, 22, 2.4, 0.012, 0.16, 0xd8d2c0, { jit: 0 });
      K.zona('Jalan Pegangsaan Timur', -80, 15, 80, 29);
    }],
    ['Membangun rumah nomor 56', () => {
      // Badan rumah
      B.balok(0, 0, -21, 23, 0.6, 15, 0x9a9486);
      B.balok(0, 0.6, -21, 22, 4.2, 14, PUTIH, { peta: '#f2ecdc' });
      B.atap(0, 4.8, -21, 25, 3.6, 17, GENTING, { rasio: 0.45 });
      // Serambi depan
      B.balok(0, 0, -11.5, 13, 0.6, 5, 0x9a9486, { peta: '#d8d0bc' });
      B.balok(0, 0, -8.7, 5, 0.4, 0.6, 0x9a9486); B.balok(0, 0, -8.2, 5, 0.2, 0.5, 0x9a9486);
      for (const x of [-6, -2.6, 2.6, 6]) { B.tiang(x, 0.6, -9.4, 0.2, 3.2, PUTIH2, { seg: 8 }); B.kotak(x, 0.6, -9.4, 0.55, 0.3, 0.55, PUTIH2); }
      B.kotak(0, 3.8, -11.4, 13.6, 0.35, 5.2, PUTIH2);
      B.atap(0, 4.15, -11.4, 14.4, 1.1, 5.8, GENTING2, { rasio: 0.85 });
      for (const s of [-1, 1]) B.balok(s * 4.4, 0.6, -9.2, 3, 0.7, 0.15, PUTIH2);
      B.kotak(0, 0.6, -13.94, 1.6, 2.7, 0.14, KAYU2);
      for (const x of [-4.2, 4.2]) B.kotak(x, 1.4, -13.94, 1.5, 1.9, 0.14, HIJAU);
      for (const x of [-9, 9]) B.kotak(x, 1.6, -13.97, 1.5, 1.8, 0.14, HIJAU);
      for (const s of [-1, 1]) B.jendela(s * 11.04, -27, s * 11.04, -15, 1.6, 3, 1.4, 1.8, HIJAU);
      // Pengeras suara di serambi
      B.sil(0, 0.6, -10, 0.2, 0.05, 0x2a2a2a, { seg: 8 }); B.sil(0, 0.6, -10, 0.025, 1.4, 0x2a2a2a, { seg: 5 }); B.kotak(0, 2.0, -9.96, 0.14, 0.2, 0.1, 0x8a8a8a);
      // Tiang bambu
      for (let i = 0; i < 6; i++) { B.sil(6, i * 1.3, -3, 0.06, 1.3, i % 2 ? 0xc9b45a : 0xbfa94e, { seg: 6 }); B.sil(6, i * 1.3 + 1.27, -3, 0.07, 0.04, 0x8a7a3a, { seg: 6 }); }
      B.lingkar(6, -3, 0.12);
      // Pagar halaman
      pagar(-25, 14.6, -2.6, 14.6); pagar(2.6, 14.6, 25, 14.6); pagar(-25, -40, -25, 14.6); pagar(25, -40, 25, 14.6); pagar(-25, -40, 25, -40);
      B.jalan(-2.2, -8, 2.2, 16, 0xc9bf9e, 0.05, '#d8d0b0');
      const papan = label('56\nPegangsaan Timur', { lebar: 2.6 }); papan.position.set(4.6, 2.3, 14.8); grup.add(papan);
      K.zona('Halaman Rumah No. 56', -25, -40, 25, 14.6);
      K.artefak('naskah', -5.2, -12.4, 0.6);
      // Kerumunan di halaman, menghadap serambi (utara)
      const kulit = [0xb98258, 0xa9744a, 0xc99a6a, 0x9a6a44];
      const pria = () => ({ kulit: kulit[(r() * 4) | 0], baju: [0xeeeae0, 0xe2ddd0, 0xc9c2a8, 0x8a8a76, 0xd8d2c2][(r() * 5) | 0], bawah: [0x3a3a3a, 0x6a6250, 0x4a4a52, 0xc9c2a8][(r() * 4) | 0], topi: r() > 0.4 ? 'peci' : null });
      const wanita = () => ({ kulit: kulit[(r() * 4) | 0], baju: [0xe8d8c8, 0xc98a8a, 0x8aa0b8, 0xd8c88a][(r() * 4) | 0], bawah: [0x5a3a2a, 0x4a3a4a, 0x3a3a2a][(r() * 3) | 0], rok: true, topi: r() > 0.5 ? 'kerudung' : 'sanggul' });
      for (let baris = 0; baris < 4; baris++) for (let i = 0; i < 9; i++) {
        const x = -10 + i * 2.5 + (r() - 0.5) * 1.2, z = -2.5 + baris * 2.3 + (r() - 0.5) * 0.9;
        if (Math.abs(x) < 1.6 && baris > 1) continue;
        if (Math.hypot(x - 6, z + 3) < 1.6) continue;
        B.orang(x, z, Math.PI + (r() - 0.5) * 0.3, r() > 0.3 ? pria() : wanita());
        B.lingkar(x, z, 0.3, 0, 1.8);
      }
    }],
    ['Menata rumah tetangga', () => {
      rumah(-52, -8, 16, 11, 1); pagar(-66, 14.6, -55, 14.6); pagar(-49, 14.6, -32, 14.6); pagar(-66, -30, -66, 14.6); pagar(-32, -30, -32, 14.6); pagar(-66, -30, -32, -30);
      rumah(37, -8, 13, 11, 1, 0xe6dcc0, GENTING2); pagar(28, 14.6, 34, 14.6); pagar(40, 14.6, 47, 14.6); pagar(47, -30, 47, 14.6); pagar(28, -30, 47, -30);
      rumah(-62, 46, 14, 11, -1, 0xe6dcc0); rumah(-10, 47, 15, 11, -1, PUTIH, GENTING2); rumah(32, 47, 13, 11, -1, 0xdcd6c0);
      pagar(-74, 29.4, -65, 29.4); pagar(-59, 29.4, -50, 29.4); pagar(-20, 29.4, -13, 29.4); pagar(-7, 29.4, 0, 29.4);
      rumah(70, -20, 13, 11, 1, PUTIH, GENTING); rumah(70, -46, 13, 11, 1, 0xe6dcc0, GENTING2);
      K.artefak('radio', -58, -15.6);
      K.artefak('kalender', -68, 53.6);
      K.artefak('kamera', 33, 54.4);
      // Warung Bu Sumirah
      B.balok(-36, 0, 33, 6, 2.6, 4, 0xa8875a, { peta: '#a8875a' }); B.atap(-36, 2.6, 32.4, 7.6, 1.4, 6.6, 0x7a6a4a, { rasio: 0.8 });
      B.balok(-36, 0, 30.4, 5, 0.9, 0.8, KAYU); for (const s of [-1, 1]) B.sil(-36 + s * 3.2, 0, 29.6, 0.08, 2.6, KAYU2, { seg: 5 });
      for (let i = 0; i < 5; i++) B.sil(-37.8 + i * 0.9, 0.9, 30.4, 0.16, 0.34, [0xd8d0c0, 0x8aa0a0, 0xc9a45a][i % 3], { seg: 7 });
      B.balok(-39.2, 0, 29.2, 1.8, 0.45, 0.5, KAYU2);
      K.zona('Warung', -41, 28, -31, 36);
      // Bengkel sepeda Pak Karta
      B.balok(14, 0, 33.5, 7, 2.8, 4.4, 0x9a9070, { peta: '#9a9070' }); B.atap(14, 2.8, 32.6, 8.4, 1.2, 7, 0x6a6a6a, { rasio: 0.9 });
      for (const s of [-1, 1]) B.sil(14 + s * 3.8, 0, 29.4, 0.08, 2.8, KAYU2, { seg: 5 });
      sepeda(11.5, 29.8, 0.3); sepeda(13.4, 30.2, -0.2); sepeda(16.6, 29.9, 0.15); sepeda(3.4, 15.4, 0.1); sepeda(-44, 15.3, 0);
      B.balok(17.6, 0, 30.6, 1.2, 0.8, 0.7, KAYU);
      K.zona('Bengkel Sepeda', 9, 28, 19, 36);
      // Mobil tua di tepi jalan
      const mx = -18, mz = 17.4;
      B.balok(mx, 0.35, mz, 4.4, 0.8, 1.7, 0x2f3a4a); B.kotak(mx - 0.3, 1.15, mz, 2.2, 0.75, 1.55, 0x2a3442); B.kotak(mx - 0.3, 1.3, mz, 2.24, 0.4, 1.4, 0x9ab0b8, { jit: 0 });
      for (const sx of [-1.4, 1.4]) for (const sz of [-0.85, 0.85]) B.sil(mx + sx, 0.36, mz + sz, 0.36, 0.22, 0x1a1a1a, { seg: 10, pusat: true, rx: Math.PI / 2 });
      B.kotak(mx + 2.25, 0.75, mz, 0.1, 0.3, 1.2, 0xb8b8b0);
    }],
    ['Menanam pohon peneduh', () => {
      for (let x = -74; x <= 74; x += 13) {
        if (Math.abs(x) > 6 && (x < 44 || x > 60)) pohon(B, x, 15.4, 1.5 + r() * 0.3, 0x3f7a36);
        if (x < 44 || x > 60) pohon(B, x + 6, 28.8, 1.45 + r() * 0.3, 0x47863c);
      }
      for (const [x, z] of [[-19, -24], [-20, 6], [20, 4], [19, -30], [-58, -26], [-40, 6], [42, -26], [-74, 40], [-48, 56], [-24, 56], [4, 56], [44, 56], [22, 44], [66, -34], [76, -8]]) pohon(B, x, z, 1.1 + r() * 0.5, 0x4f8a3c);
      for (const [x, z] of [[-22, -36], [10, -36], [-62, 6], [30, 6], [-76, 58], [-2, 34], [64, 6], [76, -58]]) palem(B, x, z, 0.9 + r() * 0.3);
      // rumpun bambu di sudut halaman
      for (let i = 0; i < 16; i++) { const bx = 20.6 + r() * 3, bz = -38.4 + r() * 3; B.sil(bx, 0, bz, 0.07, 5 + r() * 3, 0x8aa84a, { seg: 5, rz: (r() - 0.5) * 0.12 }); B.bola(bx, 6 + r() * 2, bz, 0.9, 0.7, 0.9, 0x6f9a3e); }
      B.lingkar(22, -37, 1.6, 0, 6);
      K.artefak('bambu', 19.4, -35);
      K.artefak('bendera', -20.6, -27);
      // meja di halaman belakang
      B.balok(8, 0, -33.6, 1.8, 0.8, 1, KAYU); B.kotak(8, 0.8, -33.6, 0.5, 0.22, 0.4, 0x2a2a2a); B.balok(8, 0, -32.4, 0.5, 0.45, 0.5, KAYU2);
      K.artefak('mesintik', 10, -34.4);
      // taman timur
      B.jalan(60, 30, 79, 58, 0x8ab060, 0.03, '#94ba66');
      B.balok(68, 0, 41, 2.2, 0.45, 0.6, KAYU); B.balok(68, 0.45, 41.4, 2.2, 0.5, 0.12, KAYU);
      B.tiang(70, 0, 50, 1.6, 0.4, 0xb5ad98, { seg: 10 }); for (let i = 0; i < 8; i++) semak(B, 70 + Math.cos(i) * 0.9, 50 + Math.sin(i) * 0.9, 0.7, i % 2 ? 0xc85a6a : 0x5b9440);
      pohon(B, 64, 36, 1.6); pohon(B, 76, 44, 1.5); pohon(B, 62, 54, 1.4); pohon(B, 76, 56, 1.3);
      K.artefak('koran', 77.6, 53.4);
      K.zona('Taman', 59, 29, 80, 60);
      for (let i = 0; i < 40; i++) semak(B, -78 + r() * 156, r() > 0.5 ? -56 + r() * 14 : 34 + r() * 26, 0.6 + r() * 0.6);
      for (const x of [-70, -44, -8, 22, 44, 66]) { lampu(x, 16.6); lampu(x + 12, 27.4); }
      // pepohonan dan atap di kejauhan
      for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2, j = 95 + r() * 60; pohon(B, Math.cos(a) * j, Math.sin(a) * j, 1.3 + r() * 1.2, i % 2 ? 0x447a36 : 0x52903e, false); }
      for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, x = -150 + i * 22, z = s * (84 + r() * 10); B.kotak(x, 0, z, 12, 3.8, 9, PUTIH2); B.atap(x, 3.8, z, 14, 2.6, 11, i % 3 ? GENTING : GENTING2, { rasio: 0.5 }); }
    }],
    ['Mengumpulkan warga', () => {
      const pria = (baju, bawah, topi) => ({ kulit: 0xb98258, baju, bawah, topi });
      K.npc('darto', 3.4, 17.2, 0, pria(0xeeeae0, 0x6a6250, null));
      K.npc('sumirah', -35.4, 29, Math.PI, { kulit: 0xb98258, baju: 0x8a6a8a, bawah: 0x4a3a2a, rok: true, selendang: 0xd8c8a0, topi: 'sanggul' });
      K.npc('karta', 15, 29.2, Math.PI, { kulit: 0xa9744a, baju: 0x8a8a76, bawah: 0x3a3a3a, topi: 'peci' });
      K.npc('reso', 68, 39.6, Math.PI, { kulit: 0xa9744a, baju: 0xd8d2c2, bawah: 0x5a4a3a, rok: true, topi: 'peci', rambut: 0xc8c8c8 });
      K.npc('siti', -58, 16.9, 1.6, { kulit: 0xc99a6a, baju: 0xeeeae0, bawah: 0x2a3a5a, rok: true, topi: 'sanggul' });
      K.warga(-30, 16.9, pria(0xe2ddd0, 0x3a3a3a, 'peci'), [[-46, 17], [-4, 17], [0, 12], [-4, 17]]);
      K.warga(30, 27, { kulit: 0xb98258, baju: 0xc98a8a, bawah: 0x5a3a2a, rok: true, topi: 'kerudung' }, [[46, 27], [2, 27], [2, 17], [2, 27]]);
      K.warga(53.5, 0, pria(0xc9c2a8, 0x4a4a52, null), [[53.5, -50], [53.5, 50]]);
      K.warga(-70, 20, pria(0x8a8a76, 0x6a6250, 'peci'), [[-58, 20.5], [40, 20.5]]);

      // Bendera dan dua sosok di serambi baru tampak saat upacara (setelah misi).
      const bendera = new THREE.Group();
      const kain = (w, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.62, 8, 1), new THREE.MeshLambertMaterial({ color: w, side: THREE.DoubleSide })); m.position.set(1.02, y, 0); m.castShadow = true; bendera.add(m); return m; };
      const lembar = [kain(0xd0222c, 0.31), kain(0xf7f4ec, -0.31)];
      bendera.position.set(6, 1.2, -3); bendera.visible = false; grup.add(bendera);
      const sosok = [buatOrang({ kulit: 0xb98258, baju: 0xf2efe6, bawah: 0xf2efe6, topi: 'peci' }), buatOrang({ kulit: 0xb98258, baju: 0xe8e4d8, bawah: 0xe8e4d8, topi: null })];
      sosok[0].position.set(0, 0.6, -10.7); sosok[1].position.set(-1.3, 0.6, -11.1);
      sosok.forEach(s => { s.visible = false; grup.add(s); });
      let naik = -1;
      d.dinamis.push((dt, t) => {
        if (naik >= 0 && naik < 1) naik = Math.min(1, naik + dt / 9);
        if (naik >= 0) bendera.position.y = 1.2 + naik * 5.9;
        for (const m of lembar) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 3.2 - t * 5) * 0.09 * (p.getX(i) + 0.95)); p.needsUpdate = true; }
      });
      d.saatMisiSelesai = (langsung) => { bendera.visible = true; sosok.forEach(s => { s.visible = true; }); naik = langsung ? 1 : 0; };
      d.keadaan = () => ({ bendera: bendera.visible, tinggiBendera: +bendera.position.y.toFixed(2) });
      K.gerbangPulang(-70, 22, Math.PI / 2);
    }],
  ];
}
