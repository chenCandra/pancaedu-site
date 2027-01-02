(function () {
  var G = window.GAMBAR, u = G.ubin;
  function P(d) { return u(G.panah(d)); }
  function F(d, c) { return u(G.f(d, c)); }
  function K(p, q) { return u(G.petak(p, q)); }
  // satu gambar di tengah, seukuran ubin pada deret
  function satu(x) { return G.deret([x], true).replace('viewBox="-1 0 62 64"', 'viewBox="-121 0 302 64"'); }
  Belajar.isi(37, {
    versi: 1,
    judul: 'Putaran dan cermin',
    materi: [
      { judul: 'Putaran: ikuti satu titik', isi: [
        '<div class="umpama"><b>Umpama:</b> kamu memutar setir. Kamu tidak perlu mengawasi seluruh setir. Cukup tempel satu stiker, lalu lihat stikernya pindah ke mana.</div>',
        G.deret([0, 90, 180, 270].map(function (d) { return G.f(d); }), true),
        '<p>Huruf F ini berputar 90° <b>searah jarum jam</b> setiap langkah. Lihat kaki tiangnya: bawah → kiri → atas → kanan.</p>',
      ] },
      { judul: 'Cermin: satu arah saja yang bertukar', isi: [
        '<table class="tb"><tr><th>Cermin</th><th>Bertukar</th><th>Tetap</th></tr><tr><td>tegak di samping</td><td>kiri ↔ kanan</td><td>atas, bawah</td></tr><tr><td>datar, seperti air danau</td><td>atas ↔ bawah</td><td>kiri, kanan</td></tr></table>',
        '<p>Dari kiri: gambar asli, cermin tegak, lalu pantulan air.</p>',
        G.deret([G.f(0), G.f(0, true), G.f(180, true)], true),
      ] },
      { judul: 'Dua kali cermin', isi: [
        '<p>Dicermin sekali, gambar menjadi "tangan yang lain". Dicermin sekali lagi, ia kembali menjadi tangan yang semula, hanya mungkin terputar.</p>',
        '<ul><li>Cermin tegak dua kali: <b>kembali seperti semula</b>.</li><li>Cermin tegak lalu cermin datar: sama dengan <b>diputar 180°</b>.</li></ul>',
      ] },
    ],
    contoh: {
      soal: 'Panah ini dicermin dengan cermin tegak, lalu diputar 90° searah jarum jam. Ke mana arahnya?' + satu(G.panah(45)),
      langkah: ['Panah asli menunjuk ke <b>kanan atas</b>.', 'Cermin tegak menukar kiri dan kanan saja: menjadi <b>kiri atas</b>.', 'Putar 90° searah jarum jam: kiri atas → <b>kanan atas</b>.', 'Kembali seperti semula! Urutannya penting: kalau diputar dulu baru dicermin, hasilnya kiri bawah.'],
    },
    trik: {
      judul: 'Putar 180° tanpa memutar',
      cepat: '<ol><li>Diputar <b>180°</b>: tukar atas-bawah <b>dan</b> kiri-kanan. Pojok kiri atas pindah ke kanan bawah.</li><li>Diputar 90°: pilih satu titik di tepi, lalu geser seperti jarum jam: atas → kanan → bawah → kiri.</li><li>Ragu? Putar HP atau kertasmu. Saat tes, putar kertas coretan.</li></ol>',
      kenapa: 'Semua titik berputar dengan sudut yang sama. Jadi dua titik sudah cukup untuk menentukan seluruh gambar.',
      batas: 'Satu titik saja belum cukup untuk membedakan putaran dengan cermin. Setelah titik pertama cocok, periksa <b>titik kedua</b>.',
    },
    latihan: [
      { t: 'Gambar ini diputar 90° berlawanan arah jarum jam. Hasilnya adalah ...', gambar: satu(G.f(0)), o: [F(270), [F(90), 'Ini diputar searah jarum jam.'], [F(180), 'Ini diputar 180°.'], [F(90, true), 'Gambarnya tercermin. Memutar tidak pernah membuat gambar tercermin.']],
        biasa: 'Kaki tiangnya ada di bawah. Berlawanan jarum jam: bawah → kanan. Kedua garis pendek yang semula di kanan pindah ke atas.', cepat: 'Ikuti kaki tiang: pindah ke kanan. Lalu periksa arah garis pendeknya.' },
      { t: 'Gambar yang TIDAK mungkin diperoleh hanya dengan memutar gambar ini adalah ...', gambar: satu(G.f(90)), o: [F(180, true), [F(0), 'Bisa: putar 90° berlawanan jarum jam.'], [F(180), 'Bisa: putar 90° searah jarum jam.'], [F(270), 'Bisa: putar 180°.']],
        biasa: 'Tegakkan setiap gambar di kepalamu. Tiga di antaranya menjadi huruf F biasa. Yang satu menjadi F terbalik, seperti di cermin.', cepat: 'Tegakkan dulu, lalu lihat: garis pendeknya ke kanan atau ke kiri?' },
      { t: 'Kotak ini diputar 90° searah jarum jam. Hasilnya adalah ...', gambar: satu(G.petak(0, 1)), o: [K(2, 5), [K(2, 1), 'Birunya benar, tetapi kuningnya belum pindah. Ini hasil cermin.'], [K(6, 3), 'Ini diputar berlawanan jarum jam.'], [K(8, 7), 'Ini diputar 180°.']],
        biasa: 'Kiri atas → kanan atas. Tengah atas → tengah kanan.', cepat: 'Biru menyisakan dua pilihan. Kuning yang memutuskan.' },
      { t: 'Gambar ini berada di tepi danau. Pantulannya di air adalah ...', gambar: satu(G.f(270)), o: [F(270, true), [F(90, true), 'Ini cermin tegak: yang bertukar kiri dan kanan.'], [F(90), 'Ini diputar 180°. Air hanya menukar atas dan bawah.'], [F(270), 'Gambarnya belum berubah.']],
        biasa: 'Air menukar atas dan bawah. Kaki tiangnya tetap di kanan, sedangkan garis pendek yang semula ke atas menjadi ke bawah.', cepat: 'Kaki tiang tetap di kanan: coret dua pilihan.' },
      { t: 'Panah ini diputar 90° searah jarum jam, lalu dicermin dengan cermin tegak. Hasilnya adalah ...', gambar: satu(G.panah(45)), o: [P(225), [P(135), 'Baru diputar, belum dicermin.'], [P(45), 'Langkah keduanya memakai cermin datar.'], [P(315), 'Baru dicermin, belum diputar.']],
        biasa: 'Kanan atas diputar menjadi kanan bawah. Lalu kiri dan kanan bertukar: kiri bawah.', cepat: 'Ucapkan dengan kata: kanan atas → kanan bawah → kiri bawah.' },
      { t: '45² − 35² = ...', o: ['800', ['100', 'Ini (45 − 35)². Kuadratnya tidak boleh digabung.'], ['400', 'Jumlahnya 80, bukan 40.'], ['80', 'Ini jumlahnya saja. Kalikan dengan selisihnya.']],
        biasa: '2.025 − 1.225 = 800.', cepat: '(45 + 35)(45 − 35) = 80 × 10.' },
      { t: 'Presiden hendak menyatakan perang dengan negara lain. Menurut UUD 1945, Presiden memerlukan ...', o: ['persetujuan DPR', ['persetujuan DPD', 'DPD mengurus hal yang berkaitan dengan daerah.'], ['pertimbangan MA', 'Pertimbangan MA untuk grasi dan rehabilitasi.'], ['putusan dari MK', 'MK menguji undang-undang, bukan memutuskan perang.']],
        biasa: 'Pasal 11 ayat (1): Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain.', cepat: 'Keputusan besar bagi rakyat → wakil rakyat ikut menyetujui.' },
    ],
    nyata: { stimulus: 'Sebuah pasukan menghadap ke utara. Pelatih memberi aba-aba berurutan:\n1. Hadap kanan (90° ke kanan)\n2. Balik kanan (180°)\n3. Hadap serong kiri (45° ke kiri)\n4. Hadap kiri (90° ke kiri)',
      t: 'Pasukan itu sekarang menghadap ke ...',
      o: ['tenggara', ['barat daya', 'Arah kanan dan kirinya tertukar.'], ['barat laut', 'Aba-aba balik kanan belum dihitung.'], ['timur', 'Serong hanya 45°, bukan 90°.']],
      biasa: 'Utara → timur → barat → barat daya → tenggara.', cepat: 'Jumlahkan: 90 + 180 − 45 − 90 = 135° ke kanan dari utara, yaitu tenggara.' },
    ingat: ['Ikuti satu titik, periksa dengan titik kedua.', 'Cermin menukar satu arah saja.', 'Putar 180° = tukar atas-bawah dan kiri-kanan.'],
  });
})();
