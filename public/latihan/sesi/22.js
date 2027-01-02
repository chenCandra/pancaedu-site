(function () {
  var G = window.GAMBAR, u = G.ubin;
  function B(n, penuh, dalam) { return u(G.bangun(n, penuh, dalam)); }
  function P(d) { return u(G.panah(d)); }
  function F(d, c) { return u(G.f(d, c)); }
  function J(d, n, k) { return u(G.jarum(d, n, k)); }
  Belajar.isi(22, {
    versi: 1,
    judul: 'Analogi gambar',
    materi: [
      { judul: 'Mesin yang sama, benda yang berbeda', isi: [
        '<div class="umpama"><b>Umpama:</b> sebuah mesin mengecat apa saja yang dimasukkan. Masuk segitiga putih, keluar segitiga biru. Kalau yang masuk persegi putih, tentu keluar persegi biru.</div>',
        G.analogi(G.bangun(3), G.bangun(3, true), G.bangun(4)),
        '<p>Cara membacanya: gambar 1 berubah menjadi gambar 2. Lakukan <b>perubahan yang sama</b> pada gambar 3.</p>',
        '<p>Mirip analogi kata di Sesi 14. Di sana kamu membuat kalimat hubungannya. Di sini kamu menyebut perubahannya.</p>',
      ] },
      { judul: 'Lima perubahan yang sering muncul', isi: [
        '<table class="tb"><tr><th>Perubahan</th><th>Yang ditanyakan</th></tr><tr><td>Warna</td><td>putih menjadi berwarna?</td></tr><tr><td>Putaran</td><td>berapa derajat, ke arah mana?</td></tr><tr><td>Cermin</td><td>kiri-kanan atau atas-bawah?</td></tr><tr><td>Jumlah</td><td>sisi atau titiknya bertambah?</td></tr><tr><td>Tukar tempat</td><td>luar menjadi dalam?</td></tr></table>',
        '<p>Satu soal bisa memuat dua perubahan sekaligus.</p>',
      ] },
      { judul: 'Diputar atau dicermin?', isi: [
        G.deret([G.f(0), G.f(180), G.f(0, true)], true),
        '<p>Dari kiri: asli, <b>diputar 180°</b>, dan <b>dicermin kiri-kanan</b>.</p>',
        '<p>Bedanya: gambar yang diputar masih bisa dikembalikan dengan memutar kertas. Gambar yang dicermin tidak bisa, berapa pun kamu memutarnya. Seperti telapak tangan kiri dan kanan.</p>',
      ] },
    ],
    contoh: {
      soal: 'Gambar apa yang tepat untuk tanda tanya?' + G.analogi(G.bangun(0, false, 3), G.bangun(3, false, 0), G.bangun(5, false, 4)),
      langkah: ['Sebutkan perubahan gambar 1 ke gambar 2: lingkaran di luar pindah ke dalam, segitiga di dalam pindah ke luar.', 'Jadi perubahannya <b>tukar luar dan dalam</b>.', 'Terapkan pada gambar 3: segilima di luar, persegi di dalam.', 'Jawaban: <b>persegi di luar, segilima kecil di dalam</b>.'],
    },
    trik: {
      judul: 'Sebutkan perubahannya sebelum melihat pilihan',
      cepat: '<ol><li>Lihat gambar 1 dan 2 saja. Ucapkan: "<b>diputar 90° dan menjadi kuning</b>".</li><li>Terapkan satu perubahan pada gambar 3, coret pilihan yang tidak cocok.</li><li>Terapkan perubahan kedua.</li></ol>',
      kenapa: 'Kalau pilihan dilihat lebih dulu, mata mudah terpikat gambar yang mirip gambar 2. Padahal yang ditiru adalah <b>perubahannya</b>, bukan gambarnya.',
      batas: 'Kadang perubahannya bisa dibaca dengan dua cara. Pakai yang <b>paling sederhana</b> dan ada di antara pilihannya.',
    },
    latihan: [
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.bangun(3), G.bangun(4, true), G.bangun(5)), o: [B(6, true), [B(6, false), 'Sisinya sudah bertambah satu, tetapi warnanya belum berubah.'], [B(5, true), 'Warnanya sudah benar, tetapi sisinya belum bertambah.'], [B(4, true), 'Ini menyalin gambar 2. Yang ditiru adalah perubahannya.']],
        biasa: 'Sisi bertambah satu (3 menjadi 4) dan warnanya menjadi biru. Segilima putih menjadi segienam biru.', cepat: 'Ucapkan: "tambah satu sisi, jadi biru".' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.panah(0), G.panah(135), G.panah(90)), o: [P(225), [P(135), 'Ini menyalin gambar 2. Panah ketiga dimulai dari kanan.'], [P(315), 'Besar putarannya benar, tetapi arahnya berlawanan jarum jam.'], [P(180), 'Putarannya baru 90°, padahal seharusnya 135°.']],
        biasa: 'Gambar 1 diputar 135° searah jarum jam. 90° + 135° = 225°, yaitu ke kiri bawah.', cepat: 'Putar 90° dulu (ke bawah), lalu setengahnya lagi.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.f(0), G.f(0, true), G.f(90)), o: [F(270, true), [F(270, false), 'Ini diputar 180°, bukan dicermin.'], [F(90, true), 'Ini dicermin atas-bawah, bukan kiri-kanan.'], [F(90, false), 'Gambarnya belum berubah.']],
        biasa: 'Gambar 1 dicermin kiri-kanan. Pada gambar 3, bagian yang ada di kanan pindah ke kiri, sedangkan tinggi setiap bagian tetap.', cepat: 'Bayangkan cermin tegak di sampingnya: kiri menjadi kanan, atas tetap atas.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.bangun(0, false, 3), G.bangun(3, false, 0), G.bangun(6, false, 4)), o: [B(4, false, 6), [B(6, false, 4), 'Gambarnya belum berubah.'], [B(4, false, 0), 'Lingkaran itu milik gambar 2. Yang masuk ke dalam seharusnya segienam.'], [B(4, false, 4), 'Bagian luarnya benar, tetapi bagian dalamnya belum ditukar.']],
        biasa: 'Luar dan dalam bertukar: persegi ke luar, segienam ke dalam.', cepat: 'Coret dulu pilihan yang bagian luarnya bukan persegi.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.jarum(0, 3, false), G.jarum(90, 2, true), G.jarum(225, 5, false)), o: [J(315, 4, true), [J(315, 4, false), 'Arah dan titiknya benar, tetapi warnanya belum berubah.'], [J(315, 2, true), 'Jumlah titiknya menyalin gambar 2. Titik berkurang satu dari lima.'], [J(135, 4, true), 'Titik dan warnanya benar, tetapi jarumnya berputar ke arah sebaliknya.']],
        biasa: 'Tiga perubahan: jarum berputar 90° searah jarum jam, titik berkurang satu, dan warnanya menjadi kuning.', cepat: 'Warna dan titik dulu, baru arah jarum.' },
      { t: 'Benih : pohon = ... : ...', o: ['telur : ayam', ['ayam : telur', 'Urutannya terbalik. Yang tumbuh harus di depan.'], ['daun : pohon', 'Daun adalah bagian pohon, bukan awal pertumbuhannya.'], ['pupuk : tanaman', 'Pupuk membantu tanaman, tetapi tidak berubah menjadi tanaman.']],
        biasa: 'Benih tumbuh menjadi pohon. Telur tumbuh menjadi ayam.', cepat: '"A tumbuh menjadi B."' },
      { t: '15² + 25² = ...', o: ['850', ['1.600', 'Ini (15 + 25)² = 40². Kuadratnya tidak boleh digabung.'], ['800', 'Periksa: 15² = 225, bukan 175.'], ['875', 'Periksa: 15² = 225, bukan 250.']],
        biasa: '225 + 625 = 850.', cepat: '1 × 2 tempel 25 = 225. 2 × 3 tempel 25 = 625.' },
    ],
    nyata: { stimulus: 'Di tempat cukur, kamu duduk menghadap cermin. Di dinding belakangmu ada jam berjarum tanpa angka. Lewat cermin, jam itu tampak menunjukkan pukul 04.20.',
      t: 'Pukul berapa sebenarnya?',
      o: ['07.40', ['08.40', 'Jarum pendeknya tampak di antara 4 dan 5. Kebalikannya di antara 7 dan 8.'], ['04.40', 'Jarum panjang sudah dicermin, tetapi jarum pendeknya belum.'], ['07.20', 'Jarum pendek sudah dicermin, tetapi jarum panjangnya belum.']],
      biasa: 'Cermin menukar kiri dan kanan. Jarum panjang di angka 4 berasal dari angka 8 (menit 40). Jarum pendek di antara 4 dan 5 berasal dari antara 7 dan 8.', cepat: 'Waktu asli + waktu di cermin = 12 jam. 11.60 − 4.20 = 7.40.' },
    ingat: ['Tiru perubahannya, bukan gambarnya.', 'Sebutkan perubahannya sebelum melihat pilihan.', 'Jam di cermin: 12 jam dikurangi yang terlihat.'],
  });
})();
