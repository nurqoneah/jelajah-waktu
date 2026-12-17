// Trowulan, ibu kota Majapahit (abad ke-14). Tata letak adalah rekonstruksi
// artistik yang terilhami peninggalan di Trowulan, bukan denah akurat.
import { pohon, palem, beringin, semak } from '../bangun.js';

const BATA = 0xa5482e, BATA2 = 0x93402a, BATA3 = 0xb5553a, GENTING = 0x9a4a30, KAYU = 0x6b4a2e, IJUK = 0x3d332b;
const RUMPUT = 0x7fa650, TANAH = 0xb89468;

export function trowulan(K) {
  const { B, d } = K;
  const r = B.r;
  const KOLAM = { x1: 28, z1: -48, x2: 78, z2: -8 };
  const TIRTA = { x1: -70, z1: -46, x2: -38, z2: -14 };

  // Pagar bata dengan pilar; sejajar sumbu.
  const tembok = (x1, z1, x2, z2, h = 2.2, tebal = 0.8) => {
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, w = Math.abs(x2 - x1) || tebal, dd = Math.abs(z2 - z1) || tebal;
    B.balok(cx, 0, cz, w, h, dd, BATA, { peta: '#8a4a34' });
    B.kotak(cx, h, cz, w + 0.25, 0.22, dd + 0.25, BATA2);
  };
  const rumah = (x, z, w, dd, sumbu = 'x') => {
    B.balok(x, 0, z, w + 1, 0.45, dd + 1, BATA2);
    B.balok(x, 0.45, z, w, 2.6, dd, 0xc98f64, { peta: '#a0553a' });
    B.atap(x, 3.05, z, w + 1.6, 2.1, dd + 1.6, GENTING, { sumbu, rasio: 0.55 });
    B.kotak(x, 5.1, z, sumbu === 'x' ? w * 0.6 : 0.3, 0.18, sumbu === 'x' ? 0.3 : dd * 0.6, BATA2);
    // pintu dan jendela kayu
    B.kotak(x, 0.45, z + dd / 2, 1.1, 1.9, 0.12, KAYU);
    B.jendela(x - w / 2, z + dd / 2, x + w / 2, z + dd / 2, 1.5, 2, 0.8, 0.8, 0x4a3524);
    B.kotak(x, 0, z + dd / 2 + 0.9, 1.6, 0.22, 0.8, BATA2);
  };
  const lapak = (x, z, warnaKain) => {
    for (const [ax, az] of [[-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1]]) B.sil(x + ax, 0, z + az, 0.09, 2.3, KAYU, { seg: 5 });
    B.atap(x, 2.3, z, 4, 0.9, 3, warnaKain, { rasio: 0.8 });
    B.balok(x, 0, z, 3, 0.75, 1.6, 0x8a6a44);
    for (let i = 0; i < 4; i++) {
      const bx = x - 1.1 + i * 0.72, jenis = (r() * 3) | 0;
      if (jenis === 0) B.bola(bx, 0.98, z, 0.24, 0.26, 0.24, [0xb86a3a, 0x9a5630, 0xc98a55][i % 3]);
      else if (jenis === 1) { B.sil(bx, 0.75, z, 0.27, 0.22, 0xc9a862, { seg: 7, atas: 1.15 }); B.bola(bx, 1.0, z, 0.2, 0.1, 0.2, [0xd8c84a, 0x7aa83a, 0xc8552e][i % 3]); }
      else B.kotak(bx, 0.75, z, 0.5, 0.14, 0.7, [0x7a2a2a, 0x2a4a7a, 0xd8b84a][i % 3]);
    }
  };
  const kendi = (x, z, s = 1) => { B.bola(x, 0.38 * s, z, 0.34 * s, 0.38 * s, 0.34 * s, 0xb86a3a); B.sil(x, 0.68 * s, z, 0.13 * s, 0.25 * s, 0xa85a2e, { seg: 6, atas: 1.2 }); };

  return [
    ['Meratakan tanah dan sawah', () => {
      d.batas = { x1: -88, z1: -84, x2: 88, z2: 90 };
      d.mulai = { x: 0, z: 79, arah: 0 };
      d.jamAwal = 8.2; d.siklus = true; d.kabut = [45, 250]; d.petaLatar = '#86a85a';
      d.suara = { angin: 1, burung: 1, jangkrik: 1, gamelan: 1 };
      K.tanah(-240, -240, 240, 240, [KOLAM, TIRTA], RUMPUT);
      K.air(KOLAM.x1, KOLAM.z1, KOLAM.x2, KOLAM.z2, -0.35, 0x3f8f96);
      K.air(TIRTA.x1, TIRTA.z1, TIRTA.x2, TIRTA.z2, -0.45, 0x4a9a8a);
      // jalan tanah
      B.jalan(-3.5, -46, 3.5, 88, TANAH, 0.03, '#c9a878');
      B.jalan(-72, 8, 72, 13, TANAH, 0.03, '#c9a878');
      B.jalan(-56, 20, -10, 54, 0xa98a62, 0.025, '#b89a70');
      B.jalan(-56, -12, -52, 8, TANAH, 0.03, '#c9a878');
      B.jalan(-14, -56, 14, -46, 0xa98a62, 0.03, '#b89a70');
      // petak sawah di pelataran selatan
      for (const [sx, sz] of [[-66, 76], [-48, 76], [50, 76], [68, 76]]) {
        B.kotak(sx, 0, sz, 16, 0.05, 20, 0x9cc45a, { jit: 0.04 });
        for (let i = 0; i < 7; i++) B.kotak(sx, 0.05, sz - 8.5 + i * 2.8, 15, 0.12, 0.5, 0x6fae3e, { jit: 0.1 });
        B.kotak(sx, 0, sz, 16.6, 0.16, 0.4, 0x8a7350); B.petaKotak(sx - 8, sz - 10, sx + 8, sz + 10, '#a8cc62');
      }
      // gunung di kejauhan
      for (const [gx, gz, gr, gh] of [[150, 210, 70, 60], [215, 150, 55, 44], [-190, 190, 80, 52], [-60, -235, 90, 40], [120, -230, 60, 34]])
        B.sil(gx, -2, gz, gr, gh, 0x5f7f86, { seg: 7, atas: 0.12, jit: 0.03 });
    }],
    ['Menyusun gapura bata merah', () => {
      // Candi bentar (gapura belah) di selatan, terilhami Wringin Lawang
      for (const s of [-1, 1]) {
        for (let i = 0; i < 9; i++) {
          const w = 7 - i * 0.72, dd = 6 - i * 0.5, h = i === 0 ? 2.2 : 1.5, y = i === 0 ? 0 : 2.2 + (i - 1) * 1.5;
          const x = s * (2.6 + w / 2);
          if (i < 2) B.balok(x, y, 62, w, h, dd, i % 2 ? BATA2 : BATA, { peta: '#8a3a24' });
          else B.kotak(x, y, 62, w, h, dd, i % 2 ? BATA2 : BATA);
          B.kotak(x, y + h - 0.16, 62, w + 0.3, 0.16, dd + 0.3, BATA3);
        }
        tembok(s * 9.6, 62, s * 88, 62);
        tembok(s * 88, 62, s * 88, -84);
      }
      tembok(-88, -84, 88, -84);
      B.kolider(-9.6, 59, -2.6, 65, 0, 14); B.kolider(2.6, 59, 9.6, 65, 0, 14);
      for (let i = 0; i < 4; i++) B.kotak(0, 0, 65.6 + i * 0.5, 5.2, 0.24 - i * 0.05, 0.5, BATA2);

      // Paduraksa (gapura beratap) di tengah, terilhami Bajang Ratu
      const pz = -6;
      for (const s of [-1, 1]) {
        B.balok(s * 3.3, 0, pz, 3.8, 5, 4.4, BATA, { peta: '#8a3a24' });
        B.balok(s * 6.4, 0, pz, 2.4, 3.2, 3, BATA2);
        B.kotak(s * 3.3, 5, pz, 4.1, 0.3, 4.7, BATA3);
        tembok(s * 7.6, pz, s * 24, pz, 2);
      }
      B.kotak(0, 4.2, pz, 2.8, 0.8, 4.4, BATA2); B.kolider(-1.4, pz - 2.2, 1.4, pz + 2.2, 4.2, 14);
      for (let i = 0; i < 8; i++) {
        const w = 10.4 - i * 1.15, h = 1.15;
        B.kotak(0, 5.3 + i * h, pz, w, h, Math.max(1.6, 4.6 - i * 0.42), i % 2 ? BATA2 : BATA);
        B.kotak(0, 5.3 + i * h + h - 0.14, pz, w + 0.3, 0.14, Math.max(1.8, 4.9 - i * 0.42), BATA3);
      }
      B.kotak(0, 14.5, pz, 1, 1, 1, BATA3);
      for (let i = 0; i < 3; i++) { B.balok(0, 0, pz + 2.5 + i * 0.45, 2.8, 0.42 - i * 0.14, 0.45, BATA2); B.balok(0, 0, pz - 2.5 - i * 0.45, 2.8, 0.42 - i * 0.14, 0.45, BATA2); }
      B.balok(0, 0, pz, 2.8, 0.42, 4.4, BATA2);
      K.zona('Gapura Bata Merah', -12, 56, 12, 70); K.zona('Gapura Beratap', -9, -11, 9, -1);
    }],
    ['Membangun candi', () => {
      const cz = -66;
      B.balok(0, 0, cz, 22, 1.5, 22, BATA, { peta: '#8a3a24' });
      B.kotak(0, 1.34, cz, 22.4, 0.16, 22.4, BATA3);
      B.balok(0, 1.5, cz, 14, 1.5, 14, BATA2);
      B.kotak(0, 2.84, cz, 14.4, 0.16, 14.4, BATA3);
      B.balok(0, 3, cz, 9, 6.5, 9, BATA);
      for (let k = 1; k <= 4; k++) {
        B.balok(0, 0, cz + 11 + (4.5 - k) * 0.5, 4, 0.3 * k, 0.5, BATA2);
        B.balok(0, 1.5, cz + 7 + (4.5 - k) * 0.5, 3.4, 0.3 * k, 0.5, BATA3);
      }
      for (const s of [-1, 1]) { B.balok(s * 2.3, 0, cz + 12, 0.6, 1.9, 2, BATA2); B.balok(s * 2, 1.5, cz + 8, 0.6, 1.9, 2, BATA); }
      B.kotak(0, 3, cz + 4.5, 2, 3.4, 0.3, 0x2a1a14); B.kotak(0, 6.4, cz + 4.55, 2.8, 0.5, 0.4, BATA3);
      for (const [sx, sz] of [[1, 0], [-1, 0], [0, -1]]) B.kotak(sx * 4.5, 4, cz + sz * 4.5, sx ? 0.3 : 1.8, 2.2, sx ? 1.8 : 0.3, BATA2);
      for (let i = 0; i < 7; i++) {
        const w = 9.6 - i * 1.25;
        B.kotak(0, 9.5 + i * 1.3, cz, w, 1.3, w, i % 2 ? BATA2 : BATA);
        B.kotak(0, 9.5 + i * 1.3 + 1.14, cz, w + 0.35, 0.16, w + 0.35, BATA3);
      }
      B.sil(0, 18.6, cz, 0.7, 1.6, BATA3, { seg: 6, atas: 0.2 });
      for (const [sx, sz] of [[-9.5, 9.5], [9.5, 9.5], [-9.5, -9.5], [9.5, -9.5]]) {
        B.kotak(sx, 1.5, cz + sz, 1.4, 1.6, 1.4, BATA2); B.kotak(sx, 3.1, cz + sz, 0.9, 0.9, 0.9, BATA3);
      }
      K.zona('Candi Agung', -14, -80, 14, -50);
      K.artefak('surya', 0, -72.2, 3);
    }],
    ['Mengisi kolam dan petirtaan', () => {
      // Kolam besar, terilhami Kolam Segaran
      const k = KOLAM;
      B.balok((k.x1 + k.x2) / 2, 0, k.z1 - 0.4, k.x2 - k.x1 + 1.6, 0.6, 0.8, BATA);
      B.balok((k.x1 + k.x2) / 2, 0, k.z2 + 0.4, k.x2 - k.x1 + 1.6, 0.6, 0.8, BATA);
      B.balok(k.x1 - 0.4, 0, (k.z1 + k.z2) / 2, 0.8, 0.6, k.z2 - k.z1, BATA2);
      B.balok(k.x2 + 0.4, 0, (k.z1 + k.z2) / 2, 0.8, 0.6, k.z2 - k.z1, BATA2);
      B.petaKotak(k.x1, k.z1, k.x2, k.z2, '#4f9aa6');
      for (let i = 0; i < 9; i++) { const lx = k.x1 + 4 + r() * 42, lz = k.z1 + 4 + r() * 32; B.sil(lx, -0.36, lz, 0.5 + r() * 0.4, 0.04, 0x4f9a4a, { seg: 7, jit: 0.1 }); if (i % 3 === 0) B.bola(lx, -0.2, lz, 0.18, 0.2, 0.18, 0xf0a0c0); }
      K.zona('Kolam Besar', k.x1 - 4, k.z1 - 4, k.x2 + 4, k.z2 + 4);

      // Petirtaan, terilhami Candi Tikus
      const t = TIRTA, tx = -54, tz = -30;
      B.petaKotak(t.x1, t.z1, t.x2, t.z2, '#58a898');
      B.balok(tx, 0, t.z1 - 0.4, 33.6, 0.6, 0.8, BATA);
      B.balok(t.x1 - 0.4, 0, tz, 0.8, 0.6, 32, BATA2);
      B.balok(t.x2 + 0.4, 0, tz, 0.8, 0.6, 32, BATA2);
      B.balok(-64, 0, t.z2 + 0.4, 12.8, 0.6, 0.8, BATA); B.balok(-44, 0, t.z2 + 0.4, 12.8, 0.6, 0.8, BATA);
      B.balok(tx, -2, -19, 3.6, 2.3, 10.4, BATA2, { peta: '#8a3a24' });       // titian, puncak 0.3
      B.balok(tx, -2, tz, 13, 2.6, 13, BATA, { peta: '#8a3a24' });            // pulau, puncak 0.6
      B.kotak(tx, 0.44, tz, 13.4, 0.16, 13.4, BATA3);
      B.balok(tx, 0.6, tz - 1.5, 6, 1.6, 6, BATA2);
      B.balok(tx, 2.2, tz - 1.5, 3.4, 2.6, 3.4, BATA);
      for (let i = 0; i < 4; i++) B.kotak(tx, 4.8 + i * 0.7, tz - 1.5, 3 - i * 0.7, 0.7, 3 - i * 0.7, i % 2 ? BATA : BATA3);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const mx = tx + sx * 4.6, mz = tz - 1.5 + sz * 4.4;
        B.balok(mx, 0.6, mz, 1.5, 1.3, 1.5, BATA2);
        for (let i = 0; i < 3; i++) B.kotak(mx, 1.9 + i * 0.55, mz, 1.2 - i * 0.35, 0.55, 1.2 - i * 0.35, i % 2 ? BATA3 : BATA);
      }
      // pancuran di dinding pulau
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { B.kotak(tx + s * 6.6, 0.05, tz - 4 + i * 2, 0.4, 0.2, 0.3, 0x8a8a82); B.kotak(tx + s * 6.75, -0.45, tz - 4 + i * 2, 0.06, 0.5, 0.1, 0xbfe6ea, { jit: 0 }); }
      K.zona('Petirtaan', t.x1 - 4, t.z1 - 4, t.x2 + 4, t.z2 + 6);
      K.artefak('jaladwara', -54, -36, 0.6);
    }],
    ['Mendirikan pendopo, rumah, dan pasar', () => {
      // Pendopo
      const px = -20, pz = -28;
      B.balok(px, 0, pz, 13, 0.25, 10, BATA2); B.balok(px, 0, pz, 12, 0.5, 9, BATA, { peta: '#9a6a44' });
      for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 3; iz++) {
        const x = px - 5 + ix * 3.33, z = pz - 3.6 + iz * 3.6;
        if (ix > 0 && ix < 3 && iz === 1) continue;
        B.tiang(x, 0.5, z, 0.2, 3.4, KAYU, { seg: 6 }); B.kotak(x, 0.5, z, 0.6, 0.3, 0.6, 0x8a8a82);
      }
      B.atap(px, 3.9, pz, 15, 1.5, 12, GENTING, { rasio: 0.5 });
      B.atap(px, 5.0, pz, 8, 2.6, 5.5, 0x8a3f28, { rasio: 0.45 });
      K.zona('Pendopo', px - 8, pz - 7, px + 8, pz + 7);
      K.artefak('nagara', -24.6, -31, 0.5);
      K.npc('arya', -16, -25.5, 0.6, { kulit: 0xa9744a, baju: 0xa9744a, bawah: 0xe8e0c8, rok: true, selendang: 0xe8e0c8, topi: 'sanggul' });

      // Permukiman di timur
      const R = [[22, 24], [40, 24], [58, 24], [22, 44], [40, 44], [58, 44]];
      R.forEach(([x, z], i) => rumah(x, z, 9, 6.5, i % 2 ? 'x' : 'z'));
      tembok(12, 17, 70, 17, 1.4, 0.5); tembok(70, 17, 70, 56, 1.4, 0.5); tembok(12, 56, 70, 56, 1.4, 0.5);
      tembok(12, 17, 12, 30, 1.4, 0.5); tembok(12, 38, 12, 56, 1.4, 0.5);
      B.jalan(12, 32, 66, 36, TANAH, 0.03, '#c9a878');
      // bengkel bata dan tungku
      B.balok(64, 0, 50, 3.4, 2.2, 3.4, BATA2); B.sil(64, 2.2, 50, 1.2, 1.6, BATA, { seg: 7, atas: 0.5 }); B.kotak(64, 0.2, 48.2, 1, 1, 0.2, 0x1a1210);
      for (let i = 0; i < 5; i++) B.balok(54 + i * 1.5, 0, 52.5, 1.2, 0.5 + (i % 3) * 0.3, 0.9, i % 2 ? BATA3 : BATA);
      for (let i = 0; i < 6; i++) B.kotak(52 + i * 0.6, 0, 49.5, 0.45, 0.06, 0.9, 0xb86a3a, { rot: 0.1 });
      K.artefak('bata', 66.8, 53.4);
      K.npc('wira', 50, 47.5, -1.2, { kulit: 0xa9744a, baju: 0xa9744a, bawah: 0x6a4a34, rok: true, topi: 'ikat', topiWarna: 0x8a3a24 });
      K.zona('Permukiman', 12, 16, 71, 57);

      // Pasar di barat
      const kain = [0xc9a45a, 0xa84a3a, 0x8aa05a, 0xd8c8a0, 0x7a5a8a];
      let n = 0;
      for (const z of [26, 36, 46]) for (const x of [-50, -42, -34, -26, -18]) {
        if (z === 36 && x === -34) continue;
        lapak(x, z, kain[n++ % kain.length]);
      }
      for (let i = 0; i < 8; i++) kendi(-34 + (i % 4) * 0.8 - 1.2, 35.6 + ((i / 4) | 0) * 0.9, 0.9);
      for (let i = 0; i < 5; i++) { B.bola(-54 + r() * 2, 0.3, 28 + i * 5 + r(), 0.5, 0.32, 0.4, 0xd8c8a0); }
      K.zona('Pasar', -57, 19, -9, 55);
      K.artefak('celengan', -54.6, 51.5);
      K.npc('sekar', -13.5, 31, 1.4, { kulit: 0xb98258, baju: 0x8a2a3a, bawah: 0x5a3a24, rok: true, lengan: 0xb98258, topi: 'sanggul' });
    }],
    ['Menanam pohon dan menyebar benda', () => {
      beringin(B, -28, 73); beringin(B, 26, 2, 0.85);
      K.artefak('kepeng', -31.6, 75.6);
      const titik = [[-12, 70], [14, 72], [36, 68], [-80, 50], [-76, 20], [-80, -2], [80, 4], [82, 30], [8, 20], [-8, 2], [-30, 2], [-30, 16], [50, 4], [70, 0],
        [20, -40], [-30, -44], [-22, -70], [24, -70], [50, -66], [-56, -66], [-80, -70], [80, -66], [84, -30], [-82, -30], [-8, 50], [8, 46], [-66, 4]];
      titik.forEach(([x, z], i) => (i % 4 === 3 ? palem(B, x, z, 0.9 + r() * 0.3) : pohon(B, x, z, 0.9 + r() * 0.6, i % 3 ? 0x4f8a3c : 0x5c9a40)));
      for (let i = 0; i < 70; i++) {
        const a = r() * Math.PI * 2, j = 100 + r() * 60;
        pohon(B, Math.cos(a) * j, Math.sin(a) * j * 1.02 + 2, 1.2 + r() * 1.2, i % 2 ? 0x447a36 : 0x52903e, false);
      }
      for (let i = 0; i < 40; i++) semak(B, -85 + r() * 170, -80 + r() * 140, 0.6 + r() * 0.8);
      // cungkup kecil di timur kolam
      B.balok(84, 0, -28, 2.4, 1, 2.4, BATA2); B.balok(84, 1, -28, 1.5, 1.6, 1.5, BATA); B.atap(84, 2.6, -28, 2.4, 1.2, 2.4, BATA3, { rasio: 0 });
      pohon(B, 84, -33, 1.3);
      K.artefak('sutasoma', 85.6, -25.6);
      // obor di tepi jalan utama
      for (const z of [52, 30, -18, -38]) for (const s of [-1, 1]) { B.sil(s * 4.6, 0, z, 0.08, 1.7, KAYU, { seg: 5 }); B.sil(s * 4.6, 1.7, z, 0.16, 0.25, 0x3a2a20, { seg: 5, atas: 1.4 }); K.api(s * 4.6, 2.1, z); }
      K.npc('jaga', -54, -10.5, 0, { kulit: 0xa9744a, baju: 0xe8e0c8, bawah: 0xe8e0c8, rok: true, lengan: 0xa9744a, topi: 'sanggul' });
      K.npc('citra', -40, 68, 1.2, { kulit: 0xb98258, baju: 0x5a6a3a, bawah: 0x4a3a2a, rok: true, lengan: 0xb98258, topi: 'caping' }, [[-40, 68], [-40, 80], [-56, 80], [-56, 68]]);
      // penduduk yang lalu-lalang
      const W = (kulit, baju, bawah, topi) => ({ kulit, baju, bawah, rok: true, lengan: kulit, topi });
      K.warga(0, 40, W(0xa9744a, 0xa9744a, 0x7a3a2a, 'ikat'), [[1, 50], [1, 14], [-1, -30], [1, 14]]);
      K.warga(-30, 31, W(0xb98258, 0x3a5a6a, 0x5a3a24, 'sanggul'), [[-46, 31], [-14, 31], [-14, 41], [-46, 41]]);
      K.warga(30, 34, W(0xa9744a, 0xa9744a, 0xc9a45a, null), [[16, 34], [62, 34]]);
      K.warga(-20, 10, W(0xb98258, 0x8a6a2a, 0x3a2a24, 'caping'), [[-60, 10.5], [60, 10.5]]);
      K.warga(10, -50, W(0xa9744a, 0xe8e0c8, 0xe8e0c8, 'sanggul'), [[10, -50], [-10, -50], [-10, -16], [10, -16]]);
      // barang misi: kendi
      d.bentukBarang = (Bm) => { Bm.bola(0, 0.38, 0, 0.34, 0.38, 0.34, 0xc8763e); Bm.sil(0, 0.68, 0, 0.13, 0.25, 0xa85a2e, { seg: 6, atas: 1.2 }); };
      K.barang(-7.5, 28); K.barang(21, 13.8); K.barang(-42, 5.6);
      K.gerbangPulang(0, 87, 0);
    }],
  ];
}
