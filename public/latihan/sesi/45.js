(function () {
  var J = window.GAMBAR.jaring;
  Belajar.isi(45, {
    versi: 1,
    judul: 'Jaring-jaring kubus',
    materi: [
      { judul: 'Membuka kotak', isi: [
        '<div class="umpama"><b>Umpama:</b> kamu membuka kotak kue dengan menggunting beberapa rusuknya, lalu merebahkannya di meja. Bentuk datar yang terjadi disebut <b>jaring-jaring</b>.</div>',
        J(['.A..', 'BCDE', '.F..'], true),
        '<p>Kubus punya 6 sisi, yaitu <b>3 pasang yang berhadapan</b>. Saat dilipat, sisi yang berhadapan tidak pernah bersentuhan.</p>',
      ] },
      { judul: 'Menemukan pasangan yang berhadapan', isi: [
        '<ul><li><b>Lurus:</b> lompati satu kotak. Pada gambar tadi, B berhadapan dengan D, dan C dengan E.</li><li><b>Huruf Z:</b> kedua ujungnya berhadapan.</li></ul>',
        J(['A...', 'BCD.', '..EF'], true),
        '<p>Di gambar ini A, B, C, D, E membentuk huruf Z. Ujungnya A dan E, jadi <b>A berhadapan dengan E</b>.</p>',
      ] },
      { judul: 'Yang pasti bukan jaring-jaring', isi: [
        '<p>Jaring-jaring kubus ada tepat 11 macam. Kamu tidak perlu menghafalnya. Cukup kenali yang <b>gagal</b>:</p>',
        '<ul><li>ada blok <b>2 × 2</b>,</li><li>ada <b>lima kotak lurus</b>,</li><li>ada dua kotak yang berebut tempat yang sama, misalnya kedua "telinga" berada di sisi yang sama dari empat kotak lurus.</li></ul>',
      ] },
    ],
    contoh: {
      soal: 'Huruf apa yang berhadapan dengan C?' + J(['AB..', '.CD.', '..EF'], true),
      langkah: ['Tidak ada tiga kotak lurus, jadi cari huruf Z.', 'C → D → E → F: ke kanan, ke bawah, ke kanan. Ini huruf Z.', 'Ujungnya C dan F. Jadi C berhadapan dengan <b>F</b>.', 'Dengan cara yang sama: A dengan D (lewat B dan C), dan B dengan E (lewat C dan D).'],
    },
    trik: {
      judul: 'Hitung pasangannya, jangan dilipat di kepala',
      cepat: '<ol><li>Cari pasangan yang lurus dengan <b>lompat satu</b>.</li><li>Cari pasangan di ujung <b>huruf Z</b>.</li><li>Sudah ketemu dua pasang? Pasangan ketiga adalah <b>sisanya</b>.</li></ol>',
      kenapa: 'Dari satu sisi, belok sekali sampai di sisi sebelahnya. Belok dua kali ke arah yang sama sampai di sisi seberangnya.',
      batas: 'Cara ini untuk bentuk yang memang jaring-jaring kubus. Kalau yang ditanya berhasil atau gagalnya, periksa dulu blok 2 × 2, lima kotak lurus, dan letak kedua telinganya.',
    },
    latihan: [
      { t: 'Jika jaring-jaring ini dilipat menjadi kubus, sisi yang berhadapan dengan B adalah ...', gambar: J(['AB..', '.CDE', '...F'], true), o: ['F', ['D', 'B, C, dan D tidak lurus. Jalurnya berbelok di C.'], ['E', 'E berhadapan dengan C: lurus, lompat satu.'], ['A', 'A menempel pada B, jadi tidak mungkin berhadapan.']],
        biasa: 'C berhadapan dengan E (lompat satu). A berhadapan dengan D (huruf Z lewat B dan C). Sisanya B dan F.', cepat: 'Temukan dua pasangan, pasangan ketiga adalah sisanya.' },
      { t: 'Bentuk yang BUKAN jaring-jaring kubus adalah ...', o: [J(['#..#', '####']), [J(['.#..', '####', '..#.']), 'Ini berhasil: empat lurus, dan kedua telinganya di sisi yang berbeda.'], [J(['##..', '.##.', '..##']), 'Ini berhasil: bentuk tangga.'], [J(['###..', '..###']), 'Ini berhasil: dua baris berisi tiga kotak.']],
        biasa: 'Empat kotak lurus menjadi dinding keliling. Telinganya menjadi tutup dan alas, jadi harus di sisi yang berbeda. Kalau keduanya di atas, kubusnya punya dua tutup dan tidak punya alas.', cepat: 'Empat lurus → periksa letak kedua telinganya.' },
      { t: 'Bentuk yang merupakan jaring-jaring kubus adalah ...', o: [J(['#...', '###.', '..##']), [J(['##.', '##.', '.##']), 'Ada blok 2 × 2.'], [J(['.#...', '#####']), 'Ada lima kotak lurus.'], [J(['###', '###']), 'Ada blok 2 × 2.']],
        biasa: 'Coret bentuk yang memiliki blok 2 × 2 atau lima kotak lurus. Yang tersisa punya tiga pasangan yang lengkap.', cepat: 'Coret yang gagal, jangan melipat semuanya.' },
      { t: 'Pada sebuah dadu, mata yang berhadapan selalu berjumlah 7. Nilai P + Q pada jaring-jaring dadu ini adalah ...', gambar: J(['.3..', '12PQ', '.R..'], true), o: ['11', ['7', 'P dan Q bersebelahan, bukan berhadapan.'], ['9', 'Ini Q + R.'], ['10', 'Ini P + R.']],
        biasa: 'P berhadapan dengan 1, jadi P = 6. Q berhadapan dengan 2, jadi Q = 5. 6 + 5 = 11.', cepat: '(7 − 1) + (7 − 2).' },
      { t: 'Kubus kayu dicat seluruh permukaannya, lalu dipotong menjadi 27 kubus kecil yang sama besar. Banyak kubus kecil yang tepat dua sisinya bercat adalah ...', o: ['12', ['8', 'Ini kubus di pojok. Tiga sisinya bercat.'], ['6', 'Ini kubus di tengah permukaan. Hanya satu sisinya bercat.'], ['24', 'Setiap rusuk hanya menyumbang satu kubus tengah.']],
        biasa: 'Yang dua sisinya bercat berada di tengah rusuk. Kubus punya 12 rusuk, masing-masing menyumbang satu.', cepat: 'Pojok 8 (3 sisi), rusuk 12 (2 sisi), tengah muka 6 (1 sisi), dalam 1.' },
      { t: 'Jika x = 0,375 × 2,4 dan y = 87,5%, maka ...', o: ['x > y', ['x < y', 'x = 0,9 sedangkan y = 0,875.'], ['x = y', 'Keduanya berdekatan, tetapi tidak sama.'], ['x + y = 1', 'Masing-masing saja sudah lebih dari setengah.']],
        biasa: '3/8 × 2,4 = 0,9. Nilai y = 7/8 = 0,875.', cepat: '2,4 : 8 × 3 = 0,9.' },
      { t: 'Pada 18 Agustus 1945, rumusan dasar negara diubah menjadi "Ketuhanan Yang Maha Esa". Alasan utama perubahan itu adalah ...', o: ['menjaga persatuan seluruh bangsa', ['memenuhi permintaan dari Jepang', 'Keputusan itu diambil para tokoh bangsa sendiri.'], ['mempercepat pelaksanaan pemilu', 'Pemilu pertama baru diadakan tahun 1955.'], ['mengubah bentuk negara Indonesia', 'Bentuk negaranya tetap kesatuan.']],
        biasa: 'Para tokoh sepakat mengganti rumusan dari Piagam Jakarta agar dapat diterima seluruh rakyat Indonesia yang beragam.', cepat: 'Rumusannya menjadi berlaku untuk semua → persatuan.' },
    ],
    nyata: { stimulus: 'Karton berukuran 30 cm × 20 cm akan dijadikan kotak tanpa tutup. Di setiap pojoknya dipotong persegi bersisi 5 cm, lalu keempat tepinya dilipat ke atas.',
      gambar: '<svg class="gb" viewBox="0 0 320 168" role="img" aria-label="Karton 30 kali 20 sentimeter dengan persegi bersisi 5 sentimeter di keempat pojoknya"><rect x="62" y="12" width="195" height="130" fill="#ffe9b8" stroke="#26243b" stroke-width="2.5"/><g fill="#fff" stroke="#26243b" stroke-width="2"><rect x="62" y="12" width="32.5" height="32.5"/><rect x="224.5" y="12" width="32.5" height="32.5"/><rect x="62" y="109.5" width="32.5" height="32.5"/><rect x="224.5" y="109.5" width="32.5" height="32.5"/></g><rect x="94.5" y="44.5" width="130" height="65" fill="none" stroke="#1d6fe0" stroke-width="2" stroke-dasharray="6 5"/><g font-family="sans-serif" font-size="14" font-weight="bold" fill="#26243b" text-anchor="middle"><text x="159" y="161">30</text><text x="272" y="82">20</text><text x="78" y="33">5</text></g></svg>',
      t: 'Isi kotak itu adalah ... cm³',
      o: ['1.000', ['3.000', 'Ini 30 × 20 × 5. Alasnya belum dikurangi potongan pojok.'], ['1.875', 'Ini 25 × 15 × 5. Potongannya ada di kedua ujung, jadi kurangi 10.'], ['600', 'Ini luas kartonnya sebelum dipotong.']],
      biasa: 'Alasnya (30 − 10) × (20 − 10) = 200 cm². Tingginya sama dengan sisi potongan, 5 cm. 200 × 5 = 1.000.', cepat: '20 × 10 × 5.' },
    ingat: ['Lurus: lompat satu. Huruf Z: kedua ujungnya.', 'Blok 2 × 2 atau lima lurus → bukan jaring-jaring kubus.', 'Ketemu dua pasang, pasangan ketiga adalah sisanya.'],
  });
})();
