(function () {
  var G = window.GAMBAR, u = G.ubin;
  function B(n, penuh, dalam) { return u(G.bangun(n, penuh, dalam)); }
  function P(p, q) { return u(G.petak(p, q)); }
  function F(d, c) { return u(G.f(d, c)); }
  function J(d, n, k) { return u(G.jarum(d, n, k)); }
  Belajar.isi(57, {
    versi: 1,
    judul: 'Analogi gambar: dua perubahan',
    materi: [
      { judul: 'Dua mesin berurutan', isi: [
        '<div class="umpama"><b>Umpama:</b> baju kotor masuk mesin cuci, lalu disetrika. Yang keluar: bersih <b>dan</b> rapi. Kalau celana yang masuk, keluarnya juga bersih dan rapi, bukan berubah menjadi baju.</div>',
        G.analogi(G.bangun(3), G.bangun(4, true), G.bangun(4)),
        '<p>Mesin 1: sisinya bertambah satu. Mesin 2: dicat biru. Persegi putih keluar sebagai <b>segilima biru</b>.</p>',
      ] },
      { judul: 'Pisahkan bagian-bagiannya', isi: [
        '<p>Kalau satu gambar berisi dua benda, setiap benda bisa punya <b>perubahannya sendiri</b>. Tulis seperti resep:</p>',
        G.deret([G.petak(0, 8), G.petak(2, 6)], true),
        '<table class="tb"><tr><th>Bagian</th><th>Perubahan</th></tr><tr><td>biru</td><td>ke kanan dua petak</td></tr><tr><td>kuning</td><td>ke kiri dua petak</td></tr></table>',
        '<p>Jangan menulis "petaknya pindah". Tulis <b>siapa</b> pindah <b>ke mana</b>.</p>',
      ] },
      { judul: 'Kalau ada dua bacaan', isi: [
        G.analogi(G.titik(2), G.titik(4), G.titik(3)),
        '<p>Dari 2 ke 4 bisa berarti <b>ditambah 2</b> atau <b>dikali 2</b>. Jawabannya bisa 5 atau 6.</p>',
        '<p>Tenang. Pada soal yang baik, hanya satu yang ada di pilihan. Jadi catat kedua bacaan, lalu lihat pilihannya.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar apa yang tepat untuk tanda tanya?' + G.analogi(G.bangun(3, true), G.bangun(5), G.bangun(4, true)),
      langkah: ['Bandingkan gambar 1 dan 2. Sisinya dari 3 menjadi 5: <b>bertambah dua</b>.', 'Warnanya dari biru menjadi <b>putih</b>.', 'Resepnya: sisi +2, menjadi putih. Terapkan pada persegi biru: 4 + 2 = 6.', 'Jawaban: <b>segienam putih</b>.'],
    },
    trik: {
      judul: 'Tulis resepnya, lalu coret',
      cepat: '<ol><li>Tutup pilihannya. Tulis resep pendek, misalnya "<b>luar +1, dalam −1</b>".</li><li>Terapkan bagian pertama pada gambar 3. Coret yang tidak cocok.</li><li>Terapkan bagian kedua pada yang tersisa.</li></ol>',
      kenapa: 'Pilihan yang salah biasanya benar di satu bagian dan salah di bagian lain. Dengan resep tertulis, kamu tidak berhenti setelah menemukan yang setengah benar.',
      batas: 'Kalau setelah dua bagian masih ada dua pilihan, berarti ada perubahan ketiga yang belum kamu lihat. Periksa warna, jumlah, dan arah.',
    },
    latihan: [
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.bangun(3, false, 5), G.bangun(4, false, 4), G.bangun(5, false, 4)), o: [B(6, false, 3), [B(6, false, 5), 'Bagian luarnya benar, tetapi sisi bagian dalam seharusnya berkurang.'], [B(6, false, 4), 'Bagian luarnya benar, tetapi bagian dalamnya belum berubah.'], [B(4, false, 3), 'Bagian dalamnya benar, tetapi sisi bagian luar seharusnya bertambah.']],
        biasa: 'Luar: 3 menjadi 4, bertambah satu. Dalam: 5 menjadi 4, berkurang satu. Jadi 5 menjadi 6 dan 4 menjadi 3.', cepat: 'Resep: luar +1, dalam −1.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.petak(0, 2), G.petak(1, 5), G.petak(3, 4)), o: [P(4, 7), [P(6, 5), 'Tertukar: di sini biru yang turun dan kuning yang ke kanan.'], [P(4, 1), 'Birunya benar, tetapi kuningnya naik.'], [P(4, 5), 'Birunya benar, tetapi kuningnya ke kanan, bukan turun.']],
        biasa: 'Biru bergeser satu petak ke kanan. Kuning turun satu petak.', cepat: 'Ikuti kuning dulu: turun satu dari tengah. Hanya satu pilihan yang cocok.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.jarum(90, 3), G.jarum(45, 4), G.jarum(180, 1)), o: [J(135, 2), [J(225, 2), 'Titiknya benar, tetapi jarumnya berputar searah jarum jam.'], [J(135, 4), 'Arahnya benar, tetapi jumlah titiknya menyalin gambar 2.'], [J(90, 2), 'Titiknya benar, tetapi jarumnya berputar 90°, bukan 45°.']],
        biasa: 'Jarum berputar 45° berlawanan jarum jam. Titik bertambah satu. Dari bawah, jarum menuju kanan bawah.', cepat: 'Resep: mundur 45°, titik +1.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.f(0), G.f(90, true), G.f(180)), o: [F(270, true), [F(270, false), 'Putarannya benar, tetapi belum dicermin.'], [F(180, true), 'Sudah dicermin, tetapi belum diputar 90°.'], [F(90, true), 'Ini menyalin gambar 2. Gambar 3 arah awalnya terbalik.']],
        biasa: 'Gambar 1 dicermin kiri-kanan, lalu diputar 90° searah jarum jam. Gambar 3 adalah gambar 1 yang diputar 180°, jadi jawabannya adalah gambar 2 yang diputar 180°.', cepat: 'Gambar 3 = gambar 1 dibalik kepalanya. Maka jawabannya = gambar 2 dibalik kepalanya.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.bangun(5, false, 3), G.bangun(4, false, 5), G.bangun(0, false, 4)), o: [B(5, false, 0), [B(4, false, 0), 'Luar dan dalam sudah ditukar, tetapi sisi bagian luar belum ditambah.'], [B(5, false, 4), 'Bagian dalam seharusnya bekas bagian luar, yaitu lingkaran.'], [B(6, false, 0), 'Sisi bagian luar hanya bertambah satu, bukan dua.']],
        biasa: 'Luar dan dalam bertukar, lalu sisi bagian luar bertambah satu. Persegi pindah ke luar dan menjadi segilima. Lingkaran pindah ke dalam.', cepat: 'Lihat yang sekarang di dalam: itu bekas yang di luar. Berarti ditukar.' },
      { t: 'Ani berenang setiap 4 hari dan Beni setiap 6 hari. Mereka berenang bersama pada hari Senin. Mereka bersama lagi untuk pertama kalinya pada hari ...', o: ['Sabtu', ['Kamis', 'Ini 24 hari, yaitu 4 × 6. KPK-nya lebih kecil.'], ['Minggu', 'Ini 6 hari kemudian. Saat itu hanya Beni yang berenang.'], ['Senin', 'Ini kalau jaraknya kelipatan 7.']],
        biasa: 'KPK 4 dan 6 adalah 12 hari. 12 : 7 sisa 5. Lima hari sesudah Senin adalah Sabtu.', cepat: '12 hari = 2 minggu kurang 2 hari. Senin mundur dua: Sabtu.' },
      { t: 'Kompas : arah = ... : ...', o: ['termometer : suhu', ['suhu : termometer', 'Urutannya terbalik. Alatnya harus di depan.'], ['timbangan : pasar', 'Pasar adalah tempat memakainya, bukan yang ditunjukkannya.'], ['jam : dinding', 'Dinding adalah tempat menggantungnya, bukan yang ditunjukkannya.']],
        biasa: 'Kompas adalah alat untuk mengetahui arah. Termometer adalah alat untuk mengetahui suhu.', cepat: '"A menunjukkan B."' },
    ],
    nyata: { stimulus: 'Saat latihan baris-berbaris, Raka berdiri menghadap utara. Ia menerima aba-aba berurutan: hadap kanan, maju 3 langkah, balik kanan, maju 1 langkah, hadap kiri, maju 2 langkah.',
      t: 'Dibandingkan tempat semula, sekarang Raka berada ...',
      o: ['2 langkah ke timur dan 2 langkah ke selatan', ['4 langkah ke timur dan 2 langkah ke selatan', 'Setelah balik kanan ia menghadap barat. Satu langkah itu mengurangi, bukan menambah.'], ['2 langkah ke timur dan 2 langkah ke utara', 'Dari menghadap barat, hadap kiri berarti menghadap selatan.'], ['2 langkah ke barat dan 2 langkah ke selatan', 'Dari menghadap utara, hadap kanan berarti menghadap timur.']],
      biasa: 'Menghadap timur, maju 3. Berbalik ke barat, maju 1, jadi tinggal 2 di timur. Hadap kiri menjadi selatan, maju 2.', cepat: 'Tulis arahnya saja: T3, B1, S2. Lalu T3 − B1 = T2.' },
    ingat: ['Tulis siapa berubah apa.', 'Yang setengah benar tetap salah.', 'Dua bacaan? Lihat mana yang ada di pilihan.'],
  });
})();
