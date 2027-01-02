(function () {
  Belajar.isi(61, {
    versi: 1,
    judul: 'Deret yang menyamar',
    materi: [
      { judul: 'Angka yang memakai kostum', isi: [
        '<div class="umpama"><b>Umpama:</b> teman sekelasmu datang ke pesta memakai kostum. Orangnya tetap sama, hanya bajunya yang membuatmu bingung. Deret juga begitu: pola sederhana bisa memakai baju pecahan, persen, atau huruf.</div>',
        '<p>0,5 &nbsp; 3/4 &nbsp; 1 &nbsp; 125%</p>',
        '<p>Lepas kostumnya. Semua diubah ke perempatan: <b>2/4, 3/4, 4/4, 5/4</b>. Ternyata hanya + 1/4.</p>',
      ] },
      { judul: 'Pecahan yang sudah disederhanakan', isi: [
        '<p>1/3, 1/2, 3/5, 2/3, ... tampak acak. Kembalikan ke bentuk sebelum disederhanakan:</p>',
        '<p class="rumus">1/3, 2/4, 3/5, 4/6</p>',
        '<p>Atasnya 1, 2, 3, 4 dan bawahnya 3, 4, 5, 6. Baca <b>atas dan bawah sebagai dua deret</b>.</p>',
      ] },
      { judul: 'Tetangga bilangan terkenal', isi: [
        '<table class="tb"><tr><th>Keluarga</th><th>Anggotanya</th></tr><tr><td>Kuadrat</td><td>1, 4, 9, 16, 25, 36</td></tr><tr><td>Kubik</td><td>1, 8, 27, 64, 125</td></tr><tr><td>Prima</td><td>2, 3, 5, 7, 11, 13</td></tr><tr><td>Huruf</td><td>E 5, J 10, O 15, T 20</td></tr></table>',
        '<p>Deret 3, 8, 15, 24 adalah kuadrat yang masing-masing <b>kurang 1</b>. Hafalkan <b>E-J-O-T</b> (5, 10, 15, 20) supaya cepat menghitung nomor huruf.</p>',
      ] },
    ],
    contoh: {
      soal: '0, 7, 26, 63, ...\nBerapa angka berikutnya?',
      langkah: ['Selisihnya 7, 19, 37. Tidak tetap, dan melonjak.', 'Bandingkan dengan bilangan terkenal. 63 dekat dengan <b>64</b>, 26 dekat dengan <b>27</b>, 7 dekat dengan <b>8</b>.', 'Itu keluarga kubik, masing-masing <b>kurang 1</b>: 1, 8, 27, 64.', 'Berikutnya 5 × 5 × 5 = 125. 125 − 1 = <b>124</b>.'],
    },
    trik: {
      judul: 'Lepas kostumnya dulu',
      cepat: '<ol><li><b>Bentuknya campur?</b> Ubah semua ke bentuk yang sama.</li><li><b>Pecahan?</b> Samakan polanya, lalu baca atas dan bawah terpisah.</li><li><b>Huruf?</b> Ganti dengan nomornya.</li><li><b>Melonjak?</b> Cari bilangan terkenal yang dekat.</li></ol>',
      kenapa: 'Pembuat soal jarang menciptakan pola baru. Biasanya pola lama yang disamarkan. Setelah kostumnya lepas, tiga pertanyaan di Sesi 10 berlaku lagi.',
      batas: 'Jangan langsung mencari kostum. Kalau selisihnya sudah teratur, selesaikan dengan cara biasa. Kostum dicari bila selisihnya tidak memberi petunjuk.',
    },
    latihan: [
      { t: '1/2, 1/2, 3/8, 1/4, ...\nBilangan berikutnya adalah ...', o: ['5/32', ['1/8', 'Selisihnya memang 1/8 dua kali terakhir, tetapi dari suku pertama ke kedua selisihnya 0.'], ['5/16', 'Atasnya sudah benar. Bawahnya berlipat dua: 2, 4, 8, 16, lalu 32.'], ['3/16', 'Bawahnya harus 32, dan atasnya 5.']],
        biasa: 'Bentuk aslinya 1/2, 2/4, 3/8, 4/16. Atasnya bertambah satu dan bawahnya berlipat dua. Berikutnya 5/32.', cepat: '3/8 memberi petunjuk: bawahnya 2, 4, 8, 16, 32.' },
      { t: '4, 9, 25, 49, 121, ...\nBilangan berikutnya adalah ...', o: ['169', ['144', '12² memang sesudah 11², tetapi 12 bukan bilangan prima.'], ['196', '14 bukan bilangan prima.'], ['225', '15 bukan bilangan prima.']],
        biasa: 'Semuanya kuadrat: 2², 3², 5², 7², 11². Yang dikuadratkan adalah bilangan prima. Berikutnya 13² = 169.', cepat: 'Kuadrat yang hilang: 16, 36, 64, 81, 100. Jadi hanya prima yang dipakai.' },
      { t: '1, 2, 2, 4, 8, 32, ...\nBilangan berikutnya adalah ...', o: ['256', ['64', 'Kali dua hanya cocok di beberapa langkah.'], ['128', 'Ini 32 × 4. Yang dikalikan adalah dua bilangan terakhir.'], ['40', 'Ini 8 + 32. Periksa: 2 + 4 bukan 8.']],
        biasa: 'Setiap bilangan adalah hasil kali dua bilangan sebelumnya: 2 × 4 = 8, 4 × 8 = 32, 8 × 32 = 256.', cepat: 'Melonjak makin cepat → coba kalikan dua sebelumnya.' },
      { t: 'F, G, I, L, P, ...\nHuruf berikutnya adalah ...', o: ['U', ['T', 'Ini bertambah 4 lagi. Selisihnya 1, 2, 3, 4, lalu 5.'], ['V', 'Ini bertambah 6.'], ['S', 'Ini bertambah 3. Selisihnya makin besar.']],
        biasa: 'Nomornya 6, 7, 9, 12, 16. Selisihnya 1, 2, 3, 4, lalu 5. 16 + 5 = 21, yaitu U.', cepat: 'E-J-O-T: P = 16, T = 20, jadi 21 = U.' },
      { t: '0,2 ; 1/4 ; 30% ; 0,35 ; ...\nBilangan berikutnya yang senilai dengan polanya adalah ...', o: ['2/5', ['3/8', 'Ini 0,375. Deretnya bertambah 0,05.'], ['45%', 'Ini melompat dua langkah.'], ['1/3', 'Ini sekitar 0,333, lebih kecil dari 0,35.']],
        biasa: 'Dalam persen: 20, 25, 30, 35, lalu 40. 40% = 2/5.', cepat: 'Pakaikan kostum yang sama: semuanya persen.' },
      { t: 'Rata-rata nilai 20 siswa putri adalah 80. Rata-rata nilai siswa putra adalah 70. Rata-rata gabungannya 74. Banyak siswa putra adalah ...', o: ['30', ['20', 'Kalau sama banyak, rata-ratanya 75.'], ['45', 'Periksa jaraknya: 6 dan 4, jadi perbandingannya 3 : 2.'], ['50', 'Ini jumlah semua siswa.']],
        biasa: 'Jarak 74 ke 80 adalah 6, dan ke 70 adalah 4. Banyak putra banding putri = 6 : 4. Putri 20, jadi putra 30.', cepat: 'Jaraknya silang: 6 : 4 = 30 : 20.' },
      { t: 'Bagian bergaris bawah yang harus diperbaiki adalah ...\n\nThe {children} {was} playing in the garden {when} it {started} to rain.', o: ['was', ['children', 'Children adalah bentuk jamak dari child. Sudah tepat.'], ['when', 'Menyambung dua kejadian. Sudah tepat.'], ['started', 'Kejadian lampau. Sudah tepat.']],
        biasa: 'Children jamak, jadi were playing.', cepat: 'Pos pelaku: children = anak-anak → were.' },
    ],
    nyata: { stimulus: 'Saat berkemah, regu pramuka memakai sandi geser. Setiap huruf diganti dengan huruf lain yang jaraknya selalu sama. Kata SIAP ditulis VLDS.',
      t: 'Regu lain mengirim pesan PDMX. Arti pesan itu adalah ...',
      o: ['MAJU', ['LAJU', 'Huruf pertamanya P. Mundur tiga: O, N, M.'], ['MADU', 'Huruf ketiganya M. Mundur tiga: L, K, J.'], ['PALU', 'Huruf P juga ikut digeser.']],
      biasa: 'Dari S ke V maju 3 huruf. Untuk membacanya, mundur 3: P → M, D → A, M → J, X → U.', cepat: 'Cukup periksa huruf pertama dan ketiga. Hanya satu pilihan yang cocok.' },
    ingat: ['Bentuknya campur → samakan dulu.', 'Pecahan: baca atas dan bawah terpisah.', 'E-J-O-T = 5, 10, 15, 20.'],
  });
})();
