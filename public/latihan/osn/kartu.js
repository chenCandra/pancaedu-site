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
  { n: 11, ikon: '🔨', judul: 'Rotasi dan momen inersia', ket: 'Makin jauh, makin malas berputar' },
  { n: 12, ikon: '⛸️', judul: 'Menggelinding dan momentum sudut', ket: 'Massa terasa (1 + k) kali' },
  { n: 13, ikon: '🪐', judul: 'Gravitasi', ket: 'Ganti GM dengan gR²' },
  { n: 14, ikon: '🎐', judul: 'Osilasi', ket: 'Selalu ingin pulang' },
  { n: 15, ikon: '💧', judul: 'Fluida', ket: 'Bandingkan dengan air' },
  { n: 16, ikon: '🎸', judul: 'Gelombang', ket: 'Hitung potongannya',
    tryout: { judul: 'Simulasi 2: mekanika lengkap', ket: '20 soal isian, 2 jam, sebaiknya hari Sabtu', url: '/latihan/osn/simulasi-2' } },
  { n: 17, ikon: '🔥', judul: 'Kalor, gas, termodinamika', ket: 'Kalor seperti uang, tidak hilang' },
  { n: 18, ikon: '⚡', judul: 'Listrik statik', ket: 'Medan itu curamnya, potensial tingginya' },
  { n: 19, ikon: '💡', judul: 'Rangkaian listrik', ket: 'Cari titik yang setinggi' },
  { n: 20, ikon: '🧲', judul: 'Magnet dan induksi', ket: 'Perubahan melahirkan tegangan',
    tryout: { judul: 'Simulasi 3: semua materi', ket: '20 soal isian, 2 jam, sebaiknya hari Sabtu', url: '/latihan/osn/simulasi-3' } },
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
    { id: 'o11-inersia', sesi: 11, nama: 'Momen inersia', v: [
      q('Beban kecil 2 kg berputar pada jarak 3 m dari poros. Berapa momen inersianya?', 18, 'kg m²', '2 × 3² = 18.'),
      q('Cakram pejal 4 kg berjari-jari 0,5 m berputar pada pusatnya. Berapa momen inersianya?', 0.5, 'kg m²', '½ × 4 × 0,25 = 0,5.'),
      q('Batang seragam 3 kg sepanjang 2 m berputar pada salah satu ujungnya. Berapa momen inersianya?', 4, 'kg m²', '1/3 × 3 × 4 = 4.')] },
    { id: 'o11-katrol', sesi: 11, nama: 'Katrol bermassa', v: [
      q('Momen gaya 6 N m bekerja pada roda dengan momen inersia 2 kg m². Berapa percepatan sudutnya?', 3, 'rad/s²', '6 : 2 = 3.'),
      q('Beban 4 kg digantung pada tali yang dililitkan di katrol cakram pejal 8 kg. Berapa percepatan beban? (g = 10 m/s²)', 5, 'm/s²', 'Katrol terasa 4 kg: 40 : 8 = 5.'),
      q('Beban 4 kg digantung pada tali yang dililitkan di katrol cakram pejal 8 kg. Berapa tegangan talinya? (g = 10 m/s²)', 20, 'N', 'a = 5, jadi T = 4 × (10 − 5) = 20.')] },
    { id: 'o12-gelinding', sesi: 12, nama: 'Menggelinding', v: [
      q('Roda menggelinding tanpa selip dengan kelajuan pusat 5 m/s. Berapa kelajuan titik puncaknya?', 10, 'm/s', 'Puncak bergerak 2v.'),
      q('Cincin tipis 2 kg menggelinding tanpa selip 3 m/s. Berapa energi gerak totalnya?', 18, 'J', '½ × 2 × 9 × 2 = 18.'),
      q('Silinder pejal menggelinding tanpa selip dari diam dan turun 1,2 m. Berapa kelajuannya? (g = 10 m/s²)', 4, 'm/s', '2 × 10 × 1,2 : 1,5 = 16.')] },
    { id: 'o12-sudut', sesi: 12, nama: 'Momentum sudut', v: [
      q('Roda dengan momen inersia 3 kg m² berputar 4 rad/s. Berapa momentum sudutnya?', 12, 'kg m²/s', '3 × 4 = 12.'),
      q('Penari berputar 3 rad/s. Momen inersianya mengecil menjadi 1/4 kali. Berapa laju sudutnya sekarang?', 12, 'rad/s', 'I × ω tetap, jadi ω 4 kali.'),
      q('Penari berputar dengan energi gerak 20 J. Momen inersianya mengecil menjadi 1/4 kali. Berapa energi geraknya sekarang?', 80, 'J', 'ω 4 kali, I 1/4 kali: 16 × 1/4 = 4 kali. Energinya dari tenaga tangannya.')] },
    { id: 'o13-jarak', sesi: 13, nama: 'Jarak dari pusat', v: [
      q('Berat benda di permukaan Bumi 90 N. Berapa beratnya pada jarak 3R dari pusat Bumi?', 10, 'N', '90 : 9 = 10.'),
      q('Berat benda di permukaan Bumi 80 N. Berapa beratnya pada ketinggian R di atas permukaan?', 20, 'N', 'Jaraknya 2R dari pusat: 80 : 4.'),
      q('Massa planet 1/10 massa Bumi dan jari-jarinya 1/2 jari-jari Bumi. Berapa percepatan gravitasinya? (g Bumi = 10 m/s²)', 4, 'm/s²', '10 × 0,1 : 0,25 = 4.')] },
    { id: 'o13-orbit', sesi: 13, nama: 'Orbit', v: [
      q('Satelit A mengorbit dengan kelajuan 6 km/s. Satelit B berjarak 4 kali lebih jauh dari pusat Bumi. Berapa kelajuan B?', 3, 'km/s', 'v sebanding 1 : √r.'),
      q('Periode satelit A 2 jam. Satelit B mengorbit pada jarak 9 kali lebih jauh dari pusat Bumi. Berapa periodenya?', 54, 'jam', '9 × √9 = 27 kali.'),
      q('Periode planet B 64 kali periode planet A yang mengitari bintang yang sama. Jarak orbit B berapa kali jarak orbit A?', 16, 'kali', 'r³ = 64² = 4.096, jadi r = 16.')] },
    { id: 'o14-omega', sesi: 14, nama: 'Mencari ω', v: [
      q('Balok 2 kg dipasang pada pegas dengan k = 50 N/m. Berapa laju sudut getarannya?', 5, 'rad/s', '√(50 : 2) = 5.'),
      q('Periode bandul 1,5 s. Talinya diganti menjadi 4 kali lebih panjang. Berapa periodenya?', 3, 's', 'Periode sebanding akar panjang.'),
      q('Dua pegas dengan k = 75 N/m dipasang sejajar pada balok 1,5 kg. Berapa laju sudut getarannya?', 10, 'rad/s', 'k = 150. √(150 : 1,5) = 10.')] },
    { id: 'o14-tengah', sesi: 14, nama: 'Di tengah dan di ujung', v: [
      q('Amplitudo 0,1 m dan laju sudut 8 rad/s. Berapa kelajuan maksimumnya?', 0.8, 'm/s', 'A ω = 0,8, terjadi di titik tengah.'),
      q('Amplitudo 5 cm dan laju sudut 10 rad/s. Berapa kelajuannya pada simpangan 3 cm?', 40, 'cm/s', '10 × √(25 − 9) = 40.'),
      q('Energi total getaran 16 J. Berapa energi geraknya saat simpangannya setengah amplitudo?', 12, 'J', 'Energi potensialnya 1/4, jadi sisanya 3/4.')] },
    { id: 'o15-apung', sesi: 15, nama: 'Gaya apung', v: [
      q('Kayu dengan massa jenis 700 kg/m³ terapung di air. Berapa persen volumenya yang tercelup?', 70, '%', '700 : 1.000.'),
      q('Logam beratnya 80 N di udara dan 70 N di dalam air. Berapa massa jenisnya? (ρ air = 1.000 kg/m³)', 8000, 'kg/m³', '80 : 10 × 1.000.'),
      q('Balok terapung dengan 3/4 volumenya tercelup di air. Di cairan bermassa jenis 1.250 kg/m³, berapa persen volumenya yang tercelup?', 60, '%', 'ρ balok 750. 750 : 1.250 = 60%.')] },
    { id: 'o15-alir', sesi: 15, nama: 'Air mengalir', v: [
      q('Air keluar dari lubang kecil 1,8 m di bawah permukaan tangki besar terbuka. Berapa kelajuannya? (g = 10 m/s²)', 6, 'm/s', '√(2 × 10 × 1,8) = 6.'),
      q('Diameter selang menyempit menjadi setengahnya. Kelajuan air semula 3 m/s. Berapa kelajuannya sekarang?', 12, 'm/s', 'Luasnya 1/4, jadi kelajuannya 4 kali.'),
      q('Di pipa mendatar, kelajuan air naik dari 1 m/s menjadi 3 m/s. Berapa kPa tekanannya turun? (ρ air = 1.000 kg/m³)', 4, 'kPa', '½ × 1.000 × (9 − 1) = 4.000 Pa.')] },
    { id: 'o16-pola', sesi: 16, nama: 'Gelombang terperangkap', v: [
      q('Senar sepanjang 0,8 m dengan kelajuan gelombang 320 m/s. Berapa nada dasarnya?', 200, 'Hz', 'λ = 1,6 m. 320 : 1,6 = 200.'),
      q('Nada dasar pipa tertutup di satu ujung 150 Hz. Berapa nada atas pertamanya?', 450, 'Hz', 'Hanya kelipatan ganjil: 3 × 150.'),
      q('Dua nada berurutan pada pipa tertutup di satu ujung adalah 350 Hz dan 450 Hz. Berapa nada dasarnya?', 50, 'Hz', 'Selisih dua nada berurutan 2f = 100.')] },
    { id: 'o16-doppler', sesi: 16, nama: 'Pelayangan dan Doppler', v: [
      q('Dua garpu tala 256 Hz dan 260 Hz dibunyikan bersama. Berapa pelayangan terdengar setiap detik?', 4, 'kali', 'Selisih frekuensinya.'),
      q('Pendengar mendekati sirene diam 680 Hz dengan kelajuan 20 m/s. Kelajuan bunyi 340 m/s. Berapa frekuensi yang didengarnya?', 720, 'Hz', '680 × 360 : 340 = 720.'),
      q('Kereta menjauhi pendengar yang diam dengan kelajuan 20 m/s sambil membunyikan peluit 720 Hz. Kelajuan bunyi 340 m/s. Berapa frekuensi yang didengarnya?', 680, 'Hz', '720 × 340 : 360 = 680.')] },
    { id: 'o17-kalor', sesi: 17, nama: 'Kalor', v: [
      q('100 gram air 20°C dicampur dengan 300 gram air 60°C. Berapa suhu akhirnya?', 50, '°C', '(2.000 + 18.000) : 400 = 50.'),
      q('Berapa kalor untuk menaikkan suhu 2 kg air sebesar 10°C? (c = 4.200 J/kg°C)', 84, 'kJ', '2 × 4.200 × 10 = 84.000 J.'),
      q('Berapa kalor untuk melebur 50 gram es bersuhu 0°C? (L = 80 kal/g)', 4000, 'kal', '50 × 80. Suhunya tetap 0°C.')] },
    { id: 'o17-gas', sesi: 17, nama: 'Gas dan mesin', v: [
      q('Gas bertekanan 1,5 atm pada 27°C dipanaskan sampai 327°C pada volume tetap. Berapa tekanannya?', 3, 'atm', '300 K menjadi 600 K, jadi dua kali.'),
      q('Gas menyerap kalor 500 J dan melakukan usaha 200 J. Berapa kenaikan energi dalamnya?', 300, 'J', 'ΔU = Q − W.'),
      q('Mesin Carnot bekerja di antara 500 K dan 300 K. Berapa persen efisiensinya?', 40, '%', '1 − 300/500 = 0,4.')] },
    { id: 'o18-medan', sesi: 18, nama: 'Gaya dan medan listrik', v: [
      q('Dua muatan tarik-menarik dengan gaya 0,2 N. Jaraknya dijadikan sepertiganya. Berapa gayanya?', 1.8, 'N', '9 kali lebih besar.'),
      q('Muatan +1 μC dan +4 μC terpisah 30 cm. Berapa jarak titik yang medannya nol dari +1 μC?', 10, 'cm', 'Dibagi menurut √1 : √4 = 1 : 2.'),
      q('Dua keping sejajar berjarak 5 mm diberi tegangan 100 V. Berapa kuat medannya?', 20000, 'V/m', '100 : 0,005.')] },
    { id: 'o18-kapasitor', sesi: 18, nama: 'Kapasitor', v: [
      q('Kapasitor 6 μF dan 3 μF dipasang seri. Berapa kapasitas penggantinya?', 2, 'μF', 'Seri: 6 × 3 : 9.'),
      q('Kapasitor 2 μF diberi tegangan 10 V. Berapa energinya?', 100, 'μJ', '½ × 2 × 100.'),
      q('Kapasitor 2 μF bertegangan 9 V dilepas dari baterai, lalu dihubungkan dengan 4 μF yang kosong. Berapa tegangannya?', 3, 'V', '18 μC dibagi 6 μF.')] },
    { id: 'o19-hambatan', sesi: 19, nama: 'Hambatan pengganti', v: [
      q('Resistor 6 Ω dan 3 Ω paralel, lalu diseri dengan 4 Ω. Berapa hambatan totalnya?', 6, 'Ω', '2 + 4.'),
      q('Tiga resistor 12 Ω dipasang paralel. Berapa hambatan penggantinya?', 4, 'Ω', '12 : 3.'),
      q('Kawat 5 Ω ditarik sampai panjangnya 2 kali, sedangkan volumenya tetap. Berapa hambatannya sekarang?', 20, 'Ω', 'Panjang 2 kali, luas setengah: 4 kali.')] },
    { id: 'o19-daya', sesi: 19, nama: 'Daya dan baterai', v: [
      q('Resistor 6 Ω dipasang pada 12 V. Berapa dayanya?', 24, 'W', '144 : 6.'),
      q('Lampu 60 W, 220 V dipasang pada 110 V. Hambatannya tetap. Berapa dayanya?', 15, 'W', 'Tegangan setengah, daya seperempat.'),
      q('Baterai 9 V dengan hambatan dalam 0,5 Ω mengalirkan 2 A. Berapa tegangan di kutubnya?', 8, 'V', '9 − 2 × 0,5.')] },
    { id: 'o20-belok', sesi: 20, nama: 'Gaya magnet', v: [
      q('Kawat 40 cm berarus 5 A tegak lurus medan 0,2 T. Berapa gayanya?', 0.4, 'N', '0,2 × 5 × 0,4.'),
      q('Ion bergerak melingkar dengan jari-jari 5 cm. Kelajuannya dijadikan 2 kali. Berapa jari-jarinya?', 10, 'cm', 'r sebanding v.'),
      q('Medan magnet 2 cm dari kawat lurus panjang 12 μT. Berapa medannya pada jarak 6 cm?', 4, 'μT', 'Berbanding terbalik dengan jarak: 12 : 3.')] },
    { id: 'o20-induksi', sesi: 20, nama: 'Tegangan induksi', v: [
      q('Batang 40 cm bergerak 10 m/s memotong tegak lurus medan 0,5 T. Berapa ggl-nya?', 2, 'V', 'B L v = 0,5 × 0,4 × 10.'),
      q('Fluks kumparan 50 lilitan naik dari 0,02 Wb menjadi 0,06 Wb dalam 0,1 s. Berapa ggl-nya?', 20, 'V', '50 × 0,04 : 0,1.'),
      q('Kumparan 300 lilitan diam di dalam medan 2 T yang tidak berubah. Berapa ggl induksinya?', 0, 'V', 'Fluksnya tidak berubah.')] },
  ];
})();
