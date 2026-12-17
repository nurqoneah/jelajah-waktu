// Batavia masa VOC (abad ke-17). Tata letak adalah rekonstruksi artistik:
// kanal, gudang, balai kota, dan pelabuhan disusun ringkas, bukan denah akurat.
import { pohon, palem, semak } from '../bangun.js';

const PUTIH = 0xe9e2d0, PUTIH2 = 0xd8cfb8, GENTING = 0xb5502e, GENTING2 = 0x9c4226, KAYU = 0x6b4a2e, KAYU2 = 0x4a3524;
const BATU = 0xb5a88c, BATU2 = 0x9a8e76, HIJAU = 0x2f5a3a, BIRU = 0x2f4a6a;

export function batavia(K) {
  const { B, d } = K;
  const r = B.r;
  const LAUT = { x1: -260, z1: -260, x2: 260, z2: -58 };
  const KALI = { x1: -5, z1: -58, x2: 5, z2: 70 };
  const SILANG = { x1: 5, z1: 16, x2: 86, z2: 24 };

  const tong = (x, z, y = 0) => { B.tiang(x, y, z, 0.42, 0.95, 0x8a6238, { seg: 8 }); B.sil(x, y + 0.2, z, 0.44, 0.07, 0x3a3a3a, { seg: 8 }); B.sil(x, y + 0.7, z, 0.44, 0.07, 0x3a3a3a, { seg: 8 }); };
  const peti = (x, z, s = 1, y = 0) => { B.balok(x, y, z, s, s * 0.8, s, 0x9a7a4a); B.kotak(x, y + s * 0.8, z, s * 1.04, 0.06, s * 1.04, KAYU2); };
  const karung = (x, z, y = 0) => B.bola(x, y + 0.26, z, 0.5, 0.28, 0.36, 0xc8b48a, 0, { rot: r() * 3 });
  const tepi = (x1, z1, x2, z2) => {
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, w = Math.abs(x2 - x1) || 0.5, dd = Math.abs(z2 - z1) || 0.5;
    B.balok(cx, 0, cz, w, 0.6, dd, BATU2);
  };
  // Rumah deret bergaya Belanda dengan gevel bertingkat; `hadap` = arah muka (+1 timur, -1 barat).
  const rumahKanal = (x, z, lebar, dalam, tinggi, warna, hadap) => {
    B.balok(x, 0, z, dalam, tinggi, lebar, warna, { peta: '#c9b89a' });
    B.atap(x, tinggi, z, dalam, 2.4, lebar, r() > 0.5 ? GENTING : GENTING2, { sumbu: 'x' });
    const fx = x + hadap * (dalam / 2);
    for (let i = 0; i < 4; i++) B.kotak(fx - hadap * 0.2, tinggi + i * 0.6, z, 0.4, 0.6, lebar - i * (lebar / 4.2), warna);
    B.kotak(fx + hadap * 0.06, 0, z - lebar * 0.22, 0.12, 2.1, 1, hadap > 0 ? HIJAU : BIRU);
    for (let lt = 0; lt < Math.floor((tinggi - 0.6) / 2.6); lt++)
      B.jendela(fx + hadap * 0.06, z - lebar / 2, fx + hadap * 0.06, z + lebar / 2, 1.2 + lt * 2.7 + (lt ? 0 : 0.1), lt ? 2 : 1, 0.9, 1.3, 0x3a3a44, 0.1);
    if (tinggi > 3.4) B.kotak(fx + hadap * 0.06, 1.3, z + lebar * 0.22, 0.1, 1.3, 0.9, 0x3a3a44);
  };
  const gudang = (x, z, w, dd) => {
    B.balok(x, 0, z, w, 6, dd, PUTIH, { peta: '#d8cfb8' });
    B.kotak(x, 0, z, w + 0.2, 0.7, dd + 0.2, 0x6a6258);
    B.atap(x, 6, z, w + 1, 3.6, dd + 1, GENTING, { rasio: 0.92 });
    for (const s of [-1, 1]) {
      B.jendela(x - w / 2, z + s * (dd / 2 + 0.03), x + w / 2, z + s * (dd / 2 + 0.03), 1.4, 9, 1, 1.2, HIJAU, 0.1);
      B.jendela(x - w / 2, z + s * (dd / 2 + 0.03), x + w / 2, z + s * (dd / 2 + 0.03), 3.9, 9, 1, 1.2, HIJAU, 0.1);
      B.kotak(x, 0, z + s * (dd / 2 + 0.04), 2.2, 2.6, 0.12, KAYU2);
    }
    for (let i = 0; i < 4; i++) B.kotak(x - w / 2 + (i + 0.5) * w / 4, 8.3, z, 1.2, 1.2, 1.4, PUTIH2);
  };
  const kapal = (x, z, s = 1, arah = 1) => {
    const L = 22 * s;
    B.balok(x, -1.4, z, L, 3, 5.2 * s, 0x5a3e26);
    B.kotak(x, 1.6, z, L + 0.3, 0.22, 5.5 * s, 0xc9a44a, { jit: 0 });
    B.kotak(x + arah * (L / 2 + 1.6 * s), -0.6, z, 3.4 * s, 2.2, 3.4 * s, 0x5a3e26, { rot: Math.PI / 4 });
    B.balok(x - arah * (L / 2 - 2.6 * s), 1.6, z, 5.2 * s, 2.3, 5 * s, 0x6a4a2e);     // anjungan buritan
    B.kotak(x - arah * (L / 2 - 2.6 * s), 3.9, z, 5.4 * s, 0.2, 5.2 * s, 0xc9a44a);
    B.jendela(x - arah * (L / 2 + 0.02 * s), z - 2.2 * s, x - arah * (L / 2 + 0.02 * s), z + 2.2 * s, 2.3, 3, 0.8, 0.8, 0xe8d48a, 0.1);
    B.kotak(x + arah * (L / 2 + 4.6 * s), 2.2, z, 6 * s, 0.22, 0.22, KAYU2, { rz: arah * 0.32 });  // cucur
    [[-0.26, 13], [0.02, 16.5], [0.3, 12]].forEach(([f, h], i) => {
      const mx = x + arah * f * L;
      B.sil(mx, 1.6, z, 0.26 * s, h * s, KAYU2, { seg: 6, atas: 0.6 });
      for (let k = 0; k < (i === 1 ? 3 : 2); k++) {
        const y = 1.6 + (3.4 + k * 4.1) * s, lw = (7.4 - k * 1.3) * s;
        B.kotak(mx, y + 3.3 * s, z, 0.16, 0.16, lw + 0.6, KAYU2);
        B.kotak(mx + arah * 0.35, y, z, 0.12, 3.2 * s, lw, 0xefe6cc, { jit: 0.03, rz: -arah * 0.05 });
      }
      B.sil(mx, 1.6 + h * s * 0.72, z, 0.6 * s, 0.4, KAYU2, { seg: 6 });
    });
    const bx = x - arah * (L / 2 - 0.4 * s);
    B.sil(bx, 3.9, z, 0.07, 3.6, KAYU2, { seg: 4 });
    ['#', 0xb5282e, 0xf2f2ee, 0x2a3f8a].forEach((w, i) => i && B.kotak(bx - arah * 0.95, 6.3 + (3 - i) * 0.4, z, 1.8, 0.4, 0.06, w, { jit: 0 }));
    B.petaKotak(x - L / 2, z - 2.6 * s, x + L / 2, z + 2.6 * s, '#6a4a2e');
  };

  return [
    ['Menggali kanal dan pelabuhan', () => {
      d.batas = { x1: -84, z1: -68.5, x2: 84, z2: 84 };
      d.mulai = { x: -30, z: 76, arah: 0 };
      d.jamAwal = 7.6; d.siklus = true; d.kabut = [50, 300]; d.petaLatar = '#bfb292';
      d.suara = { angin: 0.8, air: 1, burung: 0.6, jangkrik: 0.8, lonceng: 1, ramai: 0.5 };
      K.tanah(-260, -260, 260, 260, [LAUT, KALI, SILANG], 0xb8ab8c);
      K.air(-260, -260, 260, -58, -0.55, 0x2f7f9a);
      K.air(KALI.x1, KALI.z1, KALI.x2, KALI.z2, -0.55, 0x4a8a86);
      K.air(SILANG.x1, SILANG.z1, SILANG.x2, SILANG.z2, -0.55, 0x4a8a86);
      B.petaKotak(-110, -110, 110, -58, '#3f8fa8'); B.petaKotak(KALI.x1, KALI.z1, KALI.x2, KALI.z2, '#5a9a98'); B.petaKotak(SILANG.x1, SILANG.z1, SILANG.x2, SILANG.z2, '#5a9a98');
      // jalan batu
      B.jalan(-12, -56, -5.6, 72, BATU, 0.03, '#d2c6a6'); B.jalan(5.6, -56, 12, 15.4, BATU, 0.03, '#d2c6a6'); B.jalan(5.6, 24.6, 12, 72, BATU, 0.03, '#d2c6a6');
      B.jalan(-84, -57.5, 84, -50, 0x9a8468, 0.04, '#b8a27e');
      B.jalan(18, 26, 82, 54, 0xc4b594, 0.03, '#d8caa8');
      B.jalan(-84, 44, -12, 52, BATU, 0.03, '#d2c6a6'); B.jalan(12, -27.5, 84, -22.5, BATU, 0.03, '#d2c6a6');
      // rumput
      B.kotak(-48, 0, 68, 70, 0.02, 30, 0x86a85a, { jit: 0.02 }); B.kotak(-50, 0, 14, 60, 0.02, 50, 0x8aac5c, { jit: 0.02 });
      // turap tepi kanal (celah di jembatan)
      for (const [a, b] of [[-58, -27.5], [-22.5, 45.5], [50.5, 70.4]]) tepi(-5.25, a, -5.25, b);
      for (const [a, b] of [[-58, -27.5], [-22.5, 16], [24, 45.5], [50.5, 70.4]]) tepi(5.25, a, 5.25, b);
      tepi(-5.5, 70.25, 5.5, 70.25);
      for (const z of [15.75, 24.25]) { tepi(5.5, z, 42.5, z); tepi(47.5, z, 86, z); }
      // tembok kota
      const tembok = (x1, z1, x2, z2) => {
        const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, w = Math.abs(x2 - x1) || 1.4, dd = Math.abs(z2 - z1) || 1.4;
        B.balok(cx, 0, cz, w, 3.6, dd, 0xcfc6ae, { peta: '#8a826e' });
        const n = Math.round(Math.max(w, dd) / 3);
        for (let i = 0; i < n; i++) { const t = (i + 0.5) / n - 0.5; B.kotak(cx + (w > dd ? t * w : 0), 3.6, cz + (w > dd ? 0 : t * dd), w > dd ? 1.5 : 1.5, 0.7, w > dd ? 1.5 : 1.5, 0xcfc6ae); }
      };
      tembok(-85, -50, -85, 85); tembok(85, -44, 85, 15); tembok(85, 25, 85, 85); tembok(-85, 85, 85, 85);
      B.kolider(84.4, 15, 86, 25, 0, 6);
    }],
    ['Membangun jembatan', () => {
      // jembatan batu melengkung (utara)
      B.balok(-4.3, -2, -25, 3.4, 2.3, 5, BATU); B.balok(4.3, -2, -25, 3.4, 2.3, 5, BATU); B.balok(0, -0.1, -25, 5.4, 0.6, 5, BATU2, { peta: '#e6dcc0' });
      for (const s of [-1, 1]) { B.balok(0, 0.3, -25 + s * 2.4, 12, 0.75, 0.3, BATU2); }
      B.petaKotak(-6, -27.5, 6, -22.5, '#e6dcc0');
      // jembatan jungkit kayu (selatan), terilhami jembatan jungkit Kota Tua
      B.balok(0, 0.05, 48, 11.6, 0.25, 5, 0x8a6a44, { peta: '#b8925a' });
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          B.tiang(sx * 6.4, 0, 48 + sz * 2.7, 0.2, 6, KAYU2, { seg: 5 });
          B.kotak(sx * 3.6, 6.5, 48 + sz * 2.7, 6.6, 0.22, 0.22, KAYU2, { rz: sx * 0.3 });
          B.kotak(sx * 2, 3.4, 48 + sz * 2.6, 0.05, 5.4, 0.05, 0x2a2a2a, { rz: -sx * 0.35 });
          B.balok(sx * 3.2, 0.3, 48 + sz * 2.45, 5.4, 0.7, 0.12, KAYU);
        }
        B.kotak(sx * 6.4, 5.9, 48, 0.22, 0.22, 5.6, KAYU2);
      }
      // jembatan kanal silang
      B.balok(45, -0.1, 20, 5, 0.4, 9.6, BATU2, { peta: '#e6dcc0' });
      for (const s of [-1, 1]) B.balok(45 + s * 2.4, 0.3, 20, 0.3, 0.75, 9.6, BATU2);
      // perahu di kanal
      for (const [bx, bz, rot] of [[-2, 0, 0.1], [2.2, 34, -0.1], [-1.6, 60, 0.05], [30, 20, Math.PI / 2], [66, 19.5, Math.PI / 2 + 0.1]]) {
        B.kotak(bx, -0.6, bz, 1.5, 0.5, 5, 0x6a4a2e, { rot }); B.kotak(bx, -0.15, bz, 1.2, 0.08, 1, KAYU, { rot });
      }
      K.zona('Kali Besar', -13, -58, 13, 72);
    }],
    ['Mendirikan gudang dan dermaga', () => {
      gudang(-46, -40, 46, 11); gudang(-46, -20, 46, 11);
      K.zona('Gudang Rempah', -72, -47, -20, -13);
      // barang dagangan di dermaga
      const tumpuk = (x, z) => { peti(x, z, 1.3); peti(x + 1.4, z + 0.2, 1.1); peti(x + 0.5, z + 0.1, 0.9, 1.04); tong(x - 1.2, z + 0.6); tong(x - 1.3, z - 0.5); karung(x + 0.4, z - 1.2); karung(x + 1.2, z - 1.1); };
      tumpuk(-60, -52.5); tumpuk(-40, -53); tumpuk(-22, -53.2); tumpuk(20, -52.6); tumpuk(48, -53);
      for (let i = 0; i < 5; i++) { peti(-72 + (i % 2) * 1.4, -34 + i * 1.3, 1.2); tong(-69.4, -34.5 + i * 1.6); }
      peti(-72, -31.4, 1, 0.96);
      for (let i = 0; i < 14; i++) B.tiang(-78 + i * 11.6, 0, -57.4, 0.22, 0.7, 0x3a3a3a, { seg: 6 });
      // derek kayu
      B.tiang(-12, 0, -54.4, 0.3, 6.5, KAYU2, { seg: 6 }); B.kotak(-12, 6.6, -57.4, 0.28, 0.28, 8, KAYU2, { rx: -0.25 }); B.kotak(-12, 3.2, -60.2, 0.04, 6, 0.04, 0x2a2a2a); peti(-12, -60.2, 0.9, 0.0);
      // dermaga kayu
      B.balok(40, -2, -62.6, 3.6, 2.15, 10, 0x8a6a44, { peta: '#b8925a' });
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) B.sil(40 + s * 1.9, -2, -59 - i * 2.6, 0.16, 2.9, KAYU2, { seg: 5 });
      K.artefak('kompas', 40, -66.6, 0.15);
      kapal(-34, -66.5, 1, 1); kapal(62, -70, 0.8, -1);
      B.balok(-34, 0.05, -60.4, 2, 0.12, 7.4, 0x8a6a44); // titian ke kapal
      K.zona('Pelabuhan', -84, -70, 84, -48);
      // bastion dengan meriam
      B.balok(72, 0, -40, 16, 2.2, 14, 0xcfc6ae, { peta: '#a89e86' });
      for (let k = 1; k <= 6; k++) B.balok(64 - (6.5 - k) * 0.5, 0, -36, 0.5, 0.33 * k, 4, 0xbdb49c);
      for (const [mx, mz, rot] of [[68, -45.6, Math.PI / 2], [74, -45.6, Math.PI / 2], [78.4, -40, 0]]) {
        B.kotak(mx, 2.2, mz, 1, 0.5, 1.4, KAYU2, { rot }); B.sil(mx, 2.95, mz, 0.2, 2.3, 0x2a2a2e, { seg: 7, atas: 0.75, pusat: true, rx: rot ? Math.PI / 2 : 0, rz: rot ? 0 : -Math.PI / 2 });
        for (const s of [-1, 1]) B.sil(mx + (rot ? s * 0.55 : 0), 2.6, mz + (rot ? 0 : s * 0.55), 0.38, 0.12, KAYU, { seg: 8, pusat: true, rz: rot ? Math.PI / 2 : 0, rx: rot ? 0 : Math.PI / 2 });
      }
      for (let i = 0; i < 3; i++) B.bola(76 + i * 0.36, 2.36, -35.5, 0.17, 0.17, 0.17, 0x2a2a2e, 1);
      B.sil(72, 2.2, -40, 0.1, 7, KAYU2, { seg: 5 });
      [0xb5282e, 0xf2f2ee, 0x2a3f8a].forEach((w, i) => B.kotak(73.2, 8.4 - i * 0.45, -40, 2.2, 0.45, 0.06, w, { jit: 0 }));
      K.artefak('meriam', 78.2, -44.6, 2.2);
      K.zona('Bastion', 62, -48, 82, -32);
    }],
    ['Menata rumah, pasar, dan balai kota', () => {
      const cat = [PUTIH, 0xe6d2a8, 0xd8b88a, 0xe9e2d0, 0xc9d2c0, 0xe2c8b0];
      // deret rumah tepi barat kanal (menghadap timur) dan tepi timur (menghadap barat)
      for (let i = 0; i < 9; i++) rumahKanal(-17, -8 + i * 6, 5.8, 9, 5.6 + (i % 3) * 1.3, cat[i % cat.length], 1);
      for (let i = 0; i < 6; i++) rumahKanal(17, -18 + i * 5.6, 5.4, 9, 5.6 + ((i + 1) % 3) * 1.3, cat[(i + 2) % cat.length], -1);
      for (let i = 0; i < 3; i++) rumahKanal(-17, 56 + i * 6, 5.8, 9, 5.6 + (i % 2) * 1.3, cat[(i + 4) % cat.length], 1);
      // gereja kecil
      B.balok(-52, 0, 14, 12, 7, 20, PUTIH, { peta: '#d8cfb8' }); B.atap(-52, 7, 14, 13, 4.5, 21, 0x5a5a66, { sumbu: 'z' });
      B.balok(-52, 0, 26.5, 5, 12, 5, PUTIH2); B.atap(-52, 12, 26.5, 5.6, 5, 5.6, 0x5a5a66, { rasio: 0 });
      B.kotak(-52, 0, 29.05, 1.8, 3, 0.12, KAYU2);
      B.jendela(-45.95, 5, -45.95, 23, 2.2, 4, 1, 3, 0x3a3a44); B.jendela(-58.05, 5, -58.05, 23, 2.2, 4, 1, 3, 0x3a3a44);
      // pasar dan rumah toko Tionghoa di timur laut
      for (let i = 0; i < 6; i++) {
        const x = 26 + i * 7.2;
        B.balok(x, 0, -8, 6.6, 4.4, 8, i % 2 ? 0xe6d2a8 : PUTIH, { peta: '#c9b89a' });
        B.atap(x, 4.4, -8, 7.4, 2, 9.4, i % 2 ? GENTING2 : 0x8a3a2a, { sumbu: 'x', rasio: 0.9 });
        B.kotak(x, 6.3, -8, 7.8, 0.2, 0.5, 0x7a2a22); B.kotak(x - 3.8, 6.3, -8, 0.3, 0.5, 0.6, 0x7a2a22); B.kotak(x + 3.8, 6.3, -8, 0.3, 0.5, 0.6, 0x7a2a22);
        B.atap(x, 2.6, -13, 6.6, 0.7, 2.4, 0xa8482e, { rasio: 1 });
        B.kotak(x, 0, -12.06, 1.4, 2.2, 0.12, 0x8a2a22); B.jendela(x - 3.3, -12.06, x + 3.3, -12.06, 1.1, 2, 1, 1.1, KAYU2);
        B.sil(x - 2.6, 2.1, -13.6, 0.16, 0.34, 0xd8382e, { seg: 6 });
      }
      const kain = [0xd8c8a0, 0xa84a3a, 0x4a6a8a, 0xc9a45a];
      let n = 0;
      for (const z of [-40, -32]) for (const x of [22, 30, 38, 46]) {
        for (const [ax, az] of [[-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1]]) B.sil(x + ax, 0, z + az, 0.09, 2.3, KAYU, { seg: 5 });
        B.atap(x, 2.3, z, 4, 0.9, 3, kain[n++ % 4], { rasio: 0.8 });
        B.balok(x, 0, z, 3, 0.75, 1.6, 0x8a6a44);
        for (let i = 0; i < 4; i++) { B.sil(x - 1.1 + i * 0.72, 0.75, z, 0.27, 0.24, 0xc9a862, { seg: 7, atas: 1.15 }); B.bola(x - 1.1 + i * 0.72, 1.0, z, 0.22, 0.1, 0.22, [0x6a3a22, 0x3a2a1a, 0xc8552e, 0xd8b84a][(i + n) % 4]); }
      }
      for (let i = 0; i < 6; i++) karung(52 + (i % 3) * 0.9, -40 + ((i / 3) | 0) * 0.8);
      tong(54.5, -37); tong(55.6, -37.3); peti(56, -40.6, 1.2);
      K.artefak('cengkih', 56.6, -42.2);
      K.artefak('keramik', 67, -2.4);
      for (let i = 0; i < 5; i++) { B.bola(65 + (i % 3) * 0.7, 0.3, -2.8 + ((i / 3) | 0) * 0.8, 0.26, 0.3, 0.26, i % 2 ? 0xe8e8f0 : 0x3a5a9a); }
      K.zona('Pasar & Pecinan', 16, -46, 62, -3);

      // alun-alun dan balai kota
      const bx = 50, bz = 68;
      B.balok(bx, 0, bz - 1, 40, 1, 16, 0x9a8e76);
      B.balok(bx, 1, bz, 38, 8, 12, PUTIH, { peta: '#e6dcc0' });
      B.atap(bx, 9, bz, 40, 4, 14, GENTING, { rasio: 0.8 });
      B.balok(bx, 1, bz - 6.2, 10, 8.6, 2.4, PUTIH2); B.atap(bx, 9.6, bz - 7, 11, 2.4, 4.4, PUTIH, { sumbu: 'z' });
      B.kotak(bx, 7.9, bz - 7.6, 10.6, 0.4, 3.2, PUTIH2);
      for (let i = 0; i < 4; i++) B.tiang(bx - 3.9 + i * 2.6, 1, bz - 8.4, 0.32, 6.4, PUTIH, { seg: 8 });
      B.kotak(bx, 7.4, bz - 8.4, 10, 0.5, 1, PUTIH2);
      for (let k = 1; k <= 3; k++) B.balok(bx, 0, bz - 9.25 - (3 - k) * 0.5, 9, 0.33 * k, 0.5, 0x9a8e76);
      B.kotak(bx, 1, bz - 7.45, 2, 3.4, 0.12, HIJAU);
      for (const s of [-1, 1]) for (const y of [2.2, 5.6]) B.jendela(bx + s * 5.4, bz - 6.03, bx + s * 19, bz - 6.03, y, 5, 1.1, 2, HIJAU, 0.1);
      B.kotak(bx, 12.6, bz, 4.6, 2.6, 4.6, PUTIH); B.sil(bx, 15.2, bz, 2.4, 2.4, 0x5a6a5a, { seg: 8, atas: 0.5 }); B.sil(bx, 17.6, bz, 0.4, 1.8, 0xc9a44a, { seg: 6, atas: 0.1 });
      // air mancur alun-alun
      B.tiang(50, 0, 40, 2.4, 0.7, BATU2, { seg: 10 }); B.sil(50, 0.7, 40, 2.1, 0.04, 0x5a9a98, { seg: 10, jit: 0 }); B.sil(50, 0.7, 40, 0.4, 1.6, BATU, { seg: 6 }); B.sil(50, 2.3, 40, 0.9, 0.2, BATU2, { seg: 8 });
      K.zona('Alun-alun Balai Kota', 18, 26, 84, 78);
      K.artefak('balai', 66, 78.6);
      K.artefak('peti', -66, -12.4);
      K.artefak('pala', -74, -29.2);
    }],
    ['Menanam pohon dan mengisi kota', () => {
      for (const [x, z] of [[-9, -40], [-9, -8], [-9, 10], [-9, 30], [9, -40], [9, 6], [9, 34], [9, 62], [-9, 64]]) pohon(B, x, z, 0.8 + r() * 0.3, 0x4f8a3c);
      for (const [x, z] of [[24, 30], [24, 50], [76, 30], [76, 50], [-30, 40], [-70, 40], [-36, 4], [-70, -2], [-66, 30]]) pohon(B, x, z, 1 + r() * 0.5, 0x5c9a40);
      for (const [x, z] of [[-78, 60], [-66, 72], [-50, 62], [-40, 80], [-72, 80], [70, -20], [80, 6], [66, 6], [-80, -8], [30, 80], [78, 80], [14, 80]]) palem(B, x, z, 0.9 + r() * 0.4);
      for (let i = 0; i < 30; i++) palem(B, -150 + r() * 300, 96 + r() * 50, 1 + r() * 0.5, false);
      for (let i = 0; i < 24; i++) { const s = i % 2 ? 1 : -1; palem(B, s * (96 + r() * 40), -40 + r() * 130, 1 + r() * 0.5, false); }
      for (let i = 0; i < 24; i++) semak(B, -80 + r() * 60, 54 + r() * 28, 0.6 + r() * 0.7);
      // kampung di barat daya
      for (const [x, z, w] of [[-70, 64, 6], [-56, 76, 5], [-76, 76, 5]]) {
        for (const [ax, az] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.sil(x + ax * (w / 2 - 0.3), 0, z + az * 1.7, 0.14, 0.8, KAYU2, { seg: 5 });
        B.balok(x, 0.8, z, w, 2.4, 4, 0xa8875a, { peta: '#a8875a' }); B.kolider(x - w / 2, z - 2, x + w / 2, z + 2, 0, 0.8);
        B.atap(x, 3.2, z, w + 1.4, 2.2, 5.4, 0x6a5a3a, { rasio: 0.6 });
        B.kotak(x, 0.8, z + 2.04, 1, 1.8, 0.1, KAYU2);
      }
      K.artefak('lentera', -74.6, 62.2);
      K.zona('Kampung', -84, 54, -24, 84);
      // lentera jalan
      for (const z of [-44, -12, 8, 36, 60]) for (const s of [-1, 1]) { B.sil(s * 6.2, 0, z, 0.07, 2.6, 0x2a2a2a, { seg: 5 }); B.kotak(s * 6.2, 2.6, z, 0.3, 0.4, 0.3, 0x2a2a2a); K.api(s * 6.2, 2.8, z, 0.6); }

      const lokal = (baju, bawah, topi, tw) => ({ kulit: 0xa9744a, baju, bawah, rok: true, topi, topiWarna: tw });
      const eropa = (baju, bawah) => ({ kulit: 0xe2b896, baju, bawah, topi: 'lebar', rambut: 0x6a4a2a });
      K.npc('salim', -16, -51.5, 0.4, { kulit: 0x9a6a44, baju: 0x9a6a44, bawah: 0x5a4a3a, topi: 'ikat', topiWarna: 0x3a4a6a });
      K.npc('hendrik', -30, -30, Math.PI, eropa(0x2a3a5a, 0x3a3a3a));
      K.npc('lin', 34, -24, Math.PI, { kulit: 0xe0bc94, baju: 0x3a6a8a, bawah: 0x2a2a3a, rok: true, topi: 'sanggul' });
      K.npc('maria', 40, 36, 0.5, { kulit: 0xb98258, baju: 0xe8e0d0, bawah: 0x8a2a3a, rok: true, selendang: 0x2a2a2a, topi: 'sanggul' });
      K.npc('kasim', -8.5, 54, 1.2, { kulit: 0x9a6a44, baju: 0x6a7a5a, bawah: 0x4a3a2a, topi: 'caping' });
      K.warga(-9, 20, eropa(0x5a2a2a, 0x2a2a2a), [[-8.5, -20], [-8.5, 42]]);
      K.warga(9, 0, lokal(0xd8c8a0, 0x6a3a2a, 'ikat', 0x7a2a2a), [[8.5, 12], [8.5, -48], [30, -52], [8.5, -48]]);
      K.warga(40, 44, lokal(0x8a6a8a, 0x3a2a2a, 'sanggul'), [[26, 46], [74, 46], [74, 32], [26, 32]]);
      K.warga(-40, -52, { kulit: 0x9a6a44, baju: 0x9a6a44, bawah: 0x6a5a4a, topi: 'ikat', topiWarna: 0x8a6a2a }, [[-70, -53], [-6, -53]]);
      K.warga(40, -26, eropa(0x3a5a3a, 0x4a4a3a), [[18, -25], [60, -25]]);
      K.warga(-40, 48, lokal(0xc9a45a, 0x3a4a3a, 'caping'), [[-78, 48], [-14, 48], [0, 48], [14, 48], [0, 48], [-14, 48]]);
      d.bentukBarang = (Bm) => { Bm.bola(0, 0.3, 0, 0.55, 0.32, 0.4, 0xd8c08a); Bm.kotak(0, 0.56, 0, 0.2, 0.12, 0.2, 0x8a6a3a); };
      K.barang(-26, -55.4); K.barang(15.5, -54.6); K.barang(-7.6, -14);
      K.gerbangPulang(-30, 82.6, 0);
    }],
  ];
}
