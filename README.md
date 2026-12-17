# Project 6 — Jelajah Waktu

Game eksplorasi 3D di browser: masuk ke dunia sejarah lewat tiga gerbang waktu.
Dibuat dengan three.js, tanpa build step, tanpa akun, dan berjalan tanpa internet.

> **Catatan penting.** Tata letak bangunan adalah **rekonstruksi artistik**, bukan denah
> akurat. Penduduk yang berbicara adalah **tokoh rekaan**. Fakta sejarah ada di kartu
> artefak, narasi misi, dan kuis.

## Cara menjalankan

1. Pasang [Node.js](https://nodejs.org) (versi 18 ke atas).
2. Klik dua kali `mulai.bat`, atau jalankan di terminal dari folder ini:

   ```
   node server.js
   ```

3. Buka `http://localhost:8606` di Chrome atau Edge, lalu klik **Mulai Menjelajah**.

Game harus dibuka lewat server (bukan klik dua kali `index.html`) karena memakai modul JavaScript.

## Kontrol

| Tombol | Fungsi |
| --- | --- |
| `W` `A` `S` `D` atau panah atas/bawah | Berjalan |
| Tetikus (klik layar dulu) | Melihat sekitar. Tanpa kunci tetikus: tahan klik lalu geser, atau panah kiri/kanan |
| `Shift` | Lari |
| `Spasi` | Lompat |
| `E` | Bicara, ambil artefak, pakai gerbang, lanjutkan dialog |
| `B` | Buku Catatan Sejarah |
| `V` | Ganti sudut pandang orang ketiga / orang pertama |
| `T` (tahan) | Mempercepat waktu-hari |
| `Esc` atau `P` | Menu jeda dan pengaturan |

Pengaturan di menu jeda: kualitas grafis (rendah/sedang/tinggi), bayangan, jarak pandang,
volume, kepekaan tetikus, dan penghitung FPS. Kemajuan tersimpan otomatis di browser
(localStorage); tombol **Hapus semua kemajuan** ada di menu jeda.

## Isi game

**Aula Waktu (hub).** Pelataran dengan tiga gerbang. Penjaga Waktu menjelaskan cara bermain;
buku di tengah aula membuka Buku Catatan Sejarah. Berjalan menembus gerbang membawa ke zamannya.

Di tiap zaman ada lima penduduk yang bisa diajak bicara, artefak tersembunyi yang membuka
kartu fakta, satu misi, dan kuis lima soal di Gerbang Pulang. Isyarat muncul di layar saat
artefak sudah dekat; tujuan misi ditandai tiang cahaya dan lingkaran merah di peta mini.

| Zaman | Tempat yang bisa dijelajahi | Artefak | Misi |
| --- | --- | --- | --- |
| **Trowulan, Majapahit, ± 1365** | Gapura belah bata merah, gapura beratap, candi bertangga, kolam besar, petirtaan, pendopo, permukiman beratap genting, pasar, sawah | 7: celengan terakota, uang kepeng, lontar Nagarakretagama, Surya Majapahit, bata dan genting, Kakawin Sutasoma, pancuran petirtaan | Kendi untuk Petirtaan |
| **Batavia, masa VOC, ± 1660** | Kali Besar dan kanal silang, tiga jembatan, dua gudang rempah, dermaga dengan dua kapal layar, bastion bermeriam, pasar dan pecinan, alun-alun dan balai kota, gereja, kampung | 8: pala, cengkih, peti VOC, kompas, keramik, peluru meriam, kunci balai kota, lentera pelabuhan | Karung Rempah yang Tercecer |
| **Jakarta, 17 Agustus 1945** | Jalan Pegangsaan Timur, rumah nomor 56 dengan serambi dan tiang bambu, kerumunan di halaman, rumah tetangga, warung, bengkel sepeda, taman | 8: teks proklamasi, mesin tik, kain merah putih, tiang bambu, kamera, radio, selebaran, kalender | Kabar untuk Tetangga (berakhir dengan pengibaran bendera dan narasi) |

Suasana: siklus waktu-hari (pagi, siang, senja, malam berbintang) di Trowulan dan Batavia,
kabut jarak, bayangan, awan, peta mini, layar muat dengan progres, dan suara ambien yang
disintesis dengan Web Audio (angin, air, burung, jangkrik, nada mirip gamelan, lonceng).
Di Jakarta 1945 waktu sengaja dikunci pada pagi hari. Aula Waktu berada "di luar waktu".

## Catatan akurasi sejarah

- Bangunan terilhami peninggalan nyata (misalnya gapura Wringin Lawang dan Bajang Ratu,
  Candi Tikus, Kolam Segaran, gudang tepi barat Kali Besar, balai kota Batavia), tetapi
  bentuk, ukuran, dan letaknya disederhanakan dan dipadatkan. Jangan dipakai sebagai denah.
- Latar Batavia dipasang sekitar 1660. Gedung balai kota yang masih berdiri sekarang baru
  diresmikan pada 1710, jadi balai kota di game hanya gambaran umum.
- Tokoh nyata (Soekarno, Hatta, Fatmawati, dan lainnya) hanya disebut dalam kartu fakta dan
  narasi. Tidak ada kutipan karangan untuk mereka. Satu-satunya kutipan adalah teks
  Proklamasi dalam ejaan aslinya. Dua sosok di serambi saat upacara tidak berbicara.
- Kerumunan, tetangga, pedagang, dan semua dialog adalah rekaan untuk menggambarkan
  kehidupan sehari-hari.

## Sumber fakta

Fakta ditulis dari pengetahuan umum sejarah yang mapan dan **tidak diperiksa ulang satu per
satu ke sumber tertulis saat game ini dibuat**. Rujukan yang baik untuk memeriksanya:

- M.C. Ricklefs, *Sejarah Indonesia Modern* (VOC, Batavia, Mataram, pendudukan Jepang, proklamasi).
- Slamet Muljana, *Tafsir Sejarah Nagarakretagama*; daftar UNESCO Memory of the World untuk Nagarakretagama (2013).
- Museum Nasional Indonesia dan Pusat Informasi Majapahit di Trowulan (celengan, kepeng, terakota, Candi Tikus).
- Museum Sejarah Jakarta dan Museum Bahari (balai kota, gudang VOC).
- Museum Perumusan Naskah Proklamasi; Mohammad Hatta, *Sekitar Proklamasi*.

Butir yang paling layak diperiksa ulang sebelum dipakai untuk bahan ajar: tahun penemuan
kembali Candi Tikus (1914), pengangkatan Souw Beng Kong (1619), awal pembangunan gudang
barat (1652), peresmian balai kota (1710) dan museumnya (1974), serta kisah negatif foto
Frans dan Alex Mendur.

## Yang sudah diuji

Diuji di panel browser aplikasi dengan memajukan simulasi secara manual, tanpa error konsol:

- Aula termuat; berjalan menembus tiap gerbang membawa ke dunianya.
- Di ketiga dunia: maju, lari, lompat dan mendarat; lari menabrak semua dinding besar dari
  empat arah tanpa tembus; 150 titik jatuh acak tanpa menembus tanah; semua NPC, artefak,
  barang misi, dan gerbang terjangkau dengan berjalan dari titik awal.
- Dialog semua NPC, misi sampai selesai, pengambilan semua artefak dan kartu faktanya,
  Buku Catatan, kuis, menu Gerbang Pulang.
- Tercebur ke kanal lalu kembali ke tepi; menyeberang jembatan; naik tangga candi.
- Kemajuan tetap ada setelah halaman dimuat ulang; pengaturan kualitas mengubah resolusi dan bayangan.

## Yang belum diverifikasi

- **FPS nyata.** Panel uji menjeda animasi, jadi kelancaran saat dimainkan belum terukur.
  Yang terukur hanya biaya gambar per bingkai (sekitar 10–15 ms pada 1280×960 di mesin uji).
  Kalau terasa berat, pilih kualitas Rendah.
- **Suara.** Kode Web Audio berjalan tanpa error, tetapi hasilnya belum didengarkan.
- **Kunci tetikus (pointer lock)** dan rasa kontrol tetikus belum dicoba dengan tangan;
  yang diuji adalah keyboard dan logika kamera.
- Belum dicoba di Firefox, Safari, atau layar sentuh. Tidak ada kontrol sentuh.
- Fakta sejarah belum diperiksa ulang ke sumber tertulis (lihat bagian Sumber fakta).

## Susunan berkas

```
index.html          halaman dan antarmuka
css/gaya.css        tampilan antarmuka
js/main.js          mesin game: pemain, tabrakan, kamera, cahaya, HUD, misi, kuis
js/bangun.js        pembangun geometri prosedural, pohon, orang, label
js/data.js          fakta, dialog, misi, kuis
js/suara.js         suara ambien dan efek (Web Audio)
js/dunia/*.js       Aula Waktu, Trowulan, Batavia, Jakarta
vendor/three/       three.js r187 yang disalin (lisensi MIT)
server.js           server statis kecil (port 8606)
mulai.bat           jalan pintas untuk Windows
```

Semua geometri dibuat dari kode; tidak ada model, tekstur, atau audio yang diunduh.
