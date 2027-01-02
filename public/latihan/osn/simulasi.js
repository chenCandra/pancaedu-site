// Simulasi OSN: soal isian dengan batas waktu, tanpa petunjuk dan tanpa kunci
// sampai dikumpulkan. Dipakai laman simulasi-N.html setelah mesin.js dan belajar.js:
//   SimulasiOSN.mulai({ n, judul, menit, soal: [{ s: nomor sesi, t, jawab, satuan, gambar, biasa }], topik: { 1: 'nama', ... } })
// Waktu dihitung dari jam selesai yang disimpan, jadi tetap berjalan bila laman ditutup.
// Riwayat memakai id "latihan-osn-simulasi-01", sehingga tidak tercampur Try Out maupun hitungan sesi.
(function () {
  'use strict';
  var U = window.LatihanKenzie.util, esc = U.escapeHtml, app = document.getElementById('belajar'), D, KUNCI, S = null, jam = null;

  function baca() { try { return JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { return null; } }
  function simpan(v) { try { if (v) localStorage.setItem(KUNCI, JSON.stringify(v)); else localStorage.removeItem(KUNCI); } catch (e) { /* penyimpanan tidak tersedia */ } }
  function id() { return 'latihan-osn-simulasi-' + (D.n < 10 ? '0' : '') + D.n; }
  function terisi() { return D.soal.filter(function (_, i) { return window.Belajar.angka(S.isi[i] || '') !== null; }).length; }
  function sisaTeks(d) {
    d = Math.max(0, Math.ceil(d / 1000));
    var j = Math.floor(d / 3600), m = Math.floor(d % 3600 / 60), s = d % 60;
    return j + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function depan() {
    document.body.classList.remove('sedang-belajar');
    var lalu = U.riwayatTersimpan().filter(function (r) { return r.id === id(); });
    app.innerHTML = '<section class="lanjut kartu"><h2>' + esc(D.judul) + '</h2><p>' + D.soal.length + ' soal isian, ' + D.menit + ' menit, seperti OSN tingkat kabupaten 2026.</p>' +
      '<ul><li>Siapkan kertas, pensil, dan waktu yang tidak terputus.</li><li>Waktu terus berjalan walaupun laman ditutup. Jawabanmu tersimpan di perangkat ini.</li><li>Kerjakan yang mudah dulu. Soal boleh dilewati dan dibuka lagi.</li><li>Tulis angkanya saja, menurut satuan yang diminta. Kalau tidak disebutkan, pakai g = 10 m/s².</li></ul>' +
      (lalu.length ? '<p><b>Nilai terakhirmu: ' + lalu[0].benar + ' dari ' + lalu[0].total + '.</b></p>' : '') +
      '<button type="button" class="tombol tombol-besar mulai">▶ Mulai, waktu langsung berjalan</button></section>';
    app.querySelector('.mulai').addEventListener('click', function () {
      S = { i: 0, isi: {}, selesai: Date.now() + D.menit * 60000 };
      simpan(S); kerjakan();
    });
  }

  function kerjakan() {
    document.body.classList.add('sedang-belajar');
    clearInterval(jam);
    jam = setInterval(detik, 500);
    soal();
  }
  function detik() {
    var sisa = S.selesai - Date.now(), el = app.querySelector('.waktu-sim');
    if (sisa <= 0) return kumpulkan(true);
    if (el) { el.textContent = '⏱ ' + sisaTeks(sisa); el.classList.toggle('mepet', sisa < 600000); }
  }
  function soal() {
    var q = D.soal[S.i], akhir = S.i === D.soal.length - 1;
    app.innerHTML = '<div class="kepala-sesi"><div><b>Soal ' + (S.i + 1) + ' dari ' + D.soal.length + '</b><small>' + esc(D.judul) + '</small></div><span class="waktu-sim" role="timer"></span></div>' +
      '<section class="lembar kartu">' + (q.gambar || '') + '<p class="tanya">' + esc(q.t) + '</p>' +
      '<form class="isian" autocomplete="off"><label for="isian-jawab">Jawabanmu' + (q.satuan ? ' (dalam ' + esc(q.satuan) + ')' : '') + '</label><input id="isian-jawab" type="text" inputmode="decimal" placeholder="Tulis angkanya saja"><p class="galat-sim" role="status"></p>' +
      '<div class="pindah-sim"><button type="button" class="tombol tombol-luar sebelum"' + (S.i ? '' : ' disabled') + '>Sebelumnya</button><button type="submit" class="tombol">' + (akhir ? 'Periksa daftar' : 'Berikutnya') + '</button></div></form></section>' +
      '<nav class="nomor-sim" aria-label="Nomor soal">' + D.soal.map(function (_, i) { return '<button type="button" data-no="' + i + '" class="' + (S.isi[i] ? 'isi' : '') + (i === S.i ? ' kini' : '') + '"' + (i === S.i ? ' aria-current="true"' : '') + ' aria-label="Soal ' + (i + 1) + (S.isi[i] ? ', sudah diisi' : ', belum diisi') + '">' + (i + 1) + '</button>'; }).join('') + '</nav>' +
      '<div class="tutup-sim"><button type="button" class="tombol tombol-luar tombol-besar kumpul">Kumpulkan</button></div>';
    var k = app.querySelector('.isian input');
    k.value = S.isi[S.i] || '';
    function cek() { app.querySelector('.galat-sim').textContent = k.value.trim() && window.Belajar.angka(k.value) === null ? 'Ini belum terbaca sebagai angka. Contoh yang benar: 2,5' : ''; }
    cek();
    k.addEventListener('input', function () {
      var v = k.value.trim(), b = app.querySelector('.nomor-sim .kini');
      if (v) S.isi[S.i] = v; else delete S.isi[S.i];
      simpan(S); cek();
      b.classList.toggle('isi', !!v);
      b.setAttribute('aria-label', 'Soal ' + (S.i + 1) + (v ? ', sudah diisi' : ', belum diisi'));
    });
    app.querySelector('.isian').addEventListener('submit', function (e) { e.preventDefault(); if (akhir) tanya(); else ke(S.i + 1); });
    app.querySelector('.sebelum').addEventListener('click', function () { ke(S.i - 1); });
    app.querySelectorAll('[data-no]').forEach(function (b) { b.addEventListener('click', function () { ke(+b.getAttribute('data-no')); }); });
    app.querySelector('.kumpul').addEventListener('click', tanya);
    detik();
  }
  function ke(i) { S.i = i; simpan(S); soal(); window.scrollTo(0, 0); }
  function tanya() {
    var kosong = D.soal.length - terisi(), t = app.querySelector('.tutup-sim');
    t.innerHTML = '<section class="lembar kartu"><h2>Kumpulkan sekarang?</h2><p>' + (kosong ? 'Masih ada ' + kosong + ' soal yang belum terisi angka.' : 'Semua soal sudah terisi.') + ' Setelah dikumpulkan, jawaban tidak bisa diubah.</p><div class="pindah-sim"><button type="button" class="tombol tombol-luar batal">Belum</button><button type="button" class="tombol ya">Ya, kumpulkan</button></div></section>';
    t.querySelector('.batal').addEventListener('click', soal);
    t.querySelector('.ya').addEventListener('click', function () { kumpulkan(false); });
    t.scrollIntoView({ block: 'end' });
  }

  function kumpulkan(habis) {
    clearInterval(jam);
    var per = {}, benar = 0, hasil = D.soal.map(function (q, i) {
      var ok = window.Belajar.cocok(S.isi[i] || '', q), p = per[q.s] = per[q.s] || [0, 0];
      p[1]++; if (ok) { p[0]++; benar++; }
      return ok;
    });
    var sesi = Object.keys(per).sort(function (a, b) { return a - b; }), ulang = sesi.filter(function (s) { return per[s][0] < per[s][1]; }), isi = S.isi;
    U.tambahRiwayat({
      id: id(), judul: 'OSN Fisika ' + D.judul, kategori: 'Latihan', nama: U.namaTersimpan(), tanggal: new Date().toISOString(),
      nilai: Math.round(benar / D.soal.length * 100), benar: benar, total: D.soal.length, topikUlang: [],
      topik: sesi.map(function (s) { return [D.topik[s], Math.round(per[s][0] / per[s][1] * 100)]; }),
    });
    simpan(null); S = null;
    app.innerHTML = '<section class="lembar kartu"><div class="besar">' + (benar >= D.soal.length * 0.6 ? '🎉' : '💪') + '</div><h2>' + (habis ? 'Waktu habis' : 'Simulasi selesai') + '</h2><p class="nilai-akhir">' + benar + ' dari ' + D.soal.length + ' soal benar</p>' +
      '<p>Panduan resmi 2026 tidak menyebutkan skor setiap soal maupun nilai minimal lolos, jadi di sini hanya dihitung jumlah yang benar.</p>' +
      '<h3>Hasil setiap topik</h3><table class="tb"><tr><th>Sesi</th><th>Topik</th><th>Benar</th></tr>' + sesi.map(function (s) { return '<tr><td>' + s + '</td><td>' + esc(D.topik[s]) + '</td><td style="white-space:nowrap">' + per[s][0] + ' dari ' + per[s][1] + '</td></tr>'; }).join('') + '</table>' +
      (ulang.length ? '<p><b>Ulangi dulu:</b> Sesi ' + ulang.sort(function (a, b) { return per[a][0] - per[b][0] || a - b; }).slice(0, 3).join(', ') + '.</p>' : '<p><b>Semua topik sudah kamu kuasai.</b></p>') + '</section>' +
      '<h2 class="judul-kategori">📖 Pembahasan</h2>' + D.soal.map(function (q, i) {
        return '<section class="lembar kartu bahas-sim"><p class="label-soal">Soal ' + (i + 1) + ' · Sesi ' + q.s + '</p>' + (q.gambar || '') + '<p class="tanya">' + esc(q.t) + '</p><div class="umpan ' + (hasil[i] ? 'ya' : 'belum') + '"><h3>' + (hasil[i] ? '✓ Benar' : isi[i] ? 'Belum tepat' : 'Tidak diisi') + '</h3><p>' + (isi[i] ? 'Jawabanmu: ' + esc(isi[i]) + '. ' : '') + 'Kunci: <b>' + String(q.jawab).replace('.', ',') + (q.satuan ? ' ' + esc(q.satuan) : '') + '</b></p><p>' + esc(q.biasa) + '</p></div></section>';
      }).join('') + '<div class="aksi"><a class="tombol tombol-besar" href="/latihan/osn/">Kembali ke OSN Fisika</a></div>';
    window.scrollTo(0, 0);
  }

  window.SimulasiOSN = {
    mulai: function (data) {
      D = data; KUNCI = 'latihanKenzie_osnSimulasi' + D.n; S = baca();
      if (!S || !S.selesai) { S = null; return depan(); }
      if (Date.now() >= S.selesai) return kumpulkan(true);
      kerjakan();
    },
  };
})();
