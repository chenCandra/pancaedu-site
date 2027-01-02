(function () {
  var G = window.GAMBAR, u = G.ubin;
  function P(d) { return G.panah(d); }
  function B(n, dalam) { return G.bangun(n, false, dalam); }
  function J(d, n) { return G.jarum(d, n); }
  function K(p, q) { return G.petak(p, q); }
  function F(d, c) { return G.f(d, c); }
  function T(n) { return G.titik(n); }
  Belajar.isi(32, {
    versi: 1,
    judul: 'Matriks gambar',
    materi: [
      { judul: 'Tiga cerita dengan aturan yang sama', isi: [
        '<div class="umpama"><b>Umpama:</b> komik dengan tiga baris. Tokohnya berbeda, tetapi jalan ceritanya sama. Kalau kamu paham cerita baris pertama dan kedua, akhir cerita baris ketiga bisa ditebak.</div>',
        '<p>Matriks gambar berisi 3 baris dan 3 kolom. Satu kotak kosong. Jadi:</p>',
        '<ol><li>Cari aturan di <b>baris 1</b>.</li><li>Uji di <b>baris 2</b>.</li><li>Pakai di <b>baris 3</b>.</li></ol><p>Kalau baris tidak berpola, coba <b>kolom</b>.</p>',
      ] },
      { judul: 'Empat aturan yang sering dipakai', isi: [
        '<table class="tb"><tr><th>Aturan</th><th>Cirinya</th></tr><tr><td>Berubah teratur</td><td>berputar atau bertambah dengan langkah yang sama</td></tr><tr><td>Dijumlahkan</td><td>kotak 1 dan kotak 2 menghasilkan kotak 3</td></tr><tr><td>Tetap di baris, tetap di kolom</td><td>baris menentukan satu ciri, kolom menentukan ciri lain</td></tr><tr><td>Bagi rata</td><td>setiap baris memuat tiga hal yang sama, urutannya berbeda</td></tr></table>',
      ] },
      { judul: 'Contoh "bagi rata"', isi: [
        G.matriks([B(3), B(4), B(0), B(4), B(0), B(3), B(0), B(3)]),
        '<p>Setiap baris memuat segitiga, persegi, dan lingkaran. Baris ketiga sudah punya lingkaran dan segitiga. Yang belum hadir: <b>persegi</b>.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar apa yang mengisi kotak bertanda tanya?' + G.matriks([P(0), P(45), P(90), P(90), P(135), P(180), P(180), P(225)]),
      langkah: ['Baris 1: panah ke atas, serong kanan atas, kanan. Setiap langkah berputar <b>45° searah jarum jam</b>.', 'Uji di baris 2: kanan, serong kanan bawah, bawah. Cocok.', 'Pakai di baris 3: bawah, serong kiri bawah, lalu berputar 45° lagi.', 'Jawabannya panah <b>ke kiri</b>. Periksa kolom 3: kanan, bawah, kiri. Juga teratur.'],
    },
    trik: {
      judul: 'Satu ciri, langsung coret',
      cepat: '<ol><li>Pilih <b>satu ciri</b> yang paling mudah, misalnya jumlah titik.</li><li>Tentukan ciri itu untuk kotak kosong.</li><li>Coret pilihan yang tidak cocok. Baru pindah ke ciri kedua.</li></ol>',
      kenapa: 'Setiap ciri punya aturannya sendiri dan berjalan sendiri-sendiri. Mengikuti satu ciri jauh lebih ringan daripada seluruh gambar sekaligus.',
      batas: 'Aturan dari baris 1 saja belum cukup. Kotak 2 titik, 2 titik, 4 titik bisa berarti ditambah, bisa juga dikali. <b>Baris 2 yang memutuskan.</b>',
    },
    latihan: [
      { t: 'Gambar yang mengisi kotak bertanda tanya adalah ...', gambar: G.matriks([B(3, 3), B(3, 4), B(3, 0), B(4, 3), B(4, 4), B(4, 0), B(6, 3), B(6, 4)]),
        o: [u(B(6, 0)), [u(B(6, 4)), 'Bangun dalamnya harus mengikuti kolom ketiga, yaitu lingkaran.'], [u(B(4, 0)), 'Bangun luarnya harus mengikuti baris ketiga, yaitu segienam.'], [u(B(0, 6)), 'Bangun luar dan dalamnya tertukar.']],
        biasa: 'Baris menentukan bangun luar: segitiga, persegi, segienam. Kolom menentukan bangun dalam: segitiga, persegi, lingkaran.', cepat: 'Lihat luarnya ke kiri, lihat dalamnya ke atas.' },
      { t: 'Gambar yang mengisi kotak bertanda tanya adalah ...', gambar: G.matriks([T(2), T(3), T(5), T(1), T(4), T(5), T(4), T(2)]),
        o: [u(T(6)), [u(T(8)), 'Ini 4 × 2. Uji di baris 1: 2 × 3 bukan 5.'], [u(T(2)), 'Ini selisihnya. Uji di baris 1: 3 − 2 bukan 5.'], [u(T(5)), 'Kolom ketiga tidak harus selalu 5. Lihat hubungan dalam baris.']],
        biasa: 'Dalam setiap baris, kotak 1 + kotak 2 = kotak 3. 4 + 2 = 6.', cepat: 'Ganti gambar dengan angka: 2 3 5, 1 4 5, 4 2 ?' },
      { t: 'Gambar yang mengisi kotak bertanda tanya adalah ...', gambar: G.matriks([J(0, 1), J(90, 2), J(180, 3), J(90, 3), J(180, 1), J(0, 2), J(180, 2), J(0, 3)]),
        o: [u(J(90, 1)), [u(J(90, 2)), 'Baris ketiga sudah memiliki 2 titik.'], [u(J(0, 1)), 'Baris ketiga sudah memiliki jarum ke atas.'], [u(J(180, 1)), 'Baris ketiga sudah memiliki jarum ke bawah.']],
        biasa: 'Setiap baris memuat jarum ke atas, ke kanan, dan ke bawah, serta 1, 2, dan 3 titik. Baris ketiga belum memiliki jarum ke kanan dan 1 titik.', cepat: 'Tanyakan: siapa yang belum hadir?' },
      { t: 'Gambar yang mengisi kotak bertanda tanya adalah ...', gambar: G.matriks([K(0, 5), K(1, 4), K(2, 3), K(3, 8), K(4, 7), K(5, 6), K(6, 2), K(7, 1)]),
        o: [u(K(8, 0)), [u(K(8, 2)), 'Kotak kuning bergerak ke kiri, jadi sekarang di pojok kiri.'], [u(K(6, 0)), 'Kotak biru bergerak ke kanan, jadi sekarang di pojok kanan.'], [u(K(0, 8)), 'Warnanya tertukar.']],
        biasa: 'Dalam setiap baris, kotak biru maju ke kanan dan kotak kuning maju ke kiri. Biru berakhir di kanan bawah, kuning di kiri atas.', cepat: 'Ikuti biru dulu, coret. Lalu kuning.' },
      { t: 'Gambar yang mengisi kotak bertanda tanya adalah ...', gambar: G.matriks([F(0), F(0, true), F(180), F(90), F(90, true), F(270), F(180), F(180, true)]),
        o: [u(F(0)), [u(F(0, true)), 'Kolom ketiga berisi F biasa yang diputar, bukan F cermin.'], [u(F(180)), 'Gambarnya harus diputar 180° dari kotak pertama.'], [u(F(90)), 'Putarannya 180° dari kotak pertama, bukan 90°.']],
        biasa: 'Kotak 3 adalah kotak 1 yang diputar 180°. Kotak 1 di baris ketiga terbalik, jadi setelah diputar menjadi tegak.', cepat: 'Kotak 2 hanya pengalih. Hubungkan kotak 1 dengan kotak 3.' },
      { t: 'Hasil 0,124 × 808 paling dekat dengan ...', o: ['100', ['10', 'Seperdelapan dari 800 bukan 10.'], ['125', '0,124 hampir ⅛. 800 : 8 = 100.'], ['160', 'Ini seperlima dari 800.']],
        biasa: '0,124 hampir 0,125 = ⅛. 800 : 8 = 100.', cepat: 'Keluarga perdelapanan: 0,125 = ⅛.' },
      { t: 'Jika baterainya habis, alat itu mati.\nAlat itu tidak mati.\nKesimpulannya adalah ...', o: ['Baterainya tidak habis', ['Baterainya sudah habis', 'Kalau habis, alatnya pasti mati.'], ['Alat itu akan segera mati', 'Tidak ada petunjuk tentang nanti.'], ['Belum dapat disimpulkan apa pun', 'Bisa. Mundur dengan membawa kata "tidak".']],
        biasa: 'Jika habis maka mati. Tidak mati, jadi tidak habis.', cepat: 'Mundur boleh, asalkan membawa "tidak".' },
    ],
    nyata: { stimulus: 'Empat regu berjaga di empat posko. Setiap hari, setiap regu menjaga satu posko. Selama empat hari, setiap regu mendapat giliran tepat satu kali di setiap posko. Sebagian jadwalnya terhapus.',
      tabel: [['Hari', 'A', 'B', 'C', 'D'], ['Sen', 'Api', 'Bumi', 'Air', 'Bayu'], ['Sel', 'Bumi', 'Api', 'Bayu', '...'], ['Rab', 'Air', 'Bayu', '...', '...'], ['Kam', '...', '...', '...', 'Api']],
      t: 'Regu yang menjaga posko C pada hari Kamis adalah ...',
      o: ['Bumi', ['Api', 'Pada hari Kamis Api sudah di posko D.'], ['Air', 'Air sudah menjaga posko C pada hari Senin.'], ['Bayu', 'Bayu sudah menjaga posko C pada hari Selasa.']],
      biasa: 'Posko C sudah dijaga Air dan Bayu. Sisanya Api dan Bumi. Kamis Api di posko D, jadi posko C dijaga Bumi.', cepat: 'Ini "bagi rata": periksa kolomnya, lalu barisnya.' },
    ingat: ['Cari di baris 1, uji di baris 2, pakai di baris 3.', 'Satu ciri, langsung coret.', 'Bagi rata: siapa yang belum hadir?'],
  });
})();
