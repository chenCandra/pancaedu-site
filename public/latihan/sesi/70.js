Belajar.isi(70, {
  versi: 1,
  judul: 'Silogisme tiga pernyataan',
  materi: [
    { judul: 'Tidak semua pernyataan terpakai', isi: [
      '<div class="umpama"><b>Umpama:</b> di meja ada tiga kabel. Kamu ingin menyalakan lampu. Cukup cari kabel yang ujungnya <b>saling cocok</b>. Kabel yang tidak cocok dibiarkan saja.</div>',
      '<p>Soal dengan tiga pernyataan sering menyelipkan satu kalimat yang tidak menyambung. Jangan memaksanya masuk.</p>',
    ] },
    { judul: 'Ubah semuanya menjadi panah', isi: [
      '<table class="tb"><tr><th>Kalimat</th><th>Panahnya</th></tr><tr><td>Semua P adalah Q</td><td>P → Q</td></tr><tr><td>Jika P maka Q</td><td>P → Q</td></tr><tr><td><b>Hanya</b> Q yang boleh P</td><td>P → Q</td></tr><tr><td>Tidak ada P yang Q</td><td>P → bukan Q</td></tr></table>',
      '<p>Perhatikan kata <b>hanya</b>. "Hanya anggota yang boleh masuk" berarti: kalau ia masuk, pasti ia anggota. Anggota belum tentu masuk.</p>',
    ] },
    { judul: '"Sebagian" hanya boleh di awal', isi: [
      '<p>Panah itu jalan satu arah untuk <b>semua</b> orang di dalamnya. "Sebagian" bukan panah, melainkan titik berangkat.</p>',
      '<p class="rumus">sebagian X ada di P, lalu P → Q → R<br>jadi sebagian X ada di R</p>',
      '<p>Kalau "sebagian" muncul di tengah rantai, sambungannya putus.</p>',
    ] },
  ],
  contoh: {
    soal: 'Semua anggota PMR bisa memasang bidai.\nSebagian siswa kelas XI bisa memasang bidai.\nSemua yang bisa memasang bidai pernah mengikuti pelatihan.\nApa yang pasti benar?',
    langkah: ['Tulis panahnya: PMR → bidai, dan bidai → pelatihan.', 'Titik berangkatnya: sebagian siswa kelas XI ada di "bidai".', 'Jalan maju dari "bidai": sebagian siswa kelas XI <b>pernah mengikuti pelatihan</b>. Ini pasti.', 'Jangan mundur dari "bidai" ke PMR. "Sebagian siswa kelas XI anggota PMR" <b>belum pasti</b>.'],
  },
  trik: {
    judul: 'Panah, titik berangkat, jalan',
    cepat: '<ol><li>Ubah kalimat "semua, jika, hanya, tidak ada" menjadi panah.</li><li>Cari titik berangkat: nama orang, "sebagian", atau kata "ternyata".</li><li>Jalan maju apa adanya, mundur membawa "tidak".</li><li>Coret pilihan yang <b>melawan arah panah</b>.</li></ol>',
    kenapa: 'Isi cerita sering mengganggu, karena kamu sudah punya pendapat tentang isinya. Panah tidak punya pendapat.',
    batas: 'Kalau tidak ada titik berangkat, jawabannya berupa aturan umum: "semua P adalah R" atau "jika P maka R".',
  },
  latihan: [
    { t: 'Semua anggota regu inti bisa memasang tenda.\nTidak ada yang bisa memasang tenda yang takut gelap.\nSebagian siswa kelas X adalah anggota regu inti.\nKesimpulan yang pasti adalah ...', o: ['Sebagian siswa kelas X tidak takut gelap', ['Sebagian siswa kelas X takut gelap', 'Tidak ada informasi tentang siswa di luar regu inti.'], ['Semua yang tidak takut gelap bisa memasang tenda', 'Ini melawan arah panah.'], ['Semua siswa kelas X bisa memasang tenda', 'Yang diketahui hanya sebagian.']],
      biasa: 'Regu inti → bisa memasang tenda → tidak takut gelap. Sebagian siswa kelas X ada di regu inti, jadi sebagian siswa kelas X tidak takut gelap.', cepat: 'Ada "sebagian" dan "tidak" → kesimpulannya "sebagian ... tidak".' },
    { t: 'Jika jalan banjir, bus memutar.\nJika bus memutar, bus terlambat.\nJika sopirnya baru, bus terlambat.\nHari ini bus tidak terlambat.\nKesimpulan yang pasti adalah ...', o: ['jalan tidak banjir dan sopirnya bukan orang baru', ['jalan tidak banjir, tetapi sopirnya mungkin orang baru', 'Kalau sopirnya baru, bus pasti terlambat.'], ['bus memutar, tetapi sopirnya sudah berpengalaman', 'Kalau bus memutar, bus pasti terlambat.'], ['jalan banjir, tetapi bus tidak memutar', 'Kalau jalan banjir, bus pasti memutar.']],
      biasa: 'Tidak terlambat → tidak memutar → tidak banjir. Tidak terlambat → sopirnya bukan orang baru. Keduanya pasti.', cepat: 'Semua panah menuju "terlambat". Kalau itu tidak terjadi, semua pangkalnya gugur.' },
    { t: 'Kunci gudang dibawa oleh tepat satu orang: Ani, Beni, atau Caca.\nJika Ani yang membawa, gudang dibuka pagi.\nBeni sedang di luar kota tanpa membawa kunci itu.\nPagi ini gudang tidak dibuka.\nKesimpulannya adalah ...', o: ['kunci dibawa Caca', ['kunci dibawa Ani', 'Kalau Ani, gudang pasti dibuka pagi.'], ['kunci mungkin hilang', 'Disebutkan bahwa kunci dibawa tepat satu orang.'], ['pembawa kunci belum dapat dipastikan', 'Dua orang sudah dapat dicoret.']],
      biasa: 'Gudang tidak dibuka → bukan Ani. Beni tidak membawanya. Yang tersisa Caca.', cepat: 'Ada tiga kemungkinan? Coret dua.' },
    { t: 'Hanya pelamar yang lulus berkas yang boleh mengikuti tes.\nSemua yang mengikuti tes menerima nomor.\nSebagian pelamar tidak lulus berkas.\nKesimpulan yang pasti adalah ...', o: ['Sebagian pelamar tidak mengikuti tes', ['Sebagian pelamar tidak menerima nomor', 'Belum pasti. Nomor mungkin juga diberikan kepada yang tidak mengikuti tes.'], ['Semua yang lulus berkas mengikuti tes', 'Boleh mengikuti belum berarti pasti mengikuti.'], ['Semua yang menerima nomor lulus berkas', 'Ini melawan arah panah.']],
      biasa: 'Tes → lulus berkas. Mundur: tidak lulus berkas → tidak mengikuti tes. Jadi sebagian pelamar tidak mengikuti tes.', cepat: '"Hanya" → panahnya dari tes ke lulus berkas. Setelah sampai di "tidak tes", panah ke nomor tidak bisa dipakai.' },
    { t: 'Semua pelari di klub ini rajin berlatih.\nSebagian orang yang rajin berlatih mencatat waktunya.\nSemua yang mencatat waktunya memakai aplikasi.\nKesimpulan yang pasti adalah ...', o: ['Sebagian orang yang rajin berlatih memakai aplikasi', ['Sebagian pelari di klub ini memakai aplikasi', 'Yang mencatat waktunya mungkin orang dari luar klub.'], ['Semua yang memakai aplikasi rajin berlatih', 'Ini melawan arah panah.'], ['Pelari yang tidak memakai aplikasi tidak rajin berlatih', 'Semua pelari di klub ini rajin berlatih.']],
      biasa: '"Sebagian" berangkat dari orang yang rajin berlatih, lalu maju: mencatat waktu → memakai aplikasi. Pernyataan pertama tidak dapat disambung.', cepat: '"Sebagian" di tengah → rantai dari pelari putus. Mulai dari situ saja.' },
    { t: 'Semua rusuk sebuah kotak berbentuk kubus dikali 5. Isinya menjadi ... kali semula', o: ['125', ['25', 'Ini untuk luas permukaannya.'], ['15', 'Dipangkatkan tiga, bukan dikali tiga.'], ['5', 'Ini untuk panjang rusuknya.']],
      biasa: 'Ketiga arahnya dikali 5: 5 × 5 × 5 = 125.', cepat: 'Isi → pangkat 3.' },
    { t: 'Seorang ahli komputer membantu memulihkan data rumah sakit yang diserang peretas. Ia melakukannya sebagai sumbangan untuk negara. Bentuk bela negara yang dilakukannya adalah ...', o: ['pengabdian sesuai dengan profesi', ['pelatihan dasar kemiliteran', 'Ia tidak sedang berlatih kemiliteran.'], ['pengabdian sebagai prajurit TNI', 'Ia warga biasa.'], ['pendidikan kewarganegaraan di sekolah', 'Ia memakai keahliannya, bukan sedang belajar.']],
      biasa: 'Ia memakai keahlian profesinya untuk kepentingan negara.', cepat: 'Keahlian untuk negara = profesi.' },
  ],
  nyata: {
    stimulus: 'Aturan sebuah laman pendaftaran lomba:\n1. Semua berkas yang berhasil diunggah diperiksa panitia.\n2. Jika berkas ditolak panitia, peserta menerima pesan.\n3. Hanya akun terverifikasi yang dapat mengunggah berkas.\n\nSampai batas akhir, Dimas tidak menerima pesan apa pun. Ia berkata, "Berarti berkasku diterima."',
    t: 'Penilaian yang paling tepat terhadap ucapan Dimas adalah ...',
    o: ['belum pasti, karena berkasnya mungkin tidak pernah terunggah', ['benar, karena berkas yang ditolak selalu diberi pesan', 'Aturan 2 hanya memastikan berkasnya tidak ditolak.'], ['salah, karena akun Dimas pasti belum terverifikasi', 'Tidak ada yang memastikan hal itu.'], ['belum pasti, karena panitia mungkin lupa memeriksa berkasnya', 'Menurut aturan 1, semua berkas yang terunggah diperiksa.']],
    biasa: 'Tidak ada pesan → berkasnya tidak ditolak. Itu bisa berarti diterima, tetapi bisa juga berarti berkasnya tidak pernah masuk, misalnya karena akunnya belum terverifikasi.', cepat: '"Tidak ditolak" belum sama dengan "diterima". Sebaiknya Dimas memeriksa status unggahannya.' },
  ingat: ['Hanya Q yang boleh P: P → Q.', '"Sebagian" hanya boleh di awal rantai.', 'Coret pilihan yang melawan arah panah.'],
});
