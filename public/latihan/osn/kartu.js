// Daftar sesi dan kartu "Ingat lagi" untuk jalur OSN Fisika. Semua kartu berbentuk isian.
window.DAFTAR_SESI = [
  { n: 1, ikon: '🧭', judul: 'Vektor, satuan, dan menaksir', ket: 'Pecah, jumlahkan, gabungkan' },
  { n: 2, ikon: '📈', judul: 'Gerak lurus dari grafik', ket: 'Luas adalah perpindahan' },
  { n: 3, ikon: '🏀', judul: 'Gerak parabola dan gerak relatif', ket: 'Pindah kursi, gravitasi menghilang' },
  { n: 4, ikon: '🛗', judul: 'Hukum Newton dan diagram gaya', ket: 'Sistem dulu, lalu satu benda' },
  { n: 5, ikon: '⛰️', judul: 'Gesekan, bidang miring, katrol', ket: 'Luruskan talinya' },
  { n: 6, ikon: '🎡', judul: 'Gerak melingkar', ket: 'Siapa yang menarik ke pusat?' },
  { n: 7, ikon: '🔋', judul: 'Usaha dan energi', ket: 'Foto awal, foto akhir' },
  { n: 8, ikon: '🎱', judul: 'Momentum dan tumbukan', ket: 'Duduk di pusat massa' },
  { n: 9, ikon: '🧹', judul: 'Pusat massa', ket: 'Titik seimbang dan massa negatif' },
  { n: 10, ikon: '🚪', judul: 'Keseimbangan benda tegar', ket: 'Taruh poros di tempat yang tidak diketahui',
    tryout: { judul: 'Simulasi 1: Sesi 1 sampai 10', ket: '20 soal isian, 2 jam, sebaiknya hari Sabtu', url: '/latihan/osn/simulasi-1' } },
];
window.KARTU_INGAT = (function () {
  function q(t, jawab, satuan, biasa) { return { tipe: 'isi', t: t, jawab: jawab, satuan: satuan, biasa: biasa }; }
  return [
    { id: 'o1-pecah', sesi: 1, nama: 'Pecah dan gabungkan', v: [
      q('Dua gaya saling tegak lurus, 8 N dan 6 N. Berapa resultannya?', 10, 'N', '√(64 + 36) = 10.'),
      q('Gaya 20 N membentuk sudut 30° terhadap garis mendatar. Berapa bagian tegaknya? (sin 30° = 0,5)', 10, 'N', '20 × sin 30° = 10.'),
      q('Dua gaya 12 N dan 5 N boleh diarahkan sesukamu. Berapa resultan terkecilnya?', 7, 'N', 'Berlawanan arah: 12 − 5 = 7.')] },
    { id: 'o1-satuan', sesi: 1, nama: 'Satuan', v: [
      q('72 km/jam = ... m/s', 20, 'm/s', '72 : 3,6 = 20.'),
      q('Massa jenis 1,5 g/cm³ = ... kg/m³', 1500, 'kg/m³', 'Dikali 1.000.'),
      q('Keran mengalirkan 6 liter per menit. Itu sama dengan ... cm³ setiap detik', 100, 'cm³/s', '6.000 cm³ : 60 s = 100.')] },
    { id: 'o2-luas', sesi: 2, nama: 'Luas grafik v-t', v: [
      q('Dari keadaan diam, motor mencapai 12 m/s dalam 4 s dengan percepatan tetap. Berapa jaraknya?', 24, 'm', 'Luas segitiga: ½ × 4 × 12 = 24.'),
      q('Mobil melambat teratur dari 20 m/s menjadi 10 m/s dalam 4 s. Berapa jarak yang ditempuh?', 60, 'm', 'Trapesium: ½ × (20 + 10) × 4 = 60.'),
      q('Jarak rem sebuah mobil pada 10 m/s adalah 8 m. Dengan perlambatan sama, berapa jarak remnya pada 30 m/s?', 72, 'm', 'Kecepatan 3 kali, jarak rem 9 kali: 9 × 8 = 72.')] },
    { id: 'o2-jatuh', sesi: 2, nama: 'Jatuh bebas', v: [
      q('Batu jatuh bebas selama 3 s. Berapa jarak jatuhnya? (g = 10 m/s²)', 45, 'm', '½ × 10 × 9 = 45.'),
      q('Batu jatuh bebas dari keadaan diam. Berapa jarak yang ditempuh hanya selama detik ketiga? (g = 10 m/s²)', 25, 'm', '45 − 20 = 25, atau 5 bagian × 5 m.'),
      q('Bola dilempar tegak ke atas 30 m/s. Berapa ketinggian maksimumnya? (g = 10 m/s²)', 45, 'm', 'v² : 2g = 900 : 20 = 45.')] },
    { id: 'o3-parabola', sesi: 3, nama: 'Parabola', v: [
      q('Bola disentil mendatar dari ketinggian 45 m. Berapa lama sampai di tanah? (g = 10 m/s²)', 3, 's', 'Sama dengan jatuh bebas: 45 = 5t², jadi t = 3.'),
      q('Bola ditendang dengan vx = 10 m/s dan vy = 15 m/s. Berapa jangkauannya di tanah datar? (g = 10 m/s²)', 30, 'm', 'Waktu di udara 3 s. 10 × 3 = 30.'),
      q('Di titik tertinggi lintasan parabola, kecepatan bola 12 m/s. Bola ditendang dengan sudut 53°. Berapa kecepatan awalnya? (cos 53° = 0,6)', 20, 'm/s', 'Di puncak hanya tersisa vx. 12 : 0,6 = 20.')] },
    { id: 'o3-relatif', sesi: 3, nama: 'Gerak relatif', v: [
      q('Dua mobil saling mendekat, masing-masing 20 m/s dan 15 m/s. Berapa kecepatan satu mobil dilihat dari mobil lain?', 35, 'm/s', 'Berlawanan arah: dijumlahkan.'),
      q('Mobil 25 m/s mengejar mobil lain yang melaju 20 m/s dan berada 100 m di depannya. Berapa lama sampai tersusul?', 20, 's', '100 : (25 − 20) = 20.'),
      q('Perahu 10 m/s terhadap air menyeberang tepat tegak lurus tepi, melawan arus 6 m/s. Berapa kecepatannya terhadap tepi?', 8, 'm/s', '√(100 − 36) = 8.')] },
    { id: 'o4-lift', sesi: 4, nama: 'Lift dan tali', v: [
      q('Timba 8 kg ditarik ke atas dengan percepatan 1,5 m/s². Berapa tegangan talinya? (g = 10 m/s²)', 92, 'N', '8 × (10 + 1,5) = 92.'),
      q('Orang 40 kg di dalam lift yang dipercepat ke bawah 3 m/s². Berapa gaya normalnya? (g = 10 m/s²)', 280, 'N', '40 × (10 − 3) = 280.'),
      q('Orang 50 kg di dalam lift yang NAIK dengan kecepatan tetap 4 m/s. Berapa gaya normalnya? (g = 10 m/s²)', 500, 'N', 'Kecepatan tetap berarti a = 0. N = mg.')] },
    { id: 'o4-sistem', sesi: 4, nama: 'Sistem, lalu satu benda', v: [
      q('Gaya total 24 N bekerja pada benda 6 kg. Berapa percepatannya?', 4, 'm/s²', '24 : 6 = 4.'),
      q('Balok 1 kg dan 4 kg bersentuhan di lantai licin. Balok 1 kg didorong 15 N. Berapa gaya yang diterima balok 4 kg?', 12, 'N', 'a = 3. 4 × 3 = 12.'),
      q('Dua balok 3 kg dan 2 kg dihubungkan tali di lantai licin. Balok 3 kg ditarik 25 N menjauhi balok 2 kg. Berapa tegangan talinya?', 10, 'N', 'a = 5. Tali menarik 2 kg: 2 × 5 = 10.')] },
    { id: 'o5-gesek', sesi: 5, nama: 'Gesekan', v: [
      q('Balok 5 kg meluncur di lantai mendatar, koefisien gesek kinetis 0,2. Berapa gaya geseknya? (g = 10 m/s²)', 10, 'N', '0,2 × 50 = 10.'),
      q('Gesekan statis maksimum sebuah lemari 20 N. Lemari didorong 12 N dan tetap diam. Berapa gaya geseknya?', 12, 'N', 'Gesekan statis hanya secukupnya.'),
      q('Balok 10 kg diam di bidang miring 37° yang kasar. Berapa gaya geseknya? (sin 37° = 0,6; g = 10 m/s²)', 60, 'N', 'Diam, jadi gesekan = mg sin 37° = 60.')] },
    { id: 'o5-katrol', sesi: 5, nama: 'Katrol dan bidang miring', v: [
      q('Balok meluncur di bidang miring licin 30°. Berapa percepatannya? (sin 30° = 0,5; g = 10 m/s²)', 5, 'm/s²', 'g sin θ = 5.'),
      q('Beban 6 kg dan 4 kg digantung pada tali lewat katrol licin. Berapa percepatannya? (g = 10 m/s²)', 2, 'm/s²', '(60 − 40) : 10 = 2.'),
      q('Beban 6 kg dan 4 kg digantung pada tali lewat katrol licin. Berapa tegangan talinya? (g = 10 m/s²)', 48, 'N', 'a = 2. Dari beban 4 kg: 4 × (10 + 2) = 48.')] },
    { id: 'o6-laju', sesi: 6, nama: 'Laju sudut', v: [
      q('Roda berjari-jari 0,35 m menggelinding tanpa selip. Sepedanya melaju 7 m/s. Berapa laju sudut roda?', 20, 'rad/s', 'ω = v : r = 7 : 0,35.'),
      q('Benda bergerak melingkar dengan laju 6 m/s pada jari-jari 4 m. Berapa percepatan sentripetalnya?', 9, 'm/s²', 'v² : r = 36 : 4.'),
      q('Katrol berjari-jari 30 cm dan 10 cm dihubungkan sabuk. Katrol besar berputar 60 putaran per menit. Berapa putaran per menit katrol kecil?', 180, 'putaran per menit', 'Laju sabuknya sama: 60 × 30 = ω × 10.')] },
    { id: 'o6-pusat', sesi: 6, nama: 'Gaya menuju pusat', v: [
      q('Mobil 800 kg melewati dasar lembah berjari-jari 20 m dengan laju 10 m/s. Berapa gaya normalnya? (g = 10 m/s²)', 12000, 'N', 'Di dasar, pusat ada di atas: N = 8.000 + 4.000.'),
      q('Mobil 800 kg melewati puncak bukit berjari-jari 20 m dengan laju 10 m/s. Berapa gaya normalnya? (g = 10 m/s²)', 4000, 'N', 'Di puncak, pusat ada di bawah: N = 8.000 − 4.000.'),
      q('Kereta melaju di bagian dalam lingkaran tegak berjari-jari 2,5 m. Berapa laju terkecil di puncak agar tidak lepas? (g = 10 m/s²)', 5, 'm/s', 'N = 0, jadi v² = g r = 25.')] },
    { id: 'o7-usaha', sesi: 7, nama: 'Usaha', v: [
      q('Gaya 50 N membentuk sudut 60° terhadap arah gerak. Benda berpindah 4 m. Berapa usahanya? (cos 60° = 0,5)', 100, 'J', '50 × 0,5 × 4 = 100.'),
      q('Gaya membesar teratur dari 0 sampai 30 N selama perpindahan 4 m. Berapa usahanya?', 60, 'J', 'Luas segitiga: ½ × 4 × 30.'),
      q('Energi gerak mobil 50 kJ. Berapa energi geraknya bila kelajuannya menjadi tiga kali?', 450, 'kJ', 'Kelajuan 3 kali, energi gerak 9 kali.')] },
    { id: 'o7-foto', sesi: 7, nama: 'Foto awal, foto akhir', v: [
      q('Benda meluncur dari diam di lintasan licin setinggi 20 m. Berapa kelajuannya di dasar? (g = 10 m/s²)', 20, 'm/s', 'v² = 2 × 10 × 20 = 400.'),
      q('Pegas dengan k = 400 N/m ditekan 0,1 m. Berapa energi yang disimpannya?', 2, 'J', '½ × 400 × 0,01 = 2.'),
      q('Balok meluncur 6 m/s di lantai dengan koefisien gesek kinetis 0,3. Berapa jauh sampai berhenti? (g = 10 m/s²)', 6, 'm', '½v² = μ g s: 18 = 3s.')] },
    { id: 'o8-impuls', sesi: 8, nama: 'Impuls', v: [
      q('Tanah liat 0,5 kg dengan laju 12 m/s berhenti di dinding dalam 0,03 s. Berapa gaya rata-ratanya?', 200, 'N', '0,5 × 12 : 0,03 = 200.'),
      q('Bola 0,2 kg datang 15 m/s dan dipukul balik dengan laju 15 m/s. Berapa besar impulsnya?', 6, 'N s', 'Berbalik arah: 0,2 × 30 = 6.'),
      q('Benda 3 kg yang diam menerima gaya yang naik teratur dari 0 ke 60 N, lalu turun teratur ke 0, selama 0,2 s. Berapa kelajuan akhirnya?', 2, 'm/s', 'Luas segitiga ½ × 0,2 × 60 = 6 N s. 6 : 3 = 2.')] },
    { id: 'o8-tumbuk', sesi: 8, nama: 'Tumbukan', v: [
      q('Gerobak 2 kg dengan kecepatan 6 m/s menabrak gerobak 4 kg yang diam, lalu menempel. Berapa kecepatannya?', 2, 'm/s', '12 : 6 = 2.'),
      q('Bola 3 kg dengan kecepatan 4 m/s menabrak bola 1 kg yang diam, lenting sempurna. Berapa kecepatan bola 1 kg setelahnya?', 6, 'm/s', 'V = 3, lalu 2V = 6.'),
      q('Bola dijatuhkan dari 1 m dengan koefisien restitusi 0,5. Berapa tinggi pantulannya, dalam cm?', 25, 'cm', 'Tinggi sebanding e² = 0,25.')] },
    { id: 'o9-rata', sesi: 9, nama: 'Rata-rata berbobot', v: [
      q('Massa 1 kg di x = 0 dan 4 kg di x = 10 cm. Di mana pusat massanya?', 8, 'cm', '40 : 5 = 8.'),
      q('Massa 1, 2, dan 3 kg berada di x = 0, 3, dan 6 cm. Di mana pusat massanya?', 4, 'cm', '(0 + 6 + 18) : 6 = 4.'),
      q('Lempeng 6 kg berpusat massa di O. Sepotong 2 kg yang berpusat 4 cm dari O dibuang. Berapa jauh pusat massa sisanya dari O?', 2, 'cm', '2 × 4 : sisa 4 kg = 2, ke arah berlawanan.')] },
    { id: 'o9-diam', sesi: 9, nama: 'Pusat massa tetap', v: [
      q('Orang 60 kg berjalan 4 m di atas rakit 180 kg, diukur terhadap rakit. Berapa jauh rakit bergeser? Abaikan hambatan air.', 1, 'm', '60/240 × 4 = 1.'),
      q('Dua orang, 50 kg dan 75 kg, diam di es licin dan memegang tali sepanjang 10 m. Mereka saling menarik sampai bertemu. Berapa jauh orang 50 kg bergerak?', 6, 'm', 'Jarak dibagi menurut massa lawannya: 75/125 × 10.'),
      q('Peluru seharusnya jatuh 40 m dari titik tembak. Di udara ia pecah menjadi dua bagian sama besar yang tiba di tanah bersamaan, segaris. Satu bagian jatuh di 30 m. Bagian lain jatuh di berapa meter?', 50, 'm', 'Rata-ratanya harus 40.')] },
    { id: 'o10-momen', sesi: 10, nama: 'Momen gaya', v: [
      q('Gaya 20 N bekerja tegak lurus pada kunci pas, 0,3 m dari baut. Berapa momen gayanya?', 6, 'N m', '20 × 0,3 = 6.'),
      q('Anak 25 kg duduk 1,6 m dari poros jungkat-jungkit. Berapa jauh anak 20 kg harus duduk agar seimbang?', 2, 'm', '25 × 1,6 = 20 × 2.'),
      q('Gaya 50 N bekerja di ujung batang 2 m, membentuk sudut 30° terhadap batang. Berapa momen gayanya terhadap ujung lain? (sin 30° = 0,5)', 50, 'N m', 'Lengannya 2 × 0,5 = 1 m.')] },
    { id: 'o10-seimbang', sesi: 10, nama: 'Seimbang dan terguling', v: [
      q('Papan seragam 200 N bertumpu di kedua ujungnya. Berapa gaya setiap tumpuan?', 100, 'N', 'Beban di tengah terbagi sama.'),
      q('Papan seragam 200 N sepanjang 3 m bertumpu di kedua ujungnya. Beban 300 N diletakkan 1 m dari ujung kiri. Berapa gaya tumpuan kanan?', 200, 'N', 'Poros di kiri: (300 × 1 + 200 × 1,5) : 3 = 200.'),
      q('Kotak seragam 400 N dengan lebar 0,5 m didorong mendatar di ketinggian 1 m. Kotak tidak tergeser. Berapa gaya saat mulai terguling?', 100, 'N', '400 × 0,25 = F × 1.')] },
  ];
})();
