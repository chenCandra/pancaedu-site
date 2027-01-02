// Daftar sesi dan kartu "Ingat lagi". Cara mengisi dijelaskan di belajar.js.
// Pembuat gambar untuk soal deret gambar. Bidang setiap ubin 60 x 60.
window.GAMBAR = (function () {
  var T = '#26243b', B = '#1d6fe0';
  function bingkai(isi, x) { return '<g transform="translate(' + x + ' 2)"><rect x="1" y="1" width="58" height="58" rx="7" fill="#fff" stroke="' + T + '" stroke-width="1.5"/>' + isi + '</g>'; }
  function putar(d, isi) { return '<g transform="rotate(' + d + ' 30 30)">' + isi + '</g>'; }
  return {
    // panah ke atas = 0, searah jarum jam
    panah: function (d) { return putar(d, '<path d="M30 50V16" stroke="' + B + '" stroke-width="5" fill="none"/><path d="M30 7L42 23H18Z" fill="' + B + '"/>'); },
    // huruf F, dipakai karena bayangan cerminnya berbeda
    f: function (d, cermin) { return putar(d, '<path d="M22 48V13H42M22 29H37" stroke="' + B + '" stroke-width="7" fill="none"' + (cermin ? ' transform="translate(60 0) scale(-1 1)"' : '') + '/>'); },
    // petak 3 x 3, nomor 0-8 dari kiri atas
    petak: function (p, q) {
      var s = '';
      for (var i = 0; i < 9; i++) s += '<rect x="' + (9 + i % 3 * 14) + '" y="' + (9 + Math.floor(i / 3) * 14) + '" width="14" height="14" stroke="' + T + '" fill="' + (i === p ? B : i === q ? '#f2a900' : '#fff') + '"/>';
      return s;
    },
    titik: function (n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (15 + i % 3 * 15) + '" cy="' + (15 + Math.floor(i / 3) * 15) + '" r="5" fill="' + B + '"/>'; return s; },
    ubin: function (isi) { return '<svg viewBox="0 0 60 64" role="img" aria-label="pilihan gambar">' + bingkai(isi, 0) + '</svg>'; },
    deret: function (a, tanpaTanya) {
      var n = a.length + (tanpaTanya ? 0 : 1);
      return '<svg class="gb" viewBox="-1 0 ' + (n * 64 - 2) + ' 64" role="img" aria-label="Deret ' + a.length + ' gambar">' + a.map(function (x, i) { return bingkai(x, i * 64); }).join('') +
        (tanpaTanya ? '' : bingkai('<text x="30" y="40" font-size="28" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="' + T + '">?</text>', a.length * 64)) + '</svg>';
    },
  };
})();
window.DAFTAR_SESI = [
  { n: 1, ikon: '🏛️', judul: 'Pancasila dalam kasus', ket: 'Menentukan sila dari sebuah kejadian' },
  { n: 2, ikon: '🍕', judul: 'Perempatan dan perdelapanan', ket: '12,5%, 37,5%, 62,5%, dan teman-temannya' },
  { n: 3, ikon: '⚖️', judul: 'UUD 1945: siapa berwenang apa', ket: 'DPR, Presiden, MA, MK, dan lainnya' },
  { n: 4, ikon: '⭕', judul: 'Semua, sebagian, tidak ada', ket: 'Menarik kesimpulan dengan lingkaran' },
  { n: 5, ikon: '🇮🇩', judul: 'Paskibraka dan simbol negara', ket: 'Bendera, Garuda, dan alasannya',
    tryout: { judul: 'Try Out 1: Paskibra Paket 1', ket: '50 soal, 75 menit, sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-01' } },
  { n: 6, ikon: '🗺️', judul: 'NKRI dan otonomi daerah', ket: 'Mana urusan pusat, mana urusan daerah' },
  { n: 7, ikon: '🏷️', judul: 'Persen naik, turun, bertingkat', ket: 'Diskon di atas diskon dan harga yang kembali' },
  { n: 8, ikon: '🎶', judul: 'Bhinneka Tunggal Ika dalam kasus', ket: 'Bersikap di tengah perbedaan' },
  { n: 9, ikon: '➡️', judul: 'Jika-maka dan kebalikannya', ket: 'Maju apa adanya, mundur membawa "tidak"' },
  { n: 10, ikon: '🔢', judul: 'Deret angka: selisih dan kali', ket: 'Tiga pertanyaan untuk menemukan polanya',
    tryout: { judul: 'Try Out 2: Paskibra Paket 2', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-02' } },
  { n: 11, ikon: '🌊', judul: 'Wawasan Nusantara dan laut', ket: '12 - 24 - 200: rumah, gerbang, kebun' },
  { n: 12, ikon: '🧩', judul: 'Deret gambar: satu perubahan', ket: 'Mengubah gambar menjadi angka' },
  { n: 13, ikon: '🔥', judul: 'Sejarah: sebab dan akibat', ket: 'Jerami kering dan korek api' },
  { n: 14, ikon: '🔗', judul: 'Analogi kata', ket: 'Mencari hubungan yang kembar' },
  { n: 15, ikon: '🕐', judul: 'Pertigaan, perenaman, perlimaan', ket: 'Menghitung pecahan dengan jam dinding',
    tryout: { judul: 'Try Out 3: Paskibra Paket 3', ket: 'Sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-03' } },
];
window.KARTU_INGAT = (function () {
  var G = window.GAMBAR, u = G.ubin;
  return [
  { id: 's1-sila', sesi: 1, nama: 'Menentukan sila', v: [
    ['Musyawarah sebelum mengambil keputusan termasuk sila ...', 'keempat', ['kedua', 'ketiga', 'kelima'], 'Cara mengambil keputusan adalah urusan sila keempat.'],
    ['Warga menolak teman sekelas dipermalukan di depan umum. Sila yang dijaga adalah ...', 'kedua', ['pertama', 'ketiga', 'keempat'], 'Mempermalukan orang merendahkan martabat manusia.'],
    ['Dalam rapat, sebuah desa memutuskan membagi air irigasi menurut luas sawah. Isi keputusannya mencerminkan sila ...', 'kelima', ['ketiga', 'keempat', 'kedua'], 'Yang ditanya isinya, yaitu pembagian yang adil. Rapatnya memang sila keempat.'],
    ['Relawan membantu korban banjir di provinsi lain karena "kita satu bangsa". Alasan mereka mencerminkan sila ...', 'ketiga', ['kedua', 'kelima', 'keempat'], 'Menolong memang sila kedua, tetapi alasan yang disebut adalah persatuan bangsa.']] },
  { id: 's1-adil', sesi: 1, nama: 'Adil dan sama rata', v: [
    ['Adil menurut sila kelima berarti ...', 'sesuai hak dan kebutuhan', ['selalu sama banyak', 'menurut urutan datang', 'menurut suara terbanyak'], 'Sama banyak disebut sama rata, belum tentu adil.'],
    ['Kursi prioritas di bus disediakan untuk lansia dan ibu hamil. Kebijakan ini ...', 'adil karena melihat kebutuhan', ['tidak adil karena membedakan', 'tidak adil karena ongkosnya sama', 'adil karena kursinya banyak'], 'Kebutuhan mereka berbeda, jadi perlakuannya boleh berbeda.'],
    ['Dua pekerja mendapat upah sama, padahal seorang bekerja 8 jam dan seorang lagi 4 jam dengan hasil setengahnya. Pembagian itu ...', 'sama rata, tetapi belum adil', ['adil karena jumlahnya sama', 'adil karena pekerjaannya sama', 'tidak sama rata dan tidak adil'], 'Jumlahnya memang sama, tetapi tidak sesuai dengan kerjanya.'],
    ['Semua siswa mendapat waktu ujian 90 menit. Siswa tunanetra mendapat 120 menit. Tujuannya adalah ...', 'memberi kesempatan yang setara', ['memberi nilai yang lebih tinggi', 'membuat ujian lebih mudah', 'menyamakan semua hasil ujian'], 'Tambahan waktu mengimbangi hambatan, bukan menambah nilai.']] },
  { id: 's2-delapan', sesi: 2, nama: 'Keluarga perdelapanan', v: [
    ['3/8 = ... %', '37,5', ['30', '32,5', '38'], '3/8 = 25% + 12,5%.'],
    ['0,625 × 160 = ...', '100', ['96', '80', '120'], '0,625 = 5/8. 160 : 8 × 5 = 100.'],
    ['Tangki berisi 7/8 penuh. Setelah dipakai 15 liter, isinya 3/4. Isi tangki penuh adalah ... liter', '120', ['60', '90', '105'], '7/8 − 6/8 = 1/8. Jika 1/8 = 15, penuh = 120.'],
    ['Dari 800 pelamar, 37,5% gugur, lalu 20% dari sisanya gugur. Yang tersisa adalah ...', '400', ['340', '300', '460'], 'Sisa 5/8 × 800 = 500. Lalu 4/5 × 500 = 400. Persennya tidak boleh dijumlahkan.']] },
  { id: 's2-utuh', sesi: 2, nama: 'Cari pasangan yang menjadi utuh', v: [
    ['0,25 + 3/4 = ...', '1', ['0,28', '0,55', '1,25'], '1/4 + 3/4 = 1.'],
    ['12,5% × 72 + 7/8 × 72 = ...', '72', ['63', '81', '144'], '1/8 + 7/8 = 1, jadi hasilnya 72.'],
    ['0,375 × 64 + 3/8 × 16 = ...', '30', ['24', '36', '40'], 'Keduanya 3/8. Jadi 3/8 × 80 = 30.'],
    ['62,5% × 24 + 0,375 × 40 = ...', '30', ['24', '40', '64'], '5/8 × 24 = 15 dan 3/8 × 40 = 15. Angkanya berbeda, jadi tidak bisa langsung dijadikan satu utuh.']] },
  { id: 's3-uji', sesi: 3, nama: 'MA atau MK', v: [
    ['Undang-undang diuji terhadap UUD 1945 oleh ...', 'Mahkamah Konstitusi', ['Mahkamah Agung', 'Dewan Perwakilan Rakyat', 'Komisi Yudisial'], 'Yang melibatkan UUD dibawa ke Mahkamah Konstitusi.'],
    ['Peraturan gubernur dianggap melanggar undang-undang. Yang mengujinya ...', 'Mahkamah Agung', ['Mahkamah Konstitusi', 'MPR', 'DPD'], 'Peraturan di bawah undang-undang diuji Mahkamah Agung.'],
    ['Sebuah peraturan presiden dinilai melanggar undang-undang, dan penggugatnya datang ke MK. Kemungkinan terbesar MK akan ...', 'menyatakan tidak berwenang', ['mencabut peraturan itu', 'mengubah undang-undangnya', 'meminta DPR memutuskan'], 'Peraturan presiden diuji Mahkamah Agung, bukan MK.'],
    ['Perppu sudah disetujui DPR menjadi undang-undang. Warga menilainya bertentangan dengan UUD. Pengujiannya diajukan ke ...', 'Mahkamah Konstitusi', ['Mahkamah Agung', 'Dewan Perwakilan Daerah', 'Komisi Yudisial'], 'Statusnya sudah undang-undang dan diuji terhadap UUD, jadi MK.']] },
  { id: 's3-grasi', sesi: 3, nama: 'Presiden mendengar siapa', v: [
    ['Dalam memberi amnesti, Presiden memperhatikan pertimbangan ...', 'DPR', ['MA', 'MK', 'KY'], 'Amnesti dan abolisi → DPR.'],
    ['Seorang terpidana mengajukan pengurangan hukuman kepada Presiden. Presiden memperhatikan pertimbangan ...', 'MA', ['DPR', 'MPR', 'BPK'], 'Pengurangan hukuman adalah grasi → MA.'],
    ['Yang memberikan abolisi adalah ...', 'Presiden', ['DPR', 'MA', 'Jaksa Agung'], 'DPR hanya memberi pertimbangan. Pemberinya Presiden.'],
    ['Seseorang dituntut, lalu terbukti tidak bersalah. Presiden ingin memulihkan nama baiknya. Nama tindakan dan pihak yang didengar adalah ...', 'rehabilitasi, MA', ['rehabilitasi, DPR', 'amnesti, DPR', 'grasi, MA'], 'Memulihkan nama baik adalah rehabilitasi, dengan pertimbangan MA.']] },
  { id: 's4-balik', sesi: 4, nama: 'Jangan dibalik', v: [
    ['"Semua mawar adalah bunga." Yang pasti benar adalah ...', 'yang bukan bunga pasti bukan mawar', ['semua bunga adalah mawar', 'yang bukan mawar pasti bukan bunga', 'hanya mawar yang termasuk bunga'], 'Di luar lingkaran besar berarti di luar lingkaran kecil.'],
    ['Lawan dari "semua siswa hadir" adalah ...', 'ada siswa yang tidak hadir', ['tidak ada siswa yang hadir', 'sebagian siswa hadir', 'semua siswa terlambat'], 'Satu saja yang tidak hadir sudah menggugurkan "semua".'],
    ['"Semua pemenang berlatih keras." Dodi berlatih keras. Maka ...', 'Dodi belum tentu pemenang', ['Dodi pasti pemenang', 'Dodi pasti bukan pemenang', 'semua yang berlatih menang'], 'Kata "semua" tidak boleh dibalik.'],
    ['"Hanya anggota yang boleh masuk." Yang pasti benar adalah ...', 'semua yang boleh masuk adalah anggota', ['semua anggota sudah masuk', 'sebagian anggota dilarang masuk', 'bukan anggota boleh masuk bila diajak'], '"Hanya A yang B" sama dengan "semua B adalah A".']] },
  { id: 's4-coret', sesi: 4, nama: 'Coret kata yang sama', v: [
    ['Semua perawat sabar. Sebagian penyanyi adalah perawat. Jadi ...', 'sebagian penyanyi sabar', ['semua penyanyi sabar', 'semua yang sabar perawat', 'sebagian penyanyi tidak sabar'], 'Coret "perawat", ikuti yang lemah.'],
    ['Tidak ada pelaut yang takut air. Sebagian guru adalah pelaut. Jadi ...', 'sebagian guru tidak takut air', ['semua guru tidak takut air', 'sebagian guru takut air', 'tidak ada guru yang menjadi pelaut'], 'Ada "sebagian" dan "tidak" → sebagian ... tidak ...'],
    ['Sebagian atlet vegetarian. Sebagian vegetarian kidal. Jadi ...', 'tidak ada kesimpulan yang pasti', ['sebagian atlet kidal', 'semua atlet kidal', 'tidak ada atlet yang kidal'], 'Dua "sebagian" belum tentu bertemu.'],
    ['Semua taruna disiplin. Semua perawat disiplin. Jadi ...', 'tidak ada kesimpulan yang pasti', ['sebagian taruna perawat', 'semua taruna perawat', 'tidak ada taruna yang perawat'], 'Kata yang sama berada di belakang dua "semua", jadi jembatannya tidak kokoh.']] },
  { id: 's5-garuda', sesi: 5, nama: 'Garuda dan angkanya', v: [
    ['Jumlah bulu ekor Garuda Pancasila adalah ...', '8', ['17', '19', '45'], 'Ekor 8, seperti bulan Agustus.'],
    ['Lambang sila ketiga dan maknanya yang tepat adalah ...', 'pohon beringin, tempat bernaung', ['rantai, hubungan antarmanusia', 'kepala banteng, tempat berkumpul', 'padi kapas, kecukupan bersama'], 'Beringin besar menaungi banyak orang, seperti negara menaungi semua golongan.'],
    ['Jumlah seluruh pasukan dalam formasi pengibar bendera 17, 8, dan 45 adalah ...', '70', ['62', '65', '80'], '17 + 8 + 45 = 70.'],
    ['Jumlah bulu kedua sayap, ekor, pangkal ekor, dan leher Garuda adalah ...', '106', ['89', '70', '108'], '34 + 8 + 19 + 45 = 106. Sayapnya ada dua.']] },
  { id: 's5-bendera', sesi: 5, nama: 'Aturan bendera', v: [
    ['Perbandingan lebar dan panjang bendera Merah Putih adalah ...', '2 : 3', ['1 : 2', '3 : 4', '3 : 5'], 'Panjangnya satu setengah kali lebarnya.'],
    ['Bendera selebar 100 cm harus memiliki panjang ... cm', '150', ['120', '140', '200'], '100 × 3/2 = 150.'],
    ['Upacara segera dimulai, tetapi bendera yang tersedia luntur. Di kantor ada bendera lain yang baik. Petugas sebaiknya ...', 'mengganti dengan bendera yang baik', ['tetap memakai yang luntur agar tepat waktu', 'mengibarkan yang luntur setengah tiang', 'membatalkan upacara hari itu'], 'Bendera luntur tidak boleh dikibarkan, dan penggantinya tersedia.'],
    ['Kain bendera memiliki keliling 400 cm dengan perbandingan sesuai aturan. Ukurannya adalah ...', '80 × 120 cm', ['100 × 100 cm', '90 × 110 cm', '160 × 240 cm'], 'Lebar + panjang = 200 cm untuk 5 bagian, jadi satu bagian 40 cm. Lebar 2 bagian, panjang 3 bagian.']] },
  { id: 's6-pusat', sesi: 6, nama: 'Urusan pusat atau daerah', v: [
    ['Urusan yang sepenuhnya milik pemerintah pusat adalah ...', 'pertahanan', ['kesehatan', 'pendidikan', 'pariwisata'], 'Pertahanan termasuk enam urusan pusat. Yang lain dibagi dengan daerah.'],
    ['Sebuah SMA negeri kekurangan ruang kelas. Yang mengelola SMA negeri adalah ...', 'pemerintah provinsi', ['pemerintah kabupaten', 'pemerintah kecamatan', 'pemerintah desa'], 'SD dan SMP oleh kabupaten/kota, SMA dan SMK oleh provinsi.'],
    ['Wali kota ingin membentuk pengadilan sendiri agar perkara cepat selesai. Rencana ini ...', 'tidak boleh, yustisi urusan pusat', ['boleh, karena kota punya otonomi', 'boleh, bila DPRD kota menyetujuinya', 'tidak boleh, itu wewenang gubernur'], 'Yustisi atau peradilan termasuk enam urusan pusat.'],
    ['Enam urusan pusat adalah luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta ...', 'agama', ['pendidikan', 'kesehatan', 'kehutanan'], 'Agama termasuk urusan pusat. Ini yang paling sering terlupa.']] },
  { id: 's6-cara', sesi: 6, nama: 'Diserahkan, diwakili, ditugasi', v: [
    ['Penyerahan urusan pemerintahan dari pusat kepada daerah disebut ...', 'desentralisasi', ['dekonsentrasi', 'sentralisasi', 'federalisme'], 'Diserahkan → desentralisasi.'],
    ['Gubernur menjalankan tugas sebagai wakil pemerintah pusat. Asasnya adalah ...', 'dekonsentrasi', ['desentralisasi', 'tugas pembantuan', 'otonomi khusus'], 'Wakil pusat → dekonsentrasi.'],
    ['Kabupaten ditugasi pusat membangun irigasi yang tetap menjadi urusan pusat. Asasnya adalah ...', 'tugas pembantuan', ['desentralisasi', 'dekonsentrasi', 'otonomi penuh'], 'Urusannya tetap milik pusat, kabupaten hanya ditugasi.'],
    ['Kabupaten membuat aturan sendiri tentang pasar rakyat karena urusan itu sudah menjadi miliknya. Dasarnya adalah ...', 'desentralisasi', ['dekonsentrasi', 'tugas pembantuan', 'instruksi gubernur'], 'Urusannya sudah diserahkan, jadi daerah mengatur sendiri.']] },
  { id: 's7-tingkat', sesi: 7, nama: 'Kalikan sisanya', v: [
    ['Diskon 20% lalu 10% dari sisanya. Yang dibayar adalah ... dari harga awal', '72%', ['70%', '28%', '75%'], '0,8 × 0,9 = 0,72.'],
    ['Harga naik 10%, lalu naik lagi 10%. Kenaikan seluruhnya adalah ...', '21%', ['20%', '11%', '19%'], '1,1 × 1,1 = 1,21.'],
    ['Setelah didiskon 20%, harga buku menjadi Rp96.000. Harga awalnya ...', 'Rp120.000', ['Rp115.200', 'Rp116.000', 'Rp125.000'], '96.000 adalah 4/5 dari harga awal. 96.000 : 4 × 5 = 120.000.'],
    ['Peserta lomba naik 50%, lalu turun 40%. Dibandingkan dengan semula, peserta sekarang ...', 'turun 10%', ['naik 10%', 'tetap sama', 'turun 20%'], '1,5 × 0,6 = 0,9.']] },
  { id: 's7-balik', sesi: 7, nama: 'Naik lalu kembali', v: [
    ['Harga naik 25%. Agar kembali seperti semula, harga harus turun ...', '20%', ['25%', '15%', '30%'], 'Naik 1/4, kembali dengan turun 1/5.'],
    ['Harga turun 20%. Agar kembali seperti semula, harga harus naik ...', '25%', ['20%', '30%', '15%'], 'Turun 1/5, kembali dengan naik 1/4. Dari 80 ke 100 perlu 20/80.'],
    ['Setelah naik 50%, harga tiket menjadi Rp90.000. Harga semula adalah ...', 'Rp60.000', ['Rp45.000', 'Rp40.000', 'Rp75.000'], '90.000 adalah 3/2 dari harga semula. 90.000 × 2/3 = 60.000.'],
    ['Uang Ani 25% lebih banyak daripada uang Budi. Uang Budi lebih sedikit ... daripada uang Ani', '20%', ['25%', '75%', '80%'], 'Budi 100, Ani 125. Selisih 25 dari 125 adalah 1/5.']] },
  { id: 's8-sikap', sesi: 8, nama: 'Perbedaannya diapakan?', v: [
    ['Semboyan Bhinneka Tunggal Ika berasal dari kitab ...', 'Sutasoma', ['Negarakertagama', 'Pararaton', 'Arjunawiwaha'], 'Kakawin Sutasoma karya Mpu Tantular.'],
    ['Ketua kelas mengganti jadwal piket teman yang harus beribadah. Sikap ini menunjukkan ...', 'toleransi, karena memberi ruang', ['diskriminasi, karena membedakan', 'pilih kasih, karena tidak sama rata', 'ketidaktegasan, karena mengalah'], 'Menyesuaikan jadwal agar semua bisa ikut adalah menghormati perbedaan.'],
    ['Agar rukun, seorang siswa mengusulkan semua anggota mengikuti adat anggota terbanyak. Usul ini ...', 'kurang tepat, karena menghapus perbedaan', ['tepat, karena mengikuti suara terbanyak', 'tepat, karena persatuan berarti seragam', 'kurang tepat, karena adat harus dilarang'], 'Persatuan tidak dicapai dengan menghapus yang sedikit.'],
    ['Sekelompok warga memukuli seseorang dan menyebutnya "bagian dari adat kami". Sikap yang tepat adalah ...', 'melaporkannya, karena itu kekerasan', ['membiarkannya, karena adat harus dihormati', 'membiarkannya, agar warga tetap rukun', 'ikut serta, agar diterima oleh warga'], 'Menghormati perbedaan tidak berarti membiarkan kekerasan.']] },
  { id: 's8-istilah', sesi: 8, nama: 'Stereotip, diskriminasi, etnosentrisme', v: [
    ['Anggapan "semua orang dari kota itu pasti sombong" disebut ...', 'stereotip', ['toleransi', 'akulturasi', 'nasionalisme'], 'Menyamaratakan semua orang dalam pikiran → stereotip.'],
    ['Siswa dilarang ikut lomba karena sukunya. Ini disebut ...', 'diskriminasi', ['stereotip', 'etnosentrisme', 'asimilasi'], 'Sudah menjadi tindakan dan menyangkut hak → diskriminasi.'],
    ['"Tarian mereka aneh. Tarian kita yang benar." Ucapan ini menunjukkan ...', 'etnosentrisme', ['diskriminasi', 'nasionalisme', 'toleransi'], 'Budaya sendiri dijadikan ukuran untuk budaya lain.'],
    ['Guru memberi kursi depan kepada siswa yang penglihatannya lemah. Perlakuan berbeda ini ...', 'adil, karena sesuai kebutuhan', ['diskriminasi, karena membedakan', 'stereotip, karena menyamaratakan', 'tidak adil, karena tidak sama rata'], 'Tidak semua perbedaan perlakuan itu diskriminasi. Lihat alasannya.']] },
  { id: 's9-mundur', sesi: 9, nama: 'Maju dan mundur', v: [
    ['Jika lampu merah, mobil berhenti. Mobil tidak berhenti. Jadi ...', 'lampu tidak merah', ['lampu pasti merah', 'lampu pasti rusak', 'belum pasti'], 'Mundur membawa "tidak".'],
    ['Jika Dina sakit, ia tidak masuk sekolah. Hari ini Dina tidak masuk sekolah. Jadi ...', 'belum pasti Dina sakit', ['Dina pasti sakit', 'Dina pasti tidak sakit', 'Dina pasti membolos'], 'Bagian belakangnya terjadi, jadi jalannya buntu. Bisa ada sebab lain.'],
    ['"Jika lulus, ia merayakan." Kalimat yang maknanya sama adalah ...', 'jika tidak merayakan, ia tidak lulus', ['jika merayakan, ia lulus', 'jika tidak lulus, ia tidak merayakan', 'ia lulus, tetapi tidak merayakan'], 'Balik urutannya dan beri "tidak" pada keduanya.'],
    ['Jika rajin, maka pandai. Jika pandai, maka lulus. Eko tidak lulus. Jadi ...', 'Eko tidak rajin', ['Eko rajin, tetapi tidak pandai', 'Eko pandai, tetapi tidak rajin', 'belum pasti Eko rajin'], 'Mundur di sepanjang rantai: tidak lulus → tidak pandai → tidak rajin.']] },
  { id: 's9-lawan', sesi: 9, nama: 'Lawan jika-maka dan "hanya jika"', v: [
    ['Lawan dari "jika hujan, maka jalan macet" adalah ...', 'hujan, tetapi jalan tidak macet', ['jika tidak hujan, jalan tidak macet', 'tidak hujan, tetapi jalan macet', 'jika jalan macet, maka hujan'], 'Janjinya dilanggar bila A terjadi, tetapi B tidak.'],
    ['"Peserta lulus hanya jika nilainya 70 atau lebih." Eka lulus. Jadi ...', 'nilai Eka 70 atau lebih', ['nilai Eka tepat 70', 'nilai Eka di bawah 70', 'belum pasti nilai Eka'], 'Lulus → nilainya 70 atau lebih.'],
    ['"Peserta lulus hanya jika nilainya 70 atau lebih." Nilai Fajar 85. Jadi ...', 'belum pasti Fajar lulus', ['Fajar pasti lulus', 'Fajar pasti tidak lulus', 'Fajar lulus dengan pujian'], 'Nilai itu syaratnya, belum tentu cukup. Mungkin ada syarat lain.'],
    ['"Lampu menyala jika dan hanya jika sakelar ditekan." Lampu menyala. Jadi ...', 'sakelar pasti ditekan', ['belum pasti sakelar ditekan', 'sakelar pasti tidak ditekan', 'sakelar pasti rusak'], '"Jika dan hanya jika" berlaku dua arah.']] },
  { id: 's10-selisih', sesi: 10, nama: 'Deret: ukur selisihnya', v: [
    ['50, 43, 36, 29, ...', '22', ['21', '23', '24'], 'Selisihnya − 7 terus.'],
    ['1, 2, 4, 7, 11, ...', '16', ['15', '17', '18'], 'Selisihnya 1, 2, 3, 4, lalu 5.'],
    ['80, 78, 74, 68, ...', '60', ['62', '58', '64'], 'Selisihnya − 2, − 4, − 6, lalu − 8.'],
    ['Hari ke-1 Rama berlari 2 km, lalu 2,5 km, lalu 3 km, dan seterusnya. Jarak pada hari ke-9 adalah ... km', '6', ['6,5', '5,5', '4,5'], 'Dari hari 1 ke hari 9 ada 8 tambahan. 2 + 8 × 0,5 = 6.']] },
  { id: 's10-kali', sesi: 10, nama: 'Deret: melonjak berarti kali', v: [
    ['5, 10, 20, 40, ...', '80', ['60', '70', '100'], 'Selalu × 2.'],
    ['243, 81, 27, 9, ...', '3', ['0', '6', '1'], 'Selalu dibagi 3.'],
    ['2, 5, 11, 23, ...', '47', ['46', '35', '45'], '× 2 + 1. Selisihnya 3, 6, 12, lalu 24.'],
    ['Bakteri bertambah dua kali lipat setiap jam dan memenuhi cawan pada jam ke-10. Cawan terisi setengah pada jam ke- ...', '9', ['5', '8', '6'], 'Mundur satu jam berarti dibagi dua.']] },
  { id: 's11-jarak', sesi: 11, nama: 'Rumah, gerbang, kebun', v: [
    ['Lebar laut teritorial Indonesia adalah ... mil laut', '12', ['3', '24', '200'], '12 rumah, 24 gerbang, 200 kebun.'],
    ['Lokasi 90 mil laut dari garis pangkal termasuk ...', 'ZEE', ['laut teritorial', 'zona tambahan', 'laut lepas'], 'Lebih dari 24, tetapi belum 200.'],
    ['Kapal dagang asing melintas di ZEE Indonesia tanpa mengambil apa pun. Tindakan itu ...', 'boleh, karena hanya lewat', ['dilarang, karena itu wilayah kita', 'dilarang, karena tanpa paspor', 'boleh, karena ZEE laut lepas'], 'Di ZEE yang menjadi hak kita adalah kekayaan alamnya, bukan jalannya.'],
    ['Kapal asing mengebor minyak tanpa izin, 60 mil laut dari garis pangkal Indonesia. Tindakan itu ...', 'melanggar hak Indonesia di ZEE', ['sah, karena di luar 12 mil laut', 'sah, karena di luar zona tambahan', 'melanggar kedaulatan laut teritorial'], '60 mil ada di ZEE, dan kekayaan alamnya hak Indonesia.']] },
  { id: 's11-satu', sesi: 11, nama: 'Wawasan Nusantara', v: [
    ['Bagi negara kepulauan, laut dipandang sebagai ... pulau-pulau', 'penghubung', ['pemisah', 'pembatas', 'penghalang'], 'Laut menyatukan pulau-pulau kita.'],
    ['Laut antarpulau dinyatakan sebagai wilayah Indonesia melalui ...', 'Deklarasi Djuanda', ['Perjanjian Renville', 'Dekrit Presiden', 'Sumpah Pemuda'], 'Deklarasi Djuanda, 13 Desember 1957.'],
    ['Listrik dari satu provinsi dialirkan ke provinsi lain yang kekurangan. Ini mencerminkan kesatuan ...', 'ekonomi', ['politik', 'sosial budaya', 'pertahanan keamanan'], 'Kekayaan daerah dipakai untuk kemakmuran bersama.'],
    ['Pulau kecil di perbatasan diserang. Warga pulau lain berkata, "Itu bukan urusan kami." Sikap ini mengabaikan kesatuan ...', 'pertahanan keamanan', ['sosial budaya', 'ekonomi', 'politik'], 'Ancaman di satu pulau adalah ancaman bagi semua.']] },
  { id: 's12-putar', sesi: 12, nama: 'Panah dan putaran', v: [
    ['Panah menunjuk ke atas, lalu diputar 90° searah jarum jam. Sekarang panah menunjuk ke ...', 'kanan', ['kiri', 'bawah', 'atas'], 'Seperti jarum jam dari angka 12 ke 3.'],
    ['Gambar berikutnya adalah ...', u(G.panah(315)), [u(G.panah(0)), u(G.panah(270)), u(G.panah(135))], 'Berputar 45° setiap langkah: 135, 180, 225, 270, lalu 315.', G.deret([G.panah(135), G.panah(180), G.panah(225), G.panah(270)])],
    ['Panah menunjuk ke atas dan diputar 45° searah jarum jam sebanyak enam kali. Sekarang panah menunjuk ke ...', 'kiri', ['kanan', 'bawah', 'atas'], '6 × 45° = 270°, seperti jarum jam di angka 9.'],
    ['Gambar yang merupakan hasil memutar huruf di atas, bukan mencerminkannya, adalah ...', u(G.f(90)), [u(G.f(0, true)), u(G.f(90, true)), u(G.f(180, true))], 'Tiga yang lain adalah cermin. Diputar sejauh apa pun, bentuk cermin tidak tercapai.', G.deret([G.f(0)], true)]] },
  { id: 's12-ikuti', sesi: 12, nama: 'Ikuti satu benda', v: [
    ['Gambar berikutnya adalah ...', u(G.petak(7)), [u(G.petak(4)), u(G.petak(6)), u(G.petak(5))], 'Kotak berjalan di pinggir, satu petak setiap langkah.', G.deret([G.petak(1), G.petak(2), G.petak(5), G.petak(8)])],
    ['Pola merah, putih, biru berulang terus. Gambar ke-20 berwarna ...', 'putih', ['merah', 'biru', 'merah atau biru'], '20 : 3 = 6 sisa 2. Warna kedua dalam pola adalah putih.'],
    ['Gambar berikutnya adalah ...', u(G.petak(2)), [u(G.petak(3)), u(G.petak(0)), u(G.petak(8))], 'Langkahnya 1, 2, 3, lalu 4 petak mengelilingi pinggir.', G.deret([G.petak(0), G.petak(1), G.petak(5), G.petak(6)])],
    ['Bola berjalan mengelilingi 8 petak, 3 petak setiap langkah. Setelah 8 langkah, bola berada di ...', 'petak semula', ['petak seberangnya', 'satu petak setelah awal', 'tiga petak setelah awal'], '8 × 3 = 24 petak, yaitu tepat 3 putaran penuh.']] },
  { id: 's13-sebab', sesi: 13, nama: 'Jerami dan korek api', v: [
    ['Kejadian yang langsung menyulut sebuah peristiwa disebut ...', 'pemicu', ['dampak', 'tujuan', 'latar belakang'], 'Korek api adalah pemicu, jerami kering adalah latar belakang.'],
    ['Konstituante gagal menetapkan UUD baru. Akibatnya keluar ...', 'Dekrit Presiden', ['Perjanjian Renville', 'Sumpah Pemuda', 'Deklarasi Djuanda'], 'Dekrit Presiden 5 Juli 1959 memberlakukan kembali UUD 1945.'],
    ['Wilayah Republik menyempit dan pasukan Siliwangi hijrah. Ini akibat dari ...', 'Perjanjian Renville', ['Konferensi Meja Bundar', 'Dekrit Presiden', 'Proklamasi Kemerdekaan'], 'Perjanjian Renville, Januari 1948.'],
    ['"Ayam berkokok, lalu matahari terbit. Jadi kokok ayam menyebabkan matahari terbit." Kesalahannya adalah ...', 'menganggap urutan waktu sebagai sebab', ['membalik urutan kedua kejadian itu', 'menganggap pemicu sebagai latar belakang', 'memakai kata sebagian sebagai semua'], 'Terjadi lebih dulu belum tentu menjadi sebab.']] },
  { id: 's13-urut', sesi: 13, nama: 'Organisasi, persatuan, merdeka', v: [
    ['Budi Utomo berdiri pada tahun ...', '1908', ['1928', '1945', '1918'], '1908 organisasi, 1928 persatuan, 1945 merdeka.'],
    ['Sumpah Pemuda penting bagi kemerdekaan terutama karena ...', 'menyatukan pemuda berbagai daerah', ['mengusir tentara Jepang dari Jakarta', 'menetapkan undang-undang dasar negara', 'mengakhiri perang dengan tentara Inggris'], 'Perjuangan tidak lagi terpisah menurut daerah.'],
    ['UUD 1945 disahkan ...', 'sehari setelah Proklamasi', ['sehari sebelum Proklamasi', 'bersamaan dengan Proklamasi', 'setahun setelah Proklamasi'], 'PPKI mengesahkannya pada 18 Agustus 1945.'],
    ['Peristiwa yang terjadi paling akhir adalah ...', 'Dekrit Presiden', ['Deklarasi Djuanda', 'Perjanjian Renville', 'Konferensi Meja Bundar'], 'Renville 1948, KMB 1949, Djuanda 1957, Dekrit 1959.']] },
  { id: 's14-kalimat', sesi: 14, nama: 'Buat kalimatnya', v: [
    ['Pisau : memotong = pena : ...', 'menulis', ['tinta', 'buku', 'penulis'], 'Pisau dipakai untuk memotong. Pena dipakai untuk menulis.'],
    ['Kelalaian : kecelakaan = ... : ...', 'kerja keras : keberhasilan', ['keberhasilan : kerja keras', 'dokter : rumah sakit', 'perban : luka'], '"A dapat menyebabkan B."'],
    ['Bab : buku = ... : ...', 'babak : pertandingan', ['buku : perpustakaan', 'penulis : novel', 'pertandingan : babak'], 'Bab adalah pembagian isi buku. Babak adalah pembagian waktu pertandingan.'],
    ['Marah : murka = ... : ...', 'senang : gembira sekali', ['gembira sekali : senang', 'senang : sedih', 'tertawa : lucu'], 'Yang kedua searah, tetapi lebih kuat.']] },
  { id: 's14-arah', sesi: 14, nama: 'Periksa arahnya', v: [
    ['Dokter : rumah sakit = guru : ...', 'sekolah', ['murid', 'pelajaran', 'buku'], 'Orang dan tempat bekerjanya.'],
    ['Kayu : kursi = ... : ...', 'kain : baju', ['baju : kain', 'kursi : meja', 'paku : palu'], 'Bahan lalu hasil. "Baju : kain" terbalik.'],
    ['Kecebong : katak = ... : ...', 'ulat : kupu-kupu', ['kupu-kupu : ulat', 'katak : kolam', 'kucing : harimau'], '"A tumbuh menjadi B."'],
    ['Haus : minum = lapar : ...', 'makan', ['nasi', 'kenyang', 'dapur'], 'Kata kedua adalah tindakan untuk mengatasi yang pertama.']] },
  { id: 's15-tiga', sesi: 15, nama: 'Persen berekor ⅓ dan ⅔', v: [
    ['16⅔% sama dengan ...', '1/6', ['1/5', '1/7', '1/8'], '100 : 6 = 16⅔.'],
    ['33⅓% × 270 = ...', '90', ['81', '99', '89'], '33⅓% = 1/3.'],
    ['Dari 240 pelamar, 83⅓% lulus. Yang tidak lulus adalah ...', '40', ['200', '48', '30'], 'Yang tidak lulus 1/6 × 240 = 40.'],
    ['33% × 300 + 1/3 × 300 = ...', '199', ['200', '198', '201'], '33% × 300 = 99, sedangkan 1/3 × 300 = 100. Keduanya tidak sama.']] },
  { id: 's15-jam', sesi: 15, nama: 'Satu utuh = 60 menit', v: [
    ['Seperlima jam adalah ... menit', '12', ['10', '15', '20'], '60 : 5 = 12.'],
    ['1/4 + 1/6 = ...', '5/12', ['1/5', '7/12', '1/12'], '15 + 10 = 25 menit. 25/60 = 5/12.'],
    ['Ani mengerjakan 1/3 tugas dan Budi 2/5 tugas. Yang belum dikerjakan adalah ...', '4/15', ['11/15', '1/4', '5/8'], '20 + 24 = 44 menit. Sisanya 16/60 = 4/15.'],
    ['Yang paling besar di antara 3/5, 2/3, 7/12, dan 13/20 adalah ...', '2/3', ['13/20', '3/5', '7/12'], 'Dalam menit: 36, 40, 35, dan 39.']] },
  ];
})();
