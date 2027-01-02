(function () {
  var G = window.GAMBAR;
  function P(p, q) { return G.ubin(G.petak(p, q)); }
  Belajar.isi(69, {
    versi: 1,
    judul: 'Volume dan perbesaran',
    materi: [
      { judul: 'Menumpuk lantai', isi: [
        '<div class="umpama"><b>Umpama:</b> selembar roti tawar punya luas. Tumpuk sepuluh lembar, kamu mendapat satu bungkus roti. Volume adalah <b>luas alas dikali tinggi tumpukannya</b>.</div>',
        '<p class="rumus">volume = luas alas × tinggi</p>',
        '<p>Ini berlaku untuk balok, tabung, dan semua bentuk yang alas dan atasnya sama. Kalau atasnya lancip (kerucut dan limas), volumenya <b>sepertiganya</b>.</p>',
      ] },
      { judul: 'Dari sentimeter ke liter', isi: [
        '<table class="tb"><tr><th>Kubus bersisi</th><th>Isinya</th></tr><tr><td>1 cm</td><td>1 mL</td></tr><tr><td>10 cm</td><td>1 liter</td></tr><tr><td>1 m</td><td>1.000 liter</td></tr></table>',
        '<p>Kalau soal meminta liter, ubah semua ukuran ke <b>desimeter</b> dulu. 50 cm × 30 cm × 20 cm = 5 × 3 × 2 = <b>30 liter</b>.</p>',
      ] },
      { judul: 'Perbesaran: k, k², k³', isi: [
        '<p>Semua rusuk sebuah kubus dikali 3. Bayangkan kubus Rubik:</p>',
        '<table class="tb"><tr><th>Yang diukur</th><th>Menjadi</th></tr><tr><td>panjang</td><td>3 kali</td></tr><tr><td>luas permukaan</td><td>9 kali</td></tr><tr><td>volume dan berat</td><td>27 kali</td></tr></table>',
        '<p>Karena itu boneka yang dua kali lebih tinggi membutuhkan isi <b>delapan</b> kali lebih banyak.</p>',
      ] },
    ],
    contoh: {
      soal: 'Akuarium beralas 50 cm × 30 cm diisi 15 liter air. Setelah sebuah batu dimasukkan sampai tenggelam, air naik 2 cm. Berapa tinggi air mula-mula dan berapa volume batu itu?',
      langkah: ['Luas alasnya 50 × 30 = <b>1.500 cm²</b>.', '15 liter = 15.000 cm³. Tinggi air 15.000 : 1.500 = <b>10 cm</b>.', 'Batu menggantikan tempat air. Air yang naik membentuk "lapisan" setinggi 2 cm.', 'Volume batu = 1.500 × 2 = <b>3.000 cm³</b>, yaitu 3 liter.'],
    },
    trik: {
      judul: 'Hitung pangkatnya: 1, 2, atau 3',
      cepat: '<ol><li>Tanya: yang dicari <b>panjang, luas, atau isi</b>?</li><li>Panjang pakai k, luas pakai k², isi pakai k³.</li><li>Mundur? Tarik akarnya. Isi 8 kali → rusuk 2 kali → luas 4 kali.</li></ol><p>Hafalkan: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125.</p>',
      kenapa: 'Volume memiliki tiga arah: panjang, lebar, dan tinggi. Setiap arah ikut dikali k.',
      batas: 'Hanya untuk perbesaran <b>ke semua arah</b>. Kalau yang dikali 2 hanya jari-jari tabung dan tingginya tetap, volumenya 2² = 4 kali.',
    },
    latihan: [
      { t: 'Bak berbentuk balok berukuran 2 m × 1,5 m × 1 m terisi 3/4 bagian. Banyak air di dalamnya adalah ... liter', o: ['2.250', ['3.000', 'Ini kalau baknya penuh.'], ['225', '1 m³ = 1.000 liter, bukan 100 liter.'], ['750', 'Ini bagian yang masih kosong.']],
        biasa: '2 × 1,5 × 1 = 3 m³ = 3.000 liter. Tiga perempatnya 2.250 liter.', cepat: 'Seperempat dari 3.000 adalah 750. 3.000 − 750 = 2.250.' },
      { t: 'Model patung setinggi 10 cm memiliki berat 200 gram. Patung aslinya dibuat dari bahan yang sama dengan bentuk yang sama persis dan tinggi 30 cm. Kedua patung itu padat. Berat patung aslinya adalah ... kg', o: ['5,4', ['0,6', 'Ini dikali 3. Padahal lebar dan tebalnya juga ikut membesar.'], ['1,8', 'Ini dikali 9, yaitu untuk luas permukaan.'], ['6,0', 'Ini dikali 30. Perbesarannya 30 : 10 = 3.']],
        biasa: 'Perbesarannya 3 kali ke semua arah, jadi beratnya 27 kali. 27 × 200 = 5.400 gram = 5,4 kg.', cepat: 'Berat mengikuti isi: 3³ = 27.' },
      { t: 'Air setinggi 12 cm di dalam tabung P dituang seluruhnya ke tabung Q yang kosong. Jari-jari tabung Q dua kali jari-jari tabung P. Tinggi air di tabung Q adalah ... cm', o: ['3', ['6', 'Luas alasnya menjadi 4 kali, bukan 2 kali.'], ['24', 'Tabung Q lebih lebar, jadi airnya lebih rendah.'], ['1,5', 'Ini membagi 8. Tingginya sendiri tidak ikut diperbesar.']],
        biasa: 'Luas alas Q empat kali luas alas P. Volumenya sama, jadi tingginya 12 : 4 = 3.', cepat: 'Alas × 4 → tinggi : 4.' },
      { t: 'Volume sebuah kotak berbentuk kubus menjadi 8 kali semula. Kertas yang diperlukan untuk membungkus seluruh permukaannya menjadi ... kali semula', o: ['4', ['2', 'Ini perbesaran rusuknya.'], ['8', 'Ini perbesaran isinya. Kertas mengukur luas.'], ['16', 'Ini 4². Yang dikuadratkan perbesaran rusuknya, yaitu 2.']],
        biasa: 'Isi 8 kali berarti rusuknya 2 kali. Luas permukaannya 2² = 4 kali.', cepat: 'Mundur ke rusuk dulu: 8 → 2, lalu maju ke luas: 4.' },
      { t: 'Kubus kayu bersisi 4 cm dicat seluruh permukaannya, lalu dipotong menjadi kubus-kubus kecil bersisi 1 cm. Banyak kubus kecil yang terkena cat tepat pada dua sisinya adalah ...', o: ['24', ['8', 'Ini kubus di pojok. Catnya ada pada tiga sisi.'], ['48', 'Ini 12 × 4, termasuk kubus pojok yang dihitung berulang.'], ['12', 'Ini banyak rusuknya. Setiap rusuk memuat dua kubus seperti itu.']],
        biasa: 'Yang dua sisinya bercat terletak di sepanjang rusuk, tetapi bukan di pojok. Setiap rusuk memuat 4 − 2 = 2. Ada 12 rusuk, jadi 24.', cepat: 'Pojok 3 sisi, rusuk 2 sisi, muka 1 sisi, dalam 0 sisi. 12 × (4 − 2).' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [P(4, 7), [P(0, 4), 'Kuning berada satu langkah serong kanan bawah dari biru.'], [P(1, 5), 'Kuning berada satu langkah serong kanan bawah dari biru.'], [P(3, 7), 'Kuning berada satu langkah serong kanan bawah dari biru.']],
        biasa: 'Pada tiga gambar, kuning terletak serong kanan bawah dari biru. Pada yang satu ini, kuning tepat di bawahnya.', cepat: 'Letaknya berbeda semua. Lihat langkah dari biru ke kuning.' },
      { t: 'Sebuah mobil menempuh 90 km pertama dengan 45 km/jam dan 90 km berikutnya dengan 90 km/jam. Kecepatan rata-ratanya adalah ... km/jam', o: ['60', ['67,5', 'Ini rata-rata dari 45 dan 90. Waktunya tidak sama.'], ['75', 'Ini berlaku kalau waktu di laju 90 dua kali lebih lama.'], ['54', 'Periksa: 180 km dalam 3 jam.']],
        biasa: 'Waktunya 2 jam dan 1 jam. 180 : 3 = 60.', cepat: 'Jaraknya sama, jadi rata-ratanya condong ke yang lambat.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Sebuah merek susu dijual dalam dua kemasan berbentuk balok. Keduanya terisi penuh.',
      tabel: [['Kemasan', 'Ukuran', 'Harga'], ['Kecil', '5 × 4 × 10 cm', 'Rp4.000'], ['Besar', '10 × 8 × 12,5 cm', 'Rp18.000']],
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Isi kemasan besar lima kali isi kemasan kecil.', true, 'Kecil 200 mL dan besar 1.000 mL.'],
        ['Untuk jumlah susu yang sama, kemasan besar lebih murah.', true, 'Satu liter dari kemasan kecil: 5 × 4.000 = Rp20.000. Dari kemasan besar Rp18.000.'],
        ['Jika semua rusuk kemasan kecil dikali 2, isinya menjadi 400 mL.', false, 'Isinya menjadi 2³ = 8 kali, yaitu 1.600 mL.']],
      biasa: 'Hitung isi keduanya dulu, lalu samakan jumlahnya sebelum membandingkan harga.' },
    ingat: ['Volume = luas alas × tinggi.', 'Panjang k, luas k², isi k³.', 'Kubus bersisi 10 cm = 1 liter.'],
  });
})();
