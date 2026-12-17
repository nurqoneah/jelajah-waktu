// Isi sejarah: fakta, dialog, misi, dan kuis.
// Catatan penyuntingan: hanya fakta yang mapan (tanggal, tokoh, tempat).
// Semua penduduk yang berbicara adalah tokoh FIKTIF; tokoh nyata hanya
// disebut dalam kartu fakta dan narasi, tanpa kutipan karangan.

export const URUTAN = ['trowulan', 'batavia', 'jakarta'];

export const HUB = {
  nama: 'Aula Waktu',
  zaman: 'Di luar waktu',
  tahun: '—',
  penjaga: {
    nama: 'Penjaga Waktu',
    peran: 'Pemandu (tokoh rekaan)',
    dialog: [
      [
        'Selamat datang di Aula Waktu, penjelajah. Tiga gerbang di hadapanmu membuka jalan ke tiga zaman di tanah Jawa.',
        'Gerbang bata merah menuju Trowulan, ibu kota Majapahit pada abad ke-14. Gerbang putih menuju Batavia masa VOC, abad ke-17. Gerbang merah-putih menuju Jakarta, 17 Agustus 1945.',
        'Di tiap zaman: ajak penduduk berbicara, cari artefak yang tersembunyi, selesaikan satu misi, lalu ikuti kuis di gerbang pulang.',
        'Ingat, bangunan yang kaulihat adalah rekonstruksi artistik, bukan denah yang akurat. Faktanya ada di kartu artefak dan Buku Catatan Sejarah.',
      ],
      [
        'Artefak berkilau keemasan dan sering tersembunyi di balik bangunan. Kalau kau sudah dekat, akan muncul isyarat di layar.',
        'Buku di tengah aula menyimpan semua yang sudah kautemukan. Tekan B kapan saja untuk membukanya.',
      ],
    ],
  },
};

export const DUNIA = {
  // =====================================================================
  trowulan: {
    nama: 'Trowulan',
    zaman: 'Majapahit',
    judul: 'Trowulan, Ibu Kota Majapahit',
    tahun: '± 1365 M',
    abad: 'Abad ke-14',
    ikon: '🏯',
    warna: '#e08a45',
    pengantar: 'Masa pemerintahan Hayam Wuruk. Kota dari bata merah, dengan gapura, candi, kolam, dan pasar yang ramai.',
    tip: 'Majapahit didirikan Raden Wijaya pada 1293 dan mencapai puncaknya pada abad ke-14.',
    artefak: [
      { id: 'celengan', ikon: '🐷', judul: 'Celengan Terakota', tag: 'Temuan Trowulan',
        teks: 'Di Trowulan ditemukan banyak celengan dari tanah liat bakar (terakota), beberapa berbentuk babi hutan. Kata “celengan” sendiri berasal dari kata Jawa “celeng”, yaitu babi hutan. Contohnya kini disimpan di Museum Nasional, Jakarta.' },
      { id: 'kepeng', ikon: '🪙', judul: 'Uang Kepeng', tag: 'Alat tukar',
        teks: 'Keping tembaga berlubang segi empat dari Tiongkok ini beredar luas sebagai alat tukar sehari-hari pada masa Majapahit. Temuan kepeng dalam jumlah besar di Jawa Timur menunjukkan eratnya perdagangan dengan Tiongkok.' },
      { id: 'nagara', ikon: '📜', judul: 'Lontar Nagarakretagama', tag: '1365',
        teks: 'Kakawin Desawarnana, lebih dikenal sebagai Nagarakretagama, digubah Mpu Prapanca pada 1365, pada masa Raja Hayam Wuruk. Isinya antara lain menggambarkan ibu kota dan perjalanan raja. Naskahnya ditemukan kembali di Lombok pada 1894 dan pada 2013 diakui UNESCO sebagai Memory of the World.' },
      { id: 'surya', ikon: '☀️', judul: 'Surya Majapahit', tag: 'Ragam hias',
        teks: 'Hiasan berbentuk matahari bersudut delapan ini kerap ditemukan pada candi dan peninggalan masa Majapahit. Para ahli menyebutnya Surya Majapahit dan menduganya sebagai lambang kerajaan.' },
      { id: 'bata', ikon: '🧱', judul: 'Bata Merah dan Genting', tag: 'Bahan bangunan',
        teks: 'Kota Majapahit dibangun dari bata merah. Bata digosokkan satu sama lain hingga rapat, sehingga dinding candi dan gapura nyaris tanpa celah. Atap rumah memakai genting tanah liat; pecahan genting dan hiasan atap terakota banyak ditemukan di Trowulan.' },
      { id: 'sutasoma', ikon: '📖', judul: 'Kakawin Sutasoma', tag: 'Abad ke-14',
        teks: 'Digubah Mpu Tantular pada abad ke-14. Di dalamnya ada frasa “Bhinneka Tunggal Ika, tan hana dharma mangrwa”, berbeda-beda tetapi satu jua. “Bhinneka Tunggal Ika” kini menjadi semboyan negara Indonesia.' },
      { id: 'jaladwara', ikon: '💧', judul: 'Pancuran Petirtaan', tag: 'Candi Tikus',
        teks: 'Candi Tikus di Trowulan adalah petirtaan (pemandian suci) dari bata merah dengan deretan pancuran air. Situs ini ditemukan kembali pada 1914 dalam keadaan terkubur. Bangunan di tengah kolamnya ditafsirkan sebagai lambang Gunung Mahameru.' },
    ],
    npc: {
      sekar: { nama: 'Nyi Sekar', peran: 'Pedagang pasar (tokoh rekaan)', dialog: [
        ['Mari, mari! Beras, garam, kain, gerabah, semua ada di pasar ini.',
         'Di sini orang membayar dengan uang kepeng, keping tembaga berlubang dari negeri Tiongkok.',
         'Barang dari seberang lautan turun di pelabuhan-pelabuhan pesisir utara, lalu dibawa ke pedalaman lewat Sungai Brantas.'],
        ['Kalau kau mencari gerabah yang bagus, lihat buatan para perajin di timur jalan. Tanah liat di sini memang terkenal.'],
      ] },
      wira: { nama: 'Ki Wira', peran: 'Perajin bata dan genting (tokoh rekaan)', dialog: [
        ['Tanah liat kami cetak, jemur, lalu bakar sampai merah. Dari situlah gapura dan candi berdiri.',
         'Bata tidak sekadar ditumpuk. Kami gosokkan satu dengan yang lain sampai permukaannya rapat dan menyatu.',
         'Genting dan hiasan di bubungan atap juga dari tanah liat bakar. Orang kelak menyebutnya terakota.'],
        ['Rumah-rumah di sini berdiri di atas batur bata dan beratap genting. Pagar bata mengelilingi tiap pekarangan.'],
      ] },
      jaga: { nama: 'Ki Jaga', peran: 'Penjaga petirtaan (tokoh rekaan)', dialog: [
        ['Ini petirtaan, tempat air suci. Airnya mengalir lewat pancuran-pancuran batu.',
         'Bangunan di tengah kolam itu, kata para pendeta, melambangkan gunung suci Mahameru.',
         'Lewati titian di sisi selatan kalau ingin melihat dari dekat. Hati-hati, jangan sampai tercebur.'],
      ] },
      citra: { nama: 'Mbok Citra', peran: 'Petani (tokoh rekaan)', dialog: [
        ['Sawah kami hidup dari air. Di sekitar kota ada kanal-kanal dan kolam besar buatan manusia.',
         'Kolam luas di timur laut itu contohnya. Dindingnya bata, sama seperti bangunan lain di kota ini.',
         'Selepas panen, sebagian beras kami bawa ke pasar, sebagian lagi diserahkan sebagai pajak.'],
      ] },
      arya: { nama: 'Arya', peran: 'Murid pujangga (tokoh rekaan)', dialog: [
        ['Guruku bercerita tentang Mpu Prapanca, yang menggubah kakawin pujian bagi Sri Rajasanagara, raja kami yang juga dipanggil Hayam Wuruk.',
         'Di negeri ini pemeluk Siwa dan pemeluk Buddha hidup berdampingan. Para pujangga dari keduanya dihormati istana.',
         'Naiklah ke candi di utara kalau ingin melihat kota dari ketinggian.'],
        ['Mahapatih Gajah Mada mendampingi raja memerintah. Namanya dikenal sampai ke negeri-negeri jauh.'],
      ] },
    },
    misi: {
      judul: 'Kendi untuk Petirtaan',
      langkah: [
        { jenis: 'bicara', npc: 'sekar', teks: 'Temui Nyi Sekar di pasar',
          dialog: ['Kebetulan sekali kau lewat! Tiga kendi pesanan petirtaan tertinggal di sepanjang jalan waktu pedatiku oleng.',
                   'Tolong carikan ketiganya, lalu antarkan kepada Ki Jaga di petirtaan, di barat laut kota. Lihat tanda di peta kecilmu.'] },
        { jenis: 'kumpul', jumlah: 3, teks: 'Kumpulkan kendi yang tertinggal' },
        { jenis: 'bicara', npc: 'jaga', teks: 'Antarkan kendi kepada Ki Jaga di petirtaan',
          dialog: ['Ah, kendi dari Nyi Sekar. Terima kasih, penjelajah.',
                   'Gerabah seperti ini dibuat para perajin kota dari tanah liat yang sama dengan bata dan genting kami.',
                   'Semoga perjalananmu selamat. Kalau sudah puas berkeliling, kembalilah ke gerbang waktu di selatan.'] },
      ],
      selesai: 'Misi selesai! Kendi sudah sampai di petirtaan. Kuis menunggumu di gerbang pulang.',
    },
    kuis: [
      { t: 'Siapa pendiri Kerajaan Majapahit pada 1293?', p: ['Raden Wijaya', 'Hayam Wuruk', 'Gajah Mada', 'Mpu Tantular'], b: 0, j: 'Raden Wijaya mendirikan Majapahit pada 1293.' },
      { t: 'Kakawin yang digubah Mpu Prapanca pada 1365 dikenal sebagai…', p: ['Sutasoma', 'Nagarakretagama', 'Pararaton', 'Arjunawiwaha'], b: 1, j: 'Nagarakretagama (Desawarnana) digubah pada 1365, masa Hayam Wuruk.' },
      { t: 'Frasa “Bhinneka Tunggal Ika” berasal dari…', p: ['Prasasti di Candi Tikus', 'Nagarakretagama', 'Kakawin Sutasoma karya Mpu Tantular', 'Kitab hukum kerajaan'], b: 2, j: 'Frasa itu ada dalam Kakawin Sutasoma karya Mpu Tantular.' },
      { t: 'Bahan utama gapura dan candi di Trowulan adalah…', p: ['Batu andesit', 'Kayu jati', 'Bata merah', 'Batu kapur'], b: 2, j: 'Peninggalan Majapahit di Trowulan umumnya dari bata merah.' },
      { t: 'Alat tukar sehari-hari yang banyak beredar di Majapahit adalah…', p: ['Uang kepeng dari Tiongkok', 'Uang kertas', 'Koin emas Romawi', 'Kulit kerang saja'], b: 0, j: 'Uang kepeng tembaga dari Tiongkok dipakai luas.' },
    ],
  },

  // =====================================================================
  batavia: {
    nama: 'Batavia',
    zaman: 'Masa VOC',
    judul: 'Batavia, Kota Dagang VOC',
    tahun: '± 1660 M',
    abad: 'Abad ke-17',
    ikon: '⛵',
    warna: '#4aa3df',
    pengantar: 'Kota berbenteng di muara Ciliwung: kanal, gudang rempah, balai kota, dan kapal layar di pelabuhan.',
    tip: 'VOC didirikan pada 1602 dan merebut Jayakarta pada 1619, lalu membangun Batavia.',
    artefak: [
      { id: 'pala', ikon: '🌰', judul: 'Pala dari Banda', tag: 'Rempah',
        teks: 'Pala dan fuli (bunga pala) dahulu hanya tumbuh di Kepulauan Banda, Maluku. Untuk menguasai perdagangannya, VOC di bawah Jan Pieterszoon Coen menaklukkan Banda pada 1621 dengan kekerasan yang menewaskan atau mengusir sebagian besar penduduknya.' },
      { id: 'cengkih', ikon: '🌿', judul: 'Cengkih Maluku', tag: 'Rempah',
        teks: 'Cengkih berasal dari Maluku Utara, antara lain Ternate dan Tidore. VOC memaksakan monopoli: penanaman cengkih dipusatkan di Ambon dan sekitarnya, sedangkan pohon di tempat lain ditebang lewat pelayaran hongi.' },
      { id: 'peti', ikon: '📦', judul: 'Peti Berlambang VOC', tag: '1602–1799',
        teks: 'VOC (Vereenigde Oostindische Compagnie) didirikan di Belanda pada 1602 dan diberi hak monopoli dagang di Asia, bahkan hak berperang dan membuat perjanjian. VOC bangkrut dan dibubarkan pada 31 Desember 1799. Gudang rempahnya di tepi barat Kali Besar, dibangun mulai 1652, kini menjadi Museum Bahari.' },
      { id: 'kompas', ikon: '🧭', judul: 'Kompas Pelaut', tag: 'Jalur laut',
        teks: 'Kapal VOC berlayar dari Belanda mengitari Tanjung Harapan di ujung selatan Afrika untuk mencapai Batavia. Sekali jalan memakan waktu berbulan-bulan. Pada 1652 VOC mendirikan pos perbekalan di Tanjung Harapan, cikal bakal Cape Town.' },
      { id: 'keramik', ikon: '🏺', judul: 'Keramik Tiongkok', tag: 'Komunitas Tionghoa',
        teks: 'Orang Tionghoa berperan besar dalam kehidupan Batavia sebagai pedagang, tukang, dan pengusaha. Pada 1619 Souw Beng Kong diangkat menjadi Kapitan Tionghoa pertama, pemimpin komunitasnya di hadapan VOC.' },
      { id: 'meriam', ikon: '💣', judul: 'Peluru Meriam', tag: '1628 dan 1629',
        teks: 'Sultan Agung dari Mataram dua kali mengirim pasukan besar untuk merebut Batavia, pada 1628 dan 1629. Kedua pengepungan itu gagal, antara lain karena kekurangan perbekalan. J.P. Coen meninggal di Batavia pada 1629, saat pengepungan kedua.' },
      { id: 'balai', ikon: '🗝️', judul: 'Kunci Balai Kota', tag: 'Stadhuis',
        teks: 'Balai kota (Stadhuis) Batavia menjadi pusat pemerintahan dan pengadilan kota. Gedung yang masih berdiri sekarang diresmikan pada 1710, menggantikan balai kota yang lebih tua, dan sejak 1974 menjadi Museum Sejarah Jakarta di kawasan Kota Tua.' },
      { id: 'lentera', ikon: '🏮', judul: 'Lentera Pelabuhan', tag: '1527 dan 1619',
        teks: 'Sebelum Batavia, di muara Ciliwung ada pelabuhan Sunda Kelapa. Menurut tradisi, Fatahillah merebutnya pada 22 Juni 1527 dan menamainya Jayakarta; tanggal itu diperingati sebagai hari jadi Jakarta. Pada 30 Mei 1619 VOC di bawah J.P. Coen merebut Jayakarta dan mendirikan Batavia.' },
    ],
    npc: {
      salim: { nama: 'Bang Salim', peran: 'Kuli pelabuhan (tokoh rekaan)', dialog: [
        ['Dari pagi sampai petang kami memikul karung. Pala dan fuli dari Banda, cengkih dari Maluku, lada dari Sumatra dan Banten.',
         'Semua dikumpulkan di gudang-gudang itu dulu, baru dimuat ke kapal besar yang berlayar ke negeri Belanda.',
         'Upah kami kecil, tapi pelabuhan tak pernah sepi. Selalu ada kapal datang.'],
      ] },
      hendrik: { nama: 'Hendrik', peran: 'Juru tulis gudang Kompeni (tokoh rekaan)', dialog: [
        ['Semua dicatat. Berapa karung masuk, berapa keluar, dari kapal mana, untuk kapal mana.',
         'Kompeni memegang monopoli rempah. Siapa pun yang berdagang pala atau cengkih di luar Kompeni dianggap penyelundup.',
         'Gudang di tepi barat sungai ini baru beberapa tahun berdiri. Dindingnya tebal supaya rempah tetap kering.'],
      ] },
      lin: { nama: 'Nyonya Lin', peran: 'Pedagang Tionghoa (tokoh rekaan)', dialog: [
        ['Keluarga saya berdagang keramik, teh, dan kain. Banyak orang Tionghoa di kota ini jadi tukang kayu, tukang batu, atau pengusaha gula.',
         'Pemimpin kami disebut Kapitan. Dialah yang berurusan dengan para pembesar Kompeni.',
         'Jung dari Tiongkok datang mengikuti angin musim. Saat itulah pasar paling ramai.'],
      ] },
      maria: { nama: 'Maria', peran: 'Perempuan Mardijker (tokoh rekaan)', dialog: [
        ['Orang menyebut kami Mardijker, orang merdeka. Leluhur kami budak yang dibebaskan, banyak yang berasal dari pesisir India.',
         'Di rumah kami bercakap dalam bahasa Portugis kreol, bukan bahasa Belanda.',
         'Kota ini penuh orang dari mana-mana: Jawa, Bali, Bugis, Ambon, Tionghoa, Eropa. Banyak pula yang masih berstatus budak.'],
      ] },
      kasim: { nama: 'Pak Kasim', peran: 'Tukang perahu (tokoh rekaan)', dialog: [
        ['Kota ini dibangun mirip kota-kota di negeri Belanda: kanal lurus, rumah berderet, jembatan di sana-sini.',
         'Sungai Ciliwung diluruskan jadi kanal besar ini. Orang menyebutnya Kali Besar.',
         'Tapi di hawa sepanas ini kanal cepat dangkal dan keruh. Kami yang berperahu paling tahu.'],
      ] },
    },
    misi: {
      judul: 'Karung Rempah yang Tercecer',
      langkah: [
        { jenis: 'bicara', npc: 'salim', teks: 'Temui Bang Salim di dermaga',
          dialog: ['Celaka! Tiga karung rempah tercecer waktu gerobak kami terguling. Kalau juru tulis tahu, upahku dipotong.',
                   'Tolong carikan di sekitar dermaga dan tepi kanal, lalu serahkan ke Hendrik, juru tulis di antara dua gudang.'] },
        { jenis: 'kumpul', jumlah: 3, teks: 'Kumpulkan karung rempah yang tercecer' },
        { jenis: 'bicara', npc: 'hendrik', teks: 'Serahkan karung kepada Hendrik di gudang',
          dialog: ['Tiga karung, lengkap. Saya catat sebagai sudah diterima.',
                   'Rempah segenggam di Eropa harganya berlipat-lipat dari harga di sini. Karena itulah Kompeni menjaganya begitu ketat.',
                   'Urusanmu selesai. Gerbang waktumu ada di selatan kota, di seberang jembatan.'] },
      ],
      selesai: 'Misi selesai! Karung rempah sudah tercatat di gudang. Kuis menunggumu di gerbang pulang.',
    },
    kuis: [
      { t: 'VOC didirikan pada tahun…', p: ['1527', '1602', '1619', '1799'], b: 1, j: 'VOC didirikan di Belanda pada 1602.' },
      { t: 'Siapa yang memimpin VOC merebut Jayakarta pada 1619?', p: ['Fatahillah', 'Cornelis de Houtman', 'Jan Pieterszoon Coen', 'Souw Beng Kong'], b: 2, j: 'J.P. Coen merebut Jayakarta pada 30 Mei 1619 dan mendirikan Batavia.' },
      { t: 'Raja Mataram yang menyerang Batavia pada 1628 dan 1629 adalah…', p: ['Sultan Agung', 'Hayam Wuruk', 'Sultan Ageng Tirtayasa', 'Pangeran Diponegoro'], b: 0, j: 'Sultan Agung dua kali mengepung Batavia; keduanya gagal.' },
      { t: 'Pala yang diperebutkan VOC berasal dari…', p: ['Kepulauan Banda', 'Pulau Bali', 'Batavia', 'Tanjung Harapan'], b: 0, j: 'Pala dahulu hanya tumbuh di Kepulauan Banda, Maluku.' },
      { t: 'Gedung balai kota Batavia yang masih berdiri kini menjadi…', p: ['Museum Bahari', 'Museum Nasional', 'Museum Sejarah Jakarta', 'Istana Merdeka'], b: 2, j: 'Sejak 1974 gedung itu menjadi Museum Sejarah Jakarta.' },
    ],
  },

  // =====================================================================
  jakarta: {
    nama: 'Jakarta',
    zaman: 'Proklamasi',
    judul: 'Jakarta, 17 Agustus 1945',
    tahun: '17 Agustus 1945',
    abad: 'Abad ke-20',
    ikon: '🚩',
    warna: '#e04a4a',
    pengantar: 'Jumat pagi di bulan Ramadan. Orang-orang berkumpul di halaman rumah Jalan Pegangsaan Timur 56.',
    tip: 'Proklamasi kemerdekaan dibacakan sekitar pukul 10 pagi di Jalan Pegangsaan Timur 56.',
    artefak: [
      { id: 'naskah', ikon: '📄', judul: 'Teks Proklamasi', tag: 'Ejaan asli',
        teks: '“Proklamasi. Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja. Djakarta, hari 17 boelan 8 tahoen 05. Atas nama bangsa Indonesia, Soekarno/Hatta.” Ini ejaan naskah ketikan; “tahoen 05” adalah tahun 2605 menurut kalender Jepang.' },
      { id: 'mesintik', ikon: '⌨️', judul: 'Mesin Tik', tag: 'Dini hari 17 Agustus',
        teks: 'Teks proklamasi dirumuskan pada dini hari 17 Agustus 1945 di rumah Laksamana Muda Tadashi Maeda (kini Museum Perumusan Naskah Proklamasi, Jalan Imam Bonjol 1) oleh Soekarno, Mohammad Hatta, dan Achmad Soebardjo. Konsep tulisan tangan Soekarno lalu diketik oleh Sayuti Melik.' },
      { id: 'bendera', ikon: '🧵', judul: 'Kain Merah Putih', tag: 'Bendera Pusaka',
        teks: 'Bendera yang dikibarkan pada 17 Agustus 1945 dijahit oleh Fatmawati, istri Soekarno. Bendera itu kemudian dikenal sebagai Bendera Pusaka Sang Saka Merah Putih.' },
      { id: 'bambu', ikon: '🎋', judul: 'Tiang Bambu', tag: 'Pengibaran',
        teks: 'Bendera Merah Putih dikibarkan pada sebatang tiang bambu di halaman rumah. Pengibarnya Latief Hendraningrat, seorang perwira PETA, dibantu Suhud. Setelah bendera berkibar, hadirin menyanyikan lagu Indonesia Raya.' },
      { id: 'kamera', ikon: '📷', judul: 'Kamera Wartawan', tag: 'Foto bersejarah',
        teks: 'Foto pembacaan proklamasi dan pengibaran bendera yang kita kenal sekarang dibuat oleh Frans Mendur. Ia menyembunyikan negatif filmnya dari tentara Jepang dengan menguburnya di tanah, sedangkan film milik kakaknya, Alex Mendur, dirampas.' },
      { id: 'radio', ikon: '📻', judul: 'Radio', tag: '15 Agustus 1945',
        teks: 'Pada 15 Agustus 1945 Jepang menyerah kepada Sekutu. Kabar itu didengar para pemuda lewat siaran radio luar negeri, dan mereka mendesak agar kemerdekaan segera diproklamasikan. Sesudah proklamasi, beritanya disebarkan lewat radio, kantor berita, surat kabar, dan selebaran.' },
      { id: 'koran', ikon: '📰', judul: 'Selebaran Pemuda', tag: '16 Agustus 1945',
        teks: 'Pada 16 Agustus 1945 sekelompok pemuda membawa Soekarno dan Hatta ke Rengasdengklok, Karawang, agar keduanya segera memproklamasikan kemerdekaan tanpa menunggu Jepang. Malam itu keduanya kembali ke Jakarta setelah Achmad Soebardjo menjamin proklamasi diumumkan esok harinya.' },
      { id: 'kalender', ikon: '🗓️', judul: 'Kalender Agustus 1945', tag: 'Sesudahnya',
        teks: '17 Agustus 1945 jatuh pada hari Jumat di bulan Ramadan. Sehari kemudian, 18 Agustus 1945, PPKI mengesahkan Undang-Undang Dasar dan memilih Soekarno sebagai presiden serta Mohammad Hatta sebagai wakil presiden. Rumah Pegangsaan Timur 56 kini sudah tidak ada; di lokasinya berdiri Taman Proklamasi.' },
    ],
    npc: {
      darto: { nama: 'Darto', peran: 'Pemuda (tokoh rekaan)', dialog: [
        ['Jepang sudah menyerah kepada Sekutu dua hari yang lalu. Semua orang menunggu apa yang akan terjadi.',
         'Pagi ini orang berkumpul di halaman rumah nomor 56. Kabarnya kemerdekaan akan diumumkan di sini.',
         'Tidak ada panggung, tidak ada hiasan. Hanya serambi rumah, pengeras suara, dan sebatang tiang bambu.'],
      ] },
      sumirah: { nama: 'Bu Sumirah', peran: 'Pemilik warung (tokoh rekaan)', dialog: [
        ['Sekarang bulan puasa, Nak. Warung baru ramai menjelang berbuka.',
         'Zaman Jepang ini serba susah. Beras dijatah, gula dan minyak sulit dicari.',
         'Kalau benar kita merdeka hari ini, semoga anak-cucu tidak lagi merasakan susahnya.'],
      ] },
      karta: { nama: 'Pak Karta', peran: 'Tukang sepeda (tokoh rekaan)', dialog: [
        ['Sepeda itu harta sekarang. Ban susah dicari, jadi ditambal berkali-kali.',
         'Kain juga langka. Banyak orang di kampung terpaksa memakai baju dari karung goni.',
         'Tiga setengah tahun di bawah Jepang rasanya lebih lama dari itu.'],
      ] },
      reso: { nama: 'Mbah Reso', peran: 'Warga sepuh (tokoh rekaan)', dialog: [
        ['Aku lahir di zaman Belanda, Le. Kota ini dulu bernama Batavia.',
         'Tahun 1942 Belanda menyerah dan Jepang datang. Nama kota diganti jadi Jakarta.',
         'Sudah lama sekali orang membicarakan kemerdekaan. Aku tak menyangka masih sempat menyaksikannya.'],
      ] },
      siti: { nama: 'Siti', peran: 'Pelajar (tokoh rekaan)', dialog: [
        ['Di sekolah kami diwajibkan belajar bahasa Jepang dan senam pagi yang disebut taiso.',
         'Setiap pagi kami disuruh membungkuk ke arah Tokyo. Namanya seikerei.',
         'Bahasa Belanda dilarang, jadi bahasa Indonesia makin banyak dipakai di sekolah dan kantor.'],
      ] },
    },
    misi: {
      judul: 'Kabar untuk Tetangga',
      langkah: [
        { jenis: 'bicara', npc: 'darto', teks: 'Temui Darto di depan rumah nomor 56',
          dialog: ['Kau datang tepat waktu. Sebentar lagi acaranya dimulai, tapi banyak tetangga belum tahu.',
                   'Tolong kabari Bu Sumirah di warung, Pak Karta di bengkel sepeda, dan Mbah Reso di taman timur. Setelah itu kembalilah ke halaman.'] },
        { jenis: 'bicara', npc: 'sumirah', teks: 'Kabari Bu Sumirah di warung',
          dialog: ['Di rumah nomor 56? Sekarang juga? Baik, Nak, warung saya tutup dulu.'] },
        { jenis: 'bicara', npc: 'karta', teks: 'Kabari Pak Karta di bengkel sepeda',
          dialog: ['Kemerdekaan diumumkan pagi ini? Saya segera ke sana. Sepeda-sepeda ini bisa menunggu.'] },
        { jenis: 'bicara', npc: 'reso', teks: 'Kabari Mbah Reso di taman timur',
          dialog: ['Hari ini juga? Tuntun aku pelan-pelan nanti, Le. Aku ingin melihatnya dengan mataku sendiri.'] },
        { jenis: 'zona', teks: 'Kembali ke halaman rumah nomor 56', x: 0, z: 3, r: 7,
          narasi: ['Sekitar pukul 10 pagi, Jumat, 17 Agustus 1945. Di serambi rumah Jalan Pegangsaan Timur 56, Ir. Soekarno, didampingi Drs. Mohammad Hatta, membacakan teks Proklamasi.',
                   'Bendera Merah Putih yang dijahit Fatmawati dikibarkan pada tiang bambu oleh Latief Hendraningrat dibantu Suhud. Hadirin menyanyikan Indonesia Raya.',
                   'Upacara berlangsung sederhana dan singkat. Kabar kemerdekaan lalu menyebar lewat radio, surat kabar, selebaran, dan dari mulut ke mulut.'] },
      ],
      selesai: 'Misi selesai! Merah Putih berkibar. Kuis menunggumu di gerbang pulang.',
    },
    kuis: [
      { t: 'Di mana teks Proklamasi dibacakan pada 17 Agustus 1945?', p: ['Lapangan Ikada', 'Jalan Pegangsaan Timur 56', 'Rengasdengklok', 'Rumah Laksamana Maeda'], b: 1, j: 'Proklamasi dibacakan di serambi rumah Jalan Pegangsaan Timur 56, Jakarta.' },
      { t: 'Siapa yang mengetik naskah Proklamasi?', p: ['Sayuti Melik', 'Achmad Soebardjo', 'Frans Mendur', 'Latief Hendraningrat'], b: 0, j: 'Konsep tulisan tangan Soekarno diketik oleh Sayuti Melik.' },
      { t: 'Bendera Merah Putih yang dikibarkan hari itu dijahit oleh…', p: ['S.K. Trimurti', 'Fatmawati', 'R.A. Kartini', 'Cut Nyak Dhien'], b: 1, j: 'Bendera Pusaka dijahit oleh Fatmawati.' },
      { t: 'Apa yang terjadi pada 16 Agustus 1945?', p: ['Jepang menyerah kepada Sekutu', 'PPKI mengesahkan UUD', 'Soekarno dan Hatta dibawa pemuda ke Rengasdengklok', 'Bendera Pusaka dijahit'], b: 2, j: 'Peristiwa Rengasdengklok terjadi pada 16 Agustus 1945.' },
      { t: 'Foto-foto peristiwa Proklamasi yang kita kenal dibuat oleh…', p: ['Sayuti Melik', 'Suhud', 'Tadashi Maeda', 'Frans Mendur'], b: 3, j: 'Frans Mendur menyelamatkan negatif fotonya dengan menguburnya.' },
    ],
  },
};
