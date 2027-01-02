Belajar.isi(39, {
  versi: 1,
  judul: 'Rata-rata, median, data gabungan',
  materi: [
    { judul: 'Rata-rata: airnya diratakan', isi: [
      '<div class="umpama"><b>Umpama:</b> lima gelas berisi air tidak sama banyak. Tuang semuanya ke teko, lalu bagi lagi sama rata. Tinggi air di setiap gelas sekarang adalah <b>rata-rata</b>.</div>',
      '<p class="rumus">rata-rata = jumlah : banyak data</p>',
      '<p>Yang paling sering dipakai justru kebalikannya: <b>jumlah = rata-rata × banyak data</b>.</p>',
    ] },
    { judul: 'Median dan modus', isi: [
      '<ul><li><b>Median:</b> yang berdiri di tengah setelah data <b>diurutkan</b>. Bila datanya genap, ambil tengah dari dua yang di tengah.</li><li><b>Modus:</b> yang paling sering muncul.</li></ul>',
      '<p>Satu angka yang sangat besar menarik rata-rata, tetapi median hampir tidak terpengaruh. Kalau seorang miliarder masuk ke warung, rata-rata kekayaan di warung itu melonjak, padahal yang lain tidak bertambah kaya.</p>',
    ] },
    { judul: 'Data gabungan: tarik tambang', isi: [
      '<p>20 siswa rata-ratanya 70. 30 siswa lain rata-ratanya 80. Gabungannya <b>bukan 75</b>, karena kelompok yang lebih besar menarik lebih kuat.</p>',
      '<p class="rumus">(20 × 70 + 30 × 80) : 50 = 76</p>',
      '<p>Gabungannya selalu berada di antara kedua rata-rata, dan <b>lebih dekat ke kelompok yang besar</b>.</p>',
    ] },
  ],
  contoh: {
    soal: 'Rata-rata berat 9 siswa 50 kg. Setelah Bagas bergabung, rata-ratanya menjadi 51 kg. Berapa berat Bagas?',
    langkah: ['Jumlah semula: 9 × 50 = <b>450</b>.', 'Jumlah sekarang: 10 × 51 = <b>510</b>.', 'Selisihnya berat Bagas: <b>60 kg</b>.', 'Cara lain: Bagas membawa 50 untuk dirinya, lalu menyumbang 1 kg untuk sepuluh orang. 50 + 10 = 60.'],
  },
  trik: {
    judul: 'Tebak dulu, lalu hitung selisihnya',
    cepat: '<p>Rata-rata 78, 82, 85, 79, 81:</p><ol><li>Tebak angka yang ramah: <b>80</b>.</li><li>Tulis selisihnya: −2, +2, +5, −1, +1. Jumlahnya <b>+5</b>.</li><li>Bagi rata: 5 : 5 = 1. Rata-ratanya 80 + 1 = <b>81</b>.</li></ol>',
    kenapa: 'Setiap data dianggap punya 80. Yang perlu dibagi rata hanya kelebihan dan kekurangannya.',
    batas: 'Selisihnya dibagi <b>banyak data</b>, termasuk data yang selisihnya nol. Cara ini untuk rata-rata, bukan untuk median.',
  },
  latihan: [
    { t: 'Rata-rata 4 nilai ulangan Dita adalah 78. Agar rata-rata 5 ulangan menjadi 80, nilai ulangan kelimanya harus ...', o: ['88', ['82', 'Tambahan 2 itu harus dibagikan ke semua ulangan, bukan ke satu saja.'], ['80', 'Nilai 80 tidak cukup untuk menarik empat nilai lain yang di bawahnya.'], ['90', 'Rata-ratanya menjadi 80,4.']],
      biasa: '5 × 80 = 400 dan 4 × 78 = 312. 400 − 312 = 88.', cepat: '80 untuk dirinya, ditambah utang 2 untuk 4 ulangan: 80 + 8.' },
    { t: 'Median dari 7, 3, 9, 5, 12, 5 adalah ...', o: ['6', ['7', 'Datanya belum diurutkan.'], ['5', 'Ini modusnya.'], ['6,8', 'Ini pembulatan rata-ratanya.']],
      biasa: 'Urutkan: 3, 5, 5, 7, 9, 12. Yang di tengah 5 dan 7, jadi mediannya 6.', cepat: 'Urutkan, lalu coret satu dari tiap ujung bergantian.' },
    { t: 'Rata-rata tinggi siswa putra 170 cm, siswa putri 160 cm, dan gabungannya 164 cm. Perbandingan banyak siswa putra dan putri adalah ...', o: ['2 : 3', ['3 : 2', 'Terbalik. Gabungannya lebih dekat ke 160, jadi siswa putri lebih banyak.'], ['1 : 1', 'Kalau sama banyak, gabungannya 165 cm.'], ['4 : 5', 'Gabungannya menjadi sekitar 164,4 cm.']],
      biasa: 'Coba 2 putra dan 3 putri: (340 + 480) : 5 = 164.', cepat: 'Ambil jarak ke seberang. Putra: 164 − 160 = 4. Putri: 170 − 164 = 6. Jadi 4 : 6 = 2 : 3.' },
    { t: 'Penghasilan lima orang di sebuah toko, dalam juta rupiah: 3, 3, 3, 4, dan 27 (pemilik). Ukuran yang paling menggambarkan penghasilan umumnya adalah ...', o: ['median, yaitu 3 juta', ['rata-rata, yaitu 8 juta', 'Empat dari lima orang penghasilannya jauh di bawah 8 juta.'], ['nilai tertinggi, yaitu 27 juta', 'Itu hanya penghasilan pemiliknya.'], ['nilai tengah 3 dan 27, yaitu 15 juta', 'Tidak seorang pun berpenghasilan sekitar itu.']],
      biasa: 'Jumlahnya 40, jadi rata-ratanya 8. Angka 27 menarik rata-rata ke atas. Median tidak ikut tertarik.', cepat: 'Ada satu angka yang jauh sendiri → lihat median.' },
    { t: 'Rata-rata 10 bilangan adalah 24. Ternyata satu bilangan tertulis 42, padahal seharusnya 24. Rata-rata yang benar adalah ...', o: ['22,2', ['24', 'Jumlahnya berkurang 18, jadi rata-ratanya ikut berubah.'], ['25,8', 'Bilangannya mengecil, jadi rata-ratanya turun, bukan naik.'], ['6', 'Selisih 18 itu harus dibagi 10 dulu.']],
      biasa: 'Jumlah semula 240. Jumlah yang benar 240 − 18 = 222. 222 : 10 = 22,2.', cepat: 'Kelebihan 18 dibagi 10 = 1,8. 24 − 1,8.' },
    { t: 'Seorang bupati ingin membuat perjanjian pertahanan dengan negara tetangga. Rencana itu ...', o: ['tidak boleh, sebab pertahanan adalah urusan pusat', ['boleh, sebab daerah berhak mengatur dirinya sendiri', 'Otonomi tidak mencakup pertahanan dan politik luar negeri.'], ['boleh, asalkan disetujui oleh DPRD kabupatennya', 'DPRD tidak dapat memberi wewenang yang bukan milik daerah.'], ['tidak boleh, sebab itu adalah wewenang gubernur', 'Gubernur juga tidak berwenang atas pertahanan.']],
      biasa: 'Enam urusan dipegang pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.', cepat: 'Menyangkut negara lain → urusan pusat.' },
    { t: 'Gambar berikutnya adalah ...', gambar: window.GAMBAR.deret([0, 45, 135, 270].map(window.GAMBAR.panah)), o: [90, 45, 0, 180].map(function (d, i) {
      var s = window.GAMBAR.ubin(window.GAMBAR.panah(d));
      return i ? [s, ['', 'Ini putaran 135° lagi. Putarannya bertambah 45° setiap langkah.', 'Ini putaran 90°. Putaran berikutnya 180°.', 'Periksa lagi besar putarannya: 180° dari arah kiri adalah arah kanan.'][i]] : s;
    }),
      biasa: 'Putarannya 45°, 90°, 135°, lalu 180°. Dari kiri, diputar 180° menjadi kanan.', cepat: 'Tulis putarannya sebagai angka. Selisihnya bertambah 45.' },
  ],
  nyata: { tipe: 'bs',
    stimulus: 'Nilai lima kali latihan dua calon anggota pasukan:',
    tabel: [['Nama', '1', '2', '3', '4', '5'], ['Rani', '70', '72', '71', '73', '74'], ['Salsa', '60', '90', '65', '85', '60']],
    t: 'Tentukan benar atau salah setiap pernyataan.',
    p: [['Median nilai Salsa lebih tinggi daripada median nilai Rani.', false, 'Salsa diurutkan: 60, 60, 65, 85, 90, mediannya 65. Median Rani 72.'],
      ['Rata-rata nilai keduanya sama.', true, 'Jumlah nilai masing-masing 360, jadi rata-ratanya 72.'],
      ['Jika nilai pertama Salsa 65, rata-ratanya menjadi 73.', true, 'Tambahan 5 dibagi 5 latihan, jadi rata-ratanya naik 1.']],
    biasa: 'Rata-ratanya sama, tetapi ceritanya berbeda. Nilai Rani ajek, nilai Salsa naik turun. Rata-rata saja belum cukup untuk membandingkan.' },
  ingat: ['Jumlah = rata-rata × banyak data.', 'Urutkan dulu sebelum mencari median.', 'Rata-rata gabungan lebih dekat ke kelompok yang besar.'],
});
