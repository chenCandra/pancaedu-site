// Daftar sesi dan kartu "Ingat lagi". Cara mengisi dijelaskan di belajar.js.
window.DAFTAR_SESI = [
  { n: 1, ikon: '🏛️', judul: 'Pancasila dalam kasus', ket: 'Menentukan sila dari sebuah kejadian' },
  { n: 2, ikon: '🍕', judul: 'Perempatan dan perdelapanan', ket: '12,5%, 37,5%, 62,5%, dan teman-temannya' },
  { n: 3, ikon: '⚖️', judul: 'UUD 1945: siapa berwenang apa', ket: 'DPR, Presiden, MA, MK, dan lainnya' },
  { n: 4, ikon: '⭕', judul: 'Semua, sebagian, tidak ada', ket: 'Menarik kesimpulan dengan lingkaran' },
  { n: 5, ikon: '🇮🇩', judul: 'Paskibraka dan simbol negara', ket: 'Bendera, Garuda, dan alasannya',
    tryout: { judul: 'Try Out 1: Paskibra Paket 1', ket: '50 soal, 75 menit, sebaiknya hari Minggu', url: '/tryout/paskibra-simulasi-01' } },
];
window.KARTU_INGAT = [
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
];
