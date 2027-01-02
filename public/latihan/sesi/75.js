(function () {
  var G = window.GAMBAR, u = G.ubin;
  function F(d, c) { return u(G.f(d, c)); }
  function K(p, q) { return u(G.petak(p, q)); }
  function satu(x) { return G.deret([x], true).replace('viewBox="-1 0 62 64"', 'viewBox="-121 0 302 64"'); }
  Belajar.isi(75, {
    versi: 1,
    judul: 'Putaran dan cermin campuran',
    materi: [
      { judul: 'Hitung berapa kali dicermin', isi: [
        '<div class="umpama"><b>Umpama:</b> sarung tangan karet. Dibalik sekali, yang kanan menjadi kiri. Dibalik lagi, ia kembali menjadi kanan. Diputar ke mana pun, sarung tangan kanan tetap sarung tangan kanan.</div>',
        '<table class="tb"><tr><th>Banyak cermin</th><th>Hasilnya</th></tr><tr><td>genap (0, 2, 4)</td><td>gambar biasa, mungkin terputar</td></tr><tr><td>ganjil (1, 3, 5)</td><td>gambar terbalik seperti di cermin</td></tr></table>',
      ] },
      { judul: 'Putaran boleh dijumlahkan', isi: [
        '<p>Putar 90° ke kanan, lalu 180°, lalu 45° ke kiri: 90 + 180 − 45 = <b>225° ke kanan</b>.</p>',
        '<p>Lebih dari 360°? Buang satu putaran penuh. 450° sama dengan 90°.</p>',
        '<p>Ini berlaku kalau putarannya <b>berurutan tanpa cermin di tengahnya</b>.</p>',
      ] },
      { judul: 'Cermin di tengah: kerjakan berurutan', isi: [
        '<p>Diputar 90° ke kanan lalu dicermin <b>tidak sama</b> dengan dicermin lalu diputar 90° ke kanan.</p>',
        G.deret([G.f(0), G.f(270, true), G.f(90, true)], true),
        '<p>Dari kiri: gambar asli, hasil "putar lalu cermin tegak", dan hasil "cermin tegak lalu putar". Keduanya sama-sama terbalik, tetapi arahnya berlawanan.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar ini diputar 90° searah jarum jam, lalu dicermin dengan cermin tegak. Seperti apa hasilnya?' + satu(G.f(0)),
      langkah: ['Cerminnya satu kali (ganjil), jadi hasilnya pasti <b>F terbalik</b>. Semua pilihan berisi F biasa langsung dicoret.', 'Ikuti kaki tiangnya. Diputar 90° searah jarum jam: bawah → <b>kiri</b>.', 'Cermin tegak menukar kiri dan kanan: kiri → <b>kanan</b>.', 'Jadi F terbalik dengan kaki tiang di <b>kanan</b>:' + satu(G.f(270, true))],
    },
    trik: {
      judul: 'Genap biasa, ganjil terbalik',
      cepat: '<ol><li><b>Hitung cerminnya.</b> Genap → cari F biasa. Ganjil → cari F terbalik. Biasanya dua pilihan langsung gugur.</li><li><b>Ikuti satu titik</b>, misalnya kaki tiang, langkah demi langkah.</li><li>Pilih yang cocok dengan keduanya.</li></ol>',
      kenapa: 'Cermin adalah satu-satunya yang bisa menukar "tangan kanan" dengan "tangan kiri". Putaran tidak pernah bisa.',
      batas: 'Gambar yang <b>setangkup</b>, seperti lingkaran, persegi, atau huruf A, tampak sama sesudah dicermin. Untuk gambar seperti itu, ikuti dua titik.',
    },
    latihan: [
      { t: 'Gambar ini diputar 90° berlawanan arah jarum jam, lalu dicermin dengan cermin datar (atas dan bawah bertukar). Hasilnya adalah ...', gambar: satu(G.f(0)), o: [F(270, true), [F(90, true), 'Ini memakai cermin tegak: kiri dan kanan yang bertukar.'], [F(270), 'Baru diputar, belum dicermin.'], [F(90), 'Cerminnya satu kali, jadi hasilnya harus terbalik.']],
        biasa: 'Diputar: kaki tiang pindah ke kanan. Cermin datar menukar atas dan bawah saja, jadi kakinya tetap di kanan, dan gambarnya terbalik.', cepat: 'Satu cermin → terbalik. Kaki di kanan. Tinggal satu pilihan.' },
      { t: 'Gambar ini dicermin dengan cermin tegak sebanyak lima kali berturut-turut. Hasilnya adalah ...', gambar: satu(G.f(90)), o: [F(270, true), [F(90), 'Ini kalau banyaknya genap.'], [F(90, true), 'Terbalik, tetapi kaki tiangnya seharusnya pindah ke kanan.'], [F(270), 'Ini diputar 180°, bukan dicermin.']],
        biasa: 'Dua kali cermin tegak kembali seperti semula. Lima kali sama dengan satu kali: kaki tiang pindah dari kiri ke kanan.', cepat: '5 ganjil → sama dengan sekali.' },
      { t: 'Kotak ini diputar 180°, lalu dicermin dengan cermin tegak. Hasilnya adalah ...', gambar: satu(G.petak(0, 5)), o: [K(6, 5), [K(8, 3), 'Baru diputar 180°, belum dicermin.'], [K(2, 3), 'Ini hanya dicermin dengan cermin tegak.'], [K(0, 5), 'Gambarnya tidak kembali seperti semula.']],
        biasa: 'Diputar 180°: biru dari kiri atas ke kanan bawah, kuning dari kanan ke kiri. Lalu kiri dan kanan bertukar: biru ke kiri bawah, kuning kembali ke kanan.', cepat: 'Putar 180° lalu cermin tegak = cermin datar. Hanya atas dan bawah yang bertukar.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.deret([G.f(0), G.f(90, true), G.f(180)]), o: [F(270, true), [F(270), 'Arahnya benar, tetapi gambar biasa dan terbalik muncul bergantian.'], [F(90, true), 'Ini mengulang gambar kedua.'], [F(0, true), 'Kaki tiangnya seharusnya di kanan.']],
        biasa: 'Kaki tiang berjalan: bawah → kiri → atas → kanan. Gambarnya bergantian: biasa, terbalik, biasa, lalu terbalik.', cepat: 'Dua ciri, kerjakan satu-satu: kaki di kanan, lalu terbalik.' },
      { t: 'Gambar kiri diubah menjadi gambar kanan. Cara yang dapat menghasilkannya adalah ...', gambar: G.deret([G.f(0), G.f(180, true)], true).replace('viewBox="-1 0 126 64"', 'viewBox="-89 0 302 64"'), o: ['dicermin dengan cermin datar', ['diputar 180°', 'Hasilnya F biasa yang terjungkir. Gambar kanan terbalik seperti di cermin.'], ['dicermin dengan cermin tegak', 'Kaki tiangnya akan tetap di bawah.'], ['diputar 180°, lalu dicermin dengan cermin datar', 'Hasilnya sama dengan cermin tegak saja: kaki tiang tetap di bawah.']],
        biasa: 'Kaki tiang pindah dari bawah ke atas, sedangkan garis pendeknya tetap di kanan. Hanya atas dan bawah yang bertukar.', cepat: 'Terbalik → cerminnya ganjil. Lalu lihat apa yang bertukar.' },
      { t: 'Semua petugas memakai rompi.\nSebagian orang yang memakai rompi membawa senter.\nSimpulan yang tepat adalah ...', o: ['belum pasti ada petugas yang membawa senter', ['sebagian petugas membawa senter', '"Sebagian" ada di tengah, jadi rantainya putus.'], ['tidak ada petugas yang membawa senter', 'Tidak ada pernyataan yang melarangnya.'], ['semua yang membawa senter adalah petugas', 'Ini melawan arah panah.']],
        biasa: 'Yang membawa senter mungkin orang berrompi yang bukan petugas, misalnya relawan.', cepat: '"Sebagian" di tengah → belum pasti.' },
      { t: 'Keran pertama mengisi bak dalam 6 jam, keran kedua dalam 3 jam. Jika keduanya dibuka bersama, bak penuh dalam ... jam', o: ['2', ['4,5', 'Ini rata-ratanya. Kalau bersama, pasti lebih cepat daripada yang tercepat.'], ['9', 'Waktunya dijumlahkan. Yang dijumlahkan seharusnya hasil per jamnya.'], ['3', 'Keran pertama juga ikut mengisi, jadi harus kurang dari 3.']],
        biasa: 'Per jam: 1/6 + 1/3 = 1/2 bak. Jadi penuh dalam 2 jam.', cepat: 'Kali dibagi tambah: 18 : 9 = 2.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Di tempat pangkas rambut, sebuah jam dinding tanpa angka tergantung di belakang Doni. Ia melihatnya lewat cermin besar di depannya.',
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Jika di cermin tampak pukul 04.40, waktu sebenarnya pukul 07.20.', true, 'Waktu asli dan bayangannya berjumlah 12 jam: 12.00 − 4.40 = 7.20.'],
        ['Ada saat ketika jam di cermin tampak sama dengan jam aslinya.', true, 'Pukul 12.00 dan pukul 06.00, karena jarumnya tegak di tengah.'],
        ['Jika bayangan itu dilihat lagi lewat cermin kecil di belakang, yang tampak tetap pukul 04.40.', false, 'Dua kali cermin mengembalikan gambar. Yang tampak pukul 07.20, waktu sebenarnya.']],
      biasa: 'Satu cermin menukar kiri dan kanan. Dua cermin mengembalikannya.' },
    ingat: ['Cermin genap → biasa, ganjil → terbalik.', 'Putaran berurutan boleh dijumlahkan.', 'Ikuti satu titik, langkah demi langkah.'],
  });
})();
