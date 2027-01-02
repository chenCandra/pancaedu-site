Belajar.isi(19, {
  versi: 1,
  judul: 'Deret berselang dan bertingkat',
  materi: [
    { judul: 'Dua deret dalam satu baris', isi: [
      '<div class="umpama"><b>Umpama:</b> dua antrean yang masuk pintu bergantian: satu dari kiri, satu dari kanan, satu dari kiri lagi. Dari depan pintu terlihat acak, padahal masing-masing antrean rapi.</div>',
      '<svg class="gb" viewBox="0 0 320 124" role="img" aria-label="Deret 2, 30, 4, 27, 6, 24. Suku ganjil bertambah 2, suku genap berkurang 3"><g font-family="sans-serif" text-anchor="middle" fill="#26243b"><g stroke="#26243b" stroke-width="1.5"><rect x="6" y="44" width="44" height="34" rx="6" fill="#d9e9ff"/><rect x="59" y="44" width="44" height="34" rx="6" fill="#fff3cf"/><rect x="112" y="44" width="44" height="34" rx="6" fill="#d9e9ff"/><rect x="165" y="44" width="44" height="34" rx="6" fill="#fff3cf"/><rect x="218" y="44" width="44" height="34" rx="6" fill="#d9e9ff"/><rect x="271" y="44" width="44" height="34" rx="6" fill="#fff3cf"/></g><g font-size="17" font-weight="bold"><text x="28" y="67">2</text><text x="81" y="67">30</text><text x="134" y="67">4</text><text x="187" y="67">27</text><text x="240" y="67">6</text><text x="293" y="67">24</text></g><g fill="none" stroke-width="1.8"><path d="M30 42Q81 4 132 42M136 42Q187 4 238 42" stroke="#1d6fe0"/><path d="M83 80Q134 118 185 80M189 80Q240 118 291 80" stroke="#a33b00"/></g><g font-size="13" font-weight="bold"><text x="81" y="16" fill="#1d6fe0">+2</text><text x="187" y="16" fill="#1d6fe0">+2</text><text x="134" y="116" fill="#a33b00">−3</text><text x="240" y="116" fill="#a33b00">−3</text></g></g></svg>',
      '<p>Tandanya: angkanya <b>naik-turun</b>, atau deretnya <b>panjang</b> (enam angka atau lebih). Coba lompat satu.</p>',
    ] },
    { judul: 'Dua langkah yang bergantian', isi: [
      '<p>3, 6, 7, 14, 15, 30, ... Selisihnya 3, 1, 7, 1, 15. Aneh, tetapi ada <b>+ 1</b> yang berulang.</p>',
      '<p>Aturannya bergantian: <b>× 2, + 1, × 2, + 1</b>. Setelah 30 giliran + 1, jadi 31.</p>',
    ] },
    { judul: 'Selisih dari selisih', isi: [
      '<p>Kalau selisihnya belum teratur, hitung <b>selisih dari selisih itu</b>.</p>',
      '<p>1, 3, 8, 16, 27, ...<br>Selisih: 2, 5, 8, 11<br>Selisih tingkat dua: 3, 3, 3</p>',
      '<p>Selisih berikutnya 11 + 3 = 14, jadi 27 + 14 = <b>41</b>.</p>',
      '<div class="umpama"><b>Umpama:</b> kecepatan mobil berubah, tetapi percepatannya tetap. Yang teratur ada satu tingkat di bawahnya.</div>',
    ] },
  ],
  contoh: {
    soal: '6, 3, 9, 6, 12, 12, 15, ...\nBerapa angka berikutnya?',
    langkah: ['Angkanya naik-turun dan deretnya panjang. Coba lompat satu.', 'Suku ke-1, 3, 5, 7: 6, 9, 12, 15. Aturannya + 3.', 'Suku ke-2, 4, 6: 3, 6, 12. Aturannya × 2.', 'Yang ditanya suku ke-8, jadi ikut deret kedua: 12 × 2 = <b>24</b>. Jebakannya 18, dari deret pertama.'],
  },
  trik: {
    judul: 'Kenali dari bentuknya',
    cepat: '<ul><li><b>Naik-turun</b> atau panjang → lompat satu.</li><li><b>Ada tambahan kecil yang berulang</b> → dua langkah bergantian.</li><li><b>Naik terus, tetapi selisihnya tidak tetap</b> → selisih dari selisih.</li></ul><p>Untuk deret berselang, hitung dulu: yang ditanya <b>urutan ke berapa</b>? Ganjil ikut deret pertama, genap ikut deret kedua.</p>',
    kenapa: 'Setiap jenis pola meninggalkan jejak yang berbeda. Mengenali jejaknya menghemat waktu dibanding mencoba semua cara.',
    batas: 'Dua atau tiga angka saja belum cukup untuk memastikan pola. Setelah menemukan aturan, uji pada <b>semua</b> angka yang ada.',
  },
  latihan: [
    { t: '3, 10, 5, 13, 7, 16, ...\nAngka berikutnya adalah ...', o: ['9', ['19', 'Ini lanjutan deret kedua. Giliran berikutnya milik deret pertama.'], ['11', 'Ini melompat dua langkah. Deret pertama bertambah 2.'], ['18', 'Periksa dengan lompat satu, bukan dengan angka sebelahnya.']],
      biasa: 'Suku ganjil: 3, 5, 7, lalu 9. Suku genap: 10, 13, 16.', cepat: 'Yang ditanya suku ke-7, ganjil, jadi ikut 3, 5, 7.' },
    { t: '1, 2, 6, 15, 31, ...\nAngka berikutnya adalah ...', o: ['56', ['47', 'Ini memakai + 16 lagi. Selisihnya 1, 4, 9, 16.'], ['62', 'Ini 31 × 2. Aturannya bukan kali dua.'], ['51', 'Selisih berikutnya 25, bukan 20.']],
      biasa: 'Selisihnya 1, 4, 9, 16, yaitu bilangan kuadrat. Berikutnya 25. 31 + 25 = 56.', cepat: 'Selisih dari selisih: 3, 5, 7, lalu 9. 16 + 9 = 25.' },
    { t: '2, 4, 5, 10, 11, 22, 23, ...\nAngka berikutnya adalah ...', o: ['46', ['24', 'Ini memakai + 1. Sekarang giliran × 2.'], ['34', 'Ini memakai + 11. Periksa aturannya dari awal.'], ['47', 'Ini × 2 + 1 sekaligus. Setiap langkah hanya satu aturan.']],
      biasa: 'Aturannya bergantian × 2 dan + 1. Setelah + 1 (22 ke 23), giliran × 2: 46.', cepat: 'Pasangkan: (2, 4), (5, 10), (11, 22), (23, 46).' },
    { t: '4, 5, 7, 11, 19, 35, ...\nAngka berikutnya adalah ...', o: ['67', ['51', 'Ini memakai + 16 lagi. Selisihnya berlipat dua.'], ['70', 'Ini 35 × 2. Periksa: 4 × 2 bukan 5.'], ['59', 'Selisih berikutnya 32, bukan 24.']],
      biasa: 'Selisihnya 1, 2, 4, 8, 16, lalu 32. 35 + 32 = 67.', cepat: 'Jalan lain: × 2 − 3. 35 × 2 − 3 = 67.' },
    { t: '5, 40, 8, 20, 11, 10, 14, ...\nAngka berikutnya adalah ...', o: ['5', ['17', 'Ini lanjutan deret pertama. Giliran berikutnya milik deret kedua.'], ['0', 'Deret kedua dibagi 2, bukan dikurangi 10.'], ['7', 'Ini 14 : 2. Yang dibagi dua adalah angka di deret kedua.']],
      biasa: 'Suku genap: 40, 20, 10, lalu 5.', cepat: 'Yang ditanya suku ke-8, genap, jadi ikut 40, 20, 10.' },
    { stimulus: 'Banyak orang mengira gurun selalu panas. Pada siang hari memang begitu. Namun, pada malam hari suhunya bisa turun tajam karena udara kering tidak mampu menahan panas.',
      t: 'Gagasan utama paragraf itu adalah ...', o: ['Suhu gurun dapat sangat berubah antara siang dan malam', ['Gurun adalah tempat paling panas di permukaan Bumi', 'Ini dekat dengan anggapan yang justru dibantah.'], ['Udara gurun yang kering tidak mampu menahan panas', 'Ini alasannya, bukan gagasan utamanya. Terlalu sempit.'], ['Manusia tidak dapat hidup di gurun karena suhunya', 'Kehidupan manusia tidak dibahas.']],
      biasa: 'Penulis membantah anggapan "selalu panas" dengan menunjukkan suhu malam.', cepat: 'Pikiran penulis sering ada setelah "namun".' },
    { t: 'Gambar berikutnya adalah ...', gambar: window.GAMBAR.deret([window.GAMBAR.jarum(180, 2, true), window.GAMBAR.jarum(90, 3, false), window.GAMBAR.jarum(0, 4, true)]), o: [[270, 5, false], [270, 5, true], [90, 5, false], [270, 4, false]].map(function (a, i) {
      var s = window.GAMBAR.ubin(window.GAMBAR.jarum(a[0], a[1], a[2]));
      return i ? [s, ['', 'Arah dan titiknya benar, tetapi warnanya harus putih.', 'Warna dan titiknya benar, tetapi jarumnya berputar ke arah sebaliknya.', 'Arah dan warnanya benar, tetapi titiknya harus lima.'][i]] : s;
    }),
      biasa: 'Jarum berputar 90° berlawanan arah jarum jam: bawah, kanan, atas, lalu kiri. Titik bertambah menjadi 5. Warna bergantian menjadi putih.', cepat: 'Tiga ciri, satu per satu, sambil mencoret.' },
  ],
  nyata: { stimulus: 'Papan jadwal di halte:\n• Bus A: 06.00, 06.20, 06.40, dan seterusnya setiap 20 menit\n• Bus B: 06.10, 06.40, 07.10, dan seterusnya setiap 30 menit\n\nRina tiba di halte pukul 07.02.',
    t: 'Bus mana yang datang lebih dulu, dan berapa lama Rina menunggu?',
    o: ['Bus B, 8 menit', ['Bus A, 18 menit', 'Bus A berikutnya memang pukul 07.20, tetapi bus B datang lebih dulu.'], ['Bus A, 2 menit', 'Bus A pukul 07.00 sudah lewat 2 menit sebelumnya.'], ['Bus B, 38 menit', 'Bus B pukul 07.10 belum lewat. Tidak perlu menunggu yang 07.40.']],
    biasa: 'Bus A: 07.00 (lewat), lalu 07.20. Bus B: 07.10. Yang paling dekat 07.10, jadi 8 menit.', cepat: 'Dua deret dalam satu papan. Cari suku berikutnya dari masing-masing, lalu bandingkan.' },
  ingat: ['Naik-turun atau panjang → lompat satu.', 'Selisih belum teratur → cari selisih dari selisih.', 'Deret berselang: periksa dulu yang ditanya suku ganjil atau genap.'],
});
