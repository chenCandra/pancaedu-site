(function () {
  var T = '#26243b', B = '#1d6fe0', F = 'font-family="sans-serif" font-size="12" font-weight="bold" fill="' + T + '"';
  // batang: [[nama, nilai]], sumbu mulai dari "awal", "px" piksel per satuan
  function batang(d, awal, px, garis, nama) {
    var s = '';
    garis.forEach(function (g) { var y = 130 - (g - awal) * px; s += '<path d="M52 ' + y + 'H290" stroke="#c9c6da"/><text x="45" y="' + (y + 4) + '" text-anchor="end" ' + F + '>' + g + '</text>'; });
    d.forEach(function (x, i) { var h = (x[1] - awal) * px; s += '<rect x="' + (80 + i * 75) + '" y="' + (130 - h) + '" width="42" height="' + h + '" fill="' + B + '"/><text x="' + (101 + i * 75) + '" y="147" text-anchor="middle" ' + F + '>' + x[0] + '</text>'; });
    return '<svg class="gb" viewBox="0 0 320 154" role="img" aria-label="' + nama + '">' + s + '<path d="M52 14V130H290" fill="none" stroke="' + T + '" stroke-width="2"/></svg>';
  }
  // lingkaran: [[nama, derajat, warna]]
  function lingkaran(d) {
    var a = -90, s = '';
    d.forEach(function (x) {
      var p = function (g, r) { return (160 + r * Math.cos(g * Math.PI / 180)).toFixed(1) + ' ' + (82 + r * Math.sin(g * Math.PI / 180)).toFixed(1); };
      var m = p(a + x[1] / 2, 43).split(' ');
      s += '<path d="M160 82L' + p(a, 74) + 'A74 74 0 ' + (x[1] > 180 ? 1 : 0) + ' 1 ' + p(a + x[1], 74) + 'Z" fill="' + x[2] + '" stroke="' + T + '" stroke-width="2"/><text x="' + m[0] + '" y="' + (+m[1] - 2) + '" text-anchor="middle" ' + F + '>' + x[0] + '</text><text x="' + m[0] + '" y="' + (+m[1] + 13) + '" text-anchor="middle" ' + F + '>' + x[1] + '°</text>';
      a += x[1];
    });
    return '<svg class="gb" viewBox="0 0 320 164" role="img" aria-label="Diagram lingkaran: ' + d.map(function (x) { return x[0] + ' ' + x[1] + ' derajat'; }).join(', ') + '">' + s + '</svg>';
  }
  var G = window.GAMBAR;
  Belajar.isi(49, {
    versi: 1,
    judul: 'Tabel dan grafik',
    materi: [
      { judul: 'Baca labelnya dulu', isi: [
        '<div class="umpama"><b>Umpama:</b> kamu melihat angka 40 di papan. Itu suhu, harga, atau nomor bus? Tanpa labelnya, angka tidak punya arti.</div>',
        '<p>Sebelum melihat angka, baca tiga hal:</p>',
        '<ol><li><b>Judul:</b> tentang apa?</li><li><b>Satuan:</b> orang, persen, ribu rupiah?</li><li><b>Sumbu:</b> mulai dari nol atau tidak?</li></ol>',
      ] },
      { judul: 'Batang yang menipu', isi: [
        batang([['Toko A', 92], ['Toko B', 96]], 90, 16, [90, 92, 94, 96], 'Diagram batang: Toko A 92 dan Toko B 96, sumbu mulai dari 90'),
        '<p>Batang Toko B tampak <b>tiga kali</b> Toko A. Padahal nilainya 92 dan 96, hampir sama. Sebabnya: sumbunya mulai dari <b>90</b>, bukan dari 0.</p>',
        '<p>Jadi, baca <b>angkanya</b>, jangan hanya membandingkan tingginya.</p>',
      ] },
      { judul: 'Banyak dan persen itu berbeda', isi: [
        '<p>Sekolah A: 30 dari 40 siswa lulus. Sekolah B: 60 dari 100 siswa lulus. Yang lulus <b>lebih banyak</b> di B, tetapi <b>tingkat</b> kelulusannya lebih tinggi di A (75% melawan 60%).</p>',
        '<p class="rumus">persen naik = selisih : nilai awal</p>',
      ] },
    ],
    contoh: {
      soal: 'Pengunjung museum pada April 80 orang dan pada Mei 100 orang. Berapa persen kenaikannya? Kalau bulan Juni kembali 80, berapa persen turunnya?',
      langkah: ['Selisihnya 20 orang, baik saat naik maupun saat turun.', 'Naik: nilai awalnya 80. 20 : 80 = <b>25%</b>.', 'Turun: nilai awalnya sekarang 100. 20 : 100 = <b>20%</b>.', 'Selisihnya sama, persennya berbeda, karena <b>pembaginya berbeda</b>.'],
    },
    trik: {
      judul: 'Lingkari kata tanyanya',
      cepat: '<table class="tb"><tr><th>Kata tanya</th><th>Yang dihitung</th></tr><tr><td>berapa banyak</td><td>jumlahnya</td></tr><tr><td>berapa persen dari</td><td>bagian : keseluruhan</td></tr><tr><td>naik berapa persen</td><td>selisih : nilai awal</td></tr><tr><td>tingkat, rata-rata per orang</td><td>dibagi dulu, baru dibandingkan</td></tr></table><p>Diagram lingkaran: 360° adalah semuanya, 90° seperempat, 36° sepersepuluh.</p>',
      kenapa: 'Angka di grafik biasanya mudah dibaca. Yang sengaja dibuat menjebak adalah pembaginya.',
      batas: 'Grafik hanya menunjukkan <b>apa</b> yang terjadi, bukan <b>kenapa</b>. Jangan memilih simpulan tentang sebab bila grafiknya tidak memuatnya.',
    },
    latihan: [
      { t: 'Grafik ini menunjukkan banyak buku yang terjual. Dari Januari ke Maret, penjualannya naik ...', gambar: batang([['Jan', 50], ['Feb', 55], ['Mar', 60]], 45, 7, [45, 50, 55, 60], 'Diagram batang: Januari 50, Februari 55, Maret 60, sumbu mulai dari 45'), o: ['20%', ['200%', 'Batangnya memang tiga kali lebih tinggi, tetapi sumbunya mulai dari 45.'], ['10%', 'Ini selisihnya dalam buku. Persennya dibagi nilai awal, 50.'], ['15%', 'Ini tinggi batang Maret di atas 45, bukan kenaikannya.']],
        biasa: 'Dari 50 menjadi 60: selisihnya 10. 10 : 50 = 20%.', cepat: 'Periksa awal sumbu, lalu baca angkanya.' },
      { t: 'Sekolah dengan tingkat kelulusan tertinggi adalah ...', tabel: [['Sekolah', 'Peserta', 'Lulus'], ['Anggrek', '120', '90'], ['Melati', '80', '64'], ['Cempaka', '200', '140'], ['Dahlia', '150', '105']], o: ['Melati', ['Cempaka', 'Yang lulus memang paling banyak, tetapi tingkatnya hanya 70%.'], ['Anggrek', '90 : 120 = 75%. Ada yang lebih tinggi.'], ['Dahlia', '105 : 150 = 70%.']],
        biasa: 'Anggrek 75%, Melati 80%, Cempaka 70%, Dahlia 70%.', cepat: 'Hitung yang tidak lulus: Anggrek 1/4, Melati 1/5, dua lainnya 3/10. Paling kecil Melati.' },
      { t: 'Grafik ini menunjukkan perjalanan Rafi dengan sepeda. Kecepatannya dari menit ke-30 sampai ke-40 adalah ... km/jam',
        gambar: '<svg class="gb" viewBox="0 0 320 158" role="img" aria-label="Grafik jarak terhadap waktu: 0 sampai 20 menit naik ke 4 km, datar sampai menit 30, lalu naik ke 8 km pada menit 40"><g stroke="#c9c6da"><path d="M52 74H270M52 24H270M152 24V124M202 24V124M252 24V124"/></g><path d="M52 14V124H282" fill="none" stroke="' + T + '" stroke-width="2"/><path d="M52 124L152 74H202L252 24" fill="none" stroke="' + B + '" stroke-width="4" stroke-linejoin="round"/><g ' + F + ' text-anchor="middle"><text x="42" y="28">8</text><text x="42" y="78">4</text><text x="42" y="128">0</text><text x="152" y="140">20</text><text x="202" y="140">30</text><text x="252" y="140">40</text><text x="294" y="140">menit</text><text x="72" y="14">km</text></g></svg>',
        o: ['24', ['12', 'Ini kecepatan pada 20 menit pertama.'], ['48', 'Dalam 10 menit itu ia menempuh 4 km, bukan 8 km.'], ['0', 'Ini bagian yang datar, menit ke-20 sampai ke-30.']],
        biasa: 'Jaraknya dari 4 km ke 8 km, yaitu 4 km dalam 10 menit. Dalam 60 menit: 24 km.', cepat: 'Makin curam makin cepat. Datar berarti berhenti.' },
      { t: 'Diagram ini menunjukkan anggaran kegiatan sebesar Rp2.400.000. Biaya makan adalah ...', gambar: lingkaran([['Makan', 150, '#a9ccff'], ['Sewa', 90, '#ffe08a'], ['Lainnya', 120, '#c9f0d8']]), o: ['Rp1.000.000', ['Rp1.500.000', 'Satu lingkaran 360°, bukan 240°.'], ['Rp600.000', 'Ini biaya sewa, seperempat lingkaran.'], ['Rp800.000', 'Ini biaya lainnya, sepertiga lingkaran.']],
        biasa: '150/360 = 5/12. 5/12 × 2.400.000 = 1.000.000.', cepat: '30° = 1/12 = Rp200.000. 150° = 5 kali.' },
      { t: 'Banyak anggota sebuah klub pada 2024 adalah 40 orang, pada 2025 menjadi 50 orang, dan pada 2026 menjadi 60 orang. Pernyataan yang tepat adalah ...', o: ['Tambahan orangnya tetap, persen kenaikannya mengecil', ['Tambahan orangnya dan persen kenaikannya sama-sama tetap', 'Persennya 25%, lalu 20%.'], ['Tambahan orangnya mengecil, persen kenaikannya tetap', 'Tambahannya 10 orang, dua kali.'], ['Tambahan orangnya tetap, persen kenaikannya membesar', 'Pembaginya membesar, jadi persennya mengecil.']],
        biasa: '10 : 40 = 25% dan 10 : 50 = 20%.', cepat: 'Selisih tetap, pembagi membesar → persen mengecil.' },
      { t: 'He was exhausted after the long march, so he went straight to bed.\n\nThe word "exhausted" is closest in meaning to ...', o: ['very tired', ['very proud', 'Bangga tidak membuat orang langsung tidur.'], ['very hungry', 'Kalau lapar, ia makan dulu.'], ['very late', 'Terlambat tidak menjelaskan kenapa ia langsung tidur.']],
        biasa: 'So menunjukkan akibat: ia langsung tidur. Sesudah berbaris jauh, tentu ia sangat lelah.', cepat: 'Tutup, isi sendiri: "sangat ... jadi langsung tidur".' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.bangun(3), G.bangun(4, true), G.bangun(5)]), o: [[6, true], [6, false], [5, true], [4, true]].map(function (a, i) {
        var s = G.ubin(G.bangun(a[0], a[1]));
        return i ? [s, ['', 'Sisinya benar, tetapi warnanya bergantian putih dan biru.', 'Warnanya benar, tetapi sisinya belum bertambah.', 'Ini gambar kedua. Sisinya terus bertambah.'][i]] : s;
      }),
        biasa: 'Sisinya 3, 4, 5, lalu 6. Warnanya putih, biru, putih, lalu biru.', cepat: 'Dua ciri: hitung sisi, lalu warna.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Catatan sebuah kafe selama tiga hari:',
      tabel: [['Hari', 'Pengunjung', 'Pendapatan'], ['Jumat', '200', 'Rp3.000.000'], ['Sabtu', '400', 'Rp5.600.000'], ['Minggu', '500', 'Rp6.500.000']],
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Belanja rata-rata per pengunjung tertinggi pada hari Minggu.', false, 'Jumat Rp15.000, Sabtu Rp14.000, Minggu Rp13.000. Justru Minggu yang terendah.'],
        ['Dari Jumat ke Sabtu, banyak pengunjung naik 100%.', true, 'Dari 200 menjadi 400. Selisih 200 dibagi 200.'],
        ['Dari Jumat ke Sabtu, pendapatan juga naik 100%.', false, 'Kalau naik 100%, pendapatannya Rp6.000.000.']],
      biasa: 'Pendapatan tertinggi memang hari Minggu, tetapi karena pengunjungnya banyak, bukan karena setiap orang belanja lebih banyak.' },
    ingat: ['Judul, satuan, awal sumbu. Baru angkanya.', 'Persen naik = selisih : nilai awal.', 'Terbanyak belum tentu tingkatnya tertinggi.'],
  });
})();
