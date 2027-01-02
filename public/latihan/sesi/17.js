(function () {
  var G = window.GAMBAR, u = G.ubin;
  function J(d, n, k) { return u(G.jarum(d, n, k)); }
  function K(p, q) { return u(G.petak(p, q)); }
  Belajar.isi(17, {
    versi: 1,
    judul: 'Deret gambar: dua perubahan',
    materi: [
      { judul: 'Dua orang berjalan bersama', isi: [
        '<p>Di Sesi 12 hanya satu hal yang berubah. Sekarang ada dua sekaligus. Kelihatannya ramai, tetapi masing-masing tetap sederhana.</p>',
        '<div class="umpama"><b>Umpama:</b> menonton dua orang berjalan di lapangan. Kalau kamu melihat keduanya sekaligus, bingung. Ikuti orang pertama sampai selesai, baru orang kedua.</div>',
        G.deret([G.jarum(0, 1), G.jarum(90, 2), G.jarum(180, 3)]),
        '<p><b>Jarumnya</b> berputar 90° setiap langkah. <b>Titiknya</b> bertambah satu. Jadi berikutnya: jarum ke kiri, titiknya empat.</p>',
      ] },
      { judul: 'Dua benda, dua arah', isi: [
        G.deret([G.petak(0, 2), G.petak(1, 5), G.petak(2, 8)]),
        '<p>Kotak <b>biru</b> berjalan ke kanan di baris atas. Kotak <b>kuning</b> berjalan ke bawah di sisi kanan. Kalau keduanya terus mengikuti pinggir, berikutnya biru ada di kanan tengah dan kuning di bawah tengah.</p>',
        '<p>Tulis nomor petaknya di kertas kalau perlu. Satu baris untuk biru, satu baris untuk kuning.</p>',
      ] },
      { judul: 'Kapan keduanya bertemu lagi?', isi: [
        '<p>Dua pola yang berulang dengan panjang berbeda akan kembali bersama pada <b>kelipatan persekutuan terkecil</b> (KPK).</p>',
        '<p>Lampu A berkedip setiap 4 detik dan lampu B setiap 6 detik. Kelipatan 4: 4, 8, <b>12</b>. Kelipatan 6: 6, <b>12</b>. Jadi keduanya berkedip bersama setiap 12 detik, bukan 24.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar apa yang berikutnya?' + G.deret([G.jarum(0, 4, true), G.jarum(45, 3, false), G.jarum(90, 2, true)]),
      langkah: ['Ciri pertama, <b>jarum</b>: 0°, 45°, 90°. Berikutnya 135°, yaitu ke kanan bawah.', 'Ciri kedua, <b>titik</b>: 4, 3, 2. Berikutnya 1.', 'Ternyata ada ciri ketiga, <b>warna</b>: kuning, putih, kuning. Berikutnya putih.', 'Jawaban: jarum ke kanan bawah, satu titik, lingkaran putih.'],
    },
    trik: {
      judul: 'Satu ciri, langsung coret',
      cepat: '<ol><li>Cari pola <b>satu</b> ciri yang paling mudah, misalnya jumlah titik.</li><li>Langsung <b>coret</b> pilihan yang tidak cocok.</li><li>Baru lihat ciri kedua, hanya pada pilihan yang tersisa.</li></ol><p>Sering kali setelah ciri pertama, pilihannya tinggal dua.</p>',
      kenapa: 'Pilihan yang salah biasanya dibuat dengan mengubah satu ciri saja. Karena itu setiap ciri yang kamu temukan langsung membuang beberapa pilihan.',
      batas: 'Jangan berhenti setelah ciri pertama kalau yang tersisa lebih dari satu. Periksa juga apakah ada ciri ketiga, misalnya warna.',
    },
    latihan: [
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.jarum(270, 1), G.jarum(0, 2), G.jarum(90, 3)]), o: [J(180, 4), [J(180, 3), 'Arahnya benar, tetapi titiknya harus bertambah menjadi empat.'], [J(90, 4), 'Titiknya benar, tetapi jarumnya belum berputar.'], [J(270, 4), 'Titiknya benar, tetapi jarumnya berputar terlalu jauh.']],
        biasa: 'Jarum berputar 90° searah jarum jam: kiri, atas, kanan, lalu bawah. Titik bertambah satu: 4.', cepat: 'Hitung titik dulu: harus 4. Satu pilihan langsung tercoret.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.petak(0, 8), G.petak(1, 7), G.petak(2, 6), G.petak(5, 3)]), o: [K(8, 0), [K(0, 8), 'Warnanya tertukar. Biru yang sampai di kanan bawah.'], [K(8, 6), 'Birunya benar, tetapi kuningnya mundur.'], [K(7, 0), 'Kuningnya benar, tetapi birunya melompat dua petak.']],
        biasa: 'Keduanya berjalan di pinggir searah jarum jam. Biru dari kanan tengah ke kanan bawah. Kuning dari kiri tengah ke kiri atas.', cepat: 'Ikuti biru sampai selesai, lalu coret. Baru ikuti kuning.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.jarum(0, 0, true), G.jarum(315, 0, false), G.jarum(270, 0, true), G.jarum(225, 0, false)]), o: [J(180, 0, true), [J(180, 0, false), 'Arahnya benar, tetapi warnanya harus kembali kuning.'], [J(270, 0, true), 'Warnanya benar, tetapi jarumnya berputar ke arah sebaliknya.'], [J(135, 0, true), 'Warnanya benar, tetapi jarumnya melompat dua langkah.']],
        biasa: 'Jarum berputar 45° berlawanan arah jarum jam. 225° − 45° = 180°, yaitu ke bawah. Warna bergantian, jadi kuning.', cepat: 'Warna dulu: harus kuning.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.jarum(0, 5), G.jarum(135, 4), G.jarum(270, 3)]), o: [J(45, 2), [J(45, 3), 'Arahnya benar, tetapi titiknya harus berkurang menjadi dua.'], [J(0, 2), 'Titiknya benar, tetapi jarumnya hanya berputar 90°.'], [J(90, 2), 'Titiknya benar, tetapi jarumnya berputar 180°.']],
        biasa: 'Jarum berputar 135° setiap langkah. 270° + 135° = 405°, yaitu 45°. Titik berkurang satu: 2.', cepat: '405 − 360 = 45.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.petak(1, 0), G.petak(5, 1), G.petak(7, 2), G.petak(3, 5)]), o: [K(1, 8), [K(0, 8), 'Kuningnya benar, tetapi birunya hanya maju satu petak.'], [K(1, 7), 'Birunya benar, tetapi kuningnya melompat dua petak.'], [K(1, 2), 'Birunya benar, tetapi kuningnya mundur.']],
        biasa: 'Biru melompat dua petak: atas, kanan, bawah, kiri, lalu atas lagi. Kuning maju satu petak: sampai di kanan bawah.', cepat: 'Kecepatannya berbeda, jadi jangan dicampur. Selesaikan biru dulu.' },
      { t: '0,125 × 880 = ...', o: ['110', ['11', 'Kurang satu nol. 880 : 8 = 110.'], ['220', 'Ini 1/4 dari 880.'], ['105', 'Periksa: 105 × 8 = 840, belum 880.']],
        biasa: '0,125 = 1/8. 880 : 8 = 110.', cepat: 'Ubah desimal menjadi pecahan istimewa.' },
      { t: 'Kompas : arah = ... : ...', o: ['termometer : suhu', ['suhu : termometer', 'Urutannya terbalik. Alat harus di depan.'], ['dokter : termometer', 'Dokter adalah orang yang memakai alatnya.'], ['termometer : panas dingin badan pasien', 'Terlalu sempit. Termometer menunjukkan suhu apa saja.']],
        biasa: 'Kompas menunjukkan arah. Termometer menunjukkan suhu.', cepat: '"A adalah alat untuk mengetahui B."' },
    ],
    nyata: { stimulus: 'Dua lampu menara menyala bersamaan pada pukul 19.00 tepat. Setelah itu, lampu merah menyala setiap 6 detik dan lampu biru setiap 8 detik.',
      t: 'Dalam 2 menit berikutnya, berapa kali lagi kedua lampu menyala bersamaan?',
      o: ['5 kali', ['2 kali', 'Ini memakai 6 × 8 = 48 detik. Ada kelipatan bersama yang lebih kecil.'], ['8 kali', 'Ini memakai 15 detik atau sejenisnya. Cari kelipatan 6 yang juga kelipatan 8.'], ['15 kali', 'Ini banyaknya lampu biru menyala sendiri: 120 : 8.']],
      biasa: 'Kelipatan 8: 8, 16, 24. Yang juga kelipatan 6 adalah 24. Dalam 120 detik: 120 : 24 = 5 kali.', cepat: 'KPK 6 dan 8 = 24.' },
    ingat: ['Ikuti satu ciri sampai selesai, baru ciri berikutnya.', 'Setiap ciri yang ditemukan langsung dipakai untuk mencoret.', 'Dua pola bertemu lagi pada KPK-nya.'],
  });
})();
