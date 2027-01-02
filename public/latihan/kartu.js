// Daftar sesi dan kartu "Ingat lagi". Cara mengisi dijelaskan di belajar.js.
// Pembuat gambar untuk soal deret gambar. Bidang setiap ubin 60 x 60.
window.GAMBAR = (function () {
  var T = '#26243b', B = '#1d6fe0';
  function bingkai(isi, x) { return '<g transform="translate(' + x + ' 2)"><rect x="1" y="1" width="58" height="58" rx="7" fill="#fff" stroke="' + T + '" stroke-width="1.5"/>' + isi + '</g>'; }
  function putar(d, isi) { return '<g transform="rotate(' + d + ' 30 30)">' + isi + '</g>'; }
  return {
    // panah ke atas = 0, searah jarum jam
    panah: function (d) { return putar(d, '<path d="M30 50V16" stroke="' + B + '" stroke-width="5" fill="none"/><path d="M30 7L42 23H18Z" fill="' + B + '"/>'); },
    // huruf F, dipakai karena bayangan cerminnya berbeda
    f: function (d, cermin) { return putar(d, '<path d="M22 48V13H42M22 29H37" stroke="' + B + '" stroke-width="7" fill="none"' + (cermin ? ' transform="translate(60 0) scale(-1 1)"' : '') + '/>'); },
    // petak 3 x 3, nomor 0-8 dari kiri atas
    petak: function (p, q) {
      var s = '';
      for (var i = 0; i < 9; i++) s += '<rect x="' + (9 + i % 3 * 14) + '" y="' + (9 + Math.floor(i / 3) * 14) + '" width="14" height="14" stroke="' + T + '" fill="' + (i === p ? B : i === q ? '#f2a900' : '#fff') + '"/>';
      return s;
    },
    titik: function (n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (15 + i % 3 * 15) + '" cy="' + (15 + Math.floor(i / 3) * 15) + '" r="5" fill="' + B + '"/>'; return s; },
    // jarum dalam lingkaran (kuning bila penuh) dengan n titik di bawahnya
    jarum: function (d, n, penuh) {
      var s = '<circle cx="30" cy="24" r="18" fill="' + (penuh ? '#ffd25e' : '#fff') + '" stroke="' + T + '" stroke-width="2"/><g transform="rotate(' + d + ' 30 24)"><path d="M30 24V13" stroke="' + B + '" stroke-width="4.5"/><path d="M30 7L37 17H23Z" fill="' + B + '"/></g><circle cx="30" cy="24" r="3" fill="' + T + '"/>';
      for (var i = 0; i < (n || 0); i++) s += '<circle cx="' + (30 + (i - (n - 1) / 2) * 10) + '" cy="51" r="3.6" fill="' + T + '"/>';
      return s;
    },
    // segi-n beraturan (0 = lingkaran), biru bila penuh, boleh berisi bangun kecil segi-dalam
    bangun: function (n, penuh, dalam) {
      function segi(n, r, isi) {
        if (!n) return '<circle cx="30" cy="30" r="' + r + '" fill="' + isi + '" stroke="' + T + '" stroke-width="2"/>';
        var s = [], awal = n === 4 ? -Math.PI / 4 : -Math.PI / 2;
        for (var i = 0; i < n; i++) s.push((30 + r * Math.cos(awal + i * 2 * Math.PI / n)).toFixed(1) + ',' + ((n === 3 ? 30 + r / 5 : 30) + r * Math.sin(awal + i * 2 * Math.PI / n)).toFixed(1));
        return '<polygon points="' + s.join(' ') + '" fill="' + isi + '" stroke="' + T + '" stroke-width="2" stroke-linejoin="round"/>';
      }
      return segi(n, 24, penuh ? B : '#fff') + (dalam === undefined ? '' : segi(dalam, 8.5, B));
    },
    // a : b = c : ?
    analogi: function (a, b, c) {
      function tanda(x, s) { return '<text x="' + x + '" y="39" font-size="22" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">' + s + '</text>'; }
      return '<svg class="gb" viewBox="-1 0 302 64" role="img" aria-label="Gambar 1 berbanding gambar 2 sama dengan gambar 3 berbanding tanda tanya">' + bingkai(a, 0) + tanda(70, ':') + bingkai(b, 80) + tanda(150, '=') + bingkai(c, 160) + tanda(230, ':') +
        bingkai('<text x="30" y="40" font-size="28" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">?</text>', 240) + '</svg>';
    },
    // matriks 3 x 3: a berisi 8 gambar, kotak terakhir bertanda tanya
    matriks: function (a) {
      var s = a.concat('<text x="30" y="40" font-size="28" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">?</text>').map(function (x, i) { return '<g transform="translate(0 ' + Math.floor(i / 3) * 64 + ')">' + bingkai(x, i % 3 * 64) + '</g>'; }).join('');
      return '<svg class="gb" viewBox="-42 0 272 192" role="img" aria-label="Matriks gambar tiga baris tiga kolom, kotak kanan bawah kosong">' + s + '</svg>';
    },
    // jaring-jaring: baris teks, '.' kosong, '#' kotak polos, huruf ditulis di kotaknya. besar = gambar soal, selain itu pilihan
    jaring: function (a, besar) {
      var s = '', w = Math.max.apply(null, a.map(function (x) { return x.length; }));
      a.forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c !== '.') s += '<rect x="' + x * 30 + '" y="' + y * 30 + '" width="30" height="30" fill="#d9e9ff" stroke="' + T + '" stroke-width="2"/>' + (c === '#' ? '' : '<text x="' + (x * 30 + 15) + '" y="' + (y * 30 + 21) + '" font-size="16" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">' + c + '</text>'); }); });
      w *= 30;
      var t = a.length * 30;
      return besar ? '<svg class="gb" viewBox="' + (w / 2 - 115) + ' -2 230 ' + (t + 4) + '" role="img" aria-label="Jaring-jaring: ' + a.join(', ') + '">' + s + '</svg>'
        : '<svg class="jj" viewBox="' + (w / 2 - 77) + ' ' + (t / 2 - 47) + ' 154 94" role="img" aria-label="pilihan gambar">' + s + '</svg>';
    },
    ubin: function (isi) { return '<svg viewBox="0 0 60 64" role="img" aria-label="pilihan gambar">' + bingkai(isi, 0) + '</svg>'; },
    deret: function (a, tanpaTanya) {
      var n = a.length + (tanpaTanya ? 0 : 1);
      return '<svg class="gb" viewBox="-1 0 ' + (n * 64 - 2) + ' 64" role="img" aria-label="Deret ' + a.length + ' gambar">' + a.map(function (x, i) { return bingkai(x, i * 64); }).join('') +
        (tanpaTanya ? '' : bingkai('<text x="30" y="40" font-size="28" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">?</text>', a.length * 64)) + '</svg>';
    },
  };
})();
window.DAFTAR_SESI = [
  { n: 1, ikon: '🏛️', judul: 'Pancasila dalam kasus', ket: 'Menentukan sila dari sebuah kejadian' },
  { n: 2, ikon: '🍕', judul: 'Perempatan dan perdelapanan', ket: '12,5%, 37,5%, 62,5%, dan teman-temannya' },
  { n: 3, ikon: '⚖️', judul: 'UUD 1945: siapa berwenang apa', ket: 'DPR, Presiden, MA, MK, dan lainnya' },
  { n: 4, ikon: '⭕', judul: 'Semua, sebagian, tidak ada', ket: 'Menarik kesimpulan dengan lingkaran' },
  { n: 5, ikon: '🇮🇩', judul: 'Paskibraka dan simbol negara', ket: 'Bendera, Garuda, dan alasannya',
    tryout: { judul: 'Try Out 1: Paskibra Paket 1', ket: '50 soal, 75 menit, sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-01' } },
  { n: 6, ikon: '🗺️', judul: 'NKRI dan otonomi daerah', ket: 'Mana urusan pusat, mana urusan daerah' },
  { n: 7, ikon: '🏷️', judul: 'Persen naik, turun, bertingkat', ket: 'Diskon di atas diskon dan harga yang kembali' },
  { n: 8, ikon: '🎶', judul: 'Bhinneka Tunggal Ika dalam kasus', ket: 'Bersikap di tengah perbedaan' },
  { n: 9, ikon: '➡️', judul: 'Jika-maka dan kebalikannya', ket: 'Maju apa adanya, mundur membawa "tidak"' },
  { n: 10, ikon: '🔢', judul: 'Deret angka: selisih dan kali', ket: 'Tiga pertanyaan untuk menemukan polanya',
    tryout: { judul: 'Try Out 2: Paskibra Paket 2', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-02' } },
  { n: 11, ikon: '🌊', judul: 'Wawasan Nusantara dan laut', ket: '12 - 24 - 200: rumah, gerbang, kebun' },
  { n: 12, ikon: '🧩', judul: 'Deret gambar: satu perubahan', ket: 'Mengubah gambar menjadi angka' },
  { n: 13, ikon: '🔥', judul: 'Sejarah: sebab dan akibat', ket: 'Jerami kering dan korek api' },
  { n: 14, ikon: '🔗', judul: 'Analogi kata', ket: 'Mencari hubungan yang kembar' },
  { n: 15, ikon: '🕐', judul: 'Pertigaan, perenaman, perlimaan', ket: 'Menghitung pecahan dengan jam dinding',
    tryout: { judul: 'Try Out 3: Paskibra Paket 3', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-03' } },
  { n: 16, ikon: '💰', judul: 'Kali dan bagi 5, 25, 125', ket: 'Tukar dengan uang yang lebih besar' },
  { n: 17, ikon: '👯', judul: 'Deret gambar: dua perubahan', ket: 'Ikuti satu ciri, langsung coret' },
  { n: 18, ikon: '☂️', judul: 'Gagasan utama bacaan', ket: 'Mencari payung yang menaungi semua kalimat' },
  { n: 19, ikon: '🪜', judul: 'Deret berselang dan bertingkat', ket: 'Lompat satu, atau selisih dari selisih' },
  { n: 20, ikon: '🪑', judul: 'Urutan duduk dan peringkat', ket: 'Gambar, lalu isi yang pasti dulu',
    tryout: { judul: 'Try Out 4: Paskibra Paket 4', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-04' } },
  { n: 21, ikon: '🟦', judul: 'Kuadrat 11 sampai 25', ket: 'Akhiran 5: kali tetangganya, tempel 25' },
  { n: 22, ikon: '🪞', judul: 'Analogi gambar', ket: 'Tiru perubahannya, bukan gambarnya' },
  { n: 23, ikon: '👣', judul: 'Tersurat dan tersirat', ket: 'Kalimat mana buktinya?' },
  { n: 24, ikon: '⛽', judul: 'Perbandingan senilai dan berbalik', ket: 'Naik bersama, atau satu naik satu turun?' },
  { n: 25, ikon: '🎩', judul: 'Inggris: subjek dan kata kerja', ket: 'Coret mulai dari "of"',
    tryout: { judul: 'Try Out 5: Paskibra Paket 5', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-05' } },
  { n: 26, ikon: '✂️', judul: 'Selisih kuadrat', ket: '52 × 48 tanpa menghitung panjang' },
  { n: 27, ikon: '🕵️', judul: 'Mencari yang berbeda', ket: 'Aturan yang dipatuhi tepat tiga gambar' },
  { n: 28, ikon: '🖊️', judul: 'Kalimat efektif dan ejaan', ket: 'Siapa pelakunya?' },
  { n: 29, ikon: '🚌', judul: 'Jarak, waktu, kecepatan', ket: 'Mendekat dijumlahkan, mengejar dikurangkan' },
  { n: 30, ikon: '⏳', judul: 'Inggris: waktu kejadian', ket: 'Foto lama atau jejak kaki?',
    tryout: { judul: 'Try Out 6: SKD Paket 1', ket: '110 soal, 100 menit, sebaiknya hari Minggu', url: '/tryout/skd-01' } },
  { n: 31, ikon: '🎯', judul: 'Menaksir dan membandingkan', ket: 'Angka ramah dulu, hitung belakangan' },
  { n: 32, ikon: '🔳', judul: 'Matriks gambar', ket: 'Siapa yang belum hadir di baris ini?' },
  { n: 33, ikon: '📏', judul: 'Fakta dan opini', ket: 'Dengan apa aku memeriksanya?' },
  { n: 34, ikon: '🚰', judul: 'Kerja bersama', ket: 'Jumlahkan hasil per jam, bukan waktunya' },
  { n: 35, ikon: '🚃', judul: 'Silogisme dua langkah', ket: 'Menyambung gerbong di kata yang sama',
    tryout: { judul: 'Try Out 7: TKA Matematika Paket 1', ket: 'Sebaiknya hari Minggu', url: '/tryout/tka-matematika-01' } },
  { n: 36, ikon: '📦', judul: 'Persamaan dari cerita', ket: 'Kotak yang belum dibuka di atas timbangan' },
  { n: 37, ikon: '🔄', judul: 'Putaran dan cermin', ket: 'Ikuti satu titik, periksa titik kedua' },
  { n: 38, ikon: '🚦', judul: 'Inggris: gagasan utama', ket: 'Mencari rambu however di tengah bacaan' },
  { n: 39, ikon: '🥛', judul: 'Rata-rata, median, data gabungan', ket: 'Meratakan air di lima gelas' },
  { n: 40, ikon: '🗓️', judul: 'Jadwal dan syarat', ket: 'Lolos dari semua penjaga pintu',
    tryout: { judul: 'Try Out 8: SKD Paket 2', ket: '110 soal, 100 menit, sebaiknya hari Minggu', url: '/tryout/skd-02' } },
  { n: 41, ikon: '📐', judul: 'Luas dan segitiga istimewa', ket: '3-4-5 dan keluarganya' },
  { n: 42, ikon: '🔎', judul: 'Pola dari data', ket: 'Kali selisihnya, lalu betulkan' },
  { n: 43, ikon: '🏠', judul: 'Menilai alasan dalam teks', ket: 'Atap yang indah perlu tiang yang kuat' },
  { n: 44, ikon: '🎲', judul: 'Peluang dan mencacah', ket: 'Koin tidak punya ingatan' },
  { n: 45, ikon: '🎁', judul: 'Jaring-jaring kubus', ket: 'Lompat satu, atau ujung huruf Z',
    tryout: { judul: 'Try Out 9: TKA Bahasa Indonesia Paket 1', ket: 'Sebaiknya hari Minggu', url: '/tryout/tka-bahasa-indonesia-01' } },
  { n: 46, ikon: '🧺', judul: 'Cukupkah datanya?', ket: 'Tutup satu, uji satu' },
  { n: 47, ikon: '🔤', judul: 'Inggris: kosakata dari konteks', ket: 'Tutup katanya, isi sendiri' },
  { n: 48, ikon: '📜', judul: 'Hukum terbaru dalam kasus', ket: 'Kapan, siapa, sengaja?' },
  { n: 49, ikon: '📊', judul: 'Tabel dan grafik', ket: 'Batang yang menipu' },
  { n: 50, ikon: '🧠', judul: 'Logika campuran', ket: 'Pilih alatnya dulu',
    tryout: { judul: 'Try Out 10: Akademik Polri Paket 1', ket: 'Sebaiknya hari Minggu', url: '/tryout/polri-akademik-01' } },
  { n: 51, ikon: '🥧', judul: 'Persen dua langkah', ket: 'Persen dari siapa?' },
  { n: 52, ikon: '⚔️', judul: 'P lawan Q', ket: 'Uji dengan 2, 1, 0, ½, −1' },
  { n: 53, ikon: '🤝', judul: 'TKP: pelayanan publik', ket: 'Selesai, Aturan, Tenang' },
  { n: 54, ikon: '🛶', judul: 'Kelompok dan giliran', ket: 'Yang tidak boleh bersama ditempatkan dulu' },
  { n: 55, ikon: '🚂', judul: 'Inggris: kalimat yang lengkap', ket: 'Menghitung lokomotif dan sambungan',
    tryout: { judul: 'Try Out 11: SKD Paket 3', ket: '110 soal, 100 menit, sebaiknya hari Minggu', url: '/tryout/skd-03' } },
  { n: 56, ikon: '🏃', judul: 'Faktor, kelipatan, dan sisa', ket: 'Bertemu lagi, atau dibagi rata?' },
  { n: 57, ikon: '🏭', judul: 'Analogi gambar: dua perubahan', ket: 'Tulis resepnya, lalu coret' },
  { n: 58, ikon: '🏡', judul: 'Pilar negara dalam kasus', ket: 'Apa yang retak kalau dibiarkan?' },
  { n: 59, ikon: '🧪', judul: 'Campuran dan larutan', ket: 'Hitung gulanya, bukan persennya' },
  { n: 60, ikon: '🔧', judul: 'Inggris: mencari kesalahan', ket: 'Empat pos pemeriksaan',
    tryout: { judul: 'Try Out 12: STAN TPA dan TBI Paket 1', ket: 'Sebaiknya hari Minggu', url: '/tryout/stan-tpa-tbi-01' } },
  { n: 61, ikon: '🎭', judul: 'Deret yang menyamar', ket: 'Lepas kostumnya dulu' },
  { n: 62, ikon: '🧭', judul: 'Bacaan panjang: menyimpulkan', ket: 'Tunjuk kalimatnya, periksa kekuatannya' },
  { n: 63, ikon: '🚣', judul: 'TKP: jejaring kerja dan sosial budaya', ket: 'Langsung, Ajak, Tujuan' },
  { n: 64, ikon: '🚩', judul: 'Barisan aritmetika', ket: 'Jumlah = banyak × tengah' },
  { n: 65, ikon: '🪧', judul: 'Inggris: kata penghubung', ket: 'Beri tanda + dan −',
    tryout: { judul: 'Try Out 13: Akademik Polri Paket 2', ket: 'Sebaiknya hari Minggu', url: '/tryout/polri-akademik-02' } },
  { n: 66, ikon: '🛣️', judul: 'Perjalanan dua tahap', ket: 'Jarak dan waktu dijumlahkan, laju tidak' },
  { n: 67, ikon: '🧿', judul: 'Ketidaksamaan gambar: dua aturan', ket: 'Tulis pasangannya, cari tiga lawan satu' },
  { n: 68, ikon: '🎖️', judul: 'Nasionalisme dan bela negara', ket: 'Untuk siapa, caranya, hasilnya' },
  { n: 69, ikon: '📦', judul: 'Volume dan perbesaran', ket: 'Panjang k, luas k², isi k³' },
  { n: 70, ikon: '🏹', judul: 'Silogisme tiga pernyataan', ket: 'Panah, titik berangkat, jalan',
    tryout: { judul: 'Try Out 14: SKD Paket 4', ket: 'Sebaiknya hari Minggu', url: '/tryout/skd-04' } },
  { n: 71, ikon: '🗂️', judul: 'Membandingkan dua tabel', ket: 'Cari kolom penghubungnya dulu' },
  { n: 72, ikon: '👣', judul: 'Inggris: yang tersirat', ket: 'Petunjuknya yang mana?' },
  { n: 73, ikon: '⚙️', judul: 'Fungsi: mesin angka', ket: 'Mundur: balik urutan, balik tanda' },
  { n: 74, ikon: '💻', judul: 'TKP: teknologi dan profesionalisme', ket: 'Tuntas, Aman, Jujur' },
  { n: 75, ikon: '🧤', judul: 'Putaran dan cermin campuran', ket: 'Genap biasa, ganjil terbalik',
    tryout: { judul: 'Try Out 15: PKN STAN TPA-TBI Paket 2', ket: 'Sebaiknya hari Minggu', url: '/tryout/stan-tpa-tbi-02' } },
  { n: 76, ikon: '🦠', judul: 'Barisan geometri dan bunga majemuk', ket: 'Ubah persen menjadi pengali' },
  { n: 77, ikon: '🕊️', judul: 'Bhinneka dan anti radikalisme', ket: 'Tolak, Tanya, Tolong' },
  { n: 78, ikon: '📈', judul: 'Garis lurus dan grafiknya', ket: 'Naik berapa setiap maju satu?' },
  { n: 79, ikon: '🪢', judul: 'Memperkuat dan memperlemah', ket: 'Beri tanda +, −, atau 0' },
  { n: 80, ikon: '👕', judul: 'Inggris: bentuk kata', ket: 'Lihat tetangganya',
    tryout: { judul: 'Try Out 16: UTBK SNBT Paket 1', ket: 'Sebaiknya hari Minggu', url: '/tryout/utbk-snbt-01' } },
];
window.KARTU_INGAT = (function () {
  var G = window.GAMBAR, u = G.ubin;
  return [
  { id: 's1-sila', sesi: 1, nama: 'Menentukan sila', v: [
    ['Musyawarah sebelum mengambil keputusan termasuk sila ...', 'keempat', ['kedua', 'ketiga', 'kelima'], 'Cara mengambil keputusan adalah urusan sila keempat.'],
    ['Warga menolak teman sekelas dipermalukan di depan umum. Sila yang dijaga adalah ...', 'kedua', ['pertama', 'ketiga', 'keempat'], 'Mempermalukan orang merendahkan martabat manusia.'],
    ['Dalam rapat, sebuah desa memutuskan membagi air irigasi menurut luas sawah. Isi keputusannya mencerminkan sila ...', 'kelima', ['ketiga', 'keempat', 'kedua'], 'Yang ditanya isinya, yaitu pembagian yang adil. Rapatnya memang sila keempat.'],
    ['Relawan membantu korban banjir di provinsi lain karena "kita satu bangsa". Alasan mereka mencerminkan sila ...', 'ketiga', ['kedua', 'kelima', 'keempat'], 'Menolong memang sila kedua, tetapi alasan yang disebut adalah persatuan bangsa.']] },
  { id: 's1-adil', sesi: 1, nama: 'Adil dan sama rata', v: [
    ['Adil menurut sila kelima berarti ...', 'sesuai hak dan kebutuhan', ['selalu sama banyak', 'menurut urutan datang', 'menurut suara terbanyak'], 'Sama banyak disebut sama rata, belum tentu adil.'],
    ['Kursi prioritas di bus disediakan untuk lansia dan ibu hamil. Kebijakan ini ...', 'adil karena melihat kebutuhan', ['tidak adil karena membedakan', 'tidak adil karena ongkosnya sama', 'adil karena kursinya banyak'], 'Kebutuhan mereka berbeda, jadi perlakuannya boleh berbeda.'],
    ['Dua pekerja mendapat upah sama, padahal seorang bekerja 8 jam dan seorang lagi 4 jam dengan hasil setengahnya. Pembagian itu ...', 'sama rata, tetapi belum adil', ['adil karena jumlahnya sama', 'adil karena pekerjaannya sama', 'tidak sama rata dan tidak adil'], 'Jumlahnya memang sama, tetapi tidak sesuai dengan kerjanya.'],
    ['Semua siswa mendapat waktu ujian 90 menit. Siswa tunanetra mendapat 120 menit. Tujuannya adalah ...', 'memberi kesempatan yang setara', ['memberi nilai yang lebih tinggi', 'membuat ujian lebih mudah', 'menyamakan semua hasil ujian'], 'Tambahan waktu mengimbangi hambatan, bukan menambah nilai.']] },
  { id: 's2-delapan', sesi: 2, nama: 'Keluarga perdelapanan', v: [
    ['3/8 = ... %', '37,5', ['30', '32,5', '38'], '3/8 = 25% + 12,5%.'],
    ['0,625 × 160 = ...', '100', ['96', '80', '120'], '0,625 = 5/8. 160 : 8 × 5 = 100.'],
    ['Tangki berisi 7/8 penuh. Setelah dipakai 15 liter, isinya 3/4. Isi tangki penuh adalah ... liter', '120', ['60', '90', '105'], '7/8 − 6/8 = 1/8. Jika 1/8 = 15, penuh = 120.'],
    ['Dari 800 pelamar, 37,5% gugur, lalu 20% dari sisanya gugur. Yang tersisa adalah ...', '400', ['340', '300', '460'], 'Sisa 5/8 × 800 = 500. Lalu 4/5 × 500 = 400. Persennya tidak boleh dijumlahkan.']] },
  { id: 's2-utuh', sesi: 2, nama: 'Cari pasangan yang menjadi utuh', v: [
    ['0,25 + 3/4 = ...', '1', ['0,28', '0,55', '1,25'], '1/4 + 3/4 = 1.'],
    ['12,5% × 72 + 7/8 × 72 = ...', '72', ['63', '81', '144'], '1/8 + 7/8 = 1, jadi hasilnya 72.'],
    ['0,375 × 64 + 3/8 × 16 = ...', '30', ['24', '36', '40'], 'Keduanya 3/8. Jadi 3/8 × 80 = 30.'],
    ['62,5% × 24 + 0,375 × 40 = ...', '30', ['24', '40', '64'], '5/8 × 24 = 15 dan 3/8 × 40 = 15. Angkanya berbeda, jadi tidak bisa langsung dijadikan satu utuh.']] },
  { id: 's3-uji', sesi: 3, nama: 'MA atau MK', v: [
    ['Undang-undang diuji terhadap UUD 1945 oleh ...', 'Mahkamah Konstitusi', ['Mahkamah Agung', 'Dewan Perwakilan Rakyat', 'Komisi Yudisial'], 'Yang melibatkan UUD dibawa ke Mahkamah Konstitusi.'],
    ['Peraturan gubernur dianggap melanggar undang-undang. Yang mengujinya ...', 'Mahkamah Agung', ['Mahkamah Konstitusi', 'MPR', 'DPD'], 'Peraturan di bawah undang-undang diuji Mahkamah Agung.'],
    ['Sebuah peraturan presiden dinilai melanggar undang-undang, dan penggugatnya datang ke MK. Kemungkinan terbesar MK akan ...', 'menyatakan tidak berwenang', ['mencabut peraturan itu', 'mengubah undang-undangnya', 'meminta DPR memutuskan'], 'Peraturan presiden diuji Mahkamah Agung, bukan MK.'],
    ['Perppu sudah disetujui DPR menjadi undang-undang. Warga menilainya bertentangan dengan UUD. Pengujiannya diajukan ke ...', 'Mahkamah Konstitusi', ['Mahkamah Agung', 'Dewan Perwakilan Daerah', 'Komisi Yudisial'], 'Statusnya sudah undang-undang dan diuji terhadap UUD, jadi MK.']] },
  { id: 's3-grasi', sesi: 3, nama: 'Presiden mendengar siapa', v: [
    ['Dalam memberi amnesti, Presiden memperhatikan pertimbangan ...', 'DPR', ['MA', 'MK', 'KY'], 'Amnesti dan abolisi → DPR.'],
    ['Seorang terpidana mengajukan pengurangan hukuman kepada Presiden. Presiden memperhatikan pertimbangan ...', 'MA', ['DPR', 'MPR', 'BPK'], 'Pengurangan hukuman adalah grasi → MA.'],
    ['Yang memberikan abolisi adalah ...', 'Presiden', ['DPR', 'MA', 'Jaksa Agung'], 'DPR hanya memberi pertimbangan. Pemberinya Presiden.'],
    ['Seseorang dituntut, lalu terbukti tidak bersalah. Presiden ingin memulihkan nama baiknya. Nama tindakan dan pihak yang didengar adalah ...', 'rehabilitasi, MA', ['rehabilitasi, DPR', 'amnesti, DPR', 'grasi, MA'], 'Memulihkan nama baik adalah rehabilitasi, dengan pertimbangan MA.']] },
  { id: 's4-balik', sesi: 4, nama: 'Jangan dibalik', v: [
    ['"Semua mawar adalah bunga." Yang pasti benar adalah ...', 'yang bukan bunga pasti bukan mawar', ['semua bunga adalah mawar', 'yang bukan mawar pasti bukan bunga', 'hanya mawar yang termasuk bunga'], 'Di luar lingkaran besar berarti di luar lingkaran kecil.'],
    ['Lawan dari "semua siswa hadir" adalah ...', 'ada siswa yang tidak hadir', ['tidak ada siswa yang hadir', 'sebagian siswa hadir', 'semua siswa terlambat'], 'Satu saja yang tidak hadir sudah menggugurkan "semua".'],
    ['"Semua pemenang berlatih keras." Dodi berlatih keras. Maka ...', 'Dodi belum tentu pemenang', ['Dodi pasti pemenang', 'Dodi pasti bukan pemenang', 'semua yang berlatih menang'], 'Kata "semua" tidak boleh dibalik.'],
    ['"Hanya anggota yang boleh masuk." Yang pasti benar adalah ...', 'semua yang boleh masuk adalah anggota', ['semua anggota sudah masuk', 'sebagian anggota dilarang masuk', 'bukan anggota boleh masuk bila diajak'], '"Hanya A yang B" sama dengan "semua B adalah A".']] },
  { id: 's4-coret', sesi: 4, nama: 'Coret kata yang sama', v: [
    ['Semua perawat sabar. Sebagian penyanyi adalah perawat. Jadi ...', 'sebagian penyanyi sabar', ['semua penyanyi sabar', 'semua yang sabar perawat', 'sebagian penyanyi tidak sabar'], 'Coret "perawat", ikuti yang lemah.'],
    ['Tidak ada pelaut yang takut air. Sebagian guru adalah pelaut. Jadi ...', 'sebagian guru tidak takut air', ['semua guru tidak takut air', 'sebagian guru takut air', 'tidak ada guru yang menjadi pelaut'], 'Ada "sebagian" dan "tidak" → sebagian ... tidak ...'],
    ['Sebagian atlet vegetarian. Sebagian vegetarian kidal. Jadi ...', 'tidak ada kesimpulan yang pasti', ['sebagian atlet kidal', 'semua atlet kidal', 'tidak ada atlet yang kidal'], 'Dua "sebagian" belum tentu bertemu.'],
    ['Semua taruna disiplin. Semua perawat disiplin. Jadi ...', 'tidak ada kesimpulan yang pasti', ['sebagian taruna perawat', 'semua taruna perawat', 'tidak ada taruna yang perawat'], 'Kata yang sama berada di belakang dua "semua", jadi jembatannya tidak kokoh.']] },
  { id: 's5-garuda', sesi: 5, nama: 'Garuda dan angkanya', v: [
    ['Jumlah bulu ekor Garuda Pancasila adalah ...', '8', ['17', '19', '45'], 'Ekor 8, seperti bulan Agustus.'],
    ['Lambang sila ketiga dan maknanya yang tepat adalah ...', 'pohon beringin, tempat bernaung', ['rantai, hubungan antarmanusia', 'kepala banteng, tempat berkumpul', 'padi kapas, kecukupan bersama'], 'Beringin besar menaungi banyak orang, seperti negara menaungi semua golongan.'],
    ['Jumlah seluruh pasukan dalam formasi pengibar bendera 17, 8, dan 45 adalah ...', '70', ['62', '65', '80'], '17 + 8 + 45 = 70.'],
    ['Jumlah bulu kedua sayap, ekor, pangkal ekor, dan leher Garuda adalah ...', '106', ['89', '70', '108'], '34 + 8 + 19 + 45 = 106. Sayapnya ada dua.']] },
  { id: 's5-bendera', sesi: 5, nama: 'Aturan bendera', v: [
    ['Perbandingan lebar dan panjang bendera Merah Putih adalah ...', '2 : 3', ['1 : 2', '3 : 4', '3 : 5'], 'Panjangnya satu setengah kali lebarnya.'],
    ['Bendera selebar 100 cm harus memiliki panjang ... cm', '150', ['120', '140', '200'], '100 × 3/2 = 150.'],
    ['Upacara segera dimulai, tetapi bendera yang tersedia luntur. Di kantor ada bendera lain yang baik. Petugas sebaiknya ...', 'mengganti dengan bendera yang baik', ['tetap memakai yang luntur agar tepat waktu', 'mengibarkan yang luntur setengah tiang', 'membatalkan upacara hari itu'], 'Bendera luntur tidak boleh dikibarkan, dan penggantinya tersedia.'],
    ['Kain bendera memiliki keliling 400 cm dengan perbandingan sesuai aturan. Ukurannya adalah ...', '80 × 120 cm', ['100 × 100 cm', '90 × 110 cm', '160 × 240 cm'], 'Lebar + panjang = 200 cm untuk 5 bagian, jadi satu bagian 40 cm. Lebar 2 bagian, panjang 3 bagian.']] },
  { id: 's6-pusat', sesi: 6, nama: 'Urusan pusat atau daerah', v: [
    ['Urusan yang sepenuhnya milik pemerintah pusat adalah ...', 'pertahanan', ['kesehatan', 'pendidikan', 'pariwisata'], 'Pertahanan termasuk enam urusan pusat. Yang lain dibagi dengan daerah.'],
    ['Sebuah SMA negeri kekurangan ruang kelas. Yang mengelola SMA negeri adalah ...', 'pemerintah provinsi', ['pemerintah kabupaten', 'pemerintah kecamatan', 'pemerintah desa'], 'SD dan SMP oleh kabupaten/kota, SMA dan SMK oleh provinsi.'],
    ['Wali kota ingin membentuk pengadilan sendiri agar perkara cepat selesai. Rencana ini ...', 'tidak boleh, yustisi urusan pusat', ['boleh, karena kota punya otonomi', 'boleh, bila DPRD kota menyetujuinya', 'tidak boleh, itu wewenang gubernur'], 'Yustisi atau peradilan termasuk enam urusan pusat.'],
    ['Enam urusan pusat adalah luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta ...', 'agama', ['pendidikan', 'kesehatan', 'kehutanan'], 'Agama termasuk urusan pusat. Ini yang paling sering terlupa.']] },
  { id: 's6-cara', sesi: 6, nama: 'Diserahkan, diwakili, ditugasi', v: [
    ['Penyerahan urusan pemerintahan dari pusat kepada daerah disebut ...', 'desentralisasi', ['dekonsentrasi', 'sentralisasi', 'federalisme'], 'Diserahkan → desentralisasi.'],
    ['Gubernur menjalankan tugas sebagai wakil pemerintah pusat. Asasnya adalah ...', 'dekonsentrasi', ['desentralisasi', 'tugas pembantuan', 'otonomi khusus'], 'Wakil pusat → dekonsentrasi.'],
    ['Kabupaten ditugasi pusat membangun irigasi yang tetap menjadi urusan pusat. Asasnya adalah ...', 'tugas pembantuan', ['desentralisasi', 'dekonsentrasi', 'otonomi penuh'], 'Urusannya tetap milik pusat, kabupaten hanya ditugasi.'],
    ['Kabupaten membuat aturan sendiri tentang pasar rakyat karena urusan itu sudah menjadi miliknya. Dasarnya adalah ...', 'desentralisasi', ['dekonsentrasi', 'tugas pembantuan', 'instruksi gubernur'], 'Urusannya sudah diserahkan, jadi daerah mengatur sendiri.']] },
  { id: 's7-tingkat', sesi: 7, nama: 'Kalikan sisanya', v: [
    ['Diskon 20% lalu 10% dari sisanya. Yang dibayar adalah ... dari harga awal', '72%', ['70%', '28%', '75%'], '0,8 × 0,9 = 0,72.'],
    ['Harga naik 10%, lalu naik lagi 10%. Kenaikan seluruhnya adalah ...', '21%', ['20%', '11%', '19%'], '1,1 × 1,1 = 1,21.'],
    ['Setelah didiskon 20%, harga buku menjadi Rp96.000. Harga awalnya ...', 'Rp120.000', ['Rp115.200', 'Rp116.000', 'Rp125.000'], '96.000 adalah 4/5 dari harga awal. 96.000 : 4 × 5 = 120.000.'],
    ['Peserta lomba naik 50%, lalu turun 40%. Dibandingkan dengan semula, peserta sekarang ...', 'turun 10%', ['naik 10%', 'tetap sama', 'turun 20%'], '1,5 × 0,6 = 0,9.']] },
  { id: 's7-balik', sesi: 7, nama: 'Naik lalu kembali', v: [
    ['Harga naik 25%. Agar kembali seperti semula, harga harus turun ...', '20%', ['25%', '15%', '30%'], 'Naik 1/4, kembali dengan turun 1/5.'],
    ['Harga turun 20%. Agar kembali seperti semula, harga harus naik ...', '25%', ['20%', '30%', '15%'], 'Turun 1/5, kembali dengan naik 1/4. Dari 80 ke 100 perlu 20/80.'],
    ['Setelah naik 50%, harga tiket menjadi Rp90.000. Harga semula adalah ...', 'Rp60.000', ['Rp45.000', 'Rp40.000', 'Rp75.000'], '90.000 adalah 3/2 dari harga semula. 90.000 × 2/3 = 60.000.'],
    ['Uang Ani 25% lebih banyak daripada uang Budi. Uang Budi lebih sedikit ... daripada uang Ani', '20%', ['25%', '75%', '80%'], 'Budi 100, Ani 125. Selisih 25 dari 125 adalah 1/5.']] },
  { id: 's8-sikap', sesi: 8, nama: 'Perbedaannya diapakan?', v: [
    ['Semboyan Bhinneka Tunggal Ika berasal dari kitab ...', 'Sutasoma', ['Negarakertagama', 'Pararaton', 'Arjunawiwaha'], 'Kakawin Sutasoma karya Mpu Tantular.'],
    ['Ketua kelas mengganti jadwal piket teman yang harus beribadah. Sikap ini menunjukkan ...', 'toleransi, karena memberi ruang', ['diskriminasi, karena membedakan', 'pilih kasih, karena tidak sama rata', 'ketidaktegasan, karena mengalah'], 'Menyesuaikan jadwal agar semua bisa ikut adalah menghormati perbedaan.'],
    ['Agar rukun, seorang siswa mengusulkan semua anggota mengikuti adat anggota terbanyak. Usul ini ...', 'kurang tepat, karena menghapus perbedaan', ['tepat, karena mengikuti suara terbanyak', 'tepat, karena persatuan berarti seragam', 'kurang tepat, karena adat harus dilarang'], 'Persatuan tidak dicapai dengan menghapus yang sedikit.'],
    ['Sekelompok warga memukuli seseorang dan menyebutnya "bagian dari adat kami". Sikap yang tepat adalah ...', 'melaporkannya, karena itu kekerasan', ['membiarkannya, karena adat harus dihormati', 'membiarkannya, agar warga tetap rukun', 'ikut serta, agar diterima oleh warga'], 'Menghormati perbedaan tidak berarti membiarkan kekerasan.']] },
  { id: 's8-istilah', sesi: 8, nama: 'Stereotip, diskriminasi, etnosentrisme', v: [
    ['Anggapan "semua orang dari kota itu pasti sombong" disebut ...', 'stereotip', ['toleransi', 'akulturasi', 'nasionalisme'], 'Menyamaratakan semua orang dalam pikiran → stereotip.'],
    ['Siswa dilarang ikut lomba karena sukunya. Ini disebut ...', 'diskriminasi', ['stereotip', 'etnosentrisme', 'asimilasi'], 'Sudah menjadi tindakan dan menyangkut hak → diskriminasi.'],
    ['"Tarian mereka aneh. Tarian kita yang benar." Ucapan ini menunjukkan ...', 'etnosentrisme', ['diskriminasi', 'nasionalisme', 'toleransi'], 'Budaya sendiri dijadikan ukuran untuk budaya lain.'],
    ['Guru memberi kursi depan kepada siswa yang penglihatannya lemah. Perlakuan berbeda ini ...', 'adil, karena sesuai kebutuhan', ['diskriminasi, karena membedakan', 'stereotip, karena menyamaratakan', 'tidak adil, karena tidak sama rata'], 'Tidak semua perbedaan perlakuan itu diskriminasi. Lihat alasannya.']] },
  { id: 's9-mundur', sesi: 9, nama: 'Maju dan mundur', v: [
    ['Jika lampu merah, mobil berhenti. Mobil tidak berhenti. Jadi ...', 'lampu tidak merah', ['lampu pasti merah', 'lampu pasti rusak', 'belum pasti'], 'Mundur membawa "tidak".'],
    ['Jika Dina sakit, ia tidak masuk sekolah. Hari ini Dina tidak masuk sekolah. Jadi ...', 'belum pasti Dina sakit', ['Dina pasti sakit', 'Dina pasti tidak sakit', 'Dina pasti membolos'], 'Bagian belakangnya terjadi, jadi jalannya buntu. Bisa ada sebab lain.'],
    ['"Jika lulus, ia merayakan." Kalimat yang maknanya sama adalah ...', 'jika tidak merayakan, ia tidak lulus', ['jika merayakan, ia lulus', 'jika tidak lulus, ia tidak merayakan', 'ia lulus, tetapi tidak merayakan'], 'Balik urutannya dan beri "tidak" pada keduanya.'],
    ['Jika rajin, maka pandai. Jika pandai, maka lulus. Eko tidak lulus. Jadi ...', 'Eko tidak rajin', ['Eko rajin, tetapi tidak pandai', 'Eko pandai, tetapi tidak rajin', 'belum pasti Eko rajin'], 'Mundur di sepanjang rantai: tidak lulus → tidak pandai → tidak rajin.']] },
  { id: 's9-lawan', sesi: 9, nama: 'Lawan jika-maka dan "hanya jika"', v: [
    ['Lawan dari "jika hujan, maka jalan macet" adalah ...', 'hujan, tetapi jalan tidak macet', ['jika tidak hujan, jalan tidak macet', 'tidak hujan, tetapi jalan macet', 'jika jalan macet, maka hujan'], 'Janjinya dilanggar bila A terjadi, tetapi B tidak.'],
    ['"Peserta lulus hanya jika nilainya 70 atau lebih." Eka lulus. Jadi ...', 'nilai Eka 70 atau lebih', ['nilai Eka tepat 70', 'nilai Eka di bawah 70', 'belum pasti nilai Eka'], 'Lulus → nilainya 70 atau lebih.'],
    ['"Peserta lulus hanya jika nilainya 70 atau lebih." Nilai Fajar 85. Jadi ...', 'belum pasti Fajar lulus', ['Fajar pasti lulus', 'Fajar pasti tidak lulus', 'Fajar lulus dengan pujian'], 'Nilai itu syaratnya, belum tentu cukup. Mungkin ada syarat lain.'],
    ['"Lampu menyala jika dan hanya jika sakelar ditekan." Lampu menyala. Jadi ...', 'sakelar pasti ditekan', ['belum pasti sakelar ditekan', 'sakelar pasti tidak ditekan', 'sakelar pasti rusak'], '"Jika dan hanya jika" berlaku dua arah.']] },
  { id: 's10-selisih', sesi: 10, nama: 'Deret: ukur selisihnya', v: [
    ['50, 43, 36, 29, ...', '22', ['21', '23', '24'], 'Selisihnya − 7 terus.'],
    ['1, 2, 4, 7, 11, ...', '16', ['15', '17', '18'], 'Selisihnya 1, 2, 3, 4, lalu 5.'],
    ['80, 78, 74, 68, ...', '60', ['62', '58', '64'], 'Selisihnya − 2, − 4, − 6, lalu − 8.'],
    ['Hari ke-1 Rama berlari 2 km, lalu 2,5 km, lalu 3 km, dan seterusnya. Jarak pada hari ke-9 adalah ... km', '6', ['6,5', '5,5', '4,5'], 'Dari hari 1 ke hari 9 ada 8 tambahan. 2 + 8 × 0,5 = 6.']] },
  { id: 's10-kali', sesi: 10, nama: 'Deret: melonjak berarti kali', v: [
    ['5, 10, 20, 40, ...', '80', ['60', '70', '100'], 'Selalu × 2.'],
    ['243, 81, 27, 9, ...', '3', ['0', '6', '1'], 'Selalu dibagi 3.'],
    ['2, 5, 11, 23, ...', '47', ['46', '35', '45'], '× 2 + 1. Selisihnya 3, 6, 12, lalu 24.'],
    ['Bakteri bertambah dua kali lipat setiap jam dan memenuhi cawan pada jam ke-10. Cawan terisi setengah pada jam ke- ...', '9', ['5', '8', '6'], 'Mundur satu jam berarti dibagi dua.']] },
  { id: 's11-jarak', sesi: 11, nama: 'Rumah, gerbang, kebun', v: [
    ['Lebar laut teritorial Indonesia adalah ... mil laut', '12', ['3', '24', '200'], '12 rumah, 24 gerbang, 200 kebun.'],
    ['Lokasi 90 mil laut dari garis pangkal termasuk ...', 'ZEE', ['laut teritorial', 'zona tambahan', 'laut lepas'], 'Lebih dari 24, tetapi belum 200.'],
    ['Kapal dagang asing melintas di ZEE Indonesia tanpa mengambil apa pun. Tindakan itu ...', 'boleh, karena hanya lewat', ['dilarang, karena itu wilayah kita', 'dilarang, karena tanpa paspor', 'boleh, karena ZEE laut lepas'], 'Di ZEE yang menjadi hak kita adalah kekayaan alamnya, bukan jalannya.'],
    ['Kapal asing mengebor minyak tanpa izin, 60 mil laut dari garis pangkal Indonesia. Tindakan itu ...', 'melanggar hak Indonesia di ZEE', ['sah, karena di luar 12 mil laut', 'sah, karena di luar zona tambahan', 'melanggar kedaulatan laut teritorial'], '60 mil ada di ZEE, dan kekayaan alamnya hak Indonesia.']] },
  { id: 's11-satu', sesi: 11, nama: 'Wawasan Nusantara', v: [
    ['Bagi negara kepulauan, laut dipandang sebagai ... pulau-pulau', 'penghubung', ['pemisah', 'pembatas', 'penghalang'], 'Laut menyatukan pulau-pulau kita.'],
    ['Laut antarpulau dinyatakan sebagai wilayah Indonesia melalui ...', 'Deklarasi Djuanda', ['Perjanjian Renville', 'Dekrit Presiden', 'Sumpah Pemuda'], 'Deklarasi Djuanda, 13 Desember 1957.'],
    ['Listrik dari satu provinsi dialirkan ke provinsi lain yang kekurangan. Ini mencerminkan kesatuan ...', 'ekonomi', ['politik', 'sosial budaya', 'pertahanan keamanan'], 'Kekayaan daerah dipakai untuk kemakmuran bersama.'],
    ['Pulau kecil di perbatasan diserang. Warga pulau lain berkata, "Itu bukan urusan kami." Sikap ini mengabaikan kesatuan ...', 'pertahanan keamanan', ['sosial budaya', 'ekonomi', 'politik'], 'Ancaman di satu pulau adalah ancaman bagi semua.']] },
  { id: 's12-putar', sesi: 12, nama: 'Panah dan putaran', v: [
    ['Panah menunjuk ke atas, lalu diputar 90° searah jarum jam. Sekarang panah menunjuk ke ...', 'kanan', ['kiri', 'bawah', 'atas'], 'Seperti jarum jam dari angka 12 ke 3.'],
    ['Gambar berikutnya adalah ...', u(G.panah(315)), [u(G.panah(0)), u(G.panah(270)), u(G.panah(135))], 'Berputar 45° setiap langkah: 135, 180, 225, 270, lalu 315.', G.deret([G.panah(135), G.panah(180), G.panah(225), G.panah(270)])],
    ['Panah menunjuk ke atas dan diputar 45° searah jarum jam sebanyak enam kali. Sekarang panah menunjuk ke ...', 'kiri', ['kanan', 'bawah', 'atas'], '6 × 45° = 270°, seperti jarum jam di angka 9.'],
    ['Gambar yang merupakan hasil memutar huruf di atas, bukan mencerminkannya, adalah ...', u(G.f(90)), [u(G.f(0, true)), u(G.f(90, true)), u(G.f(180, true))], 'Tiga yang lain adalah cermin. Diputar sejauh apa pun, bentuk cermin tidak tercapai.', G.deret([G.f(0)], true)]] },
  { id: 's12-ikuti', sesi: 12, nama: 'Ikuti satu benda', v: [
    ['Gambar berikutnya adalah ...', u(G.petak(7)), [u(G.petak(4)), u(G.petak(6)), u(G.petak(5))], 'Kotak berjalan di pinggir, satu petak setiap langkah.', G.deret([G.petak(1), G.petak(2), G.petak(5), G.petak(8)])],
    ['Pola merah, putih, biru berulang terus. Gambar ke-20 berwarna ...', 'putih', ['merah', 'biru', 'merah atau biru'], '20 : 3 = 6 sisa 2. Warna kedua dalam pola adalah putih.'],
    ['Gambar berikutnya adalah ...', u(G.petak(2)), [u(G.petak(3)), u(G.petak(0)), u(G.petak(8))], 'Langkahnya 1, 2, 3, lalu 4 petak mengelilingi pinggir.', G.deret([G.petak(0), G.petak(1), G.petak(5), G.petak(6)])],
    ['Bola berjalan mengelilingi 8 petak, 3 petak setiap langkah. Setelah 8 langkah, bola berada di ...', 'petak semula', ['petak seberangnya', 'satu petak setelah awal', 'tiga petak setelah awal'], '8 × 3 = 24 petak, yaitu tepat 3 putaran penuh.']] },
  { id: 's13-sebab', sesi: 13, nama: 'Jerami dan korek api', v: [
    ['Kejadian yang langsung menyulut sebuah peristiwa disebut ...', 'pemicu', ['dampak', 'tujuan', 'latar belakang'], 'Korek api adalah pemicu, jerami kering adalah latar belakang.'],
    ['Konstituante gagal menetapkan UUD baru. Akibatnya keluar ...', 'Dekrit Presiden', ['Perjanjian Renville', 'Sumpah Pemuda', 'Deklarasi Djuanda'], 'Dekrit Presiden 5 Juli 1959 memberlakukan kembali UUD 1945.'],
    ['Wilayah Republik menyempit dan pasukan Siliwangi hijrah. Ini akibat dari ...', 'Perjanjian Renville', ['Konferensi Meja Bundar', 'Dekrit Presiden', 'Proklamasi Kemerdekaan'], 'Perjanjian Renville, Januari 1948.'],
    ['"Ayam berkokok, lalu matahari terbit. Jadi kokok ayam menyebabkan matahari terbit." Kesalahannya adalah ...', 'menganggap urutan waktu sebagai sebab', ['membalik urutan kedua kejadian itu', 'menganggap pemicu sebagai latar belakang', 'memakai kata sebagian sebagai semua'], 'Terjadi lebih dulu belum tentu menjadi sebab.']] },
  { id: 's13-urut', sesi: 13, nama: 'Organisasi, persatuan, merdeka', v: [
    ['Budi Utomo berdiri pada tahun ...', '1908', ['1928', '1945', '1918'], '1908 organisasi, 1928 persatuan, 1945 merdeka.'],
    ['Sumpah Pemuda penting bagi kemerdekaan terutama karena ...', 'menyatukan pemuda berbagai daerah', ['mengusir tentara Jepang dari Jakarta', 'menetapkan undang-undang dasar negara', 'mengakhiri perang dengan tentara Inggris'], 'Perjuangan tidak lagi terpisah menurut daerah.'],
    ['UUD 1945 disahkan ...', 'sehari setelah Proklamasi', ['sehari sebelum Proklamasi', 'bersamaan dengan Proklamasi', 'setahun setelah Proklamasi'], 'PPKI mengesahkannya pada 18 Agustus 1945.'],
    ['Peristiwa yang terjadi paling akhir adalah ...', 'Dekrit Presiden', ['Deklarasi Djuanda', 'Perjanjian Renville', 'Konferensi Meja Bundar'], 'Renville 1948, KMB 1949, Djuanda 1957, Dekrit 1959.']] },
  { id: 's14-kalimat', sesi: 14, nama: 'Buat kalimatnya', v: [
    ['Pisau : memotong = pena : ...', 'menulis', ['tinta', 'buku', 'penulis'], 'Pisau dipakai untuk memotong. Pena dipakai untuk menulis.'],
    ['Kelalaian : kecelakaan = ... : ...', 'kerja keras : keberhasilan', ['keberhasilan : kerja keras', 'dokter : rumah sakit', 'perban : luka'], '"A dapat menyebabkan B."'],
    ['Bab : buku = ... : ...', 'babak : pertandingan', ['buku : perpustakaan', 'penulis : novel', 'pertandingan : babak'], 'Bab adalah pembagian isi buku. Babak adalah pembagian waktu pertandingan.'],
    ['Marah : murka = ... : ...', 'senang : gembira sekali', ['gembira sekali : senang', 'senang : sedih', 'tertawa : lucu'], 'Yang kedua searah, tetapi lebih kuat.']] },
  { id: 's14-arah', sesi: 14, nama: 'Periksa arahnya', v: [
    ['Dokter : rumah sakit = guru : ...', 'sekolah', ['murid', 'pelajaran', 'buku'], 'Orang dan tempat bekerjanya.'],
    ['Kayu : kursi = ... : ...', 'kain : baju', ['baju : kain', 'kursi : meja', 'paku : palu'], 'Bahan lalu hasil. "Baju : kain" terbalik.'],
    ['Kecebong : katak = ... : ...', 'ulat : kupu-kupu', ['kupu-kupu : ulat', 'katak : kolam', 'kucing : harimau'], '"A tumbuh menjadi B."'],
    ['Haus : minum = lapar : ...', 'makan', ['nasi', 'kenyang', 'dapur'], 'Kata kedua adalah tindakan untuk mengatasi yang pertama.']] },
  { id: 's15-tiga', sesi: 15, nama: 'Persen berekor ⅓ dan ⅔', v: [
    ['16⅔% sama dengan ...', '1/6', ['1/5', '1/7', '1/8'], '100 : 6 = 16⅔.'],
    ['33⅓% × 270 = ...', '90', ['81', '99', '89'], '33⅓% = 1/3.'],
    ['Dari 240 pelamar, 83⅓% lulus. Yang tidak lulus adalah ...', '40', ['200', '48', '30'], 'Yang tidak lulus 1/6 × 240 = 40.'],
    ['33% × 300 + 1/3 × 300 = ...', '199', ['200', '198', '201'], '33% × 300 = 99, sedangkan 1/3 × 300 = 100. Keduanya tidak sama.']] },
  { id: 's15-jam', sesi: 15, nama: 'Satu utuh = 60 menit', v: [
    ['Seperlima jam adalah ... menit', '12', ['10', '15', '20'], '60 : 5 = 12.'],
    ['1/4 + 1/6 = ...', '5/12', ['1/5', '7/12', '1/12'], '15 + 10 = 25 menit. 25/60 = 5/12.'],
    ['Ani mengerjakan 1/3 tugas dan Budi 2/5 tugas. Yang belum dikerjakan adalah ...', '4/15', ['11/15', '1/4', '5/8'], '20 + 24 = 44 menit. Sisanya 16/60 = 4/15.'],
    ['Yang paling besar di antara 3/5, 2/3, 7/12, dan 13/20 adalah ...', '2/3', ['13/20', '3/5', '7/12'], 'Dalam menit: 36, 40, 35, dan 39.']] },
  { id: 's16-kali', sesi: 16, nama: 'Kali 25 dan 125', v: [
    ['36 × 25 = ...', '900', ['800', '925', '950'], '36 : 4 = 9, tambah dua nol.'],
    ['64 × 125 = ...', '8.000', ['6.400', '7.500', '8.200'], '64 : 8 = 8, tambah tiga nol.'],
    ['Satu kardus berisi 125 buku. Isi 72 kardus adalah ... buku', '9.000', ['8.750', '9.250', '8.800'], '72 : 8 = 9, tambah tiga nol.'],
    ['1,7 × 125 + 6,3 × 125 = ...', '1.000', ['875', '1.125', '800'], 'Sama-sama dikali 125: 8 × 125 = 1.000.']] },
  { id: 's16-bagi', sesi: 16, nama: 'Bagi 5, 25, 125', v: [
    ['700 : 25 = ...', '28', ['24', '32', '35'], '7 ratusan × 4 = 28.'],
    ['430 : 5 = ...', '86', ['84', '88', '76'], '430 × 2 = 860, lalu hapus satu nol.'],
    ['3.000 : 125 = ...', '24', ['25', '20', '32'], '3 ribuan × 8 = 24.'],
    ['Sebanyak 630 telur dimasukkan ke kotak berisi 25 butir. Agar semua masuk, dibutuhkan ... kotak', '26', ['25', '24', '27'], '630 : 25 = 25,2. Sisa 5 telur tetap perlu satu kotak lagi.']] },
  { id: 's17-dua', sesi: 17, nama: 'Dua perubahan', v: [
    ['Gambar berikutnya adalah ...', u(G.jarum(270, 4)), [u(G.jarum(270, 3)), u(G.jarum(0, 4)), u(G.jarum(180, 4))], 'Jarum berputar 90°, titik bertambah satu.', G.deret([G.jarum(0, 1), G.jarum(90, 2), G.jarum(180, 3)])],
    ['Gambar berikutnya adalah ...', u(G.petak(5, 7)), [u(G.petak(7, 5)), u(G.petak(5, 6)), u(G.petak(8, 7))], 'Biru dan kuning sama-sama maju satu petak di pinggir, searah jarum jam.', G.deret([G.petak(0, 2), G.petak(1, 5), G.petak(2, 8)])],
    ['Gambar berikutnya adalah ...', u(G.jarum(135, 1, false)), [u(G.jarum(135, 1, true)), u(G.jarum(180, 1, false)), u(G.jarum(135, 2, false))], 'Jarum berputar 45°, titik berkurang satu, dan warna bergantian.', G.deret([G.jarum(0, 4, true), G.jarum(45, 3, false), G.jarum(90, 2, true)])],
    ['Gambar berikutnya adalah ...', u(G.jarum(90, 4, true)), [u(G.jarum(90, 4, false)), u(G.jarum(180, 4, true)), u(G.jarum(45, 4, true))], 'Jarum berputar 45°, 90°, 135°, lalu 180°: 270° + 180° = 450° = 90°. Warna bergantian, titik tetap.', G.deret([G.jarum(0, 4, true), G.jarum(45, 4, false), G.jarum(135, 4, true), G.jarum(270, 4, false)])]] },
  { id: 's17-temu', sesi: 17, nama: 'Kapan bertemu lagi?', v: [
    ['Lampu A berkedip tiap 4 detik dan lampu B tiap 6 detik. Keduanya berkedip bersama setiap ... detik', '12', ['24', '10', '18'], 'KPK 4 dan 6 adalah 12.'],
    ['Ali berenang tiap 9 hari dan Budi tiap 12 hari. Hari ini mereka bertemu di kolam. Mereka bertemu lagi ... hari kemudian', '36', ['108', '21', '27'], 'KPK 9 dan 12 adalah 36.'],
    ['Dua bel berbunyi bersama sekarang. Bel pertama berbunyi tiap 10 detik dan bel kedua tiap 15 detik. Dalam 1 menit berikutnya, keduanya berbunyi bersama ... kali lagi', '2', ['1', '4', '6'], 'KPK 30 detik. 60 : 30 = 2.'],
    ['Bus A berangkat tiap 15 menit dan bus B tiap 25 menit. Keduanya berangkat bersama pukul 06.00. Mereka berangkat bersama lagi pukul ...', '07.15', ['06.40', '07.00', '12.15'], 'KPK 15 dan 25 adalah 75 menit.']] },
  { id: 's18-payung', sesi: 18, nama: 'Mencari payungnya', v: [
    ['Kalimat yang menaungi semua kalimat lain dalam paragraf disebut kalimat ...', 'utama', ['penjelas', 'tanya', 'penutup'], 'Kalimat utama memuat gagasan utama.'],
    ['"Jalan menjadi licin. Jarak pandang memendek. Genangan menutupi lubang." Gagasan utamanya adalah ...', 'hujan membuat berkendara berbahaya', ['genangan air menutupi lubang jalan', 'pengendara dilarang keluar rumah', 'semua jalan berlubang harus diperbaiki'], 'Ketiganya menjelaskan bahaya berkendara saat hujan.'],
    ['Paragraf berisi tiga contoh, lalu kalimat "Dengan demikian, ...". Gagasan utamanya kemungkinan besar ada di ...', 'kalimat terakhir', ['kalimat pertama', 'contoh kedua', 'judulnya saja'], '"Dengan demikian" menandai kesimpulan.'],
    ['"Banyak orang mengira hiu suka memangsa manusia. Namun, serangan hiu sangat jarang, dan sering terjadi karena hiu salah mengenali." Gagasan utamanya adalah ...', 'hiu tidak seberbahaya anggapan orang', ['hiu suka memangsa manusia', 'hiu sering salah mengenali manusia', 'semua hewan laut aman bagi manusia'], 'Pikiran penulis ada setelah "namun".']] },
  { id: 's18-tipu', sesi: 18, nama: 'Pilihan yang menipu', v: [
    ['Pilihan yang isinya benar, tetapi hanya berasal dari satu kalimat penjelas, disebut ...', 'terlalu sempit', ['terlalu luas', 'tidak ada di teks', 'paling tepat'], 'Ia tidak menaungi kalimat yang lain.'],
    ['Paragraf membahas manfaat bersepeda bagi jantung. Pilihan "olahraga baik untuk semua orang" ...', 'terlalu luas', ['terlalu sempit', 'paling tepat', 'berlawanan dengan teks'], 'Teks hanya membahas bersepeda dan jantung.'],
    ['Paragraf membahas cara merawat baterai ponsel. Pilihan "harga baterai makin mahal" ...', 'tidak ada di teks', ['terlalu sempit', 'paling tepat', 'menjadi kesimpulannya'], 'Harga tidak dibahas, walaupun mungkin benar.'],
    ['"Gim melatih strategi dan kerja sama. Namun, bermain terlalu lama mengganggu tidur." Judul yang paling tepat adalah ...', 'Dua Sisi Bermain Gim', ['Bahaya Bermain Gim', 'Manfaat Bermain Gim', 'Sejarah Bermain Gim'], 'Judulnya harus menaungi manfaat dan akibat buruknya.']] },
  { id: 's19-selang', sesi: 19, nama: 'Lompat satu', v: [
    ['1, 20, 3, 18, 5, ...', '16', ['7', '6', '14'], 'Suku genap: 20, 18, lalu 16.'],
    ['2, 50, 4, 45, 8, 40, ...', '16', ['10', '35', '12'], 'Suku ganjil: 2, 4, 8, lalu 16.'],
    ['3, 6, 8, 16, 18, ...', '36', ['20', '28', '34'], 'Bergantian × 2 dan + 2. Sekarang giliran × 2.'],
    ['7, 4, 9, 8, 11, 16, ...', '13', ['32', '18', '24'], 'Suku ke-7 ganjil: 7, 9, 11, lalu 13. Angka 32 adalah milik suku ke-8.']] },
  { id: 's19-tingkat', sesi: 19, nama: 'Selisih dari selisih', v: [
    ['5, 6, 8, 11, 15, ...', '20', ['19', '21', '18'], 'Selisihnya 1, 2, 3, 4, lalu 5.'],
    ['3, 5, 9, 17, 33, ...', '65', ['49', '66', '57'], 'Selisihnya 2, 4, 8, 16, lalu 32.'],
    ['1, 3, 8, 16, 27, ...', '41', ['38', '40', '43'], 'Selisihnya 2, 5, 8, 11, lalu 14.'],
    ['2, 3, 7, 16, 32, ...', '57', ['48', '64', '55'], 'Selisihnya 1, 4, 9, 16, lalu 25.']] },
  { id: 's20-antre', sesi: 20, nama: 'Depan dan belakang', v: [
    ['Nina berada di urutan ke-4 dari depan dan ke-6 dari belakang. Banyak orang dalam barisan adalah ...', '9', ['10', '11', '8'], '4 + 6 − 1 = 9.'],
    ['Dalam barisan 30 orang, Sari berada di urutan ke-11 dari depan. Dari belakang, ia berada di urutan ke- ...', '20', ['19', '18', '21'], 'Di belakangnya ada 19 orang, jadi ia urutan ke-20.'],
    ['Dalam antrean 20 orang, Ali urutan ke-5 dari depan dan Budi urutan ke-5 dari belakang. Banyak orang di antara mereka adalah ...', '10', ['11', '9', '12'], 'Budi urutan ke-16 dari depan. Antara 5 dan 16 ada 10 orang.'],
    ['Dini urutan ke-8 dari depan. Eko urutan ke-10 dari belakang dan berdiri di belakang Dini. Di antara mereka ada 3 orang. Banyak orang dalam barisan adalah ...', '21', ['17', '18', '20'], 'Dua orang berbeda: 8 + 3 + 10 = 21. Tidak dikurangi satu.']] },
  { id: 's20-gambar', sesi: 20, nama: 'Gambar dulu', v: [
    ['Ari lebih tua daripada Beni. Beni lebih tua daripada Caca. Yang paling muda adalah ...', 'Caca', ['Ari', 'Beni', 'belum pasti'], 'Ari > Beni > Caca.'],
    ['Ari lebih tua daripada Beni. Ari juga lebih tua daripada Caca. Yang paling muda adalah ...', 'belum pasti', ['Ari', 'Beni', 'Caca'], 'Beni dan Caca belum dibandingkan.'],
    ['Empat orang duduk sejajar. L di ujung kiri, M tepat di kanan L, dan N tidak duduk di ujung. O duduk di kursi ...', 'keempat', ['pertama', 'kedua', 'ketiga'], 'L, M, N, O.'],
    ['Delapan orang duduk di meja bundar. Fani duduk tiga kursi di kanan Gani. Kalau dihitung lewat arah kiri, Fani berjarak ... kursi dari Gani', '5', ['3', '4', '6'], 'Satu putaran 8 kursi. 8 − 3 = 5.']] },
  { id: 's21-kuadrat', sesi: 21, nama: 'Kuadrat 11 sampai 25', v: [
    ['13² = ...', '169', ['159', '196', '139'], '13 + 3 = 16, jadi 160 + 9.'],
    ['18² = ...', '324', ['361', '314', '289'], '18 + 8 = 26, jadi 260 + 64.'],
    ['√484 = ...', '22', ['24', '18', '28'], '22² = 484. Angka 28 terlalu besar karena 25² sudah 625.'],
    ['Sebanyak 256 kursi disusun menjadi persegi. Lalu ditambah satu baris dan satu kolom agar tetap persegi. Kursi tambahannya ...', '33', ['32', '16', '34'], '17² − 16² = 17 + 16 = 33.']] },
  { id: 's21-lima', sesi: 21, nama: 'Kuadrat akhiran 5', v: [
    ['45² = ...', '2.025', ['1.625', '2.005', '2.225'], '4 × 5 = 20, tempel 25.'],
    ['85² = ...', '7.225', ['6.425', '7.025', '7.255'], '8 × 9 = 72, tempel 25.'],
    ['3,5² = ...', '12,25', ['9,25', '12,5', '122,5'], '35² = 1.225, lalu dua angka di belakang koma.'],
    ['Persegi dengan luas 5.625 cm² memiliki keliling ... cm', '300', ['75', '150', '225'], '56 = 7 × 8, jadi sisinya 75. 4 × 75 = 300.']] },
  { id: 's22-ubah', sesi: 22, nama: 'Tiru perubahannya', v: [
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.bangun(5, true)), [u(G.bangun(5)), u(G.bangun(3, true)), u(G.bangun(6, true))], 'Hanya warnanya yang berubah. Segilima tetap segilima.', G.analogi(G.bangun(3), G.bangun(3, true), G.bangun(5))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.panah(270)), [u(G.panah(90)), u(G.panah(180)), u(G.panah(225))], 'Panah diputar 90° searah jarum jam. 180° + 90° = 270°.', G.analogi(G.panah(0), G.panah(90), G.panah(180))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.bangun(0, false, 5)), [u(G.bangun(5, false, 0)), u(G.bangun(0, false, 4)), u(G.bangun(4, false, 5))], 'Luar dan dalam bertukar tempat.', G.analogi(G.bangun(3, false, 4), G.bangun(4, false, 3), G.bangun(5, false, 0))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.jarum(0, 3, false)), [u(G.jarum(0, 3, true)), u(G.jarum(180, 3, false)), u(G.jarum(0, 1, false))], 'Jarum berputar 90° berlawanan jarum jam, titik berkurang satu, dan warnanya menjadi putih.', G.analogi(G.jarum(270, 2, true), G.jarum(180, 1, false), G.jarum(90, 4, true))]] },
  { id: 's22-cermin', sesi: 22, nama: 'Diputar atau dicermin?', v: [
    ['Huruf ini dicermin kiri-kanan. Hasilnya adalah ...', u(G.f(0, true)), [u(G.f(180)), u(G.f(180, true)), u(G.f(90))], 'Kiri menjadi kanan, atas tetap atas.', G.deret([G.f(0)], true)],
    ['Lewat cermin, jam berjarum tampak menunjukkan pukul 02.00. Waktu sebenarnya adalah pukul ...', '10.00', ['08.00', '02.00', '11.00'], '12 − 2 = 10.'],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.f(180, true)), [u(G.f(0)), u(G.f(0, true)), u(G.f(180))], 'Perubahannya cermin kiri-kanan, bukan putaran.', G.analogi(G.f(0), G.f(0, true), G.f(180))],
    ['Lewat cermin, jam berjarum tampak menunjukkan pukul 03.35. Waktu sebenarnya adalah pukul ...', '08.25', ['09.25', '08.35', '08.45'], '11.60 − 3.35 = 8.25.']] },
  { id: 's23-bukti', sesi: 23, nama: 'Kalimat mana buktinya?', v: [
    ['"Toko itu tutup pukul 20.00, satu jam lebih awal daripada biasanya." Yang tersirat adalah toko itu biasanya ...', 'tutup pukul 21.00', ['tutup pukul 19.00', 'buka sampai pagi', 'ramai setelah malam'], 'Lebih awal satu jam, jadi biasanya satu jam lebih lambat.'],
    ['"Andi kembali menjadi juara." Yang tersirat adalah Andi ...', 'pernah menjadi juara', ['baru pertama kali juara', 'selalu menjadi juara', 'berlatih paling keras'], 'Kata "kembali" berarti pernah. Belum tentu selalu.'],
    ['"Hanya Sinta yang belum mengumpulkan tugas." Yang tersirat adalah teman-teman sekelasnya ...', 'sudah mengumpulkan semua', ['belum ada yang mengumpulkan', 'mengerjakan tugasnya lebih baik', 'mengingatkan Sinta setiap hari'], 'Kata "hanya" berarti tidak ada yang lain.'],
    ['"Bahkan pemain cadangan pun bisa mengalahkan mereka." Penulis secara tersirat menilai lawannya ...', 'lemah', ['curang', 'hebat', 'lelah'], 'Kalau cadangan saja menang, lawannya dianggap lemah.']] },
  { id: 's23-lompat', sesi: 23, nama: 'Simpulan yang melompat', v: [
    ['Teks: "Banyak siswa kelas X suka basket." Simpulan yang aman adalah ...', 'ada siswa kelas X yang suka basket', ['semua siswa kelas X suka bola basket', 'siswa kelas XI tidak suka basket', 'basket adalah olahraga terpopuler'], 'Simpulan tidak boleh lebih kuat daripada teksnya.'],
    ['Penjualan es dan jumlah orang berenang sama-sama naik saat cuaca panas. Simpulan "es membuat orang berenang" ...', 'keliru, penyebabnya cuaca panas', ['benar, keduanya naik bersama', 'benar, es membuat tubuh segar', 'keliru, es membuat tubuh kedinginan'], 'Terjadi bersamaan belum tentu sebab dan akibat.'],
    ['Survei terhadap 50 siswa di satu sekolah dipakai untuk menyimpulkan kebiasaan seluruh remaja Indonesia. Kelemahannya adalah ...', 'yang disurvei belum mewakili semuanya', ['angka 50 tidak habis dibagi empat', 'siswa tidak boleh ikut disurvei', 'hasil survei tidak pernah bisa dipakai'], 'Sedikit dan dari satu tempat, tetapi simpulannya sangat luas.'],
    ['Aturan: "Anggota wajib memakai seragam pada hari Senin." Yang pasti benar adalah ...', 'Senin, semua anggota harus berseragam', ['Selasa, anggota dilarang berseragam', 'yang berseragam pasti anggota', 'bukan anggota dilarang berseragam'], 'Tidak wajib pada hari lain bukan berarti dilarang.']] },
  { id: 's24-arah', sesi: 24, nama: 'Naik atau turun?', v: [
    ['5 pulpen harganya Rp20.000. Harga 8 pulpen adalah Rp ...', '32.000', ['12.500', '28.000', '40.000'], 'Senilai. Satu pulpen Rp4.000.'],
    ['4 pompa mengosongkan kolam dalam 6 jam. Dengan 3 pompa yang sama, waktunya ... jam', '8', ['4,5', '7', '9'], 'Berbalik nilai. 4 × 6 = 24, lalu 24 : 3.'],
    ['Ayah berusia 40 tahun saat Lia berusia 10 tahun. Saat Lia berusia 20 tahun, Ayah berusia ... tahun', '50', ['80', '60', '70'], 'Yang tetap adalah selisihnya, 30 tahun.'],
    ['3 mesin membuat 3 mainan dalam 3 menit. 6 mesin yang sama membuat 12 mainan dalam ... menit', '6', ['12', '3', '4'], 'Satu mesin membuat 1 mainan dalam 3 menit. 6 mesin perlu membuat 2 mainan masing-masing: 6 menit.']] },
  { id: 's24-sisa', sesi: 24, nama: 'Orang-hari dan sisanya', v: [
    ['Pekerjaan yang diselesaikan 9 orang dalam 8 hari besarnya ... orang-hari', '72', ['17', '1', '64'], '9 × 8 = 72.'],
    ['10 orang menyelesaikan pekerjaan dalam 12 hari. Agar selesai dalam 8 hari, diperlukan ... orang', '15', ['14', '12', '18'], '120 : 8 = 15.'],
    ['Bekal 20 orang cukup untuk 9 hari. Setelah 3 hari, 8 orang pulang. Bekalnya cukup untuk ... hari lagi', '10', ['6', '15', '13'], 'Sisa 6 hari × 20 orang = 120. 120 : 12 = 10.'],
    ['15 pekerja menyelesaikan proyek dalam 20 hari. Setelah 8 hari, pekerjaan berhenti 3 hari. Agar tetap selesai tepat waktu, diperlukan tambahan ... pekerja', '5', ['20', '3', '4'], 'Sisa kerja 15 × 12 = 180. Sisa waktu 9 hari. 180 : 9 = 20 orang, jadi tambah 5.']] },
  { id: 's25-of', sesi: 25, nama: 'Coret mulai dari "of"', v: [
    ['The color of the walls ___ bright.', 'is', ['are', 'were', 'be'], 'Coret "of the walls". Pelakunya the color.'],
    ['The boxes in the room ___ empty.', 'are', ['is', 'was', 'has'], 'Coret "in the room". Pelakunya the boxes, banyak.'],
    ['One of my friends ___ in Jambi.', 'lives', ['live', 'are living', 'living'], 'Pelakunya one. Coret "of my friends".'],
    ['The students in the back row of the class ___ to hear clearly.', 'want', ['wants', 'is wanting', 'has wanted'], 'Pelakunya the students, banyak. Jadi kata kerjanya tanpa s.']] },
  { id: 's25-tipu', sesi: 25, nama: 'Pelaku yang menipu', v: [
    ['Everyone ___ ready now.', 'is', ['are', 'were', 'have'], 'Everyone dianggap satu.'],
    ['A number of students ___ absent today.', 'are', ['is', 'was', 'has'], 'A number of berarti sejumlah, jadi banyak.'],
    ['Either the students or the teacher ___ the key now.', 'has', ['have', 'are', 'having'], 'Pada or, lihat yang terdekat: the teacher.'],
    ['Most of the information on these pages ___ outdated.', 'is', ['are', 'were', 'have'], 'Most of melihat kata sesudahnya: information, dianggap satu.']] },
  { id: 's26-tengah', sesi: 26, nama: 'Kuadrat tengah', v: [
    ['38 × 42 = ...', '1.596', ['1.604', '1.598', '1.586'], '40² − 2² = 1.600 − 4.'],
    ['29 × 31 = ...', '899', ['901', '889', '891'], '30² − 1 = 899.'],
    ['7,5 × 8,5 = ...', '63,75', ['64,25', '63,5', '56,25'], '8² − 0,5² = 64 − 0,25.'],
    ['Persegi panjang dengan keliling 80 cm memiliki panjang 8 cm lebih daripada lebarnya. Luasnya ... cm²', '384', ['400', '392', '336'], 'Panjang + lebar = 40, jadi 24 × 16 = 20² − 4² = 384.']] },
  { id: 's26-mundur', sesi: 26, nama: 'Jumlah kali selisih', v: [
    ['51² − 49² = ...', '200', ['4', '100', '400'], '100 × 2 = 200.'],
    ['6,5² − 3,5² = ...', '30', ['9', '33', '27'], '10 × 3 = 30.'],
    ['Jika a + b = 25 dan a − b = 4, maka a² − b² = ...', '100', ['29', '609', '21'], '25 × 4 = 100.'],
    ['√(25² − 24²) = ...', '7', ['1', '49', '5'], '(25 + 24) × 1 = 49, lalu akarnya 7.']] },
  { id: 's27-aturan', sesi: 27, nama: 'Tepat tiga', v: [
    ['Yang berbeda dari tiga lainnya adalah ...', '34', ['12', '20', '28'], 'Tiga yang lain habis dibagi 4.'],
    ['Yang berbeda dari tiga lainnya adalah ...', '48', ['36', '49', '64'], 'Tiga yang lain bilangan kuadrat.'],
    ['Yang berbeda dari tiga lainnya adalah ...', 'dokter : pasien', ['gergaji : kayu', 'gunting : kain', 'cangkul : tanah'], 'Tiga yang lain: alat dan benda yang dikerjakannya.'],
    ['Yang berbeda dari tiga lainnya adalah ...', '3, 6, 12, 20', ['2, 4, 8, 16', '5, 10, 20, 40', '1, 2, 4, 8'], 'Tiga yang lain selalu dikali 2. Setelah 12 seharusnya 24.']] },
  { id: 's27-gambar', sesi: 27, nama: 'Gambar yang berbeda', v: [
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.f(90, true)), [u(G.f(0)), u(G.f(180)), u(G.f(270))], 'Tiga yang lain adalah F biasa yang diputar.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.bangun(6, false, 3)), [u(G.bangun(3, false, 3)), u(G.bangun(4, false, 4)), u(G.bangun(0, false, 0))], 'Pada tiga yang lain, bangun luar dan dalamnya sama.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.petak(0, 5)), [u(G.petak(2, 6)), u(G.petak(8, 0)), u(G.petak(1, 7))], 'Pada tiga yang lain, kedua kotak berseberangan melewati petak tengah.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.jarum(270, 2)), [u(G.jarum(0, 4)), u(G.jarum(90, 3)), u(G.jarum(180, 2))], 'Setiap 90° titiknya berkurang satu: 4, 3, 2, lalu seharusnya 1.']] },
  { id: 's28-ejaan', sesi: 28, nama: 'Ejaan', v: [
    ['Penulisan yang tepat adalah ...', 'di rumah', ['dirumah', 'di tulis', 'di baca'], 'Tempat dipisah, kata kerja digabung.'],
    ['Kata yang baku adalah ...', 'praktik', ['praktek', 'analisa', 'sekedar'], 'Yang baku praktik, analisis, dan sekadar.'],
    ['Kalimat dengan tanda koma yang tepat adalah ...', 'Karena sakit, ia tidak hadir.', ['Ia tidak hadir, karena sakit.', 'Karena sakit ia, tidak hadir.', 'Ia sakit tetapi, tetap hadir.'], 'Anak kalimat di depan diikuti koma.'],
    ['Kalimat yang semua ejaannya tepat adalah ...', 'Ia antre di depan apotek.', ['Ia antri di depan apotek.', 'Ia antre didepan apotek.', 'Ia antre di depan apotik.'], 'Yang baku antre dan apotek, dan "di depan" dipisah.']] },
  { id: 's28-efektif', sesi: 28, nama: 'Kalimat efektif', v: [
    ['"Para siswa-siswa berkumpul." Perbaikannya adalah ...', 'Para siswa berkumpul.', ['Para siswa-siswi berkumpul.', 'Semua para siswa berkumpul.', 'Banyak para siswa berkumpul.'], 'Kata "para" sudah berarti banyak.'],
    ['"Bagi pengunjung dilarang merokok." Kata yang perlu dihilangkan adalah ...', 'bagi', ['dilarang', 'pengunjung', 'merokok'], 'Tanpa "bagi", pelakunya jelas.'],
    ['Kata yang berlebihan dalam "Ia belajar agar supaya lulus" adalah salah satu dari ...', 'agar dan supaya', ['belajar dan lulus', 'ia dan belajar', 'supaya dan lulus'], 'Keduanya berarti sama, cukup satu.'],
    ['Kalimat yang efektif adalah ...', 'Dalam buku itu, penulis membahas laut.', ['Dalam buku itu membahas tentang laut.', 'Di dalam buku itu membahas laut.', 'Buku itu adalah membahas tentang laut.'], 'Kalimat boleh diawali "dalam" asalkan pelakunya ada.']] },
  { id: 's29-satuan', sesi: 29, nama: 'Satuan kecepatan', v: [
    ['72 km/jam = ... m/s', '20', ['7,2', '12', '25'], '72 : 3,6 = 20.'],
    ['Motor melaju 60 km/jam. Dalam 25 menit ia menempuh ... km', '25', ['15', '24', '30'], '60 km/jam = 1 km setiap menit.'],
    ['Jarak 45 km ditempuh dalam 30 menit. Kecepatannya ... km/jam', '90', ['15', '67,5', '75'], 'Setengah jam 45 km, jadi satu jam 90 km.'],
    ['Kereta sepanjang 150 m dengan laju 25 m/s melewati terowongan 600 m. Waktunya sampai seluruh badan kereta keluar adalah ... detik', '30', ['24', '18', '6'], '(600 + 150) : 25 = 30.']] },
  { id: 's29-temu', sesi: 29, nama: 'Mendekat atau mengejar', v: [
    ['Dua sepeda berjarak 60 km saling mendekat dengan kecepatan 12 dan 18 km/jam. Mereka bertemu setelah ... jam', '2', ['10', '4', '5'], '60 : (12 + 18) = 2.'],
    ['Polisi 100 km/jam mengejar mobil 80 km/jam yang berada 10 km di depannya. Tersusul setelah ... menit', '30', ['6', '20', '50'], '10 : 20 = ½ jam.'],
    ['Pergi 30 km/jam, pulang 60 km/jam lewat jalan yang sama. Kecepatan rata-ratanya ... km/jam', '40', ['45', '50', '42'], 'Umpamakan 60 km: 2 jam + 1 jam untuk 120 km.'],
    ['Kecepatan diturunkan 20%. Waktu tempuh yang semula 40 menit menjadi ... menit', '50', ['48', '32', '60'], 'Kecepatan 4/5, waktu 5/4 × 40 = 50.']] },
  { id: 's30-tanda', sesi: 30, nama: 'Penanda waktu', v: [
    ['She ___ to school by bike every day.', 'goes', ['went', 'is going', 'has gone'], 'Every day → kebiasaan, bentuk biasa.'],
    ['We ___ the museum last Sunday.', 'visited', ['visit', 'have visited', 'will visit'], 'Last Sunday → lampau.'],
    ['Be quiet, please. The baby ___ now.', 'is sleeping', ['sleeps', 'slept', 'has slept'], 'Now → sedang berlangsung.'],
    ['They ___ each other since 2019, and they are still friends.', 'have known', ['know', 'knew', 'are knowing'], 'Since dan masih berlangsung → have + bentuk ketiga.']] },
  { id: 's30-dua', sesi: 30, nama: 'Dua kejadian', v: [
    ['I was reading when the phone ___.', 'rang', ['rings', 'has rung', 'is ringing'], 'Kejadian pendek yang memotong, di masa lalu.'],
    ['While she ___ home, she saw an accident.', 'was walking', ['walks', 'is walking', 'has walked'], 'Kejadian panjang di masa lalu.'],
    ['The match ___ before we reached the stadium, so we missed it.', 'had ended', ['has ended', 'ends', 'will end'], 'Yang lebih dulu selesai dari dua kejadian lampau memakai had.'],
    ['He worked here for two years. Now he lives in Bali. Artinya, ia ...', 'sudah tidak bekerja di sini', ['masih bekerja di sini', 'akan bekerja di sini', 'baru mulai bekerja di sini'], 'Worked, tanpa has: sudah selesai.']] },
  { id: 's31-taksir', sesi: 31, nama: 'Angka yang ramah', v: [
    ['Hasil 0,26 × 796 paling dekat dengan ...', '200', ['20', '260', '160'], '0,26 hampir ¼. ¼ × 800 = 200.'],
    ['Dibandingkan dengan 5.020, hasil 5.020 : 0,98 adalah ...', 'sedikit lebih besar', ['sedikit lebih kecil', 'tepat sama besar', 'jauh lebih kecil'], 'Membagi dengan angka di bawah 1 membuat hasilnya membesar.'],
    ['√80 berada di antara ...', '8 dan 9', ['7 dan 8', '9 dan 10', '39 dan 41'], '64 < 80 < 81.'],
    ['Panitia ingin yakin uangnya cukup. Saat menaksir, semua harga sebaiknya dibulatkan ...', 'ke atas', ['ke bawah', 'ke yang terdekat', 'bebas'], 'Kalau taksiran yang terlalu besar saja cukup, belanja aslinya pasti cukup.']] },
  { id: 's31-banding', sesi: 31, nama: 'Membandingkan pecahan', v: [
    ['Pecahan yang terbesar adalah ...', '5/9', ['4/9', '6/13', '7/15'], 'Hanya 5/9 yang lebih dari setengah.'],
    ['Pecahan yang terbesar adalah ...', '11/12', ['9/10', '7/8', '5/6'], 'Kurangnya dari 1 paling sedikit, yaitu 1/12.'],
    ['Pernyataan yang benar adalah ...', '3/7 > 5/12', ['3/7 < 5/12', '3/7 = 5/12', '3/7 > 1/2'], 'Kali silang: 3 × 12 = 36 dan 5 × 7 = 35.'],
    ['Nilai yang paling dekat dengan setengah adalah ...', '10/21', ['4/9', '5/8', '3/5'], '10/21 hampir 10/20. Selisihnya hanya sekitar 0,02.']] },
  { id: 's32-baris', sesi: 32, nama: 'Baris 1, uji baris 2', v: [
    ['Gambar yang mengisi kotak bertanda tanya adalah ...', u(G.panah(0)), [u(G.panah(90)), u(G.panah(180)), u(G.panah(270))], 'Setiap langkah ke kanan berputar 90° searah jarum jam.', G.matriks([0, 90, 180, 90, 180, 270, 180, 270].map(G.panah))],
    ['Gambar yang mengisi kotak bertanda tanya adalah ...', u(G.titik(5)), [u(G.titik(4)), u(G.titik(6)), u(G.titik(3))], 'Setiap langkah ke kanan bertambah satu titik.', G.matriks([1, 2, 3, 2, 3, 4, 3, 4].map(G.titik))],
    ['Baris 1: 3, 5, 8. Baris 2: 2, 7, 9. Baris 3: 6, 4, ...', '10', ['2', '24', '11'], 'Angka pertama + angka kedua = angka ketiga.'],
    ['Baris 1: 2, 2, 4. Baris 2: 3, 5, 15. Baris 3: 4, 3, ...', '12', ['7', '16', '9'], 'Baris 1 bisa ditambah atau dikali. Baris 2 memutuskan: dikali.']] },
  { id: 's32-rata', sesi: 32, nama: 'Siapa yang belum hadir?', v: [
    ['Gambar yang mengisi kotak bertanda tanya adalah ...', u(G.bangun(4)), [u(G.bangun(3)), u(G.bangun(0)), u(G.bangun(5))], 'Setiap baris memuat persegi, lingkaran, dan segitiga.', G.matriks([4, 0, 3, 3, 4, 0, 0, 3].map(function (n) { return G.bangun(n); }))],
    ['Gambar yang mengisi kotak bertanda tanya adalah ...', u(G.jarum(90, 1)), [u(G.jarum(90, 3)), u(G.jarum(0, 1)), u(G.jarum(270, 2))], 'Baris ketiga belum punya jarum ke kanan dan 1 titik.', G.matriks([[0, 1], [90, 2], [270, 3], [90, 3], [270, 1], [0, 2], [270, 2], [0, 3]].map(function (x) { return G.jarum(x[0], x[1]); }))],
    ['Gambar yang mengisi kotak bertanda tanya adalah ...', u(G.bangun(0, false, 3)), [u(G.bangun(0, false, 4)), u(G.bangun(3, false, 0)), u(G.bangun(4, false, 3))], 'Baris menentukan bangun luar, kolom menentukan bangun dalam.', G.matriks([[3, 0], [3, 4], [3, 3], [4, 0], [4, 4], [4, 3], [0, 0], [0, 4]].map(function (x) { return G.bangun(x[0], false, x[1]); }))],
    ['Setiap baris memuat A, B, dan C satu kali, begitu juga setiap kolom. Baris 1: A B C. Baris 2: C A B. Baris 3 adalah ...', 'B C A', ['C B A', 'B A C', 'A C B'], 'Kolom 1 sudah punya A dan C, jadi baris 3 diawali B. Kolom 2 sudah punya B dan A, jadi C.']] },
  { id: 's33-periksa', sesi: 33, nama: 'Dengan apa diperiksa?', v: [
    ['Kalimat yang berisi opini adalah ...', 'Kota itu nyaman.', ['Kota itu punya dua terminal.', 'Kota itu berdiri tahun 1950.', 'Kota itu dilalui sungai.'], '"Nyaman" adalah penilaian.'],
    ['Kalimat yang berisi fakta adalah ...', 'Lomba itu diikuti 24 regu.', ['Lomba itu sangat seru.', 'Lomba itu sebaiknya diulang.', 'Lomba itu pantas dipuji.'], 'Jumlah regu bisa dihitung.'],
    ['Kata yang membuat "Film 95 menit itu membosankan" menjadi opini adalah ...', 'membosankan', ['film', '95 menit', 'itu'], 'Durasinya bisa diukur, rasa bosan tidak.'],
    ['"Hanya 12 siswa yang hadir." Kata yang menyisipkan penilaian adalah ...', 'hanya', ['12', 'siswa', 'hadir'], '"Hanya" memberi kesan sedikit. Angkanya sendiri fakta.']] },
  { id: 's33-kutip', sesi: 33, nama: 'Kutipan dan bukti', v: [
    ['"Menurut pelatih, tim kita akan menang." Yang sudah pasti adalah ...', 'pelatih berkata begitu', ['tim kita akan menang', 'tim kita paling kuat', 'tim lawan lebih lemah'], 'Ucapannya sudah terjadi, isinya belum.'],
    ['Fakta yang mendukung "Jalan ini perlu lampu" adalah ...', 'Ada 9 kecelakaan malam tahun lalu.', ['Jalan ini menyeramkan pada malam hari.', 'Jalan ini seharusnya lebih lebar.', 'Jalan ini diaspal pada tahun 2021.'], 'Bisa dibuktikan dan berkaitan dengan lampu.'],
    ['Kalimat yang berisi saran adalah ...', 'Sebaiknya kita berangkat pagi.', ['Kita berangkat pukul 05.00.', 'Kemarin kita tiba terlambat.', 'Bus berangkat setiap pagi.'], '"Sebaiknya" menandai saran, dan saran termasuk opini.'],
    ['"Harga beras naik 5%. Ini sangat memberatkan." Yang berisi opini adalah ...', 'kalimat kedua', ['kalimat pertama', 'kedua kalimat', 'tidak ada'], 'Kenaikannya bisa diperiksa. "Sangat memberatkan" adalah penilaian.']] },
  { id: 's34-bersama', sesi: 34, nama: 'Jumlahkan hasil per jam', v: [
    ['Sendirian, Ani perlu 6 jam dan Budi 3 jam. Bersama-sama mereka perlu ... jam', '2', ['4,5', '9', '3'], '6 × 3 : 9 = 2.'],
    ['Dua keran sama besar. Satu keran mengisi bak dalam 10 menit. Kedua keran bersama: ... menit', '5', ['10', '20', '15'], 'Sama cepat, jadi waktunya setengah.'],
    ['Dalam satu jam Ani menyelesaikan 1/4 pekerjaan dan Budi 1/6. Bersama-sama, dalam satu jam selesai ...', '5/12', ['1/10', '1/5', '1/24'], '3/12 + 2/12 = 5/12.'],
    ['Tiga pompa mengisi kolam sendirian dalam 6, 10, dan 15 jam. Bersama-sama: ... jam', '3', ['5', '6', '31'], '30 potong: 5 + 3 + 2 = 10 per jam.']] },
  { id: 's34-sisa', sesi: 34, nama: 'Bocor, mundur, terlambat', v: [
    ['Berdua selesai dalam 4 jam. Ani sendirian 6 jam. Budi sendirian ... jam', '12', ['2', '10', '5'], '12 potong: berdua 3, Ani 2, jadi Budi 1 per jam.'],
    ['Keran mengisi bak dalam 6 jam, bocornya mengosongkan dalam 12 jam. Bak penuh dalam ... jam', '12', ['4', '6', '18'], '12 bagian: masuk 2, keluar 1, bertambah 1 per jam.'],
    ['8 orang selesai dalam 15 hari. Kalau 10 orang, selesai dalam ... hari', '12', ['13', '17', '10'], '8 × 15 = 120 orang-hari. 120 : 10 = 12.'],
    ['Ani 10 jam dan Budi 15 jam bila sendirian. Ani bekerja 5 jam sendiri, lalu Budi ikut. Selesai ... jam kemudian', '3', ['6', '5', '8'], '30 potong: sisa 15, bersama 5 per jam.']] },
  { id: 's35-rantai', sesi: 35, nama: 'Menyambung gerbong', v: [
    ['Semua A adalah B. Semua B adalah C. Jadi ...', 'semua A adalah C', ['semua C adalah A', 'sebagian A bukan C', 'semua B adalah A'], 'A → B → C.'],
    ['Jika P maka Q. Jika Q maka R. P terjadi. Jadi ...', 'R terjadi', ['R belum pasti', 'hanya Q terjadi', 'Q tidak terjadi'], 'P → Q → R, jalan maju.'],
    ['Sebagian pelajar adalah atlet. Semua atlet bangun pagi. Jadi ...', 'sebagian pelajar bangun pagi', ['semua pelajar bangun pagi', 'semua atlet adalah pelajar', 'sebagian atlet bangun siang'], 'Pelajar yang atlet pasti bangun pagi.'],
    ['Sebagian A adalah B. Sebagian B adalah C. Hubungan A dan C ...', 'belum dapat dipastikan', ['sebagian A adalah C', 'tidak ada A yang C', 'sebagian A bukan C'], 'Dua kali "sebagian" tidak bisa disambung.']] },
  { id: 's35-mundur', sesi: 35, nama: 'Mundur membawa "tidak"', v: [
    ['Jika P maka Q. Jika Q maka R. R tidak terjadi. Jadi ...', 'P tidak terjadi', ['P pasti terjadi', 'Q pasti terjadi', 'P belum pasti'], 'Tidak R → tidak Q → tidak P.'],
    ['A atau B benar. Ternyata A salah. Jika B maka C. Jadi ...', 'C benar', ['C salah', 'B salah', 'C belum pasti'], 'A tercoret, jadi B benar, lalu C benar.'],
    ['Jika rajin, lulus. Jika lulus, dapat hadiah. Tono dapat hadiah. Jadi, Tono ...', 'belum tentu rajin', ['pasti rajin', 'pasti tidak rajin', 'pasti tidak lulus'], 'Hadiah bisa datang dari sebab lain.'],
    ['Hanya anggota yang boleh masuk. Hanya yang masuk mendapat buku. Rudi mendapat buku. Jadi, Rudi ...', 'seorang anggota', ['bukan anggota', 'belum tentu anggota', 'tidak jadi masuk'], 'Mendapat buku → masuk → anggota.']] },
  { id: 's36-terjemah', sesi: 36, nama: 'Cerita menjadi persamaan', v: [
    ['"Tiga kurangnya dari dua kali x" ditulis ...', '2x − 3', ['3 − 2x', '2(x − 3)', '3x − 2'], 'Dua kali x dulu, lalu dikurangi 3.'],
    ['Dua kali sebuah bilangan ditambah 9 sama dengan 31. Bilangan itu adalah ...', '11', ['20', '22', '13'], '31 − 9 = 22, lalu dibagi 2.'],
    ['Umur Ali 5 tahun lebih tua daripada Beni. Jumlah umur mereka 29. Umur Beni ... tahun', '12', ['17', '14', '24'], '29 − 5 = 24, lalu dibagi 2.'],
    ['Sekarang jumlah umur tiga bersaudara 30 tahun. Empat tahun lagi jumlahnya ... tahun', '42', ['34', '38', '46'], 'Ketiganya bertambah 4 tahun: 30 + 12.']] },
  { id: 's36-andai', sesi: 36, nama: 'Andaikan semuanya sama', v: [
    ['Ada 10 kendaraan, motor dan mobil. Rodanya 28. Banyak mobil ...', '4', ['6', '7', '8'], 'Semua motor: 20 roda. Kurang 8, dibagi 2 = 4.'],
    ['Kandang berisi 20 ekor ayam dan kambing. Kakinya 56. Banyak ayam ...', '12', ['8', '14', '10'], 'Semua ayam: 40 kaki. Kurang 16, jadi 8 kambing dan 12 ayam.'],
    ['Uang Rp70.000 terdiri dari 10 lembar lima ribuan dan sepuluh ribuan. Banyak sepuluh ribuan ... lembar', '4', ['6', '5', '7'], 'Semua lima ribuan: 50.000. Kurang 20.000, dibagi 5.000 = 4.'],
    ['Benar bernilai 5, salah bernilai −2. Dari 20 soal yang dijawab semua, nilainya 65. Jawaban yang salah ada ...', '5', ['15', '7', '13'], 'Semua benar: 100. Kurang 35. Setiap salah menurunkan 7.']] },
  { id: 's37-putar', sesi: 37, nama: 'Ikuti satu titik', v: [
    ['Titik di pojok kiri atas diputar 180°. Sekarang ia berada di ...', 'kanan bawah', ['kanan atas', 'kiri bawah', 'kiri atas'], 'Atas-bawah dan kiri-kanan bertukar.'],
    ['Titik di pojok kiri bawah diputar 90° searah jarum jam. Sekarang ia berada di ...', 'kiri atas', ['kanan bawah', 'kanan atas', 'kiri bawah'], 'Jarum jam bergerak dari bawah ke kiri, lalu ke atas.'],
    ['Gambar yang merupakan hasil putaran gambar ini adalah ...', u(G.f(135)), [u(G.f(135, true)), u(G.f(45, true)), u(G.f(0, true))], 'Hanya satu yang masih huruf F biasa bila ditegakkan. Yang lain tercermin.', G.deret([G.f(0)], true).replace('viewBox="-1 0 62 64"', 'viewBox="-121 0 302 64"')],
    ['Menghadap timur, lalu hadap kiri (90°), balik kanan (180°), dan serong kanan (45°). Sekarang menghadap ...', 'barat daya', ['tenggara', 'barat laut', 'timur laut'], 'Timur → utara → selatan → barat daya.']] },
  { id: 's37-cermin', sesi: 37, nama: 'Cermin menukar satu arah', v: [
    ['Panah menunjuk ke kiri atas. Di cermin tegak di sampingnya, panah itu tampak menunjuk ke ...', 'kanan atas', ['kiri bawah', 'kanan bawah', 'kiri atas'], 'Hanya kiri dan kanan yang bertukar.'],
    ['Burung di atas danau terbang miring ke kanan atas. Pantulannya di air tampak bergerak ke ...', 'kanan bawah', ['kiri atas', 'kiri bawah', 'kanan atas'], 'Air hanya menukar atas dan bawah.'],
    ['Dicermin dengan cermin tegak, lalu dengan cermin datar. Hasilnya sama dengan ...', 'diputar 180°', ['diputar 90°', 'gambar semula', 'dicermin sekali'], 'Kiri-kanan dan atas-bawah sama-sama bertukar.'],
    ['Jam tanpa angka di cermin tampak menunjukkan pukul 02.15. Waktu sebenarnya pukul ...', '09.45', ['10.45', '09.15', '10.15'], '11.60 − 2.15 = 9.45.']] },
  { id: 's38-rambu', sesi: 38, nama: 'Rambu dalam bacaan Inggris', v: [
    ['Kata yang menandakan arah bacaan berbelok adalah ...', 'however', ['for example', 'because', 'also'], 'However berarti namun. Yang penting biasanya ada sesudahnya.'],
    ['Kata yang menandakan kesimpulan akan menyusul adalah ...', 'therefore', ['although', 'for example', 'since'], 'Therefore berarti oleh karena itu.'],
    ['"He used to live in Jambi." Artinya, sekarang ia ...', 'tidak lagi tinggal di Jambi', ['masih tinggal di Jambi', 'akan pindah ke Jambi', 'baru pindah ke Jambi'], 'Used to berarti dulu begitu, sekarang tidak lagi.'],
    ['"The test starts at 7 instead of 8." Tesnya dimulai pukul ...', '7', ['8', '7 atau 8', '9'], 'Instead of 8 berarti bukan pukul 8.']] },
  { id: 's38-tujuan', sesi: 38, nama: 'Tujuan dan payung', v: [
    ['"What is the text mainly about?" menanyakan ...', 'gagasan utama', ['tujuan penulis', 'arti sebuah kata', 'sumber bacaan'], 'Mainly about berarti terutama tentang apa.'],
    ['"The library will be closed on Friday." Tujuan kalimat ini adalah to ...', 'announce', ['complain', 'persuade', 'apologize'], 'Announce berarti mengumumkan.'],
    ['"Try our new bread today. You will love it!" Tujuan kalimat ini adalah to ...', 'persuade', ['explain', 'complain', 'warn'], 'Persuade berarti membujuk.'],
    ['Many people fear bats. However, bats eat insects and help farmers. Gagasan utamanya adalah ...', 'Bats are helpful', ['People fear bats', 'Bats fear people', 'Farmers eat insects'], 'Pesannya ada sesudah However.']] },
  { id: 's39-jumlah', sesi: 39, nama: 'Jumlah = rata-rata × banyak', v: [
    ['Rata-rata 78, 82, 80, dan 84 adalah ...', '81', ['80', '82', '83'], 'Dari 80: −2 + 2 + 0 + 4 = 4. 4 : 4 = 1.'],
    ['Rata-rata 5 bilangan adalah 12. Jika satu bilangan dibuang, rata-ratanya 11. Bilangan yang dibuang adalah ...', '16', ['12', '13', '17'], '60 − 44 = 16.'],
    ['Setiap nilai di kelas ditambah 5. Rata-ratanya ...', 'naik 5', ['tetap', 'naik 5 kali lipat', 'tergantung banyak siswa'], 'Semua naik sama banyak, jadi rata-ratanya ikut naik 5.'],
    ['Rata-rata 9 siswa 70. Siswa kesepuluh membuat rata-ratanya 72. Nilai siswa kesepuluh adalah ...', '90', ['74', '72', '88'], '72 untuk dirinya, ditambah 2 × 9 = 18.']] },
  { id: 's39-gabung', sesi: 39, nama: 'Median dan gabungan', v: [
    ['Median dari 9, 2, 7, 4, 4 adalah ...', '4', ['7', '5,2', '9'], 'Urutkan: 2, 4, 4, 7, 9.'],
    ['10 siswa rata-ratanya 60 dan 40 siswa rata-ratanya 80. Rata-rata gabungannya ...', '76', ['70', '64', '78'], '(600 + 3.200) : 50 = 76, lebih dekat ke 80.'],
    ['Data: 4, 5, 5, 6, 60. Jika 60 diganti 600, yang tidak berubah adalah ...', 'median', ['rata-rata', 'jumlah', 'selisih terbesar'], 'Yang di tengah tetap 5.'],
    ['Rata-rata kelas A 60, kelas B 90, dan gabungannya 70. Perbandingan banyak siswa A dan B adalah ...', '2 : 1', ['1 : 2', '1 : 1', '3 : 2'], 'Jarak ke seberang: A 90 − 70 = 20, B 70 − 60 = 10.']] },
  { id: 's40-coret', sesi: 40, nama: 'Syarat mencoret', v: [
    ['P, Q, R tampil berurutan. Q tidak pertama dan tidak terakhir. R lebih awal daripada P. Urutannya adalah ...', 'R, Q, P', ['P, Q, R', 'Q, R, P', 'R, P, Q'], 'Q pasti di tengah, lalu R di depan.'],
    ['"Jika Ani ikut, Budi ikut." Yang melanggar syarat itu adalah ...', 'Ani ikut tanpa Budi', ['Budi ikut tanpa Ani', 'keduanya ikut', 'keduanya tidak ikut'], 'Syarat itu tidak melarang Budi ikut sendirian.'],
    ['Dua wakil dipilih dari A, B, C, D. A dan B tidak boleh bersama. Banyak pasangan yang mungkin adalah ...', '5', ['6', '4', '3'], 'Ada 6 pasangan, dicoret satu: AB.'],
    ['Empat hari: Senin sampai Kamis. X tepat sehari sebelum Y. Z hari Selasa. X piket hari ...', 'Rabu', ['Senin', 'Kamis', 'Selasa'], 'Yang masih bersebelahan hanya Rabu dan Kamis.']] },
  { id: 's40-waktu', sesi: 40, nama: 'Hitung mundur dan waktu bersama', v: [
    ['Harus tiba pukul 07.00. Perjalanan 45 menit, bersiap 30 menit. Paling lambat bangun pukul ...', '05.45', ['06.15', '05.30', '06.30'], '75 menit sebelum 07.00.'],
    ['Ani luang 08.00-10.00, Budi 09.15-11.00. Waktu luang bersamanya ... menit', '45', ['60', '75', '120'], '09.15 sampai 10.00.'],
    ['Bus berangkat tiap 20 menit mulai 06.00. Dimas sampai di halte pukul 06.50. Ia menunggu ... menit', '10', ['20', '30', '15'], 'Bus berikutnya pukul 07.00.'],
    ['Lampu A berkedip tiap 6 detik, lampu B tiap 8 detik. Baru saja keduanya berkedip bersama. Mereka berkedip bersama lagi setelah ... detik', '24', ['48', '14', '12'], 'Kelipatan persekutuan terkecil 6 dan 8 adalah 24.']] },
  { id: 's41-siku', sesi: 41, nama: 'Keluarga 3-4-5', v: [
    ['Kaki segitiga siku-siku 6 dan 8. Sisi miringnya ...', '10', ['14', '12', '9'], 'Dua kali 3-4-5.'],
    ['Sisi miring 13 dan salah satu kaki 5. Kaki lainnya ...', '12', ['8', '11', '18'], 'Keluarga 5-12-13.'],
    ['Persegi panjang berukuran 15 cm × 8 cm. Panjang diagonalnya ... cm', '17', ['23', '19', '16'], 'Diagonalnya sisi miring: 8-15-17.'],
    ['Segitiga bersisi 4, 5, dan 6. Segitiga itu ...', 'bukan siku-siku', ['siku-siku', 'siku-siku di depan sisi 6', 'sama kaki'], '16 + 25 = 41, bukan 36.']] },
  { id: 's41-luas', sesi: 41, nama: 'Luas dan perbesaran', v: [
    ['Alas segitiga 12 dan tingginya 7. Luasnya ...', '42', ['84', '19', '38'], '12 × 7 : 2.'],
    ['Sisi persegi menjadi 3 kali semula. Luasnya menjadi ... kali', '9', ['3', '6', '12'], '3² = 9.'],
    ['Luas sebuah persegi menjadi 4 kali semula. Kelilingnya menjadi ... kali', '2', ['4', '8', '16'], 'Luas 4 kali berarti sisinya 2 kali. Keliling ikut 2 kali.'],
    ['Skala denah 1 : 100. Luas kamar pada denah 12 cm². Luas sebenarnya ... m²', '12', ['1,2', '120', '1.200'], '1 cm mewakili 1 m, jadi 1 cm² mewakili 1 m².']] },
  { id: 's42-rumus', sesi: 42, nama: 'Kali selisihnya, lalu betulkan', v: [
    ['5, 9, 13, 17, ... Suku ke-10 adalah ...', '41', ['40', '45', '37'], '4n + 1.'],
    ['Satu meja untuk 6 orang, dua meja digabung untuk 10, tiga meja untuk 14. Sepuluh meja untuk ... orang', '42', ['60', '40', '46'], '4n + 2.'],
    ['2, 5, 10, 17, ... Suku ke-8 adalah ...', '65', ['64', '50', '56'], 'n² + 1.'],
    ['Aturannya 3n − 2. Suku yang bernilai 40 adalah suku ke-...', '14', ['13', '12', '118'], '3n = 42, jadi n = 14.']] },
  { id: 's42-bantah', sesi: 42, nama: 'Satu contoh yang membantah', v: [
    ['"Semua bilangan ganjil adalah bilangan prima." Yang membantahnya adalah ...', '9', ['7', '2', '4'], '9 ganjil, tetapi 9 = 3 × 3.'],
    ['Aturan mesin: 2 → 4. Aturan yang TIDAK mungkin adalah ...', 'ditambah 3', ['ditambah 2', 'dikali 2', 'dikuadratkan'], '2 + 3 = 5. Tiga aturan lain sama-sama cocok, jadi perlu contoh kedua.'],
    ['Aturan mesin: 2 → 4 dan 3 → 9. Aturannya adalah ...', 'dikuadratkan', ['dikali 2', 'ditambah 2', 'dikali 3'], 'Contoh kedua menggugurkan yang lain.'],
    ['Data suhu hanya untuk pukul 06.00 sampai 12.00. Dugaan yang paling aman adalah suhu pada pukul ...', '09.30', ['18.00', '00.00', '15.30'], 'Hanya 09.30 yang berada di antara data.']] },
  { id: 's43-lemah', sesi: 43, nama: 'Tiang yang rapuh', v: [
    ['"Aku membawa payung, lalu tidak hujan. Payungku mencegah hujan." Kelemahannya adalah ...', 'berurutan dianggap sebab-akibat', ['contohnya sudah terlalu banyak', 'orangnya yang diserang', 'hanya ada dua pilihan'], 'Keduanya hanya terjadi berurutan.'],
    ['"Jangan dengarkan usul Rio, dia kan anak baru." Kelemahannya adalah ...', 'orangnya yang diserang', ['contohnya terlalu sedikit', 'usulnya terlalu panjang', 'sebab dan akibatnya tertukar'], 'Usul dinilai dari isinya, bukan dari pengusulnya.'],
    ['"Kamu ikut lomba, atau kamu tidak peduli pada sekolah." Kelemahannya adalah ...', 'seolah hanya ada dua pilihan', ['orangnya terlalu dipuji', 'contohnya terlalu sedikit', 'berurutan dianggap sebab-akibat'], 'Orang bisa peduli dengan cara lain.'],
    ['Alasan sebuah pendapat terbukti lemah. Pendapat itu sendiri ...', 'belum tentu salah', ['pasti salah', 'pasti benar', 'tidak boleh dibahas'], 'Mungkin ada alasan lain yang lebih kuat.']] },
  { id: 's43-uji', sesi: 43, nama: 'Memperkuat dan memperlemah', v: [
    ['Alasan yang baik harus punya bukti dan ...', 'berkaitan dengan pendapatnya', ['disetujui semua orang', 'memakai banyak angka', 'disampaikan oleh tokoh terkenal'], 'Tiang yang kuat pun harus di tempat yang benar.'],
    ['"Jamu ini manjur, sebab aku sembuh dalam 3 hari." Yang memperlemahnya adalah ...', 'tanpa jamu pun sembuh dalam 3 hari', ['jamu itu rasanya pahit', 'jamu itu dijual di pasar', 'jamu itu dibuat dari kunyit dan jahe'], 'Akibatnya sama walaupun tanpa jamu.'],
    ['Survei tentang makanan kantin sebaiknya menanyai ...', 'siswa yang dipilih acak dari semua kelas', ['teman sebangku yang paling akrab', 'penjual makanan yang berjualan di kantin', 'siswa yang paling sering jajan di sana'], 'Yang ditanya harus mewakili semuanya.'],
    ['"Jalanan basah, jadi tadi hujan." Anggapan yang disembunyikan adalah ...', 'hanya hujan yang membasahi jalan', ['jalanan itu sudah beraspal', 'hujan tadi sangat deras', 'jalanan itu akan segera kering lagi'], 'Kalau jalannya disiram, alasannya runtuh.']] },
  { id: 's44-cacah', sesi: 44, nama: 'Apakah urutannya penting?', v: [
    ['4 baju dan 3 celana menghasilkan ... penampilan', '12', ['7', '24', '6'], 'Setiap baju bercabang 3: 4 × 3.'],
    ['Dari 6 orang dipilih ketua dan sekretaris. Banyak cara ...', '30', ['15', '36', '12'], '6 × 5. Urutannya penting.'],
    ['Dari 6 orang dipilih dua petugas piket. Banyak cara ...', '15', ['30', '12', '36'], '6 × 5 : 2. Urutannya tidak penting.'],
    ['Lima orang duduk di lima kursi berderet. Ani harus di ujung kiri. Banyak susunan ...', '24', ['120', '48', '20'], 'Ani pasti, sisanya 4 × 3 × 2 × 1.']] },
  { id: 's44-peluang', sesi: 44, nama: 'Hitung lawannya', v: [
    ['Peluang hujan besok 0,3. Peluang tidak hujan ...', '0,7', ['0,3', '1,3', '0,5'], '1 − 0,3.'],
    ['Dua koin dilempar. Peluang muncul paling sedikit satu gambar ...', '3/4', ['1/4', '1/2', '2/3'], '1 − 1/4.'],
    ['Dua koin dilempar. Peluang muncul tepat satu gambar ...', '1/2', ['3/4', '1/4', '1/3'], 'Angka-gambar dan gambar-angka: 2 dari 4.'],
    ['Kotak berisi 4 bola merah dan 6 bola biru. Agar peluang merah menjadi 1/2, ditambahkan bola merah sebanyak ...', '2', ['1', '4', '6'], 'Merah dan biru harus sama banyak: 6 dan 6.']] },
  { id: 's45-hadap', sesi: 45, nama: 'Berhadapan di kubus', v: [
    ['Sisi yang berhadapan dengan L adalah ...', 'N', ['M', 'P', 'K'], 'Lurus, lompat satu.', G.jaring(['K...', 'LMNP', 'R...'], true)],
    ['Sisi yang berhadapan dengan K adalah ...', 'P', ['M', 'N', 'R'], 'K, N, M, L, P membentuk huruf Z. Ujungnya berhadapan.', G.jaring(['...K', '.LMN', 'RP..'], true)],
    ['Dua sisi dadu yang berhadapan berjumlah 7. Di atas tampak 2. Mata di alasnya ...', '5', ['6', '4', '1'], '7 − 2 = 5.'],
    ['Sisi yang berhadapan dengan L adalah ...', 'P', ['N', 'R', 'K'], 'Lompat satu: K dengan M, N dengan R. Sisanya L dan P.', G.jaring(['KLM..', '..NPR'], true)]] },
  { id: 's45-gagal', sesi: 45, nama: 'Yang pasti gagal', v: [
    ['Kubus punya ... pasang sisi yang berhadapan', '3', ['2', '4', '6'], 'Enam sisi, berpasangan dua-dua.'],
    ['Bentuk yang BUKAN jaring-jaring kubus adalah ...', G.jaring(['##..', '####']), [G.jaring(['#...', '####', '#...']), G.jaring(['.#..', '####', '.#..']), G.jaring(['#...', '####', '...#'])], 'Ada blok 2 × 2.'],
    ['Kubus bercat dipotong menjadi 27 kubus kecil. Yang tidak bercat sama sekali ada ...', '1', ['6', '8', '0'], 'Hanya kubus yang tepat di tengah.'],
    ['Bentuk yang merupakan jaring-jaring kubus adalah ...', G.jaring(['###..', '..###']), [G.jaring(['##..', '####']), G.jaring(['#..#', '####']), G.jaring(['#####', '..#..'])], 'Yang lain: blok 2 × 2, dua telinga di sisi yang sama, dan lima lurus.']] },
  { id: 's46-cukup', sesi: 46, nama: 'Tutup satu, uji satu', v: [
    ['Berapa nilai x? (1) x + 4 = 9. (2) x > 2.', '(1) saja cukup', ['(2) saja cukup', 'harus keduanya', 'belum cukup'], 'Dari (1), x = 5. Pernyataan (2) memberi banyak kemungkinan.'],
    ['Berapa keliling sebuah persegi? (1) Luasnya 36 cm². (2) Warnanya biru.', '(1) saja cukup', ['(2) saja cukup', 'harus keduanya', 'belum cukup'], 'Sisinya 6, jadi kelilingnya 24. Panjang sisi tidak mungkin negatif.'],
    ['Berapa nilai y? (1) x + y = 10. (2) 2x + 2y = 20.', 'belum cukup', ['(1) saja cukup', '(2) saja cukup', 'harus keduanya'], 'Pernyataan (2) hanya (1) yang dikali dua.'],
    ['Apakah a > b? (1) a − b = 3. (2) a = 7.', '(1) saja cukup', ['(2) saja cukup', 'harus keduanya', 'belum cukup'], 'Selisihnya positif, jadi a pasti lebih besar. Nilai a sendiri tidak memberi tahu b.']] },
  { id: 's46-satu', sesi: 46, nama: 'Cukup berarti tepat satu', v: [
    ['x² = 36. Banyak nilai x yang mungkin adalah ...', '2', ['1', '0', '6'], 'x = 6 atau x = −6.'],
    ['Pertanyaan: "Apakah n habis dibagi 2?" Diketahui n ganjil. Datanya ...', 'cukup, jawabannya tidak', ['cukup, jawabannya ya', 'belum cukup sama sekali', 'cukup bila n positif'], 'Jawaban "tidak" yang pasti tetap jawaban.'],
    ['Untuk menentukan umur dua orang, pasangan keterangan yang cukup adalah ...', 'jumlah dan selisihnya', ['jumlahnya saja', 'nama dan jumlahnya', 'jumlah dan jenis kelaminnya'], 'Dua yang belum diketahui perlu dua keterangan berbeda.'],
    ['Untuk menghitung kecepatan rata-rata diperlukan jarak dan ...', 'lama perjalanan', ['jam berangkat', 'jenis kendaraan', 'arah perjalanan'], 'Kecepatan = jarak : waktu tempuh.']] },
  { id: 's47-konteks', sesi: 47, nama: 'Detektif kata', v: [
    ['Unlike his noisy friends, Bima is silent. Silent berarti ...', 'pendiam', ['berisik', 'ramah', 'terkenal'], 'Unlike → kebalikan dari noisy.'],
    ['The box was so heavy that two men could barely lift it. Barely berarti ...', 'hampir tidak', ['dengan mudah', 'bersama-sama', 'setiap hari'], 'Begitu berat sehingga dua orang pun hampir tidak sanggup.'],
    ['Please book a room for tonight. Book berarti ...', 'memesan', ['buku', 'membaca', 'menulis'], 'Di sini book adalah kata kerja.'],
    ['Rice is a staple food, which means people eat it every day. Staple berarti ...', 'pokok', ['mahal', 'penutup', 'pedas'], 'Penjelasannya ada sesudah "which means".']] },
  { id: 's47-bongkar', sesi: 47, nama: 'Bongkar katanya', v: [
    ['Harmless berarti ...', 'tidak berbahaya', ['sangat berbahaya', 'agak berbahaya', 'menjadi berbahaya'], 'harm = bahaya, -less = tanpa.'],
    ['Rebuild berarti ...', 'membangun lagi', ['merobohkan', 'tidak membangun', 'selesai dibangun'], 're- berarti lagi.'],
    ['Unforgettable berarti ...', 'tidak dapat dilupakan', ['mudah sekali dilupakan', 'orang yang sering lupa', 'sudah lama dilupakan'], 'un- tidak, forget lupa, -able dapat di-.'],
    ['Yang TIDAK memuat arti "tidak" adalah ...', 'return', ['unsafe', 'impossible', 'inactive'], 're- pada return berarti kembali.']] },
  { id: 's48-siapa', sesi: 48, nama: 'Kapan, siapa, sengaja?', v: [
    ['KUHP dan KUHAP yang baru mulai berlaku pada ...', '2 Januari 2026', ['2 Januari 2023', '17 Agustus 2025', '1 Juni 2026'], 'UU 1/2023 diberi jeda tiga tahun. KUHAP baru berlaku pada hari yang sama.'],
    ['Anak tidak dapat dimintai pertanggungjawaban pidana bila umurnya belum ...', '12 tahun', ['10 tahun', '14 tahun', '18 tahun'], 'Pasal 40 KUHP.'],
    ['Penjambret sudah menyerah dan terikat, lalu dipukuli warga. Perbuatan warga itu ...', 'bukan pembelaan terpaksa', ['termasuk pembelaan terpaksa', 'dibenarkan oleh KUHAP', 'termasuk hak setiap warga'], 'Serangannya sudah berhenti, jadi tidak ada lagi yang dibela.'],
    ['Aturan pidana berubah sesudah perbuatan terjadi, dan aturan lama lebih menguntungkan pelaku. Yang dipakai adalah ...', 'aturan lama', ['aturan baru', 'keduanya', 'pilihan jaksa'], 'Pasal 3 KUHP: yang baru dipakai, kecuali yang lama lebih menguntungkan.']] },
  { id: 's48-buku', sesi: 48, nama: 'KUHP, KUHAP, dan hakmu', v: [
    ['Hukuman bagi pencuri diatur dalam ...', 'KUHP', ['KUHAP', 'KUH Perdata', 'UU Pemilu'], 'KUHP memuat perbuatan dan hukumannya.'],
    ['Tata cara penahanan diatur dalam ...', 'KUHAP', ['KUHP', 'KUH Perdata', 'UU Pers'], 'Tata cara → acara.'],
    ['Yang TIDAK termasuk pidana pokok dalam KUHP baru adalah pidana ...', 'kurungan', ['denda', 'penjara', 'kerja sosial'], 'Pidana pokoknya: penjara, tutupan, pengawasan, denda, dan kerja sosial.'],
    ['Pasal penghinaan terhadap pemerintah dan lembaga negara dibatalkan oleh ...', 'Mahkamah Konstitusi', ['Mahkamah Agung', 'Komisi Yudisial', 'Kejaksaan Agung'], 'Undang-undang diuji terhadap UUD oleh MK, putusannya Agustus 2026.']] },
  { id: 's49-pembagi', sesi: 49, nama: 'Dibagi dengan apa?', v: [
    ['Dari 40 menjadi 50. Naiknya ...', '25%', ['20%', '10%', '50%'], '10 : 40.'],
    ['Dari 50 menjadi 40. Turunnya ...', '20%', ['25%', '10%', '40%'], '10 : 50. Pembaginya nilai awal.'],
    ['Kelas A lulus 18 dari 24 siswa, kelas B 21 dari 30 siswa. Tingkat kelulusan yang lebih tinggi ...', 'kelas A', ['kelas B', 'sama saja', 'belum diketahui'], 'A 75%, B 70%.'],
    ['Harga naik dari Rp80 menjadi Rp100, lalu turun lagi menjadi Rp80. Persen naik dan turunnya adalah ...', '25% dan 20%', ['20% dan 20%', '25% dan 25%', '20% dan 25%'], 'Selisihnya sama, pembaginya 80 lalu 100.']] },
  { id: 's49-grafik', sesi: 49, nama: 'Membaca grafik', v: [
    ['Pada diagram lingkaran, 90° mewakili ...', '25%', ['90%', '9%', '30%'], '90 : 360.'],
    ['Sumbu diagram batang mulai dari 80. Batang senilai 84 tampak dua kali batang senilai 82. Nilai sebenarnya ...', 'hampir sama', ['dua kali', 'empat kali', 'setengahnya'], 'Selisihnya hanya 2 dari 80-an.'],
    ['Pada grafik jarak terhadap waktu, garis yang mendatar berarti ...', 'sedang berhenti', ['kecepatannya tetap', 'kembali pulang', 'makin cepat'], 'Waktunya berjalan, jaraknya tidak berubah.'],
    ['Juring 72° pada diagram 500 siswa mewakili ... siswa', '100', ['72', '360', '139'], '72/360 = 1/5.']] },
  { id: 's50-sial', sesi: 50, nama: 'Keadaan paling sial', v: [
    ['Laci berisi banyak kaus kaki merah, putih, dan biru. Agar pasti ada sepasang sewarna, diambil paling sedikit ...', '4', ['3', '2', '6'], 'Sial: tiga warna berbeda. Yang keempat pasti menyamai.'],
    ['Agar pasti ada dua orang yang lahir pada bulan yang sama, diperlukan paling sedikit ... orang', '13', ['12', '24', '2'], 'Sial: dua belas orang lahir di bulan yang berbeda.'],
    ['Seikat berisi 5 kunci, satu yang cocok. Agar pasti tahu kunci yang cocok, paling banyak dicoba ... kali', '4', ['5', '1', '10'], 'Kalau empat kunci gagal, yang kelima pasti cocok.'],
    ['Ada 3 koin, satu lebih ringan. Dengan timbangan dua lengan, cukup ditimbang ... kali', '1', ['2', '3', '4'], 'Timbang 1 lawan 1. Seimbang berarti yang ketiga.']] },
  { id: 's50-dua', sesi: 50, nama: 'Dua lingkaran dan andaikan', v: [
    ['12 anak suka teh, 9 suka kopi, 5 suka keduanya. Yang suka paling sedikit satu ada ...', '16', ['21', '26', '11'], '12 + 9 − 5.'],
    ['Dari 30 siswa, 18 ikut musik, 15 ikut tari, dan semuanya ikut paling sedikit satu. Yang ikut keduanya ada ...', '3', ['33', '15', '12'], '18 + 15 − 30.'],
    ['Lawan dari "Ani atau Budi hadir" adalah ...', 'keduanya tidak hadir', ['salah satunya tidak hadir', 'keduanya hadir', 'hanya Ani yang hadir'], 'Satu saja yang hadir sudah membuat "atau" benar.'],
    ['P berkata, "Q bohong." Q berkata, "P bohong." Yang pasti adalah ...', 'tepat satu yang bohong', ['keduanya sama-sama bohong', 'keduanya sama-sama jujur', 'P yang bohong, Q jujur'], 'Kalau P jujur, Q bohong. Kalau P bohong, Q jujur. Siapa orangnya belum pasti.']] },
  { id: 's51-siapa', sesi: 51, nama: 'Persen dari siapa?', v: [
    ['50% lolos tahap 1. Dari yang lolos, 40% lolos tahap 2. Yang lolos keduanya ... dari semua peserta', '20%', ['90%', '10%', '45%'], 'Andaikan 100: 50, lalu 20.'],
    ['Diskon 10%, lalu pajak 10% dari harga setelah diskon. Yang dibayar ... dari harga awal', '99%', ['100%', '90%', '101%'], '0,9 × 1,1 = 0,99.'],
    ['Setelah didiskon 20%, harga sebuah topi Rp48.000. Harga awalnya ...', 'Rp60.000', ['Rp57.600', 'Rp68.000', 'Rp58.000'], '48.000 adalah 80%-nya. 48.000 : 0,8.'],
    ['Kelas itu 75% putra. 20% siswa putra dan 60% siswa putri memakai kacamata. Yang berkacamata ... dari semua siswa', '30%', ['40%', '80%', '35%'], 'Andaikan 100: 15 putra + 15 putri.']] },
  { id: 's51-tetap', sesi: 51, nama: 'Poin persen dan yang tetap', v: [
    ['Dari 20% menjadi 30%. Kenaikannya ... poin persen', '10', ['50', '30', '5'], 'Poin persen: dikurangkan saja.'],
    ['Dari 20% menjadi 30%. Dibanding semula, naiknya ...', '50%', ['10%', '30%', '33%'], '10 : 20.'],
    ['Harga jual sama. Yang satu untung 10%, yang lain rugi 10%. Secara keseluruhan ...', 'rugi', ['untung', 'impas', 'belum pasti'], 'Yang rugi modalnya lebih besar.'],
    ['Kopi 100 g berkadar air 50% dikeringkan sampai kadar airnya 20%. Beratnya ... g', '62,5', ['70', '80', '50'], 'Padatnya 50 g = 80% dari berat baru.']] },
  { id: 's52-uji', sesi: 52, nama: 'Uji angka kejutan', v: [
    ['x > 1. P = x², Q = x. Hubungannya ...', 'P > Q', ['P < Q', 'P = Q', 'tidak dapat ditentukan'], 'Dikali angka di atas 1 selalu membesar.'],
    ['P = x + 1, Q = x − 1. Hubungannya ...', 'P > Q', ['P < Q', 'P = Q', 'tidak dapat ditentukan'], 'Selisihnya selalu 2, berapa pun x.'],
    ['x bilangan apa saja. P = x², Q = x. Hubungannya ...', 'tidak dapat ditentukan', ['P > Q', 'P < Q', 'P = Q'], 'x = 2 dan x = ½ memberi hasil berbeda.'],
    ['0 < x < 1. P = 1/x, Q = x. Hubungannya ...', 'P > Q', ['P < Q', 'P = Q', 'tidak dapat ditentukan'], 'x = ½: P = 2, Q = ½.']] },
  { id: 's52-pasti', sesi: 52, nama: 'Coret yang sama', v: [
    ['P = 25% × 84, Q = 84% × 25. Hubungannya ...', 'P = Q', ['P > Q', 'P < Q', 'tidak dapat ditentukan'], 'Persen boleh ditukar.'],
    ['P = 51 × 49, Q = 50². Hubungannya ...', 'P < Q', ['P > Q', 'P = Q', 'tidak dapat ditentukan'], '50² − 1 = 2.499.'],
    ['P = 7/8 + 1/9, Q = 1. Hubungannya ...', 'P < Q', ['P > Q', 'P = Q', 'tidak dapat ditentukan'], 'Kurangnya 1/8, ditambah hanya 1/9.'],
    ['a < b < 0. P = a, Q = b. P² dibanding Q² ...', 'lebih besar', ['lebih kecil', 'sama besar', 'tidak dapat ditentukan'], 'a lebih jauh dari nol.']] },
  { id: 's53-sat', sesi: 53, nama: 'Selesai, Aturan, Tenang', v: [
    ['Di TKP, pilihan yang dikosongkan bernilai ...', '0', ['1', '3', '5'], 'Setiap pilihan bernilai 1 sampai 5, jadi mengisi selalu lebih baik.'],
    ['Warga salah loket. Sikap terbaik adalah ...', 'mengantarnya ke loket yang benar', ['memintanya membaca papan petunjuk dengan teliti', 'melayaninya walaupun bukan wewenang loketmu', 'memintanya menunggu sampai kamu tidak sibuk'], 'Selesai dan sesuai aturan.'],
    ['Alasan yang dapat dibenarkan untuk mendahulukan seseorang adalah ...', 'keadaannya gawat darurat', ['ia kenalan atasanmu', 'rumahnya sangat jauh dari kantor', 'ia sudah meminta dengan sopan'], 'Yang mendahulukan adalah kebutuhan.'],
    ['Keluhan yang sama datang setiap minggu. Langkah terbaik adalah ...', 'mengusulkan perbaikan penyebabnya', ['meminta maaf lebih sopan setiap kali', 'mencatatnya supaya tidak terlupa', 'menyiapkan jawaban yang seragam'], 'Masalah berulang → perbaiki penyebabnya.']] },
  { id: 's53-jebak', sesi: 53, nama: 'Hebat kedengarannya', v: [
    ['Warga memaksa meminta layanan tanpa syarat lengkap. Sikap terbaik adalah ...', 'menjelaskan syaratnya dan membantu melengkapinya', ['menerima berkasnya agar ia segera pergi dan tidak ribut', 'memanggil petugas keamanan secepatnya', 'memintanya kembali saat ada petugas lain'], 'Aturannya dijaga, orangnya dibantu.'],
    ['Mengganti prosedur kantor sendirian karena yakin lebih baik. Tindakan itu ...', 'kurang tepat, sebab belum disetujui atasan', ['sangat tepat, sebab menunjukkan inisiatif', 'sangat tepat, sebab warga cepat dilayani', 'kurang tepat, sebab prosedur tidak boleh berubah'], 'Inisiatif disalurkan lewat usulan.'],
    ['Menerima hadiah dari warga setelah melayaninya. Tindakan itu ...', 'tidak boleh, berapa pun nilainya', ['boleh, kalau nilainya kecil', 'boleh, kalau tidak diminta', 'boleh, kalau dibagi dengan rekan'], 'Pemberian terkait tugas harus ditolak.'],
    ['Meminta maaf saja kepada warga yang dirugikan biasanya belum bernilai tertinggi, sebab ...', 'masalahnya belum selesai', ['petugas tidak boleh meminta maaf', 'warganya pasti tetap marah', 'permintaan maaf harus tertulis'], 'S: selesai dulu.']] },
  { id: 's54-regu', sesi: 54, nama: 'Yang bermusuhan dulu', v: [
    ['Empat orang dibagi dua regu, masing-masing dua orang. A dan B tidak boleh seregu. Maka C dan D ...', 'pasti tidak seregu', ['pasti seregu', 'mungkin seregu', 'belum dapat dipastikan'], 'Setiap regu tinggal punya satu kursi.'],
    ['Enam orang, dua regu bertiga. P dan Q harus seregu. R dan S harus seregu. Maka ...', 'P tidak seregu dengan R', ['P seregu dengan R', 'P seregu dengan S', 'Q mungkin seregu dengan S'], 'Dua pasang berarti empat orang, tidak muat di regu bertiga.'],
    ['Empat orang dibagi dua regu tanpa nama, masing-masing dua orang. Banyak pembagian yang mungkin ...', '3', ['6', '4', '12'], 'Pasangan A bisa B, C, atau D. Sisanya mengikuti.'],
    ['Untuk membuktikan sesuatu "mungkin", diperlukan paling sedikit ... susunan yang cocok', '1', ['2', '3', 'semua'], '"Pasti" yang memerlukan semua susunan.']] },
  { id: 's54-giliran', sesi: 54, nama: 'Ikat, lalu sisipkan', v: [
    ['A sebelum B, dan C tepat sesudah B. Tiga orang itu tampil dengan urutan ...', 'A, B, C', ['B, C, A', 'A, C, B', 'C, B, A'], 'Ikat B-C, lalu A di depannya.'],
    ['Empat orang: B tepat sesudah A, D paling akhir. C tampil ...', 'pertama atau ketiga', ['pasti pertama', 'pasti ketiga', 'kedua atau ketiga'], 'C-A-B-D atau A-B-C-D.'],
    ['Tiga profesi untuk X, Y, Z: guru, polisi, dokter. X bukan guru dan bukan dokter. Y bukan dokter. Dokternya adalah ...', 'Z', ['X', 'Y', 'belum pasti'], 'X polisi, Y guru, sisanya Z.'],
    ['P duduk di samping Q. Q duduk di ujung. Tiga orang: P, Q, R. Yang di tengah ...', 'P', ['Q', 'R', 'belum pasti'], 'Q di ujung, jadi sampingnya tengah.']] },
  { id: 's55-loko', sesi: 55, nama: 'Lokomotif dan sambungan', v: [
    ['Kalimat dengan dua kata kerja asli memerlukan ... sambungan', '1', ['2', '3', '0'], 'Sambungan = lokomotif − 1.'],
    ['The girl ___ the red hat is my sister.', 'wearing', ['wears', 'is wearing', 'wore'], 'Lokomotifnya sudah ada: is. Artinya: yang memakai topi merah.'],
    ['The bridge ___ last year is very strong.', 'built', ['building', 'was built', 'builds'], 'Lokomotifnya sudah ada: is. Jembatannya dibangun.'],
    ['Yang merupakan kalimat lengkap adalah ...', 'The dog barked.', ['The dog barking loudly.', 'The dog in the garden.', 'The dog that barked.'], 'Yang lain belum punya lokomotif utama.']] },
  { id: 's55-sambung', sesi: 55, nama: 'Kalimat atau kata benda?', v: [
    ['___ the heavy rain, the match continued.', 'Despite', ['Although', 'Because', 'When'], '"The heavy rain" hanya kata benda.'],
    ['He was late ___ the traffic jam.', 'because of', ['because', 'although', 'while'], '"The traffic jam" hanya kata benda.'],
    ['The student ___ won the contest is from Jambi.', 'who', ['he', 'which', 'whose'], 'Dua lokomotif, perlu sambungan untuk orang.'],
    ['My bike, ___ I bought last year, is broken.', 'which', ['that', 'it', 'who'], 'Benda sesudah koma.']] },
  { id: 's56-kpk', sesi: 56, nama: 'KPK atau FPB?', v: [
    ['Dua lampu berkedip setiap 9 dan 12 detik. Keduanya berkedip bersama lagi setelah ... detik', '36', ['108', '21', '3'], 'Bertemu lagi → KPK. 9/12 = 3/4, 9 × 4 = 36.'],
    ['30 apel dan 45 jeruk dibagi habis ke kantong yang isinya sama. Kantong paling banyak ...', '15', ['90', '5', '30'], 'Dibagi rata → FPB. 30/45 = 2/3, 30 : 2 = 15.'],
    ['Dua bus berangkat bersama pukul 07.00, lalu setiap 20 dan 30 menit. Bersama lagi pukul ...', '08.00', ['07.50', '07.30', '09.00'], 'KPK 20 dan 30 adalah 60 menit.'],
    ['Kain 24 m dan 36 m dipotong sama panjang tanpa sisa. Potongan terpanjang ... m', '12', ['72', '6', '18'], 'Dibagi rata → FPB.']] },
  { id: 's56-sisa', sesi: 56, nama: 'Ambil sisanya', v: [
    ['Hari ini Selasa. 50 hari lagi hari ...', 'Rabu', ['Kamis', 'Senin', 'Selasa'], '50 = 49 + 1.'],
    ['Bilangan terkecil di atas 2 yang dibagi 6 dan 9 selalu bersisa 2 adalah ...', '20', ['18', '56', '38'], 'KPK 18 + sisa 2.'],
    ['Angka satuan 2¹⁰ adalah ...', '4', ['2', '8', '6'], 'Putarannya 2, 4, 8, 6. 10 : 4 sisa 2.'],
    ['Sekarang pukul 9 pagi. 100 jam lagi pukul ...', '13.00', ['11.00', '01.00', '09.00'], '100 = 4 hari + 4 jam.']] },
  { id: 's57-resep', sesi: 57, nama: 'Tulis resepnya', v: [
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.bangun(6)), [u(G.bangun(6, true)), u(G.bangun(5)), u(G.bangun(4))], 'Resep: sisi +1, menjadi putih.', G.analogi(G.bangun(3, true), G.bangun(4), G.bangun(5, true))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.jarum(270, 3)), [u(G.jarum(270, 4)), u(G.jarum(90, 3)), u(G.jarum(180, 3))], 'Resep: berputar 180°, titik −1.', G.analogi(G.jarum(0, 3), G.jarum(180, 2), G.jarum(90, 4))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.petak(5, 6)), [u(G.petak(5, 8)), u(G.petak(8, 6)), u(G.petak(3, 6))], 'Biru turun satu, kuning ke kiri satu.', G.analogi(G.petak(0, 5), G.petak(3, 4), G.petak(2, 7))],
    ['Gambar yang tepat untuk tanda tanya adalah ...', u(G.bangun(4, false, 5)), [u(G.bangun(5, false, 4)), u(G.bangun(4, false, 3)), u(G.bangun(3, false, 5))], 'Luar dan dalam bertukar.', G.analogi(G.bangun(3, false, 0), G.bangun(0, false, 3), G.bangun(5, false, 4))]] },
  { id: 's57-arah', sesi: 57, nama: 'Dua perubahan, satu hasil', v: [
    ['Menghadap utara, lalu hadap kanan, lalu balik kanan. Sekarang menghadap ...', 'barat', ['timur', 'selatan', 'utara'], 'Kanan: timur. Balik: barat.'],
    ['Menghadap selatan, lalu hadap kiri dua kali. Sekarang menghadap ...', 'utara', ['timur', 'barat', 'selatan'], 'Dua kali hadap kiri sama dengan balik kanan.'],
    ['Maju 5 langkah, balik kanan, maju 2 langkah. Jarak dari tempat semula ... langkah', '3', ['7', '5', '2'], 'Arah kebalikannya mengurangi.'],
    ['Titik 3 menjadi 6. Dua bacaan yang mungkin adalah ...', 'ditambah 3 atau dikali 2', ['ditambah 2 atau dikali 3', 'ditambah 6 atau dikali 2', 'ditambah 3 atau dikali 3'], 'Catat keduanya, lalu lihat pilihannya.']] },
  { id: 's58-retak', sesi: 58, nama: 'Apa yang retak?', v: [
    ['Ajakan memisahkan sebuah pulau dari Indonesia paling langsung mengancam ...', 'NKRI', ['UUD 1945', 'Bhinneka Tunggal Ika', 'Garuda Pancasila'], 'Yang retak wilayahnya.'],
    ['Mengejek logat teman dari daerah lain paling langsung merusak semangat ...', 'Bhinneka Tunggal Ika', ['otonomi daerah', 'pertahanan dan keamanan', 'pembagian kekuasaan'], 'Yang retak kerukunannya.'],
    ['Menurut Mahkamah Konstitusi, kedudukan Pancasila adalah sebagai ...', 'dasar negara', ['pilar yang sejajar dengan NKRI', 'bagian dari semboyan negara', 'aturan di bawah UUD'], 'Fondasi, bukan salah satu tiang.'],
    ['Disetujui suara terbanyak, tetapi merampas hak sebagian warga. Keputusan itu ...', 'tetap tidak dapat dibenarkan', ['sah karena sudah dimusyawarahkan', 'sah kalau pendukungnya di atas 75%', 'baru salah kalau ada yang protes'], 'Cara yang baik tidak menjamin isinya adil.']] },
  { id: 's58-pasal', sesi: 58, nama: 'Barisan pasal', v: [
    ['Pasal UUD 1945 tentang pendidikan adalah Pasal ...', '31', ['30', '33', '28'], '30 jaga, 31 sekolah, 32 budaya.'],
    ['Pasal 33 UUD 1945 mengatur ...', 'perekonomian', ['kebudayaan', 'pendidikan', 'keagamaan'], '32 budaya, 33 ekonomi, 34 tolong.'],
    ['Usul mengubah UUD 1945 memerlukan paling sedikit ... jumlah anggota MPR', '1/3', ['1/2', '2/3', '1/4'], 'Usul 1/3, hadir 2/3, setuju 50% + 1.'],
    ['Yang tidak dapat diubah menurut Pasal 37 UUD 1945 adalah ...', 'bentuk negara kesatuan', ['masa jabatan presiden', 'jumlah lembaga negara', 'cara memilih presiden'], 'Hanya itu yang terkunci.']] },
  { id: 's59-campur', sesi: 59, nama: 'Hitung zatnya', v: [
    ['100 g larutan 20% dicampur 300 g larutan 40%. Kadarnya ...', '35%', ['30%', '25%', '60%'], '(20 + 120) : 400.'],
    ['Campuran 10% dan 30% menjadi 25%. Perbandingan banyaknya ...', '1 : 3', ['3 : 1', '1 : 2', '2 : 1'], '(30 − 25) : (25 − 10) = 5 : 15.'],
    ['Campuran larutan 15% dan 40% mungkin berkadar ...', '22%', ['12%', '45%', '55%'], 'Hasilnya selalu di antara keduanya.'],
    ['Beras Rp10.000 dan Rp14.000 per kg dicampur sama berat. Harga per kg-nya ...', 'Rp12.000', ['Rp24.000', 'Rp11.000', 'Rp13.000'], 'Beratnya sama, jadi tepat di tengah.']] },
  { id: 's59-tetap', sesi: 59, nama: 'Pegang yang tetap', v: [
    ['200 g larutan gula 30% ditambah 100 g air. Kadarnya ...', '20%', ['15%', '10%', '30%'], 'Gulanya tetap 60 g, beratnya 300 g.'],
    ['500 g larutan garam 6% diuapkan sampai 300 g. Kadarnya ...', '10%', ['3,6%', '8%', '12%'], 'Garamnya tetap 30 g.'],
    ['Seperempat isi wadah sirup diganti air, dua kali. Sirup yang tersisa ... dari semula', '9/16', ['1/2', '3/4', '7/16'], '3/4 × 3/4.'],
    ['Minuman A 8 g gula per 100 mL, isi 300 mL. Minuman B 10 g per 100 mL, isi 200 mL. Gula sebotol lebih banyak pada ...', 'A', ['B', 'sama banyak', 'belum pasti'], 'A 24 g, B 20 g.']] },
  { id: 's60-pos', sesi: 60, nama: 'Empat pos pemeriksaan', v: [
    ['Bagian yang salah adalah ...\n\nOne {of} my friends {live} {in} a small village {near} the lake.', 'live', ['of', 'in', 'near'], 'Pelakunya one, jadi lives.'],
    ['Bagian yang salah adalah ...\n\nThey {have moved} to {this} city three years ago {with} {their} parents.', 'have moved', ['this', 'with', 'their'], 'Three years ago → moved.'],
    ['Bagian yang salah adalah ...\n\nWe need {more} {informations} {about} the {new} schedule.', 'informations', ['more', 'about', 'new'], 'Information tidak bisa dihitung, jadi tanpa -s.'],
    ['Bagian yang salah adalah ...\n\nHe enjoys {reading}, {cooking}, and {to play} chess {with} his sister.', 'to play', ['reading', 'cooking', 'with'], 'Harus sejajar: playing.']] },
  { id: 's60-bentuk', sesi: 60, nama: 'Jumlah dan bentuk', v: [
    ['She speaks English very ___.', 'well', ['good', 'goodly', 'nice'], 'Menerangkan speaks (kata kerja) → well.'],
    ['There is not ___ time left.', 'much', ['many', 'few', 'a number of'], 'Waktu di sini tidak bisa dihitung.'],
    ['Only a ___ students failed the test.', 'few', ['little', 'much', 'less'], 'Students bisa dihitung.'],
    ['The driver stopped the car ___.', 'suddenly', ['sudden', 'suddenness', 'more sudden'], 'Menerangkan stopped → -ly.']] },
  { id: 's61-kostum', sesi: 61, nama: 'Lepas kostumnya', v: [
    ['1/4, 2/5, 1/2, 4/7, ...\nBerikutnya ...', '5/8', ['5/7', '3/5', '6/8'], '1/4, 2/5, 3/6, 4/7, 5/8.'],
    ['0, 3, 8, 15, 24, ...\nBerikutnya ...', '35', ['33', '36', '34'], 'Kuadrat kurang 1.'],
    ['2, 9, 28, 65, ...\nBerikutnya ...', '126', ['125', '102', '124'], 'Kubik lebih 1: 125 + 1.'],
    ['50% ; 0,6 ; 7/10 ; ...\nBerikutnya ...', '4/5', ['3/4', '90%', '0,75'], 'Persepuluhan: 5, 6, 7, lalu 8.']] },
  { id: 's61-huruf', sesi: 61, nama: 'Huruf dan kali', v: [
    ['Dengan E-J-O-T, huruf ke-17 adalah ...', 'Q', ['P', 'R', 'S'], 'O = 15, P = 16, Q = 17.'],
    ['E, G, J, N, ...\nBerikutnya ...', 'S', ['R', 'Q', 'T'], '5, 7, 10, 14, lalu + 5 = 19.'],
    ['1, 3, 3, 9, 27, ...\nBerikutnya ...', '243', ['81', '54', '36'], 'Hasil kali dua bilangan sebelumnya: 9 × 27.'],
    ['2, 3, 5, 7, 11, 13, ...\nBerikutnya ...', '17', ['15', '19', '14'], 'Bilangan prima.']] },
  { id: 's62-lompat', sesi: 62, nama: 'Tiga lompatan', v: [
    ['Teks: "Sebagian peserta pulang lebih awal." Simpulan yang aman adalah ...', 'ada peserta yang pulang lebih awal', ['semua peserta pulang lebih awal', 'acaranya membosankan bagi peserta', 'peserta yang bertahan lebih sedikit'], 'Jangan mengubah kekuatan katanya.'],
    ['Penjualan es naik, dan pada bulan yang sama kasus flu turun. Simpulan "es mencegah flu" keliru karena ...', 'bersamaan belum tentu menjadi sebab', ['es tidak pernah dijual di apotek atau klinik', 'datanya hanya diambil dari satu bulan saja', 'flu tidak dapat dihitung jumlahnya'], 'Keduanya mungkin karena cuaca panas.'],
    ['Rata-rata nilai kelas 80. Yang pasti benar adalah ...', 'jumlah nilainya 80 × banyak siswa', ['separuh siswa nilainya di atas 80', 'ada siswa yang nilainya tepat 80', 'nilai terendahnya dekat dengan 80'], 'Rata-rata tidak menceritakan sebarannya.'],
    ['Saat menghadapi bacaan panjang, yang dibaca lebih dulu adalah ...', 'pertanyaannya', ['kalimat terakhirnya', 'semua angkanya', 'paragraf terpanjangnya'], 'Pertanyaan adalah toko tujuanmu.']] },
  { id: 's62-kuat', sesi: 62, nama: 'Menguatkan atau melemahkan', v: [
    ['Pernyataan: "Berkat poster, siswa lebih rajin membuang sampah." Yang paling melemahkan adalah ...', 'jumlah tempat sampah juga ditambah', ['posternya dibuat oleh siswa kelas X', 'sebagian siswa menyukai posternya', 'posternya dipasang di tiga tempat'], 'Ada penjelasan lain.'],
    ['Dari 400 pembeli, 25% pembeli baru. 60% pembeli baru tahu dari iklan. Banyaknya ... orang', '60', ['240', '100', '40'], '25% × 400 = 100, lalu 60%-nya.'],
    ['Kata yang membuat simpulan paling sulit dibenarkan adalah ...', 'selalu', ['sering', 'sebagian', 'mungkin'], 'Satu pengecualian sudah menggugurkannya.'],
    ['Tersisa dua pilihan yang sama-sama nyambung dengan teks. Pilih yang ...', 'lebih hati-hati', ['lebih panjang', 'lebih meyakinkan', 'lebih umum'], 'Simpulan hanya boleh satu langkah dari teks.']] },
  { id: 's63-lat', sesi: 63, nama: 'Langsung, Ajak, Tujuan', v: [
    ['Rekanmu sering terlambat ke rapat tim. Langkah pertama yang terbaik adalah ...', 'menanyakan kendalanya secara langsung', ['membahasnya dulu dengan anggota tim lain', 'memulai semua rapat tanpa dirinya', 'melaporkannya supaya ia diganti'], 'L: bicara dengan orangnya.'],
    ['Usulmu kalah dalam musyawarah tim. Sikap terbaik adalah ...', 'ikut menyukseskan keputusan bersama', ['menjalankan usulmu untuk bagianmu sendiri', 'mengusulkan rapat ulang sampai diterima', 'bekerja seperlunya karena bukan usulmu'], 'T: tujuan bersama.'],
    ['Mengerjakan semua tugas tim sendirian biasanya bukan jawaban terbaik, sebab ...', 'rekan tim tidak dilibatkan', ['hasilnya pasti kurang baik', 'atasan tidak akan mengetahuinya', 'tugasnya menjadi terlalu mudah'], 'A: ajak.'],
    ['Kamu melihat rekan memukul anggota lain. Langkah yang tepat adalah ...', 'menghentikannya dan melapor secara resmi', ['mengajaknya bicara berdua saja pada lain waktu', 'menunggu korban melapor sendiri', 'meminta keduanya melupakannya'], 'Pelanggaran berat tidak cukup dibicarakan berdua.']] },
  { id: 's63-tamu', sesi: 63, nama: 'Amati, tanyakan, sesuaikan', v: [
    ['Kamu disuguhi makanan yang tidak boleh kamu makan menurut keyakinanmu. Sikap terbaik adalah ...', 'menolak dengan sopan dan menjelaskan alasannya', ['memakannya sedikit supaya tuan rumah senang', 'menerimanya, lalu membuangnya diam-diam', 'pulang lebih awal supaya tidak ditawari lagi'], 'Menyesuaikan diri tidak berarti membuang keyakinan.'],
    ['Saat baru tiba di daerah dengan adat yang asing, langkah pertama adalah ...', 'mengamati dan bertanya', ['memperkenalkan kebiasaanmu', 'meminta aturan adat tertulis', 'menunggu sampai ditegur'], 'Amati, tanyakan, sesuaikan.'],
    ['Warga diam saat dimintai pendapat di rapat. Itu berarti ...', 'belum tentu setuju', ['setuju dengan usulnya', 'menolak secara halus', 'tidak peduli'], 'Cari cara lain agar mereka dapat berbicara.'],
    ['Tim lomba berisi orang dari lima daerah. Cara membagi tugas yang terbaik adalah menurut ...', 'kemampuan dan kesepakatan', ['daerah asal masing-masing', 'urutan usia dari yang tertua', 'kedekatan dengan ketua tim'], 'Yang dipakai kemampuannya, bukan asalnya.']] },
  { id: 's64-langkah', sesi: 64, nama: 'Hitung langkahnya', v: [
    ['7, 11, 15, ... Suku ke-21 adalah ...', '87', ['91', '84', '83'], '7 + 20 × 4.'],
    ['Suku ke-2 adalah 9 dan suku ke-5 adalah 21. Bedanya ...', '4', ['3', '12', '6'], '3 langkah naik 12.'],
    ['Banyak bilangan pada 5, 8, 11, ..., 62 adalah ...', '20', ['19', '21', '57'], '57 : 3 = 19 langkah, lalu + 1.'],
    ['Pagar lurus 30 m, tiangnya setiap 3 m, kedua ujungnya bertiang. Banyak tiang ...', '11', ['10', '9', '12'], 'Tiang = jarak + 1.']] },
  { id: 's64-tengah', sesi: 64, nama: 'Jumlah = banyak × tengah', v: [
    ['Tujuh bilangan bulat berurutan berjumlah 140. Yang terkecil adalah ...', '17', ['20', '14', '23'], 'Tengah 20, mundur 3.'],
    ['1 + 2 + 3 + ... + 40 = ...', '820', ['800', '1.640', '780'], '40 × 20,5.'],
    ['Suku ke-6 adalah 15. Jumlah 11 suku pertamanya ...', '165', ['150', '90', '180'], 'Suku ke-6 tepat di tengah: 11 × 15.'],
    ['1 + 3 + 5 + ... + 19 = ...', '100', ['90', '200', '110'], '10 bilangan ganjil pertama = 10².']] },
  { id: 's65-rambu', sesi: 65, nama: 'Tanda + dan −', v: [
    ['He was tired; ___, he finished the race.', 'however', ['therefore', 'moreover', 'otherwise'], '− lalu + → putar balik.'],
    ['Wear a helmet; ___, you may get hurt.', 'otherwise', ['however', 'for example', 'moreover'], 'Kalau tidak begitu, kamu bisa terluka.'],
    ['The hotel is clean and cheap; ___, it is close to the beach.', 'in addition', ['however', 'otherwise', 'as a result'], '+ lalu +, tambahan.'],
    ['Sales fell sharply; ___, two shops had to close.', 'as a result', ['however', 'for example', 'in contrast'], '− lalu −, akibat.']] },
  { id: 's65-pasangan', sesi: 65, nama: 'Pasangan yang setia', v: [
    ['You can take either the bus ___ the train.', 'or', ['and', 'nor', 'but'], 'Either → or.'],
    ['She is not only smart ___ kind.', 'but also', ['and also', 'or also', 'so also'], 'Not only → but also.'],
    ['I will not go ___ you come with me.', 'unless', ['because', 'so that', 'and'], 'Unless = kecuali kalau.'],
    ['He whispered ___ nobody would hear him.', 'so that', ['in order to', 'because of', 'even though'], 'Supaya + kalimat.']] },
  { id: 's66-rata', sesi: 66, nama: 'Laju rata-rata', v: [
    ['1 jam dengan 30 km/jam, lalu 2 jam dengan 60 km/jam. Rata-ratanya ... km/jam', '50', ['45', '40', '75'], '150 km dalam 3 jam.'],
    ['Pergi 20 km/jam, pulang 30 km/jam, jaraknya sama. Rata-ratanya ... km/jam', '24', ['25', '26', '22'], 'Umpamakan 60 km: 3 jam + 2 jam. 120 : 5.'],
    ['Separuh waktunya 50 km/jam, separuh lagi 70 km/jam. Rata-ratanya ... km/jam', '60', ['58', '62', '65'], 'Waktunya sama, jadi tepat di tengah.'],
    ['Jarak setiap bagiannya sama. Laju rata-rata selalu condong ke laju yang ...', 'lebih lambat', ['lebih cepat', 'terakhir dipakai', 'pertama dipakai'], 'Di bagian yang lambat waktunya lebih lama.']] },
  { id: 's66-kejar', sesi: 66, nama: 'Mengejar dan mengandaikan', v: [
    ['Motor 40 km/jam berangkat 1 jam lebih dulu. Mobil 60 km/jam menyusul. Tersusul setelah mobil berjalan ... jam', '2', ['1', '3', '1,5'], 'Jarak awal 40, selisih laju 20.'],
    ['170 km ditempuh 3 jam, sebagian 50 dan sebagian 70 km/jam. Lama yang 70 km/jam adalah ... jam', '1', ['2', '1,5', '0,5'], 'Andaikan semuanya 50: 150. Kurang 20, dibagi 20.'],
    ['Berangkat 09.00, istirahat 45 menit, tiba 13.00. Lama bergerak ...', '3 jam 15 menit', ['3 jam 45 menit', '4 jam 45 menit', '3 jam 25 menit'], '4 jam dikurangi 45 menit.'],
    ['80 km harus ditempuh 2 jam. 20 km pertama memakan 1 jam. Laju sisanya harus ... km/jam', '60', ['40', '80', '50'], 'Sisa 60 km dalam 1 jam.']] },
  { id: 's67-pasangan', sesi: 67, nama: 'Periksa pasangannya', v: [
    ['Yang berbeda dari tiga lainnya adalah ...', '7 dan 16', ['6 dan 13', '3 dan 7', '8 dan 17'], 'Yang lain: kali 2, lalu tambah 1.'],
    ['Yang berbeda dari tiga lainnya adalah ...', '(5, 6)', ['(2, 8)', '(3, 7)', '(4, 6)'], 'Yang lain berjumlah 10.'],
    ['Pasangan huruf yang berbeda dari tiga lainnya adalah ...', 'T dan X', ['F dan I', 'K dan N', 'P dan S'], 'Yang lain berjarak 3 huruf. T ke X berjarak 4.'],
    ['Dua gambar berwarna biru dan dua gambar berwarna putih. Ciri warna itu ...', 'umpan, cari ciri lain', ['menunjuk gambar biru', 'menunjuk gambar putih', 'pasti aturan utamanya'], 'Dua lawan dua tidak menunjuk siapa pun.']] },
  { id: 's67-gambar', sesi: 67, nama: 'Yang berbeda: dua ciri', v: [
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.petak(1, 5)), [u(G.petak(1, 0)), u(G.petak(8, 7)), u(G.petak(6, 7))], 'Yang lain: biru dan kuning sebaris.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.petak(8, 5)), [u(G.petak(0, 1)), u(G.petak(3, 4)), u(G.petak(7, 8))], 'Yang lain: kuning tepat di kanan biru.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.jarum(270, 2)), [u(G.jarum(90, 1)), u(G.jarum(180, 2)), u(G.jarum(0, 4))], 'Titik = banyak seperempat putaran ke kanan. 270° seharusnya 3.'],
    ['Gambar yang berbeda dari tiga lainnya adalah ...', u(G.petak(1, 3)), [u(G.petak(0, 8)), u(G.petak(6, 2)), u(G.petak(8, 0))], 'Yang lain berseberangan lewat kotak tengah.']] },
  { id: 's68-istilah', sesi: 68, nama: 'Istilah cinta bangsa', v: [
    ['Menganggap bangsa sendiri paling hebat dan merendahkan bangsa lain disebut ...', 'chauvinisme', ['nasionalisme', 'primordialisme', 'patriotisme'], 'Nasionalisme tetap menghormati bangsa lain.'],
    ['Ketua kelas hanya memilih panitia dari sukunya sendiri. Sikap itu disebut ...', 'primordialisme', ['chauvinisme', 'nasionalisme', 'individualisme'], 'Mendahulukan suku atau golongan sendiri.'],
    ['Menurut Pasal 27 ayat (3) UUD 1945, yang berhak dan wajib membela negara adalah ...', 'setiap warga negara', ['anggota TNI dan Polri', 'warga yang sudah dewasa', 'pegawai pemerintah'], 'Setiap, tanpa kecuali.'],
    ['Dokter yang menolong korban bencana melakukan bela negara lewat ...', 'profesinya', ['pelatihan militer', 'pendidikan kewarganegaraan', 'dinas keprajuritan'], 'Pengabdian sesuai dengan profesi.']] },
  { id: 's68-saring', sesi: 68, nama: 'Tiga saringan', v: [
    ['Atlet negara lain menang atas atlet kita. Sikap yang paling mencerminkan nasionalisme adalah ...', 'mendukung atlet kita dan menghargai pemenangnya', ['mengatakan bahwa lawannya pasti berbuat curang', 'berhenti menonton pertandingan sampai kita menang', 'mengejek negara asal pemenang di media sosial'], 'Cinta bangsa sendiri tanpa merendahkan yang lain.'],
    ['Semangatnya benar, tetapi caranya menghina orang lain. Pilihan seperti itu ...', 'dicoret', ['dipilih', 'dipilih bila paling tegas', 'dianggap setengah benar'], 'Saringan kedua: caranya.'],
    ['Warga bersepakat merawat kebun mangrove yang melindungi pantai desanya. Nilai bela negara yang paling tampak adalah ...', 'cinta tanah air', ['kemampuan awal', 'setia pada Pancasila', 'kesiapan kemiliteran'], 'Merawat alam Indonesia.'],
    ['Ada kabar bahwa negara lain menghina lambang negara kita. Langkah pertama yang tepat adalah ...', 'memeriksa kebenarannya', ['membagikannya', 'membalas hinaannya', 'memboikot produknya'], 'Periksa dulu, baru bertindak.']] },
  { id: 's69-pangkat', sesi: 69, nama: 'k, k², k³', v: [
    ['Semua rusuk kubus dikali 4. Isinya menjadi ... kali', '64', ['16', '12', '4'], '4³.'],
    ['Isi kubus menjadi 27 kali. Luas permukaannya menjadi ... kali', '9', ['27', '3', '18'], 'Rusuk 3 kali, luas 3².'],
    ['Jari-jari tabung dikali 3, tingginya tetap. Isinya menjadi ... kali', '9', ['3', '27', '6'], 'Hanya dua arah yang membesar.'],
    ['Patung padat dibuat dua kali lebih tinggi dengan bentuk dan bahan yang sama. Beratnya menjadi ... kali', '8', ['2', '4', '6'], 'Berat mengikuti isi: 2³.']] },
  { id: 's69-liter', sesi: 69, nama: 'Isi dan liter', v: [
    ['Balok 40 cm × 50 cm × 20 cm berisi ... liter', '40', ['4', '400', '110'], 'Dalam desimeter: 4 × 5 × 2.'],
    ['1 m³ sama dengan ... liter', '1.000', ['100', '10', '10.000'], '10 × 10 × 10 desimeter.'],
    ['Alas bak 2.000 cm². Setelah batu dimasukkan, air naik 3 cm. Volume batu ... liter', '6', ['60', '0,6', '1,5'], '2.000 × 3 = 6.000 cm³.'],
    ['Kubus 3 × 3 × 3 dicat luarnya, lalu dipotong menjadi 27 kubus kecil. Yang tidak terkena cat ada ...', '1', ['3', '9', '7'], 'Hanya yang di tengah: (3 − 2)³.']] },
  { id: 's70-hanya', sesi: 70, nama: 'Kata "hanya"', v: [
    ['"Hanya anggota yang boleh meminjam." Rudi meminjam. Jadi, Rudi ...', 'pasti anggota', ['mungkin anggota', 'bukan anggota', 'belum tentu boleh'], 'Meminjam → anggota.'],
    ['"Hanya anggota yang boleh meminjam." Sari seorang anggota. Jadi, Sari ...', 'belum tentu meminjam', ['pasti meminjam', 'pasti tidak meminjam', 'bukan peminjam'], 'Boleh belum berarti melakukannya.'],
    ['"Tidak ada P yang Q" sama artinya dengan ...', 'semua P bukan Q', ['sebagian P bukan Q', 'semua Q adalah P', 'sebagian P adalah Q'], 'P → bukan Q.'],
    ['"Hanya Q yang boleh P." Panahnya ...', 'P → Q', ['Q → P', 'Q → bukan P', 'P → bukan Q'], 'Yang melakukan P pasti Q.']] },
  { id: 's70-rantai', sesi: 70, nama: 'Tiga pernyataan', v: [
    ['P → Q. Q → R. S → R. R tidak terjadi. Yang pasti ...', 'P dan S tidak terjadi', ['P tidak terjadi, S belum pasti', 'S tidak terjadi, P belum pasti', 'hanya Q yang tidak terjadi'], 'Semua pangkal panah ke R gugur.'],
    ['Semua P adalah Q. Sebagian Q adalah R. Hubungan P dan R ...', 'belum dapat dipastikan', ['sebagian P adalah R', 'semua P adalah R', 'tidak ada P yang R'], '"Sebagian" di tengah memutus rantai.'],
    ['Sebagian X adalah P. Semua P adalah Q. Tidak ada Q yang R. Jadi ...', 'sebagian X bukan R', ['semua X bukan R', 'sebagian X adalah R', 'belum ada yang pasti'], 'X → P → Q → bukan R.'],
    ['Tepat satu dari P, Q, atau R yang benar. Q salah. Jika P maka T. T tidak terjadi. Jadi ...', 'R benar', ['P benar', 'ketiganya salah', 'belum pasti'], 'P gugur, Q gugur.']] },
  { id: 's71-hubung', sesi: 71, nama: 'Menghubungkan dua tabel', v: [
    ['Tabel 1: banyak siswa per kelas. Tabel 2: persen yang ikut ekskul. Untuk mencari banyak anggota ekskul, keduanya ...', 'dikalikan', ['dijumlahkan', 'dikurangkan', 'dirata-ratakan'], 'Persen × banyaknya.'],
    ['Peserta 2025: 200, lulus 30%. Peserta 2026: 240, lulus 25%. Banyak yang lulus ...', 'tetap', ['berkurang 5', 'bertambah 10', 'bertambah 40'], '60 dan 60.'],
    ['Lebih besar mana: 45% × 80 atau 60% × 55?', '45% × 80', ['60% × 55', 'keduanya sama', 'tidak dapat dibandingkan'], '36 lawan 33.'],
    ['Kolom yang dicari lebih dulu saat membaca dua tabel adalah kolom yang ...', 'ada di kedua tabel', ['angkanya paling besar', 'berada paling kanan', 'berisi persen'], 'Itu penghubungnya.']] },
  { id: 's71-condong', sesi: 71, nama: 'Condong ke yang banyak', v: [
    ['Putra 10 orang, rata-rata 60. Putri 30 orang, rata-rata 80. Rata-rata gabungannya ...', '75', ['70', '65', '72'], '(600 + 2.400) : 40.'],
    ['Pak Edi menjual 30 kopi (untung Rp3.000) dan 50 teh (untung Rp2.000). Untung yang lebih besar berasal dari ...', 'teh', ['kopi', 'keduanya sama', 'belum diketahui'], 'Kopi 90.000, teh 100.000.'],
    ['Dua kelompok di kelas P lebih unggul daripada di kelas Q. Rata-rata kelas P ...', 'belum tentu lebih tinggi', ['pasti lebih tinggi juga', 'pasti sama dengan kelas Q', 'pasti lebih rendah'], 'Tergantung banyak orang di setiap kelompok.'],
    ['Lampu 10 watt menyala 12 jam, pompa 250 watt menyala setengah jam. Yang memakai energi lebih banyak ...', 'pompa', ['lampu', 'keduanya sama', 'belum diketahui'], '120 lawan 125 watt-jam.']] },
  { id: 's72-kecil', sesi: 72, nama: 'Kata kecil bahasa Inggris', v: [
    ['"She hardly eats breakfast." Artinya, ia ...', 'hampir tidak pernah sarapan', ['sarapan dengan banyak', 'selalu sarapan pagi-pagi', 'sulit menyiapkan sarapan'], 'Hardly = hampir tidak.'],
    ['"Dina was the only one who came." Yang tersirat adalah ...', 'the others did not come', ['Dina came early', 'the others came late', 'Dina was lonely'], 'The only one → yang lain tidak.'],
    ['"They no longer live here." Artinya ...', 'they lived here before', ['they have just arrived', 'they will live here', 'they have never lived here'], 'Dulu ya, sekarang tidak.'],
    ['"Even the teacher could not answer it." Yang tersirat adalah soalnya ...', 'very difficult', ['very short', 'quite easy', 'not finished'], 'Even → di luar dugaan.']] },
  { id: 's72-petunjuk', sesi: 72, nama: 'Petunjuknya yang mana?', v: [
    ['"What can be inferred from the text?" Jawabannya ...', 'tidak tertulis, tetapi ada petunjuknya', ['tertulis lengkap di salah satu kalimat', 'berasal dari pengetahuanmu sendiri', 'selalu ada di kalimat terakhir'], 'Satu langkah dari petunjuk.'],
    ['"Are you hungry?" "I have just had lunch." Maksudnya ...', 'no, I am not', ['yes, very much', 'let us have lunch', 'lunch is not ready'], 'Alasan yang berarti tidak.'],
    ['The streets were wet, but the sky was clear. Simpulan yang paling aman adalah ...', 'it probably rained earlier', ['it will rain again tomorrow', 'it is raining heavily now', 'it never rains there'], 'Jalan basah, langit sudah cerah.'],
    ['"According to the text, ..." Cara menjawabnya adalah ...', 'mencari kalimatnya di teks', ['menebak maksud penulis', 'memakai pengetahuan umum', 'membaca judulnya saja'], 'Jawabannya tertulis.']] },
  { id: 's73-mesin', sesi: 73, nama: 'Mesin angka', v: [
    ['f(x) = 5x − 2. Nilai f(3) adalah ...', '13', ['17', '6', '1'], '15 − 2.'],
    ['f(x) = x + 1 dan g(x) = x². Nilai g(f(4)) adalah ...', '25', ['17', '16', '10'], 'f dulu: 5. Lalu 5².'],
    ['f(x) = x² − 1. Nilai f(−3) adalah ...', '8', ['−10', '−7', '5'], '(−3)² = 9.'],
    ['f(x) = 2x + 1. Rumus f(x + 3) adalah ...', '2x + 7', ['2x + 4', '2x + 3', '2x + 6'], '2(x + 3) + 1.']] },
  { id: 's73-mundur', sesi: 73, nama: 'Mesin berjalan mundur', v: [
    ['f(x) = 4x + 3 dan f(a) = 31. Nilai a adalah ...', '7', ['127', '8,5', '9'], '31 − 3 = 28, lalu : 4.'],
    ['Sebuah bilangan dibagi 2, lalu ditambah 6, hasilnya 15. Bilangan itu ...', '18', ['42', '9', '13,5'], '15 − 6 = 9, lalu × 2.'],
    ['f(x) = ax + b, f(1) = 5, f(4) = 17. Nilai a adalah ...', '4', ['12', '3', '5'], 'Naik 12 dalam 3 langkah.'],
    ['f(x − 2) = 3x. Nilai f(4) adalah ...', '18', ['12', '6', '10'], 'x − 2 = 4, jadi x = 6.']] },
  { id: 's74-taj', sesi: 74, nama: 'Tuntas, Aman, Jujur', v: [
    ['Rekanmu lupa kata sandinya dan ingin meminjam akunmu sebentar. Sikap terbaik adalah ...', 'membantunya mengatur ulang kata sandinya', ['meminjamkan akunmu, lalu mengawasinya', 'menuliskan kata sandimu di kertas kecil', 'memintanya menunggu sampai ia ingat'], 'Aman dan tetap tuntas.'],
    ['Kamu salah mengirim data ke bagian lain. Langkah pertama yang tepat adalah ...', 'memberi tahu penerima dan atasan', ['menghapus pesan di ponselmu', 'menunggu sampai ada yang sadar', 'mengirim data lain supaya tertutup'], 'Jujur dulu, lalu perbaiki.'],
    ['Aplikasi baru membuat pekerjaanmu lebih cepat, tetapi kamu belum mahir. Sikap terbaik adalah ...', 'mempelajarinya sambil bertanya', ['kembali ke cara yang lama', 'menyerahkannya kepada rekan', 'menunggu pelatihan resmi'], 'Mau belajar hal baru.'],
    ['Tugasmu hampir selesai ketika jam kerja habis. Batas akhirnya malam ini. Sikap terbaik adalah ...', 'menyelesaikannya hari ini', ['melanjutkannya besok pagi', 'mengirimnya apa adanya', 'meminta rekan melanjutkannya'], 'Tuntas.']] },
  { id: 's74-data', sesi: 74, nama: 'Data adalah titipan', v: [
    ['Pesan dari "bank" meminta kode OTP sekarang juga. Yang tepat adalah ...', 'tidak memberikannya kepada siapa pun', ['memberikannya kalau logonya benar', 'memberikan separuh kodenya', 'memberikannya lewat telepon saja'], 'Kode OTP hanya untukmu.'],
    ['Teman meminta foto daftar nilai semua siswa dari komputer guru. Sikap terbaik adalah ...', 'menolak dan menjelaskan alasannya', ['mengirim sebagian nilainya saja', 'mengirimnya kalau ia berjanji diam', 'memintanya memotret sendiri'], 'Data orang lain bukan milikmu.'],
    ['Hasil tulisan AI sebaiknya ... sebelum dipakai.', 'diperiksa', ['diperpanjang', 'dirahasiakan', 'diterjemahkan'], 'Yang bertanggung jawab adalah pemakainya.'],
    ['Setelah memakai komputer bersama, yang harus dilakukan adalah ...', 'keluar dari akunmu', ['mematikan layarnya', 'menutup semua jendela', 'menghapus semua berkas'], 'Menutup jendela belum berarti keluar.']] },
  { id: 's75-ganjil', sesi: 75, nama: 'Genap biasa, ganjil terbalik', v: [
    ['Huruf F dicermin 6 kali dan diputar 3 kali. Hasilnya adalah huruf F yang ...', 'biasa, mungkin terputar', ['terbalik seperti di cermin', 'pasti tegak seperti semula', 'tidak bisa ditentukan jenisnya'], 'Cerminnya genap.'],
    ['Gambar ini dicermin dengan cermin tegak. Hasilnya adalah ...', u(G.f(180, true)), [u(G.f(180)), u(G.f(0, true)), u(G.f(0))], 'Kaki tiang tetap di atas, garis pendeknya pindah sisi.', G.deret([G.f(180)], true).replace('viewBox="-1 0 62 64"', 'viewBox="-121 0 302 64"')],
    ['Sarung tangan kanan dicermin sekali, lalu diputar. Bentuknya seperti sarung tangan ...', 'kiri', ['kanan', 'kanan yang terbalik', 'kanan atau kiri'], 'Satu cermin menukar tangan.'],
    ['Dicermin dengan cermin tegak dua kali berturut-turut. Hasilnya ...', 'kembali seperti semula', ['terputar 180°', 'terbalik atas dan bawah', 'terputar 90°'], 'Kiri dan kanan bertukar dua kali.']] },
  { id: 's75-jumlah', sesi: 75, nama: 'Jumlahkan putarannya', v: [
    ['Diputar 270° ke kanan sama dengan diputar ...', '90° ke kiri', ['90° ke kanan', '180° ke kiri', '270° ke kiri'], '270 + 90 = 360.'],
    ['Diputar 90° ke kanan sebanyak 7 kali sama dengan diputar ... ke kanan', '270°', ['90°', '180°', '0°'], '630 − 360 = 270.'],
    ['Panah ke atas diputar 90° ke kanan, lalu dicermin dengan cermin tegak. Arahnya sekarang ke ...', 'kiri', ['kanan', 'atas', 'bawah'], 'Atas → kanan → kiri.'],
    ['Panah ke atas dicermin dengan cermin tegak, lalu diputar 90° ke kanan. Arahnya sekarang ke ...', 'kanan', ['kiri', 'atas', 'bawah'], 'Cermin tegak tidak mengubah arah atas.']] },
  { id: 's76-kali', sesi: 76, nama: 'Dikali terus', v: [
    ['3, 6, 12, ... Suku ke-8 adalah ...', '384', ['192', '768', '24'], '3 × 2⁷.'],
    ['Suku ke-3 adalah 20 dan suku ke-5 adalah 80. Rasionya (positif) ...', '2', ['4', '30', '3'], 'Dua langkah, 4 kali: 2².'],
    ['Teratai berlipat dua setiap hari dan menutupi kolam tepat pada hari ke-30. Separuh kolam tertutup pada hari ke-...', '29', ['15', '28', '25'], 'Mundur satu langkah.'],
    ['Obat di dalam darah tinggal separuh setiap 4 jam. Dari 80 mg, setelah 12 jam tersisa ... mg', '10', ['20', '5', '40'], 'Tiga kali dibagi dua.']] },
  { id: 's76-bunga', sesi: 76, nama: 'Persen menjadi pengali', v: [
    ['Naik 10% setiap tahun selama 3 tahun. Pengalinya adalah ...', '1,331', ['1,3', '1,21', '1,31'], '1,1³.'],
    ['Turun 10% setiap tahun selama 2 tahun. Yang tersisa adalah ...', '81%', ['80%', '90%', '79%'], '0,9².'],
    ['Bunga majemuk 9% setahun. Uang menjadi sekitar dua kali lipat setelah ... tahun', '8', ['11', '9', '18'], '72 : 9.'],
    ['Modal Rp100.000 dengan bunga majemuk 20% setahun. Setelah 2 tahun menjadi ...', 'Rp144.000', ['Rp140.000', 'Rp120.000', 'Rp172.800'], '1,2² = 1,44.']] },
  { id: 's77-tanda', sesi: 77, nama: 'Isi, bukan penampilan', v: [
    ['Paham radikal yang berbahaya dikenali terutama dari ...', 'isi ajakan dan tindakannya', ['cara berpakaiannya sehari-hari', 'daerah asal dan logatnya', 'seberapa rajin ia beribadah'], 'Penampilan bukan bukti.'],
    ['Anak tangga paling bawah menuju terorisme adalah sikap ...', 'intoleran', ['kritis', 'pendiam', 'mandiri'], 'Paling mudah diputus di tahap ini.'],
    ['Mengkritik kebijakan pemerintah dengan tertib adalah ...', 'hak warga negara', ['tanda radikalisme', 'bentuk makar', 'pelanggaran Pancasila'], 'Pasal 28E UUD 1945.'],
    ['Ajakan yang paling perlu dicurigai adalah kegiatan yang ...', 'harus dirahasiakan dari orang tua', ['meminta iuran untuk membeli makanan', 'diadakan di rumah salah satu anggota', 'pesertanya berasal dari banyak sekolah'], 'Kerahasiaan adalah lampu merah.']] },
  { id: 's77-tolak', sesi: 77, nama: 'Tolak, Tanya, Tolong', v: [
    ['Teman membagikan ajakan membenci suku lain. Sikap terbaik adalah ...', 'menolak ajakannya dan mengajaknya bicara', ['mengeluarkannya dari semua grup sekolah', 'membalas dengan ejekan tentang sukunya', 'membaca saja tanpa menanggapi apa pun'], 'Tolak ajakannya, bukan orangnya.'],
    ['Kamu mengetahui ada rencana kekerasan. Langkah pertama adalah ...', 'segera melapor', ['mengumpulkan bukti sendiri', 'menanyakannya kepada pelaku', 'menunggu sampai pasti terjadi'], 'Jangan menyelidiki sendiri.'],
    ['Dua pengecoh yang paling sering muncul pada soal anti radikalisme adalah ...', 'membiarkan dan menyerang', ['bertanya dan melapor', 'menolak dan mendengarkan', 'mengajak dan menengahi'], 'Jawaban terbaik ada di antaranya.'],
    ['Seseorang dituduh radikal hanya karena pakaiannya. Tuduhan itu ...', 'keliru dan merusak persatuan', ['wajar sebagai kewaspadaan', 'benar kalau banyak yang setuju', 'boleh asalkan tidak ditulis'], 'Yang dinilai isi dan tindakannya.']] },
  { id: 's78-mc', sesi: 78, nama: 'Naik berapa, berangkat dari mana', v: [
    ['Garis melalui (1, 4) dan (3, 10). Kemiringannya ...', '3', ['6', '2', '1/3'], 'Naik 6, maju 2.'],
    ['Garis y = 4x − 7 memotong sumbu y di ...', '−7', ['4', '7', '−4'], 'Nilai y saat x = 0.'],
    ['Garis yang sejajar dengan y = 2x + 5 adalah ...', 'y = 2x − 3', ['y = 5x + 2', 'y = −2x + 5', 'y = ½x + 5'], 'Nilai m-nya sama.'],
    ['Garis yang turun dari kiri ke kanan mempunyai kemiringan ...', 'negatif', ['positif', 'nol', 'satu'], 'Maju, tetapi turun.']] },
  { id: 's78-cerita', sesi: 78, nama: 'Garis dalam cerita', v: [
    ['Tabungan awal Rp50.000, bertambah Rp10.000 setiap minggu. Setelah x minggu jumlahnya ...', '10.000x + 50.000', ['50.000x + 10.000', '60.000x', '10.000x − 50.000'], 'c = uang awal.'],
    ['Tangki berisi 90 liter dan berkurang 6 liter per menit. Tangki kosong setelah ... menit', '15', ['84', '12', '18'], '90 : 6.'],
    ['Sewa P: Rp30.000 + Rp4.000 per jam. Sewa Q: Rp10.000 + Rp8.000 per jam. Harganya sama pada ... jam', '5', ['2,5', '10', '4'], '20.000 : 4.000.'],
    ['Titik (0, 3), (2, 7), dan (5, k) segaris. Nilai k adalah ...', '13', ['10', '11', '15'], 'Naik 2 setiap maju 1.']] },
  { id: 's79-tanda', sesi: 79, nama: 'Tanda +, −, atau 0', v: [
    ['Pendapat: "Lampu baru membuat jalan lebih aman." Fakta: "Patroli malam juga ditambah bulan itu." Fakta ini ...', 'memperlemah', ['memperkuat', 'tidak berpengaruh', 'membuktikan salah'], 'Ada penyebab lain.'],
    ['Pendapat: "Lampu baru membuat jalan lebih aman." Fakta: "Jalan lain yang tidak diberi lampu tetap rawan." Fakta ini ...', 'memperkuat', ['memperlemah', 'tidak berpengaruh', 'membuktikan salah'], 'Ada pembanding tanpa lampu.'],
    ['Pendapat: "Lampu baru membuat jalan lebih aman." Fakta: "Lampunya berwarna kuning." Fakta ini ...', 'tidak berpengaruh', ['memperkuat', 'memperlemah', 'membuktikan benar'], 'Hanya menonton.'],
    ['Pendapat yang sudah diperlemah berarti ...', 'belum tentu salah', ['pasti salah', 'pasti benar', 'tidak perlu dibahas'], 'Memperlemah bukan membantah habis.']] },
  { id: 's79-jembatan', sesi: 79, nama: 'Jembatan dan data yang hilang', v: [
    ['Pelanggaran naik dari 50 menjadi 60, sedangkan kendaraan naik dari 500 menjadi 1.000. Tingkat pelanggarannya ...', 'turun', ['naik', 'tetap', 'naik dua kali'], '10% menjadi 6%.'],
    ['Orang yang membawa payung sering kehujanan. Simpulan "payung mendatangkan hujan" keliru karena ...', 'arah sebabnya terbalik', ['jumlah orangnya tidak disebut', 'payungnya berbeda-beda', 'hujan tidak dapat diukur'], 'Langit mendung membuat orang membawa payung.'],
    ['Survei hanya dijawab pelanggan yang masih berlangganan. Yang hilang dari data adalah ...', 'pelanggan yang sudah berhenti', ['pelanggan yang paling setia', 'karyawan yang membuat survei', 'pelanggan yang baru bergabung'], 'Siapa yang tidak ikut dihitung?'],
    ['Fakta yang paling kuat pengaruhnya adalah yang mengenai ...', 'hubungan alasan dengan simpulan', ['topik yang sama dengan pendapat', 'orang yang menyampaikan pendapat', 'angka yang paling besar'], 'Itulah jembatannya.']] },
  { id: 's80-tempat', sesi: 80, nama: 'Tempat menentukan bentuknya', v: [
    ['The ___ of the team was a surprise.', 'success', ['successful', 'successfully', 'succeed'], 'The ... of → kata benda.'],
    ['He answered every question ___ .', 'politely', ['polite', 'politeness', 'impolite'], 'Menjelaskan answered.'],
    ['They live in a ___ village.', 'peaceful', ['peace', 'peacefully', 'peacefulness'], 'Di depan kata benda → kata sifat.'],
    ['Her ___ helped the team win.', 'determination', ['determined', 'determine', 'determinedly'], 'Her ... → kata benda.']] },
  { id: 's80-tipu', sesi: 80, nama: 'Bentuk yang menipu', v: [
    ['I was ___ by the news.', 'surprised', ['surprising', 'surprise', 'surprisingly'], 'Yang merasakan → -ed.'],
    ['The cake tastes ___ .', 'sweet', ['sweetly', 'sweetness', 'sweeten'], 'Taste + kata sifat.'],
    ['Rani sings very ___ .', 'well', ['good', 'nice', 'beautiful'], 'Menjelaskan sings.'],
    ['Our new neighbor is very ___ .', 'friendly', ['friendship', 'friend', 'friends'], 'Friendly adalah kata sifat.']] },
  ];
})();
