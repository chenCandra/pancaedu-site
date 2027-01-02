(function () {
  var G = window.GAMBAR, u = G.ubin, T = '#26243b', W = '#1d6fe0';
  function B(n, k, d) { return u(G.bangun(n, k, d)); }
  function P(p, q) { return u(G.petak(p, q)); }
  function J(d, n) { return u(G.jarum(d, n)); }
  // bangun bersisi n dengan t titik di dalamnya
  function S(n, t) { var s = G.bangun(n, false); for (var i = 0; i < t; i++) s += '<circle cx="' + (30 + (i - (t - 1) / 2) * 9) + '" cy="33" r="3.2" fill="' + W + '"/>'; return s; }
  // jam: a = jarum pendek kuning, b = jarum panjang biru
  function jam(a, b) {
    return '<circle cx="30" cy="30" r="25" fill="#fff" stroke="' + T + '" stroke-width="2"/><g transform="rotate(' + a + ' 30 30)"><path d="M30 30V17" stroke="#f2a900" stroke-width="6" stroke-linecap="round"/></g><g transform="rotate(' + b + ' 30 30)"><path d="M30 30V9" stroke="' + W + '" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="30" cy="30" r="3.5" fill="' + T + '"/>';
  }
  Belajar.isi(67, {
    versi: 1,
    judul: 'Ketidaksamaan gambar: dua aturan',
    materi: [
      { judul: 'Aturannya ada di antara dua ciri', isi: [
        '<div class="umpama"><b>Umpama:</b> empat orang memakai sepatu dan topi. Warna sepatunya berbeda semua, warna topinya juga berbeda semua. Lalu kamu sadar: tiga orang memakai topi yang <b>sewarna dengan sepatunya</b>. Yang satu tidak.</div>',
        '<p>Di Sesi 27 satu ciri sering sudah cukup. Di soal yang lebih sulit, tidak ada satu ciri pun yang aneh. Yang aneh adalah <b>pasangannya</b>.</p>',
      ] },
      { judul: 'Ubah gambar menjadi pasangan angka', isi: [
        G.deret([S(3, 1), S(4, 2), S(5, 3)], true),
        '<p>Tulis sisi dan titiknya: <b>(3, 1), (4, 2), (5, 3)</b>. Setelah menjadi angka, hubungannya langsung terlihat: titiknya selalu sisi kurang 2.</p>',
        '<p>Hubungan yang sering dipakai: selisihnya tetap, jumlahnya tetap, atau yang satu kelipatan yang lain.</p>',
      ] },
      { judul: 'Abaikan kesamaan dua lawan dua', isi: [
        '<p>Misalnya dua gambar memiliki 3 titik dan dua lainnya tidak. Itu <b>umpan</b>. Kesamaan dua gambar tidak menunjuk siapa pun.</p>',
        '<table class="tb"><tr><th>Pembagian</th><th>Artinya</th></tr><tr><td>4 lawan 0</td><td>aturannya terlalu longgar</td></tr><tr><td>2 lawan 2</td><td>umpan</td></tr><tr><td>3 lawan 1</td><td>itu jawabannya</td></tr></table>',
      ] },
    ],
    contoh: {
      soal: 'Gambar mana yang berbeda dari tiga lainnya?' + G.deret([S(4, 2), S(6, 3), S(3, 1), S(5, 3)], true),
      langkah: ['Ciri pertama, jumlah sisi: 4, 6, 3, 5. Semua berbeda, jadi belum membantu.', 'Ciri kedua, jumlah titik: 2, 3, 1, 3. Dua gambar sama-sama 3 titik. Itu umpan.', 'Gabungkan. Sisi − titik: 4 − 2 = <b>2</b>, 6 − 3 = <b>3</b>, 3 − 1 = <b>2</b>, 5 − 3 = <b>2</b>.', 'Tiga gambar berselisih 2. Yang berbeda adalah <b>gambar 2</b>.'],
    },
    trik: {
      judul: 'Tulis pasangannya, hitung tiga lawan satu',
      cepat: '<ol><li>Pilih dua ciri yang paling mudah dihitung.</li><li>Tulis empat pasangan angka, misalnya (4, 2).</li><li>Coba <b>kurang</b>, lalu <b>tambah</b>, lalu <b>kali</b>.</li><li>Berhenti begitu hasilnya tiga lawan satu.</li></ol>',
      kenapa: 'Mata mudah tertipu oleh bentuk yang mencolok. Angka tidak. Empat pasangan angka bisa diuji dalam beberapa detik.',
      batas: 'Kalau cirinya letak atau arah, pakai hubungan letak: berseberangan, bersebelahan, atau <b>searah jarum jam dari yang lain</b>.',
    },
    latihan: [
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [B(6, false, 4), [B(3, false, 6), 'Luar 3 dan dalam 6. Jumlahnya 9.'], [B(4, false, 5), 'Luar 4 dan dalam 5. Jumlahnya 9.'], [B(5, false, 4), 'Luar 5 dan dalam 4. Jumlahnya 9.']],
        biasa: 'Jumlah sisi luar dan dalam pada tiga gambar adalah 9. Pada yang satu ini 6 + 4 = 10.', cepat: 'Pasangannya (3, 6), (4, 5), (5, 4), (6, 4). Yang luar naik 1, yang dalam harus turun 1.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [J(0, 5), [J(270, 1), 'Dari atas, diputar ke kiri satu kali seperempat putaran: 1 titik.'], [J(180, 2), 'Dua kali seperempat putaran: 2 titik.'], [J(90, 3), 'Ke kiri tiga kali seperempat putaran: 3 titik.']],
        biasa: 'Jumlah titik menunjukkan berapa kali jarum diputar seperempat putaran ke kiri dari posisi atas. Setelah empat kali, jarum kembali ke atas, jadi titiknya seharusnya 4.', cepat: 'Urutkan menurut titiknya: 1 ke kiri, 2 ke bawah, 3 ke kanan, lalu 4 ke atas.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [P(7, 3), [P(0, 8), 'Biru dan kuning berseberangan lewat kotak tengah.'], [P(8, 0), 'Biru dan kuning berseberangan lewat kotak tengah.'], [P(2, 6), 'Biru dan kuning berseberangan lewat kotak tengah.']],
        biasa: 'Pada tiga gambar, garis dari biru ke kuning melewati kotak tengah. Pada yang satu ini tidak.', cepat: 'Tarik garis antara kedua warna. Lewat tengah atau tidak?' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [u(jam(270, 180)), [u(jam(0, 90)), 'Dari kuning, putar ke kanan seperempat putaran, sampai di biru.'], [u(jam(45, 135)), 'Dari kuning, putar ke kanan seperempat putaran, sampai di biru.'], [u(jam(225, 315)), 'Dari kuning, putar ke kanan seperempat putaran, sampai di biru.']],
        biasa: 'Sudut di antara kedua jarum selalu siku-siku, jadi sudut bukan pembedanya. Pada tiga gambar, biru berada seperempat putaran searah jarum jam dari kuning. Pada yang satu ini arahnya berlawanan.', cepat: 'Putar di kepala sampai kuning menunjuk ke atas. Biru harus menunjuk ke kanan.' },
      { t: 'Pasangan bilangan yang berbeda dari tiga lainnya adalah ...', o: ['6 dan 40', ['3 dan 12', '3 × 4 = 12.'], ['4 dan 20', '4 × 5 = 20.'], ['5 dan 30', '5 × 6 = 30.']],
        biasa: 'Bilangan kedua adalah bilangan pertama dikali bilangan sesudahnya. 6 × 7 = 42, bukan 40.', cepat: 'Bagi: 4, 5, 6, lalu seharusnya 7. 40 : 6 tidak bulat.' },
      { t: 'Sebuah mobil melaju 40 km/jam selama 2 jam, lalu 70 km/jam selama 1 jam. Kecepatan rata-ratanya adalah ... km/jam', o: ['50', ['55', 'Ini rata-rata dari 40 dan 70, padahal waktunya tidak sama.'], ['60', 'Ini berlaku kalau 2 jamnya pada laju 70.'], ['75', 'Ini 150 : 2. Waktunya 3 jam.']],
        biasa: 'Jaraknya 80 + 70 = 150 km dalam 3 jam. 150 : 3 = 50.', cepat: 'Sepertiga waktu di laju 70: 40 + 30 : 3 = 50.' },
      { t: 'Bus A berangkat setiap 12 menit dan bus B setiap 18 menit. Keduanya berangkat bersama pukul 07.00. Keduanya berangkat bersama lagi pukul ...', o: ['07.36', ['07.30', '30 menit adalah 12 + 18. Yang dicari KPK-nya.'], ['07.54', '54 bukan kelipatan 12.'], ['08.12', 'Ini pertemuan yang kedua.']],
        biasa: 'KPK dari 12 dan 18 adalah 36. Jadi 36 menit kemudian, pukul 07.36.', cepat: 'Kelipatan yang besar: 18, 36. Yang habis dibagi 12 adalah 36.' },
    ],
    nyata: { stimulus: 'Angka terakhir pada kode barang sering dipakai sebagai angka pemeriksa. Kalau kasir salah mengetik satu angka, mesin langsung tahu. Sebuah koperasi membuat sendiri kode empat angka dengan cara yang sama. Dari empat kode berikut, satu salah ketik.',
      t: 'Kode yang salah ketik adalah ...',
      o: ['5219', ['2136', '2 + 1 + 3 = 6. Cocok.'], ['4127', '4 + 1 + 2 = 7. Cocok.'], ['3238', '3 + 2 + 3 = 8. Cocok.']],
      biasa: 'Pada tiga kode, angka terakhir adalah jumlah tiga angka di depannya. 5 + 2 + 1 = 8, jadi kode itu seharusnya 5218.', cepat: 'Angka pemeriksa pasti berhubungan dengan angka lain. Coba jumlahkan dulu.' },
    ingat: ['Tidak ada ciri yang aneh? Periksa pasangannya.', 'Dua lawan dua adalah umpan.', 'Coba kurang, tambah, lalu kali.'],
  });
})();
