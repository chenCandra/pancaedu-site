(function () {
  // tabel kedua, ditulis seperti tabel soal biasa
  function T(a) { return '<div class="soal-tabel-wrap"><table class="soal-tabel">' + a.map(function (b, i) { return '<tr>' + b.map(function (x) { return i ? '<td>' + x + '</td>' : '<th>' + x + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  var jual = [['Barang', 'Terjual'], ['Roti', '60'], ['Susu', '80'], ['Buah', '50']],
    untung = T([['Barang', 'Untung per buah'], ['Roti', 'Rp1.500'], ['Susu', 'Rp1.000'], ['Buah', 'Rp2.000']]);
  Belajar.isi(71, {
    versi: 1,
    judul: 'Membandingkan dua tabel',
    materi: [
      { judul: 'Dua saksi, satu cerita', isi: [
        '<div class="umpama"><b>Umpama:</b> dua saksi melihat kejadian yang sama. Yang satu tahu <b>siapa</b> orangnya, yang lain tahu <b>jam berapa</b>. Kamu baru mendapat cerita lengkap setelah mencocokkan keduanya lewat hal yang sama-sama mereka sebut.</div>',
        '<p>Dua tabel juga begitu. Cari dulu <b>kolom penghubungnya</b>: nama barang, kelas, atau tahun yang muncul di kedua tabel.</p>',
      ] },
      { judul: 'Persen perlu pasangannya', isi: [
        '<table class="tb"><tr><th>Yang diketahui</th><th>Yang masih perlu</th></tr><tr><td>persen lulus</td><td>banyak peserta</td></tr><tr><td>untung per buah</td><td>banyak yang terjual</td></tr><tr><td>rata-rata</td><td>banyak orangnya</td></tr></table>',
        '<p>Persen yang naik belum tentu berarti orangnya bertambah. 50% dari 10 orang hanya 5, sedangkan 20% dari 100 orang adalah 20.</p>',
      ] },
      { judul: 'Tiga langkah yang rapi', isi: [
        '<ol><li>Baca <b>pertanyaannya</b> dulu.</li><li>Tunjuk kolom yang dipakai di setiap tabel. Kolom lain diabaikan.</li><li>Hubungkan: dikali, dibagi, atau dikurangi?</li></ol>',
        '<p>Soal yang baik sering menyelipkan kolom yang tidak diperlukan. Itu bukan tanda bahwa caramu salah.</p>',
      ] },
    ],
    contoh: {
      soal: 'Kelas mana yang paling banyak anggota ekskulnya?' + T([['Kelas', 'Siswa'], ['X', '200'], ['XI', '160'], ['XII', '150']]) + T([['Kelas', 'Ikut ekskul'], ['X', '40%'], ['XI', '60%'], ['XII', '50%']]),
      langkah: ['Penghubungnya adalah kolom <b>Kelas</b>.', 'Yang ditanya banyak orang, jadi siswa <b>dikali</b> persennya.', 'X: 40% × 200 = 80. XI: 60% × 160 = <b>96</b>. XII: 50% × 150 = 75.', 'Jadi jawabannya <b>kelas XI</b>, walaupun siswa terbanyak ada di kelas X.'],
    },
    trik: {
      judul: 'Bandingkan tanpa menghitung penuh',
      cepat: '<p>Mana yang lebih besar: 200 × 40% atau 160 × 60%?</p><ol><li>Buang nol dan persen yang sama-sama ada: <b>20 × 4</b> lawan <b>16 × 6</b>.</li><li>Kecilkan dengan pembagi yang sama (bagi 4): <b>5 × 4</b> lawan <b>4 × 6</b>.</li><li>20 lawan 24. Yang kedua lebih besar.</li></ol>',
      kenapa: 'Kalau kedua sisi dibagi dengan bilangan yang sama, urutannya tidak berubah.',
      batas: 'Hanya untuk mencari <b>mana yang lebih besar</b>. Kalau yang ditanya jumlah atau selisihnya, kembalikan nol dan persen yang dibuang.',
    },
    latihan: [
      { t: 'Kedua tabel berasal dari koperasi yang sama. Barang yang memberi untung terbesar adalah ...', tabel: jual, gambar: untung, o: ['buah', ['susu', 'Paling banyak terjual, tetapi untungnya hanya 80 × 1.000 = Rp80.000.'], ['roti', 'Untungnya 60 × 1.500 = Rp90.000.'], ['semuanya sama', 'Hitung satu per satu: 90.000, 80.000, dan 100.000.']],
        biasa: 'Roti 90.000, susu 80.000, buah 50 × 2.000 = 100.000.', cepat: 'Buang nolnya: 6 × 15 = 90, 8 × 10 = 80, 5 × 20 = 100.' },
      { t: 'Koperasi ingin menaikkan harga susu sehingga untungnya menjadi Rp1.500 per buah. Akibatnya, susu yang terjual diperkirakan turun menjadi 70. Untung dari susu akan ...', tabel: jual, gambar: untung, o: ['naik Rp25.000', ['turun Rp10.000', 'Penjualannya turun 10 buah, tetapi untung setiap buahnya naik.'], ['naik Rp40.000', 'Ini 80 × 500, seolah-olah penjualannya tidak turun.'], ['naik Rp35.000', 'Ini 70 × 500. Untung yang hilang dari 10 buah belum dihitung.']],
        biasa: 'Semula 80 × 1.000 = 80.000. Menjadi 70 × 1.500 = 105.000. Selisihnya naik 25.000.', cepat: 'Tambahan 70 × 500 = 35.000, hilang 10 × 1.000 = 10.000.' },
      { t: 'Pernyataan yang sesuai dengan kedua tabel adalah ...', tabel: [['Peserta', '2025', '2026'], ['Kota P', '200', '250'], ['Kota Q', '150', '120']], gambar: T([['Persen lulus', '2025', '2026'], ['Kota P', '30%', '24%'], ['Kota Q', '40%', '45%']]), o: ['di Kota Q, persen lulusnya naik, tetapi yang lulus berkurang', ['di Kota P, yang lulus berkurang karena persennya turun', 'Kota P: 30% × 200 = 60 dan 24% × 250 = 60. Jumlahnya tetap.'], ['di Kota Q, yang lulus bertambah karena persennya naik', 'Kota Q: 40% × 150 = 60 dan 45% × 120 = 54.'], ['di kedua kota, yang lulus berkurang dengan jumlah yang sama', 'Hanya Kota Q yang berkurang, yaitu 6 orang.']],
        biasa: 'Kota P: 60 lalu 60. Kota Q: 60 lalu 54.', cepat: 'Ada kata "karena persennya"? Curigai. Banyak pesertanya juga berubah.' },
      { t: 'Sebanyak 30 siswa akan pergi ke Candi dengan satu jenis kendaraan. Biaya sewa paling murah adalah ...', tabel: [['Tujuan', 'Jarak tempuh'], ['Pantai', '60 km'], ['Museum', '45 km'], ['Candi', '30 km']], gambar: T([['Kendaraan', 'Muatan', 'Sewa per km'], ['Mobil', '6 orang', 'Rp5.000'], ['Minibus', '12 orang', 'Rp8.000'], ['Bus', '35 orang', 'Rp20.000']]), o: ['Rp600.000', ['Rp720.000', 'Ini tiga minibus: 3 × 8.000 × 30.'], ['Rp240.000', 'Ini satu minibus. Muatannya hanya 12 orang.'], ['Rp750.000', 'Ini lima mobil: 5 × 5.000 × 30.']],
        biasa: 'Perlu 5 mobil (25.000 per km), 3 minibus (24.000 per km), atau 1 bus (20.000 per km). Bus paling murah: 20.000 × 30 = 600.000.', cepat: 'Bandingkan biaya per km dulu. Jaraknya dikalikan terakhir.' },
      { t: 'Pernyataan yang benar adalah ...', tabel: [['Rata-rata nilai', 'Putra', 'Putri'], ['Kelas X', '70', '80'], ['Kelas XI', '71', '81']], gambar: T([['Banyak siswa', 'Putra', 'Putri'], ['Kelas X', '20', '30'], ['Kelas XI', '30', '10']]), o: ['putra dan putri kelas XI lebih unggul, tetapi rata-rata kelasnya lebih rendah', ['rata-rata kelas XI lebih tinggi, karena putra dan putrinya lebih unggul', 'Banyak siswanya berbeda. Kelas XI lebih banyak berisi putra, yang rata-ratanya lebih rendah.'], ['rata-rata kelas XI hanya lebih tinggi satu dari rata-rata kelas X', 'Ini hanya benar kalau perbandingan putra dan putrinya sama.'], ['rata-rata setiap kelas tidak dapat dihitung dari kedua tabel itu', 'Bisa: rata-rata dikali banyak siswa memberi jumlah nilainya.']],
        biasa: 'Kelas X: (1.400 + 2.400) : 50 = 76. Kelas XI: (2.130 + 810) : 40 = 73,5.', cepat: 'Lihat condongnya: kelas X condong ke 80, kelas XI condong ke 71.' },
      { t: 'Jari-jari sebuah tabung dikali 2 dan tingginya dikali 3. Isinya menjadi ... kali semula', o: ['12', ['6', 'Jari-jari memengaruhi dua arah, jadi 2².'], ['18', 'Terbalik: yang dikuadratkan jari-jarinya, bukan tingginya.'], ['36', 'Ini (2 × 3)². Tingginya tidak dikuadratkan.']],
        biasa: 'Luas alasnya 2² = 4 kali, tingginya 3 kali. 4 × 3 = 12.', cepat: 'Hitung arahnya: dua arah dikali 2, satu arah dikali 3.' },
      { t: 'Hanya siswa yang sudah membayar iuran yang boleh ikut kemah.\nSemua yang ikut kemah membawa senter.\nTono ikut kemah.\nKesimpulan yang pasti adalah ...', o: ['Tono membawa senter dan sudah membayar iuran', ['Tono membawa senter, tetapi iurannya belum pasti', 'Hanya yang sudah membayar yang boleh ikut.'], ['semua yang sudah membayar iuran membawa senter', 'Yang membayar belum tentu ikut kemah.'], ['semua yang membawa senter ikut kemah', 'Ini melawan arah panah.']],
        biasa: 'Ikut kemah → sudah membayar. Ikut kemah → membawa senter. Tono ikut kemah, jadi keduanya pasti.', cepat: 'Titik berangkat: Tono ada di "kemah". Ikuti semua panah yang keluar dari situ.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Energi listrik yang dipakai sebuah alat sama dengan daya dikali lama pemakaiannya. Kedua tabel berikut menunjukkan pemakaian sehari di sebuah rumah.',
      tabel: [['Alat', 'Daya (watt)'], ['AC', '800'], ['Kulkas', '100'], ['Setrika', '350']],
      gambar: T([['Alat', 'Dipakai per hari'], ['AC', '5 jam'], ['Kulkas', '24 jam'], ['Setrika', '1 jam']]),
      t: 'Tentukan benar atau salah setiap pernyataan.',
      p: [['Alat dengan daya terkecil memakai energi paling sedikit.', false, 'Kulkas 100 × 24 = 2.400. Setrika hanya 350 × 1 = 350.'],
        ['AC memakai lebih dari separuh energi ketiga alat itu.', true, 'AC 4.000 dari jumlah 6.750 watt-jam, sekitar 59%.'],
        ['Mengurangi pemakaian AC satu jam lebih menghemat daripada tidak menyetrika sama sekali.', true, 'Satu jam AC 800 watt-jam, sedangkan setrika 350 watt-jam.']],
      biasa: 'Daya saja belum cukup. Kulkas berdaya kecil, tetapi menyala sepanjang hari.' },
    ingat: ['Cari kolom penghubungnya dulu.', 'Persen naik belum tentu orangnya bertambah.', 'Rata-rata gabungan condong ke kelompok yang lebih banyak.'],
  });
})();
