(function () {
  var G = window.GAMBAR;
  function F(d, c) { return G.ubin(G.f(d, c)); }
  Belajar.isi(30, {
    versi: 1,
    judul: 'Inggris: waktu kejadian',
    materi: [
      { judul: 'Garis waktu', isi: [
        '<p>Dalam bahasa Indonesia, kata kerjanya tetap: kemarin makan, sekarang makan, besok makan. Dalam bahasa Inggris, <b>kata kerjanya ikut berubah</b>.</p>',
        '<svg class="gb" viewBox="0 0 320 124" role="img" aria-label="Garis waktu: ate di masa lalu, is eating sekarang, will eat di masa depan"><path d="M14 62H296" stroke="#26243b" stroke-width="2.5"/><path d="M308 62L292 54V70Z" fill="#26243b"/><path d="M160 30V94" stroke="#a33b00" stroke-width="2" stroke-dasharray="5 4"/><g stroke="#26243b" stroke-width="2"><circle cx="62" cy="62" r="9" fill="#ffd25e"/><circle cx="160" cy="62" r="9" fill="#a8e6c1"/><circle cx="256" cy="62" r="9" fill="#d9e9ff"/></g><g font-family="sans-serif" font-size="13" text-anchor="middle" fill="#26243b"><text x="62" y="42" font-weight="bold">ate</text><text x="160" y="24" font-weight="bold">is eating</text><text x="256" y="42" font-weight="bold">will eat</text><text x="62" y="92">yesterday</text><text x="160" y="110">now</text><text x="256" y="92">tomorrow</text></g></svg>',
        '<p>Kebiasaan yang berulang memakai bentuk biasa: She <b>eats</b> here every day.</p>',
      ] },
      { judul: 'Selesai, atau masih bersambung?', isi: [
        '<div class="umpama"><b>Umpama:</b> foto lama di album dan jejak kaki yang sampai ke pintu rumahmu. Foto itu sudah selesai, tidak terhubung dengan hari ini. Jejak kaki masih bersambung sampai sekarang.</div>',
        '<ul><li><b>Foto lama:</b> She <b>lived</b> in Jambi in 2020. (sudah tidak lagi)</li><li><b>Jejak kaki:</b> She <b>has lived</b> in Jambi since 2020. (masih sampai sekarang)</li></ul>',
      ] },
      { judul: 'Kata penanda', isi: [
        '<table class="tb"><tr><th>Penanda</th><th>Bentuk kata kerja</th></tr><tr><td>yesterday, last week, two days ago</td><td>lampau: went, played</td></tr><tr><td>now, look!, at the moment</td><td>is/are + -ing</td></tr><tr><td>every day, usually, always</td><td>bentuk biasa: goes, go</td></tr><tr><td>since 2020, for two years (masih berlangsung)</td><td>has/have + bentuk ketiga</td></tr><tr><td>tomorrow, next week</td><td>will + bentuk dasar</td></tr></table>',
      ] },
    ],
    contoh: {
      soal: 'While I ___ dinner last night, the lights went out.\n\n(cook / was cooking / have cooked)',
      langkah: ['Cari penandanya: <b>last night</b>. Jadi kejadiannya di masa lalu. Coret "cook" dan "have cooked".', 'Ada dua kejadian. Yang panjang: memasak. Yang pendek dan memotong: lampu padam.', 'Yang panjang memakai <b>was/were + -ing</b>.', 'Jawaban: <b>was cooking</b>. Artinya: saat aku sedang memasak tadi malam, lampu padam.'],
    },
    trik: {
      judul: 'Cari penandanya sebelum melihat pilihan',
      cepat: '<ol><li>Lingkari penanda waktunya.</li><li><b>ago, yesterday, last</b> → bentuk lampau, tanpa has/have.</li><li><b>since</b> → has/have.</li><li><b>by the time + kejadian lampau</b> → yang lebih dulu selesai memakai <b>had</b> + bentuk ketiga.</li></ol>',
      kenapa: 'Penanda waktu menentukan letak kejadian di garis waktu. Setelah letaknya jelas, biasanya hanya satu bentuk yang cocok.',
      batas: '"<b>For</b> two years" tidak selalu berarti masih berlangsung. <i>He worked here for two years</i> berarti ia sudah tidak bekerja di sini. Lihat kalimat di sekitarnya.',
    },
    latihan: [
      { t: 'The school ___ a new library two years ago.', o: ['opened', ['has opened', 'Ago menunjukkan waktu yang sudah selesai, jadi tanpa has.'], ['opens', 'Dua tahun lalu, bukan kebiasaan sekarang.'], ['will open', 'Ago menunjuk ke masa lalu.']],
        biasa: 'Two years ago adalah waktu lampau yang jelas, jadi memakai opened.', cepat: 'Ago → foto lama.' },
      { t: 'My brother still works at this bank. He ___ here since 2022.', o: ['has worked', ['works', 'Ada since, jadi perlu has atau have.'], ['worked', 'Ia masih bekerja di sana sampai sekarang.'], ['will work', 'Ia sudah bekerja sejak 2022.']],
        biasa: 'Dimulai tahun 2022 dan masih berlangsung, jadi has worked.', cepat: 'Since → jejak kaki.' },
      { t: 'We ___ football in the field when the rain started.', o: ['were playing', ['are playing', '"Started" menunjukkan masa lalu.'], ['have played', 'Ada kejadian lampau yang memotong, yaitu "the rain started".'], ['play', '"Started" menunjukkan masa lalu.']],
        biasa: 'Bermain bola sedang berlangsung ketika hujan mulai turun. Keduanya di masa lalu.', cepat: 'Kejadian panjang yang terpotong → was/were + -ing.' },
      { t: 'Look! The students ___ the flag.', o: ['are raising', ['raise', 'Look! berarti sedang terjadi saat ini.'], ['raised', 'Look! menunjuk ke saat ini, bukan masa lalu.'], ['is raising', 'Pelakunya banyak, jadi memakai are.']],
        biasa: 'Look! menandakan kejadian yang sedang berlangsung. Pelakunya the students, banyak.', cepat: 'Dua pemeriksaan: waktunya sekarang, pelakunya banyak.' },
      { t: 'By the time we arrived at the station, the train ___.', o: ['had left', ['has left', '"Arrived" sudah lampau. Yang lebih dulu lagi memakai had.'], ['leaves', 'Kejadiannya di masa lalu.'], ['will leave', 'Kejadiannya di masa lalu.']],
        biasa: 'Ada dua kejadian lampau. Kereta berangkat lebih dulu, jadi memakai had left.', cepat: 'Lampaunya lampau → had.' },
      { t: 'Seorang pelari menempuh 9 km dengan laju tetap 5 m/s. Waktu yang diperlukan adalah ... menit', o: ['30', ['1.800', 'Ini dalam detik.'], ['18', 'Ini lajunya dalam km/jam, bukan waktunya.'], ['45', 'Ini untuk laju 200 m setiap menit. Lajunya 300 m setiap menit.']],
        biasa: '9.000 : 5 = 1.800 detik = 30 menit.', cepat: '5 m/s = 18 km/jam. 9 km adalah setengahnya, jadi setengah jam.' },
      { t: 'Gambar yang berbeda dari tiga lainnya adalah ...', o: [F(270), [F(0, true), 'Ini F yang dicermin.'], [F(90, true), 'Ini F yang dicermin, lalu diputar.'], [F(180, true), 'Ini F yang dicermin, lalu diputar.']],
        biasa: 'Tiga gambar adalah F cermin yang diputar. Yang satu adalah F biasa yang diputar.', cepat: 'Jangan langsung mencari F cermin. Di sini justru F cermin yang kompak.' },
    ],
    nyata: { tipe: 'bs',
      stimulus: 'Dina moved to Jambi in 2023. She has been a member of the school flag team since last year. Last week, the team practised every afternoon. This week, they are preparing for the final selection, which will take place on Saturday.',
      t: 'Tentukan benar atau salah setiap pernyataan berdasarkan teks.',
      p: [['Dina is still a member of the flag team.', true, '"Has been ... since last year" berarti masih berlangsung sampai sekarang.'],
        ['The final selection has already finished.', false, '"Will take place on Saturday" berarti belum terjadi.'],
        ['The team practised only once last week.', false, '"Every afternoon" berarti setiap sore, bukan hanya sekali.']],
      biasa: 'Jawabannya ada di bentuk kata kerjanya: moved, has been, practised, are preparing, will take place.' },
    ingat: ['Cari penanda waktunya dulu.', 'Ago dan last → lampau. Since → has atau have.', 'Yang lebih dulu dari masa lalu memakai had.'],
  });
})();
