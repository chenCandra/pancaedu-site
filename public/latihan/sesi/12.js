(function () {
  var G = window.GAMBAR, u = G.ubin;
  function P(d) { return u(G.panah(d)); }
  function K(p) { return u(G.petak(p)); }
  var pagar = ['#d93636', '#fff', '#fff', '#1d6fe0', '#d93636', '#fff', '#fff', '#1d6fe0'].map(function (w, i) { return '<path d="M' + (6 + i * 38) + ' 70V18L' + (21 + i * 38) + ' 5L' + (36 + i * 38) + ' 18V70Z" fill="' + w + '" stroke="#26243b" stroke-width="1.5"/>'; }).join('');
  Belajar.isi(12, {
    versi: 1,
    judul: 'Deret gambar: satu perubahan',
    materi: [
      { judul: 'Gambar juga deret', isi: [
        '<p>Deret gambar sama seperti deret angka. Bedanya, yang berubah adalah arah, tempat, atau jumlahnya.</p>',
        '<div class="umpama"><b>Umpama:</b> menonton jarum jam. Kamu tidak perlu menghafal setiap gambarnya. Cukup tahu berapa jauh jarumnya bergerak setiap kali.</div>',
        G.deret([G.panah(0), G.panah(90), G.panah(180)]),
        '<p>Panah ini berputar 90° setiap langkah, searah jarum jam. Berikutnya ia menunjuk ke <b>kiri</b>.</p>',
        '<table class="tb"><tr><th>Putaran</th><th>Seperti jarum jam bergerak</th></tr><tr><td>90°</td><td>dari angka 12 ke 3</td></tr><tr><td>45°</td><td>setengahnya, ke tengah antara 1 dan 2</td></tr><tr><td>180°</td><td>dari angka 12 ke 6</td></tr></table>',
      ] },
      { judul: 'Benda yang berpindah', isi: [
        G.deret([G.petak(0), G.petak(1), G.petak(2), G.petak(5)]),
        '<p>Ikuti kotak birunya dengan jari. Ia berjalan <b>mengelilingi pinggir</b>, satu petak setiap langkah. Setelah sampai di sisi kanan, ia turun. Berikutnya ada di pojok kanan bawah.</p>',
        '<p>Jangan berhenti di tiga gambar pertama. Dari tiga gambar itu saja, kotaknya bisa disangka akan pindah ke baris kedua sebelah kiri.</p>',
      ] },
      { judul: 'Diputar atau dicerminkan?', isi: [
        G.deret([G.f(0), G.f(90), G.f(0, true)], true),
        '<p>Gambar kedua adalah huruf F yang <b>diputar</b>. Gambar ketiga adalah F yang <b>dicerminkan</b>. Diputar sejauh apa pun, F biasa tidak akan pernah menjadi F cermin.</p>',
        '<div class="umpama"><b>Umpama:</b> sarung tangan kiri. Kamu bisa memutarnya ke mana saja, tetapi ia tidak akan menjadi sarung tangan kanan.</div>',
      ] },
    ],
    contoh: {
      soal: 'Gambar apa yang berikutnya?' + G.deret([G.panah(0), G.panah(135), G.panah(270)]),
      langkah: ['Pilih satu hal untuk diikuti: <b>arah ujung panah</b>.', 'Beri angka. Gambar 1: 0°. Gambar 2: 135°. Gambar 3: 270°. Jadi setiap langkah berputar 135°.', '270° + 135° = 405°. Satu putaran penuh 360°, jadi sisanya <b>45°</b>.', 'Jawaban: panah yang menunjuk ke <b>kanan atas</b>.'],
    },
    trik: {
      judul: 'Ubah gambar menjadi angka',
      cepat: '<ol><li>Pilih <b>satu</b> hal: arah, tempat, jumlah, atau warna.</li><li>Beri angka pada setiap gambar, misalnya 0, 45, 90.</li><li>Cari selisihnya, seperti deret angka biasa.</li></ol><p>Kalau pola berulang, bagi nomor gambarnya dengan panjang pola, lalu lihat <b>sisanya</b>.</p><p>Bingung memutar di kepala? Gambar di kertas coretan, lalu <b>putar kertasnya</b>.</p>',
      kenapa: 'Mata mudah tertipu oleh bentuk, tetapi angka tidak. Setelah menjadi angka, deret gambar sama dengan deret yang sudah kamu kuasai.',
      batas: 'Cara ini cukup bila hanya <b>satu</b> hal yang berubah. Bila dua hal berubah sekaligus, kerjakan satu per satu. Itu akan kita pelajari di Sesi 17.',
    },
    latihan: [
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.panah(0), G.panah(45), G.panah(90), G.panah(135)]), o: [P(180), [P(225), 'Ini melompat dua langkah. Setiap langkah hanya 45°.'], [P(135), 'Ini sama dengan gambar terakhir. Panahnya harus berputar lagi.'], [P(0), 'Ini kembali ke awal. Putarannya baru setengah lingkaran.']],
        biasa: 'Panah berputar 45° searah jarum jam. 135° + 45° = 180°, yaitu ke bawah.', cepat: 'Ubah menjadi angka: 0, 45, 90, 135, lalu 180.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.petak(6), G.petak(3), G.petak(0), G.petak(1)]), o: [K(2), [K(4), 'Kotaknya berjalan di pinggir, tidak masuk ke tengah.'], [K(5), 'Ini melompat dua petak.'], [K(0), 'Ini mundur satu langkah.']],
        biasa: 'Kotak berjalan di pinggir searah jarum jam: kiri bawah, kiri tengah, kiri atas, tengah atas, lalu kanan atas.', cepat: 'Ikuti dengan jari. Satu petak setiap langkah.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.f(90), G.f(0), G.f(270), G.f(180)]), o: [u(G.f(90)), [u(G.f(90, true)), 'Ini cerminnya. Diputar sejauh apa pun, F tidak menjadi bentuk ini.'], [u(G.f(270)), 'Ini berputar ke arah sebaliknya.'], [u(G.f(0, true)), 'Ini cermin, dan arahnya juga tidak cocok.']],
        biasa: 'F berputar 90° berlawanan arah jarum jam. Setelah empat langkah, ia kembali seperti gambar pertama.', cepat: 'Empat kali 90° adalah satu putaran penuh, jadi kembali ke awal. Coret semua yang cermin.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.panah(0), G.panah(45), G.panah(135), G.panah(270)]), o: [P(90), [P(45), 'Ini berputar 135° lagi. Putarannya makin besar setiap langkah.'], [P(0), 'Ini hanya berputar 90°.'], [P(180), 'Ini berputar 270°. Putaran berikutnya 180°.']],
        biasa: 'Putarannya 45°, 90°, 135°, lalu 180°. 270° + 180° = 450°. Kurangi 360°, tersisa 90°, yaitu ke kanan.', cepat: 'Selisihnya naik 45 setiap kali, seperti deret 1, 2, 3, 4.' },
      { t: 'Gambar berikutnya adalah ...', gambar: G.deret([G.petak(1), G.petak(5), G.petak(7), G.petak(3)]), o: [K(1), [K(0), 'Ini hanya maju satu petak. Setiap langkah maju dua petak.'], [K(4), 'Kotaknya tidak pernah masuk ke tengah.'], [K(5), 'Ini maju empat petak.']],
        biasa: 'Kotak melompat dua petak di pinggir, searah jarum jam: atas, kanan, bawah, kiri, lalu kembali ke atas.', cepat: 'Pinggirnya 8 petak. Empat lompatan × 2 petak = 8, jadi kembali ke awal.' },
      { t: 'Semua kapal berizin memasang alat pelacak.\nKapal Bintang tidak memasang alat pelacak.\nKesimpulan yang pasti adalah ...', o: ['Kapal Bintang tidak berizin', ['Kapal Bintang berizin, tetapi lalai', 'Kalau berizin, ia pasti memasang alat pelacak.'], ['Kapal Bintang adalah kapal asing', 'Tidak ada keterangan tentang asal kapalnya.'], ['Belum pasti Kapal Bintang berizin', 'Jalan mundurnya aman, jadi ini sudah pasti.']],
        biasa: 'Kapal Bintang di luar lingkaran "memasang alat pelacak", jadi pasti di luar lingkaran "berizin".', cepat: 'Mundur membawa "tidak".' },
      { t: 'Sebuah kapal penelitian berada 18 mil laut dari garis pangkal Indonesia. Letaknya ...', o: ['di luar laut teritorial, di dalam ZEE', ['di dalam laut teritorial, di luar ZEE', 'Laut teritorial hanya sampai 12 mil.'], ['di luar laut teritorial, di luar ZEE', 'ZEE sampai 200 mil.'], ['di laut lepas, di luar zona tambahan', 'Zona tambahan sampai 24 mil, jadi 18 mil masih di dalamnya.']],
        biasa: '18 lebih dari 12, tetapi kurang dari 24 dan 200.', cepat: '12 - 24 - 200: sudah keluar rumah, masih di gerbang.' },
    ],
    nyata: { stimulus: 'Regu Kenanga mengecat pagar lapangan. Urutan warnanya merah, putih, putih, biru, lalu berulang terus. Seluruhnya ada 50 papan.',
      gambar: '<svg class="gb" viewBox="0 0 314 74" role="img" aria-label="Delapan papan pagar: merah, putih, putih, biru, merah, putih, putih, biru">' + pagar + '</svg>',
      t: 'Berapa papan yang berwarna merah?',
      o: ['13 papan', ['12 papan', 'Ini dari 12 pola lengkap. Masih ada 2 papan sisa, dan yang pertama merah.'], ['25 papan', 'Ini jumlah papan putih.'], ['14 papan', 'Sisanya 2 papan: satu merah dan satu putih. Merahnya hanya bertambah satu.']],
      biasa: 'Satu pola berisi 4 papan. 50 : 4 = 12 sisa 2. Merah dari pola lengkap 12, lalu papan ke-49 juga merah. Jadi 13.', cepat: 'Bagi dengan panjang pola, lalu perhatikan sisanya.' },
    ingat: ['Ubah gambar menjadi angka, lalu cari selisihnya.', 'Diputar tidak sama dengan dicerminkan.', 'Untuk pola berulang, lihat sisa pembagiannya.'],
  });
})();
