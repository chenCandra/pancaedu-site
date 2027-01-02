(function () {
  var T = '#26243b', B = '#1d6fe0';
  // kisi dengan garis: w, h = banyak kotak; a = [nama sumbu x, nama sumbu y]; lx, ly = label per kotak; g = titik-titik garis (satuan kotak)
  function grafik(w, h, lx, ly, a, garis, ket) {
    var k = 26, x0 = 46, y0 = 14 + h * k, s = '', i;
    for (i = 0; i <= w; i++) s += '<path d="M' + (x0 + i * k) + ' ' + y0 + 'V14" stroke="#c9c6da"/>';
    for (i = 0; i <= h; i++) s += '<path d="M' + x0 + ' ' + (y0 - i * k) + 'H' + (x0 + w * k) + '" stroke="#c9c6da"/>';
    s += '<path d="M' + x0 + ' 8V' + y0 + 'H' + (x0 + w * k + 8) + '" fill="none" stroke="' + T + '" stroke-width="2"/>';
    s += '<path d="M' + garis.map(function (p) { return (x0 + p[0] * k) + ' ' + (y0 - p[1] * k); }).join('L') + '" stroke="' + B + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<g font-family="sans-serif" font-size="12" fill="' + T + '">';
    for (i = 0; i <= w; i++) s += '<text x="' + (x0 + i * k) + '" y="' + (y0 + 16) + '" text-anchor="middle">' + lx * i + '</text>';
    for (i = 1; i <= h; i++) s += '<text x="' + (x0 - 7) + '" y="' + (y0 - i * k + 4) + '" text-anchor="end">' + ly * i + '</text>';
    s += '<text x="' + (x0 + w * k + 14) + '" y="' + (y0 + 4) + '">' + a[0] + '</text><text x="' + (x0 + 8) + '" y="12" font-weight="bold">' + a[1] + '</text></g>';
    return '<svg class="gb" viewBox="' + (x0 + w * k / 2 - 150) + ' 0 300 ' + (y0 + 22) + '" role="img" aria-label="' + ket + '">' + s + '</svg>';
  }
  Belajar.isi(78, {
    versi: 1,
    judul: 'Garis lurus dan grafiknya',
    materi: [
      { judul: 'Kemiringan: naik berapa setiap maju satu', isi: [
        '<div class="umpama"><b>Umpama:</b> tangga rumah. Setiap maju satu pijakan, kamu naik setinggi yang sama. Makin tinggi naiknya, makin curam tangganya.</div>',
        '<p class="rumus">kemiringan (m) = naik : maju</p>',
        '<p>Dari titik (1, 3) ke (3, 7): maju 2, naik 4. Jadi m = 4 : 2 = <b>2</b>. Kalau garisnya <b>turun</b>, m negatif.</p>',
      ] },
      { judul: 'y = mx + c', isi: [
        grafik(5, 5, 1, 1, ['x', 'y'], [[0, 1], [4, 5]], 'Garis naik dari titik 0,1 ke titik 4,5'),
        '<p><b>c</b> adalah tempat berangkat, yaitu nilai y saat x = 0. <b>m</b> adalah naiknya setiap langkah. Garis di atas: berangkat dari 1, naik 1 setiap langkah. Jadi <b>y = x + 1</b>.</p>',
        '<p>Ini sama dengan mesin angka di Sesi 73 dan barisan aritmetika di Sesi 64.</p>',
      ] },
      { judul: 'Membaca m dan c dalam cerita', isi: [
        '<table class="tb"><tr><th>Cerita</th><th>c</th><th>m</th></tr><tr><td>taksi</td><td>tarif awal</td><td>tarif per km</td></tr><tr><td>tangki bocor</td><td>isi awal</td><td>yang keluar per menit (negatif)</td></tr><tr><td>menabung</td><td>uang awal</td><td>tabungan per minggu</td></tr></table>',
        '<p>Dua garis <b>sejajar</b> mempunyai m yang sama. Titik potongnya berarti "saat keduanya sama".</p>',
      ] },
    ],
    contoh: {
      soal: 'Garis melalui titik (1, 3) dan (3, 7). Apakah titik (10, 21) juga terletak pada garis itu?',
      langkah: ['Kemiringannya (7 − 3) : (3 − 1) = <b>2</b>.', 'Mundur ke x = 0: dari (1, 3) mundur 1, turun 2. Jadi c = <b>1</b>.', 'Persamaannya <b>y = 2x + 1</b>.', 'Untuk x = 10: y = 21. Jadi titik (10, 21) <b>terletak pada garis itu</b>.'],
    },
    trik: {
      judul: 'Uji dua titik, jangan menyusun rumus',
      cepat: '<ol><li>Soal memberi grafik dan empat persamaan? Ambil titik saat <b>x = 0</b>. Nilai c yang tidak cocok dicoret.</li><li>Lihat naik atau turun. Tanda m yang salah dicoret.</li><li>Uji satu titik lain yang jelas di kisi.</li></ol>',
      kenapa: 'Dua titik sudah menentukan satu garis lurus. Persamaan yang cocok dengan dua titik pasti benar.',
      batas: 'Periksa <b>angka pada sumbunya</b>. Satu kotak belum tentu bernilai 1, dan sumbu tegak belum tentu mulai dari 0.',
    },
    latihan: [
      { t: 'Persamaan garis pada grafik adalah ...', gambar: grafik(6, 5, 1, 1, ['x', 'y'], [[0, 2], [6, 5]], 'Garis naik dari titik 0,2 melalui 2,3 dan 4,4 ke titik 6,5'), o: ['y = ½x + 2', ['y = 2x + 2', 'Tempat berangkatnya benar, tetapi garis ini naik 1 setiap maju 2.'], ['y = ½x + 5', 'Garisnya memotong sumbu y di 2, bukan di 5.'], ['y = −½x + 2', 'Garisnya naik, jadi m positif.']],
        biasa: 'Saat x = 0, y = 2. Saat x = 4, y = 4. Naik 2 untuk maju 4, jadi m = ½.', cepat: 'c = 2 dan garisnya naik: tersisa dua pilihan. Uji (4, 4).' },
      { t: 'Titik (2, 5), (6, 13), dan (10, k) terletak pada satu garis lurus. Nilai k adalah ...', o: ['21', ['18', 'Ini 5 + 13. Lihat naiknya untuk setiap maju yang sama.'], ['20', 'Ini 2 × 10. Nilai c-nya belum ditambahkan.'], ['26', 'Ini 13 × 2.']],
        biasa: 'Dari 2 ke 6 maju 4, naik 8. Dari 6 ke 10 maju 4 lagi, naik 8 lagi: 13 + 8 = 21.', cepat: 'Majunya sama, jadi naiknya sama.' },
      { t: 'Paket internet P: biaya tetap Rp20.000 ditambah Rp5.000 per GB. Paket Q: biaya tetap Rp50.000 ditambah Rp2.000 per GB. Paket Q lebih murah jika pemakaiannya lebih dari ... GB', o: ['10', ['6', 'Ini 30.000 : 5.000. Paket Q juga bertambah Rp2.000 per GB.'], ['15', 'Ini 30.000 : 2.000. Yang dipakai selisih tarifnya.'], ['7', 'Periksa 8 GB: P Rp60.000 dan Q Rp66.000. Q masih lebih mahal.']],
        biasa: '20.000 + 5.000x = 50.000 + 2.000x, jadi 3.000x = 30.000 dan x = 10. Di atas itu, Q lebih murah.', cepat: 'Selisih awal : selisih tarif = 30.000 : 3.000.' },
      { t: 'Garis yang sejajar dengan y = 3x − 1 dan melalui titik (2, 10) adalah ...', o: ['y = 3x + 4', ['y = 3x + 10', '10 adalah nilai y saat x = 2, bukan saat x = 0.'], ['y = 3x − 4', 'Periksa x = 2: hasilnya 2, bukan 10.'], ['y = 2x + 6', 'Melalui (2, 10), tetapi kemiringannya berbeda.']],
        biasa: 'Sejajar berarti m = 3. 10 = 3 × 2 + c, jadi c = 4.', cepat: 'Coret yang m-nya bukan 3, lalu masukkan x = 2.' },
      { t: 'Grafik menunjukkan sisa air di sebuah tangki. Jika air terus keluar dengan laju yang sama, tangki kosong pada menit ke-...', gambar: grafik(5, 6, 2, 10, ['menit', 'liter'], [[0, 6], [4, 2]], 'Garis turun dari 60 liter pada menit 0 sampai 20 liter pada menit 8'), o: ['12', ['10', 'Pada menit ke-10 masih tersisa 10 liter.'], ['6', 'Satu kotak mendatar bernilai 2 menit, bukan 1.'], ['16', 'Ini 2 × 8. Yang keluar dalam 8 menit 40 liter, bukan 30 liter.']],
        biasa: 'Dalam 8 menit keluar 40 liter, jadi 5 liter per menit. 60 : 5 = 12 menit.', cepat: 'Turun 1 kotak setiap 1 kotak ke kanan. Perlu 6 kotak = 12 menit.' },
      { t: 'Kelas P berisi 25 siswa dengan rata-rata nilai 72. Kelas Q berisi 15 siswa dengan rata-rata nilai 80. Rata-rata gabungannya adalah ...', o: ['75', ['76', 'Ini rata-rata dari 72 dan 80. Banyak siswanya tidak sama.'], ['77', 'Terbalik: gabungannya condong ke kelas yang lebih banyak siswanya.'], ['74', 'Periksa: 74 × 40 = 2.960, padahal jumlah nilainya 3.000.']],
        biasa: '(25 × 72 + 15 × 80) : 40 = (1.800 + 1.200) : 40 = 75.', cepat: 'Jarak 8 dibagi 25 : 15 = 5 : 3. Dari 72 naik 3.' },
      { t: 'Warga menyampaikan keberatan atas sebuah peraturan daerah lewat surat terbuka yang sopan. Tindakan itu adalah ...', o: ['penggunaan hak berpendapat', ['tanda awal radikalisme', 'Keberatannya disampaikan secara damai dan sah.'], ['pelanggaran terhadap Pancasila', 'Musyawarah justru membutuhkan pendapat warga.'], ['penolakan terhadap NKRI', 'Yang ditolak satu peraturan, bukan negaranya.']],
        biasa: 'Pasal 28E UUD 1945 menjamin kebebasan mengeluarkan pendapat.', cepat: 'Tujuannya satu aturan, caranya damai.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Dua lilin dinyalakan bersamaan saat listrik padam. Lilin P setinggi 24 cm dan memendek 3 cm setiap jam. Lilin Q setinggi 18 cm dan memendek 1,5 cm setiap jam.',
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Lilin yang lebih tinggi menyala lebih lama.', false, 'P habis setelah 24 : 3 = 8 jam. Q habis setelah 18 : 1,5 = 12 jam.'],
        ['Kedua lilin sama tinggi setelah 4 jam.', true, 'P: 24 − 12 = 12 cm. Q: 18 − 6 = 12 cm.'],
        ['Setelah 2 jam, selisih tingginya masih 6 cm.', false, 'P 18 cm dan Q 15 cm. Selisihnya 3 cm.']],
      biasa: 'Selisih awalnya 6 cm dan berkurang 1,5 cm setiap jam. 6 : 1,5 = 4 jam sampai sama tinggi.' },
    ingat: ['m = naik : maju.', 'c = nilai saat x = 0.', 'Periksa nilai satu kotak pada sumbunya.'],
  });
})();
