(function () {
  var G = window.GAMBAR;
  function J(d, n, k) { return G.ubin(G.jarum(d, n, k)); }
  Belajar.isi(65, {
    versi: 1,
    judul: 'Inggris: kata penghubung',
    materi: [
      { judul: 'Empat rambu', isi: [
        '<div class="umpama"><b>Umpama:</b> kata penghubung adalah rambu jalan. Sebelum membaca kalimat berikutnya, kamu sudah tahu: lurus terus, putar balik, atau ada akibat di depan.</div>',
        '<table class="tb"><tr><th>Rambu</th><th>Katanya</th></tr><tr><td>lurus, menambah</td><td>and, moreover, in addition</td></tr><tr><td>putar balik</td><td>but, however, although, nevertheless</td></tr><tr><td>akibat</td><td>so, therefore, as a result</td></tr><tr><td>syarat</td><td>if, unless, otherwise</td></tr></table>',
      ] },
      { judul: 'Yang sering tertukar', isi: [
        '<ul><li><b>unless</b> = jika tidak. I will go <b>unless</b> it rains: aku pergi, kecuali kalau hujan.</li><li><b>otherwise</b> = kalau tidak begitu. Hurry; <b>otherwise</b>, we will be late.</li><li><b>so that</b> = supaya, diikuti kalimat. <b>In order to</b> = untuk, diikuti kata kerja.</li></ul>',
      ] },
      { judul: 'Pasangan yang setia', isi: [
        '<table class="tb"><tr><th>Pasangan</th><th>Artinya</th></tr><tr><td>both ... and</td><td>keduanya</td></tr><tr><td>either ... or</td><td>salah satu</td></tr><tr><td>neither ... nor</td><td>tidak keduanya</td></tr><tr><td>not only ... but also</td><td>bukan hanya, tetapi juga</td></tr></table>',
        '<p>Melihat yang pertama? Langsung cari pasangannya.</p>',
      ] },
    ],
    contoh: {
      soal: 'The team trained very hard; ___, they lost the final.\n\n(therefore / however / moreover / otherwise)',
      langkah: ['Arti bagian pertama: tim itu berlatih sangat keras. Nadanya <b>positif</b>.', 'Arti bagian kedua: mereka kalah di final. Nadanya <b>negatif</b>.', 'Arahnya berlawanan, jadi perlu rambu <b>putar balik</b>.', 'Jawaban: <b>however</b>. Therefore berarti kalah <i>karena</i> berlatih keras, tidak masuk akal.'],
    },
    trik: {
      judul: 'Beri tanda + dan −',
      cepat: '<ol><li>Tutup titik-titiknya. Beri tanda <b>+</b> atau <b>−</b> pada kedua bagian.</li><li><b>+ −</b> atau <b>− +</b>: pilih putar balik (however, although).</li><li><b>+ +</b> atau <b>− −</b>: tanya, "yang kedua <b>akibat</b> atau <b>tambahan</b>?"</li></ol><p>Ada both, either, atau neither? Cari pasangannya, selesai.</p>',
      kenapa: 'Kata penghubung tidak membawa isi. Ia hanya menunjukkan hubungan dua isi. Jadi jawabannya ada pada kedua bagian itu, bukan pada titik-titiknya.',
      batas: 'Periksa juga bentuk di belakangnya: although diikuti kalimat, despite diikuti kata benda (Sesi 55).',
    },
    latihan: [
      { t: 'The hike was exhausting; ___, everyone wanted to do it again.', o: ['however', ['therefore', 'Melelahkan bukan alasan untuk ingin mengulang.'], ['moreover', 'Moreover menambah hal yang searah.'], ['otherwise', 'Otherwise berarti kalau tidak begitu.']],
        biasa: 'Melelahkan (−), tetapi semua ingin mengulang (+). Arahnya berlawanan.', cepat: '− + → putar balik.' },
      { t: 'You will not improve ___ you practise every day.', o: ['unless', ['if', 'Artinya menjadi "tidak akan maju jika berlatih", terbalik.'], ['because', 'Berlatih setiap hari bukan sebab tidak maju.'], ['so that', 'So that berarti supaya.']],
        biasa: 'Kamu tidak akan maju kecuali kamu berlatih setiap hari.', cepat: 'Ganti dengan "kecuali kalau". Cocok → unless.' },
      { t: 'Neither the coach ___ the players were satisfied with the result.', o: ['nor', ['or', 'Or adalah pasangan either.'], ['and', 'And adalah pasangan both.'], ['but', 'But also adalah pasangan not only.']],
        biasa: 'Neither ... nor: pelatih tidak puas, para pemain juga tidak puas.', cepat: 'Pasangan setia: neither → nor.' },
      { t: 'The river flooded the main road; ___, the school was closed for two days.', o: ['as a result', ['however', 'Banjir dan sekolah tutup tidak berlawanan.'], ['for example', 'Sekolah tutup bukan contoh banjir, melainkan akibatnya.'], ['otherwise', 'Otherwise berarti kalau tidak begitu.']],
        biasa: 'Jalan utama kebanjiran, akibatnya sekolah ditutup dua hari.', cepat: '− − dan yang kedua akibat → as a result.' },
      { t: 'She wrote the address down ___ she would not forget it.', o: ['so that', ['in order to', 'In order to diikuti kata kerja dasar, misalnya in order to remember.'], ['because of', 'Because of diikuti kata benda.'], ['even though', 'Mencatat dan tidak lupa tidak berlawanan.']],
        biasa: 'Ia mencatat alamatnya supaya tidak lupa. Sesudahnya ada kalimat (she would not forget), jadi so that.', cepat: 'Supaya + kalimat → so that.' },
      { t: '1 + 3 + 5 + 7 + ... + 39 = ...', o: ['400', ['420', 'Ini 2 + 4 + 6 + ... + 40.'], ['361', 'Ini 19². Banyak bilangannya 20, bukan 19.'], ['800', 'Ini 20 × 40. Rata-rata ujungnya 20, bukan 40.']],
        biasa: 'Banyaknya (39 − 1) : 2 + 1 = 20. Rata-rata ujungnya 20. Jumlahnya 20 × 20 = 400.', cepat: 'Jumlah n bilangan ganjil pertama = n². 20² = 400.' },
      { t: 'Gambar yang tepat untuk tanda tanya adalah ...', gambar: G.analogi(G.jarum(0, 1, false), G.jarum(90, 3, true), G.jarum(180, 2, false)), o: [J(270, 4, true), [J(270, 4, false), 'Arah dan titiknya benar, tetapi warnanya belum berubah.'], [J(270, 3, true), 'Jumlah titiknya menyalin gambar 2. Titik bertambah dua.'], [J(90, 4, true), 'Titik dan warnanya benar, tetapi jarumnya berputar ke arah sebaliknya.']],
        biasa: 'Jarum berputar 90° searah jarum jam, titik bertambah dua, dan warnanya menjadi kuning.', cepat: 'Resep: +90°, titik +2, kuning.' },
    ],
    nyata: {
      stimulus: 'Electric scooters are quiet and cheap to use. They also need very little parking space. ___ Many riders ignore traffic rules, and the number of accidents has doubled in the last year.',
      t: 'Kalimat yang paling tepat untuk mengisi bagian yang kosong adalah ...',
      o: ['However, they can also be dangerous.', ['Therefore, everyone should buy one.', 'Kalimat sesudahnya tentang kecelakaan, bukan alasan untuk membeli.'], ['For example, bicycles are cheaper.', 'Sepeda tidak dibahas sama sekali.'], ['In addition, they are easy to park.', 'Ini mengulang kalimat sebelumnya, dan tidak menyambung ke kecelakaan.']],
      biasa: 'Dua kalimat pertama berisi kelebihan (+). Kalimat terakhir berisi bahaya (−). Yang kosong harus membelokkan arah.', cepat: '+ lalu − → However.' },
    ingat: ['Beri tanda + dan −, lalu pilih rambunya.', 'Unless = kecuali kalau.', 'Neither → nor, either → or, both → and.'],
  });
})();
