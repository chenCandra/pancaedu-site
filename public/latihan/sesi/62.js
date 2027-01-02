(function () {
  var TAMBAK = 'Sepuluh tahun lalu, warga Teluk Jernih menebang bakau untuk membuka tambak udang. Pada dua tahun pertama hasilnya melimpah, dan pendapatan warga naik dua kali lipat.\n\nMemasuki tahun keempat, panen mulai sering gagal. Air tambak cepat kotor. Ombak mengikis tanggul karena tidak ada lagi akar yang menahannya. Biaya memperbaiki tanggul memakan hampir separuh pendapatan.\n\nSebagian warga lalu menanam kembali bakau di sela tambak. Tambaknya menjadi lebih sempit, dan panennya tidak sebanyak dulu. Namun, panen itu jarang gagal, dan warga mendapat tambahan dari kepiting yang hidup di antara akar.\n\n"Dulu kami menghitung hasil setahun," kata Pak Rusdi. "Sekarang kami menghitung hasil sepuluh tahun."';
  var BUS = 'Sebuah kota menggratiskan bus sekolah. Enam bulan kemudian, penumpangnya naik 40%, dari semula 500 siswa per hari. Wali kota menyebut program itu berhasil mengurangi kendaraan di jalan.\n\nSebuah survei kemudian menanyai para penumpang baru. Sebanyak 70% dari mereka dulu berjalan kaki atau bersepeda. Hanya 30% yang dulu diantar dengan motor atau mobil.';
  Belajar.isi(62, {
    versi: 1,
    judul: 'Bacaan panjang: menyimpulkan',
    materi: [
      { judul: 'Lihat petanya dulu', isi: [
        '<div class="umpama"><b>Umpama:</b> masuk ke mal yang besar. Kalau tahu mau ke toko apa, kamu melihat peta lalu langsung ke sana. Kalau tidak, kamu berkeliling sampai lelah. <b>Pertanyaan</b> adalah toko tujuanmu.</div>',
        '<p>Untuk bacaan panjang:</p><ol><li>Baca <b>pertanyaannya</b> dulu.</li><li>Baca teksnya sekali, tanpa berhenti di detail.</li><li>Kembali hanya ke <b>bagian yang ditanyakan</b>.</li></ol>',
      ] },
      { judul: 'Tiga kata untuk setiap paragraf', isi: [
        '<p>Setelah satu paragraf, ucapkan isinya dalam tiga kata. Contoh:</p>',
        '<table class="tb"><tr><th>Paragraf</th><th>Tiga kata</th></tr><tr><td>1</td><td>untung besar sebentar</td></tr><tr><td>2</td><td>lalu rugi besar</td></tr><tr><td>3</td><td>cara baru, stabil</td></tr></table>',
        '<p>Sekarang kamu punya peta. Waktu ditanya "mengapa panennya gagal", kamu langsung ke paragraf 2.</p>',
      ] },
      { judul: 'Simpulan harus menempel di teks', isi: [
        '<p>Simpulan yang baik hanya <b>satu langkah</b> dari teks. Waspadai tiga lompatan ini:</p>',
        '<ul><li><b>Sebagian menjadi semua.</b> "Sebagian warga" bukan "semua warga".</li><li><b>Bersamaan menjadi sebab.</b> Dua hal terjadi bersama belum tentu yang satu menyebabkan yang lain.</li><li><b>Kata yang terlalu kuat:</b> pasti, selalu, satu-satunya, terbukti.</li></ul>',
      ] },
    ],
    contoh: {
      soal: '"Pengunjung taman kota naik setelah lampu baru dipasang. Pada bulan yang sama, di taman itu juga dibuka pasar kuliner."\n\nBolehkah disimpulkan bahwa lampu baru menyebabkan pengunjung naik?',
      langkah: ['Apa yang dikatakan teks? Ada <b>dua</b> perubahan: lampu dan pasar kuliner.', 'Keduanya terjadi pada bulan yang sama. Jadi belum jelas mana yang berpengaruh.', 'Simpulan "karena lampu" melompat: <b>bersamaan menjadi sebab</b>.', 'Simpulan yang aman: <b>pengunjung naik pada bulan itu, dan lampu hanya salah satu kemungkinan penyebabnya</b>.'],
    },
    trik: {
      judul: 'Tunjuk kalimatnya, periksa kekuatannya',
      cepat: '<ol><li>Untuk setiap pilihan, <b>tunjuk kalimat</b> yang mendukungnya. Tidak ada? Coret.</li><li>Bandingkan <b>kekuatan katanya</b>. Teksnya "sebagian", pilihannya "semua"? Coret.</li><li>Tersisa dua? Pilih yang <b>lebih hati-hati</b>.</li></ol>',
      kenapa: 'Pembuat soal mengambil kata dari teks supaya pilihan yang salah terasa akrab. Yang diubah biasanya kekuatannya atau hubungan sebabnya.',
      batas: 'Pilihan yang hati-hati tetap harus menjawab pertanyaannya. Kalimat yang benar tetapi tidak nyambung juga salah.',
    },
    latihan: [
      { stimulus: TAMBAK, t: 'Maksud ucapan Pak Rusdi adalah ...', o: ['hasil yang stabil lebih berharga daripada hasil besar yang sebentar', ['tambak sebaiknya baru dipanen setelah menunggu selama sepuluh tahun', 'Yang dihitung sepuluh tahun adalah jumlah hasilnya, bukan jarak panennya.'], ['hasil tambak pada masa lalu lebih mudah dihitung daripada sekarang', 'Ini arti harfiah. Ia membandingkan cara berpikir, bukan cara berhitung.'], ['pendapatan warga sekarang sudah sepuluh kali lipat daripada dulu', 'Teks justru mengatakan panennya tidak sebanyak dulu.']],
        biasa: 'Dulu mereka mengejar untung cepat. Sekarang mereka memikirkan hasil jangka panjang yang jarang gagal.', cepat: 'Hubungkan dengan paragraf 3: lebih sedikit, tetapi jarang gagal.' },
      { stimulus: TAMBAK, t: 'Simpulan yang didukung teks adalah ...', o: ['Hilangnya bakau ikut membuat tambak merugi', ['Semua warga akhirnya menanam bakau kembali', 'Teks menyebut "sebagian warga".'], ['Tambak tanpa bakau pasti gagal sejak awal', 'Dua tahun pertama hasilnya melimpah.'], ['Kepiting lebih menguntungkan daripada udang', 'Kepiting disebut sebagai tambahan. Keuntungannya tidak dibandingkan.']],
        biasa: 'Tanpa akar bakau, ombak mengikis tanggul, dan perbaikannya memakan hampir separuh pendapatan.', cepat: 'Tunjuk kalimatnya: "karena tidak ada lagi akar yang menahannya".' },
      { stimulus: TAMBAK, t: 'Temuan yang paling melemahkan anggapan bahwa cara baru lebih menguntungkan dalam jangka panjang adalah ...', o: ['jumlah pendapatan sepuluh tahunnya ternyata lebih kecil', ['tambak dengan bakau lebih sempit daripada tambak lama', 'Ini sudah diakui di teks, dan belum menunjukkan hasil akhirnya.'], ['harga kepiting di pasar setempat terus naik', 'Ini justru menguatkan cara baru.'], ['bibit bakau memerlukan waktu untuk tumbuh besar', 'Ini hanya menunda manfaatnya, belum membantahnya.']],
        biasa: 'Yang dibahas adalah keuntungan jangka panjang. Jadi yang paling melemahkan adalah bukti tentang hasil jangka panjang itu sendiri.', cepat: 'Cari yang langsung mengenai kata kunci: jangka panjang.' },
      { stimulus: BUS, t: 'Simpulan yang paling sesuai dengan hasil survei adalah ...', o: ['sebagian besar penumpang baru dulu tidak memakai kendaraan bermotor', ['program itu gagal karena hampir tidak menarik penumpang yang benar-benar baru', 'Penumpangnya naik 40%.'], ['bus gratis membuat para siswa menjadi malas berjalan kaki', '"Malas" adalah penilaian. Survei tidak menanyakan alasan mereka.'], ['kemacetan di kota itu bertambah sejak bus digratiskan', 'Kemacetan tidak diukur dalam survei.']],
        biasa: '70% dulu berjalan kaki atau bersepeda. Jadi kendaraan yang berkurang tidak sebanyak kenaikan penumpangnya.', cepat: 'Pilih yang hanya mengulang isi survei dengan kata lain.' },
      { stimulus: BUS, t: 'Banyak penumpang baru yang dulu diantar dengan motor atau mobil adalah ... siswa', o: ['60', ['200', 'Ini semua penumpang baru.'], ['140', 'Ini yang dulu berjalan kaki atau bersepeda.'], ['210', 'Ini 30% dari 700. Padahal 30% itu dari penumpang baru saja.']],
        biasa: 'Penumpang baru 40% × 500 = 200. Yang dulu diantar 30% × 200 = 60.', cepat: 'Persen dari siapa? Dari penumpang baru, yaitu 200.' },
      { t: 'Bilangan x dibagi 5 bersisa 2.\nP = sisa x² dibagi 5\nQ = 4\nHubungan yang benar adalah ...', o: ['P = Q', ['P > Q', 'Sisa pembagian oleh 5 paling besar 4.'], ['P < Q', 'Coba x = 7: 49 dibagi 5 bersisa 4.'], ['tidak dapat ditentukan', 'Coba x = 2, 7, 12. Sisanya selalu 4.']],
        biasa: 'Ambil sisanya saja: 2 × 2 = 4. Jadi P selalu 4.', cepat: 'Coba x = 2 dan x = 7. Keduanya memberi 4.' },
      { t: '2, 5, 10, 17, 26, ...\nBilangan ke-20 pada deret itu adalah ...', o: ['401', ['400', 'Ini 20². Setiap bilangan lebih satu dari kuadratnya.'], ['399', 'Tambahannya + 1, bukan − 1.'], ['362', 'Ini bilangan ke-19.']],
        biasa: 'Deretnya 1, 4, 9, 16, 25, masing-masing ditambah 1. Yang ke-20 adalah 400 + 1 = 401.', cepat: 'Tetangga kuadrat, lebih satu.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Sebuah sekolah membandingkan dua kelas. Kelas yang mencatat dengan tangan mendapat rata-rata 82. Kelas yang mencatat dengan laptop mendapat rata-rata 76. Soal ujiannya sama. Kelas pertama diajar Bu Sari, sedangkan kelas kedua diajar Pak Doni.',
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Data itu membuktikan bahwa mencatat dengan tangan menyebabkan nilai lebih tinggi.', false, 'Bersamaan belum tentu menjadi sebab. Gurunya juga berbeda.'],
        ['Semua siswa di kelas pertama mendapat nilai di atas 76.', false, 'Yang diketahui hanya rata-ratanya. Sebagian siswa bisa jauh di bawahnya.'],
        ['Perbedaan guru dapat menjadi penjelasan lain atas perbedaan nilainya.', true, 'Ada dua hal yang berbeda sekaligus: cara mencatat dan gurunya.']],
      biasa: 'Untuk menguji pengaruh cara mencatat, hal lain harus dibuat sama: guru, soal, dan kemampuan awal siswanya.' },
    ingat: ['Baca pertanyaannya dulu.', 'Tunjuk kalimatnya, lalu periksa kekuatan katanya.', 'Bersamaan belum tentu menjadi sebab.'],
  });
})();
