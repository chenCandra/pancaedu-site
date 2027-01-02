// Daftar sesi dan kartu "Ingat lagi" untuk jalur OSN Fisika. Semua kartu berbentuk isian.
window.DAFTAR_SESI = [
  { n: 1, ikon: '🧭', judul: 'Vektor, satuan, dan menaksir', ket: 'Pecah, jumlahkan, gabungkan' },
  { n: 2, ikon: '📈', judul: 'Gerak lurus dari grafik', ket: 'Luas adalah perpindahan' },
  { n: 3, ikon: '🏀', judul: 'Gerak parabola dan gerak relatif', ket: 'Pindah kursi, gravitasi menghilang' },
  { n: 4, ikon: '🛗', judul: 'Hukum Newton dan diagram gaya', ket: 'Sistem dulu, lalu satu benda' },
  { n: 5, ikon: '⛰️', judul: 'Gesekan, bidang miring, katrol', ket: 'Luruskan talinya' },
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
  ];
})();
