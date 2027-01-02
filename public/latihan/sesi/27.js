(function () {
  var G = window.GAMBAR, u = G.ubin;
  function F(d, c) { return u(G.f(d, c)); }
  function B(n, dalam) { return u(G.bangun(n, false, dalam)); }
  function J(d, n) { return u(G.jarum(d, n)); }
  function K(p, q) { return u(G.petak(p, q)); }
  Belajar.isi(27, {
    versi: 1,
    judul: 'Mencari yang berbeda',
    materi: [
      { judul: 'Cari yang kompak dulu', isi: [
        '<div class="umpama"><b>Umpama:</b> empat orang datang ke pesta. Semuanya berbeda: tingginya, rambutnya, sepatunya. Tetapi tiga orang memakai <b>batik</b>. Yang tidak berbatik itulah yang berbeda.</div>',
        '<p>Setiap gambar pasti punya keunikan sendiri. Karena itu jangan bertanya "apa yang aneh dari gambar ini?". Tanyakan: <b>"Aturan apa yang dipatuhi tiga gambar?"</b></p>',
      ] },
      { judul: 'Daftar periksa', isi: [
        '<table class="tb"><tr><th>Periksa</th><th>Contoh aturannya</th></tr><tr><td>Jumlah</td><td>titiknya selalu genap</td></tr><tr><td>Putar atau cermin</td><td>semuanya hasil putaran</td></tr><tr><td>Letak</td><td>kedua kotak selalu bersebelahan</td></tr><tr><td>Luar dan dalam</td><td>yang di dalam kurang satu sisi</td></tr><tr><td>Hubungan dua ciri</td><td>makin miring, makin banyak titik</td></tr></table>',
        '<p>Mulai dari yang paling mudah dihitung, lalu turun ke bawah.</p>',
      ] },
      { judul: 'Berlaku juga untuk angka dan kata', isi: [
        '<p>12, 20, 28, <b>34</b>: tiga yang pertama habis dibagi 4, sedangkan 34 tidak.</p>',
        '<p>Hati-hati dengan aturan yang terlalu longgar. "Semuanya bilangan genap" memang benar untuk keempatnya, jadi tidak membedakan siapa pun. Aturan yang berguna harus cocok untuk <b>tepat tiga</b>.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar mana yang berbeda dari tiga lainnya?' + G.deret([G.f(0), G.f(90), G.f(180, true), G.f(270)], true),
      langkah: ['Keempat huruf F menghadap ke arah yang berbeda. Jadi arah bukan pembedanya.', 'Periksa putar atau cermin. Putar setiap gambar di kepala sampai berdiri tegak.', 'Gambar 1, 2, dan 4 menjadi F biasa.', 'Gambar 3 menjadi F terbalik, seperti di cermin. Jadi yang berbeda adalah <b>gambar 3</b>.'],
    },
    trik: {
      judul: 'Tepat tiga, bukan dua, bukan empat',
      cepat: '<ol><li>Tebak satu aturan dari dua gambar.</li><li>Uji pada dua gambar lainnya.</li><li>Cocok untuk <b>tepat tiga</b>? Selesai. Cocok untuk dua atau empat? Ganti aturan.</li></ol>',
      kenapa: 'Dari empat gambar, kamu selalu bisa memilih dua yang mirip. Kemiripan dua gambar belum berarti apa-apa.',
      batas: 'Kalau kamu menemukan dua aturan yang menunjuk gambar berbeda, pilih aturan yang <b>lebih tegas</b>, misalnya jumlah atau putaran, bukan kesan seperti "lebih ramai".',
    },
    latihan: [
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [F(270, true), [F(0), 'Ini F biasa.'], [F(90), 'Ini F biasa yang diputar 90°.'], [F(180), 'Ini F biasa yang diputar 180°.']],
        biasa: 'Tiga gambar bisa dikembalikan menjadi F biasa dengan diputar. Yang satu adalah bayangan cermin.', cepat: 'Putar di kepala sampai tegak, lalu lihat lengannya menghadap ke mana.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [B(3, 4), [B(4, 3), 'Persegi berisi segitiga: 4 dan 3.'], [B(5, 4), 'Segilima berisi persegi: 5 dan 4.'], [B(6, 5), 'Segienam berisi segilima: 6 dan 5.']],
        biasa: 'Pada tiga gambar, sisi bangun di dalam kurang satu dari sisi bangun di luar. Pada segitiga, bangun di dalamnya justru lebih satu.', cepat: 'Hitung sisi luar dan dalam, tulis sebagai pasangan angka.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [J(180, 5), [J(45, 1), 'Jarum 45° dengan 1 titik.'], [J(90, 2), 'Jarum 90° dengan 2 titik.'], [J(135, 3), 'Jarum 135° dengan 3 titik.']],
        biasa: 'Setiap 45° putaran ditandai satu titik. Jarum 180° seharusnya memiliki 4 titik, bukan 5.', cepat: 'Ada dua ciri? Cari hubungan di antara keduanya.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [K(2, 4), [K(0, 1), 'Birunya menempel pada sisi kuning.'], [K(5, 8), 'Birunya menempel pada sisi kuning.'], [K(7, 6), 'Birunya menempel pada sisi kuning.']],
        biasa: 'Pada tiga gambar, kedua kotak berbagi satu sisi. Pada yang satu ini, keduanya hanya bertemu di sudut.', cepat: 'Letak masing-masing memang berbeda. Lihat hubungan keduanya.' },
      { t: 'Bilangan yang berbeda dari tiga lainnya adalah ...', o: ['51', ['23', 'Bilangan prima.'], ['31', 'Bilangan prima.'], ['47', 'Bilangan prima.']],
        biasa: '23, 31, dan 47 hanya habis dibagi 1 dan dirinya sendiri. 51 = 3 × 17.', cepat: 'Jumlahkan angkanya: 5 + 1 = 6, habis dibagi 3.' },
      { t: '45 × 55 = ...', o: ['2.475', ['2.525', 'Kuadrat jaraknya dikurangkan, bukan ditambahkan.'], ['2.495', 'Yang dikurangkan 5² = 25, bukan 5.'], ['2.425', 'Periksa: 2.500 − 25, bukan 2.500 − 75.']],
        biasa: '45 × 50 = 2.250 dan 45 × 5 = 225. Jumlahnya 2.475.', cepat: '50² − 5² = 2.500 − 25.' },
      { t: '"Meskipun hujan deras, hampir semua kursi penonton terisi."\nYang tersirat dari kalimat itu adalah ...', o: ['Hujan biasanya mengurangi jumlah penonton', ['Semua kursi penonton terisi penuh', 'Teksnya berkata "hampir semua".'], ['Penonton datang untuk berteduh dari hujan', 'Tidak ada buktinya.'], ['Pertunjukan itu diadakan di lapangan terbuka', 'Tempatnya tidak disebutkan.']],
        biasa: 'Kata "meskipun" menunjukkan hal yang berlawanan dengan dugaan. Dugaannya: saat hujan, penonton sedikit.', cepat: 'Tunjuk buktinya: "meskipun".' },
    ],
    nyata: { stimulus: 'Petugas koperasi mencatat penjualan roti yang harganya sama untuk setiap potong. Ternyata ada satu baris yang salah catat.',
      tabel: [['Pembeli', 'Jumlah roti', 'Dibayar'], ['Ani', '3', 'Rp13.500'], ['Beni', '5', 'Rp22.500'], ['Caca', '6', 'Rp28.000'], ['Dodi', '8', 'Rp36.000']],
      t: 'Baris siapa yang salah catat, dan berapa seharusnya?',
      o: ['Caca, Rp27.000', ['Ani, Rp14.000', 'Harga Ani Rp4.500 per potong, sama dengan Beni dan Dodi.'], ['Dodi, Rp37.000', 'Harga Dodi Rp4.500 per potong, sama dengan Ani dan Beni.'], ['Caca, Rp29.000', 'Barisnya benar. Hitung 6 × 4.500.']],
      biasa: 'Harga per potong: 4.500, 4.500, sekitar 4.667, dan 4.500. Yang tidak kompak baris Caca. 6 × 4.500 = 27.000.', cepat: 'Bayaran Ani dua kali lipat: 2 × 13.500 = 27.000 untuk 6 roti.' },
    ingat: ['Cari aturan yang dipatuhi tepat tiga gambar.', 'Ada dua ciri? Cari hubungan di antara keduanya.', 'Diputar bisa kembali, dicermin tidak bisa.'],
  });
})();
