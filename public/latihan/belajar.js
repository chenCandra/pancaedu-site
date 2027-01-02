// Mesin laman Latihan (belajar malam). Memakai /tryout/mesin.js untuk nama,
// kode, dan riwayat, supaya kemajuan ikut kode yang sama dengan Try Out.
//
// Kemajuan TIDAK disimpan di tempat terpisah: setiap sesi yang selesai menjadi
// satu entri riwayat (id "latihan-sesi-01"), dan jadwal kartu dihitung ulang
// dari entri-entri itu. topik di entri = [["k:<id kartu>", 100 atau 0], ...].
//
// Isi sesi: /latihan/sesi/<n>.js memanggil Belajar.isi(n, {...}).
//   judul, ikon, materi: [{judul, isi: [html, ...]}], contoh: {soal, langkah: []},
//   trik: {cepat, kenapa, batas}, latihan: [soal], nyata: soal, ingat: [teks]
// Soal: { t, o: [benar, [salah, kenapa], ...], biasa, cepat, stimulus, tabel, gambar }
//   tipe "bs": { t, p: [[pernyataan, true/false, kenapa], ...], biasa, cepat }
//   tipe "isi" (isian angka, dua kesempatan): { t, jawab, satuan, toleransi, petunjuk: [teks], keliru: [[angka, kenapa]], biasa, cepat }
// Kartu: /latihan/kartu.js, { id, sesi, nama, v: [[tanya, benar, [salah...], sebab], ...] }
//   unsur kelima varian kartu boleh berisi gambar soal (svg).
// Pilihan yang diawali "<svg" ditampilkan sebagai gambar; pembuatnya window.GAMBAR di kartu.js.
//   v diurutkan dari polos sampai jebakan; tingkat naik setiap kali benar.
//
// Jalur lain (misalnya OSN) memakai mesin yang sama lewat argumen ketiga Belajar.mulai:
//   { awalan: 'latihan-osn-', folder: '/latihan/osn/sesi/', draf, sebutan, judul, lama, malam, tamat }
(function () {
  'use strict';
  var U = window.LatihanKenzie.util, esc = U.escapeHtml, app = document.getElementById('belajar');
  var ISI = {}, KARTU = [], DAFTAR = [], KUNCI = 'latihanKenzie_sesiAktif';
  var J = { awalan: 'latihan-sesi-', folder: '/latihan/sesi/', sebutan: 'Sesi', judul: 'Latihan Sesi', lama: 'Sekitar 25 menit', malam: 'malam ini', tamat: 'Sambil menunggu, kerjakan Try Out atau ulangi sesi dengan nilai terendah.' };
  // Jeda antar-ulangan, sehingga kartu muncul 1, 3, 7, 16, 35 sesi setelah dipelajari
  var JEDA = [1, 2, 4, 9, 19];

  function ls(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k));
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { /* penyimpanan tidak tersedia */ }
    return null;
  }
  function nomorId(n) { return J.awalan + (n < 10 ? '0' : '') + n; }
  function entriSesi() {
    return U.riwayatTersimpan().filter(function (r) { return r.id.indexOf(J.awalan) === 0 && /^\d+$/.test(r.id.slice(J.awalan.length)); })
      .sort(function (a, b) { return Date.parse(a.tanggal) - Date.parse(b.tanggal); });
  }
  function kemajuan() {
    var e = entriSesi(), selesai = {}, st = {};
    e.forEach(function (r, i) {
      var n = +r.id.slice(J.awalan.length);
      selesai[n] = Math.max(selesai[n] || 0, r.nilai);
      KARTU.forEach(function (k) { if (k.sesi === n && !st[k.id]) st[k.id] = { kotak: 0, pada: i }; });
      (r.topik || []).forEach(function (t) {
        var id = /^k:/.test(t[0]) ? t[0].slice(2) : '';
        if (!id || !st[id]) return;
        st[id] = { kotak: t[1] >= 100 ? st[id].kotak + 1 : 0, pada: i };
      });
    });
    var lanjut = null;
    DAFTAR.forEach(function (s) { if (lanjut === null && selesai[s.n] === undefined) lanjut = s.n; });
    return { jumlah: e.length, selesai: selesai, kartu: st, lanjut: lanjut };
  }
  // Maksimal 8 kartu: yang sudah waktunya dulu, lalu ditambah sampai 6.
  function pilihKartu(sesi) {
    var k = kemajuan(), jt = [], lain = [];
    KARTU.forEach(function (c) {
      var s = k.kartu[c.id];
      if (!s || c.sesi === sesi) return;
      var telat = (k.jumlah - s.pada) - JEDA[Math.min(s.kotak, JEDA.length - 1)];
      (telat >= 0 ? jt : lain).push({ id: c.id, v: Math.min(s.kotak, c.v.length - 1), telat: telat });
    });
    jt.sort(function (a, b) { return b.telat - a.telat; });
    lain.sort(function (a, b) { return b.telat - a.telat; });
    var pilih = jt.slice(0, 8);
    for (var i = 0; pilih.length < 6 && i < jt.length; i++) {
      var c = cariKartu(jt[i].id);
      if (jt[i].v + 1 < c.v.length) pilih.push({ id: jt[i].id, v: jt[i].v + 1, tambahan: true });
    }
    for (i = 0; pilih.length < 6 && i < lain.length; i++) pilih.push({ id: lain[i].id, v: lain[i].v, pengisi: true });
    return pilih;
  }
  function cariKartu(id) { return KARTU.filter(function (c) { return c.id === id; })[0]; }

  // ---------- Beranda ----------
  function beranda() {
    var k = kemajuan(), draf = ls(KUNCI), nama = U.namaTersimpan(), tujuan = draf && ISIada(draf.n) ? draf.n : k.lanjut;
    var selesai = DAFTAR.filter(function (s) { return k.selesai[s.n] !== undefined; }).length;
    document.body.classList.remove('sedang-belajar');
    app.innerHTML =
      '<section class="lanjut kartu">' +
      '<p class="lanjut-sapa">' + (nama ? 'Halo, ' + esc(nama) + '!' : 'Halo!') + '</p>' +
      (tujuan
        ? '<h2>' + esc(judulSesi(tujuan)) + '</h2><p>' + J.lama + '. Tidak ada batas waktu, jadi baca pelan-pelan.</p>' +
          '<button type="button" class="tombol tombol-besar" data-sesi="' + tujuan + '">' + (draf && draf.n === tujuan ? '▶ Lanjutkan ' + J.sebutan + ' ' + tujuan : selesai ? '▶ Lanjut ke ' + J.sebutan + ' ' + tujuan : '▶ Mulai ' + J.sebutan + ' ' + tujuan) + '</button>'
        : '<h2>Semua sesi yang ada sudah selesai 🎉</h2><p>Sesi berikutnya sedang disiapkan. ' + J.tamat + '</p>') +
      '<div class="jejak" role="img" aria-label="' + selesai + ' dari ' + DAFTAR.length + ' sesi selesai">' + DAFTAR.map(function (s) { return '<i class="' + (k.selesai[s.n] !== undefined ? 'sudah' : s.n === tujuan ? 'kini' : '') + '"></i>'; }).join('') + '</div></section>' +
      '<h2 class="judul-kategori">📚 Daftar Sesi</h2><ol class="daftar-sesi">' +
      DAFTAR.map(function (s) {
        var v = k.selesai[s.n];
        return (s.tryoutSebelum ? kartuTryout(s.tryoutSebelum) : '') + '<li><button type="button" data-sesi="' + s.n + '" class="' + (v !== undefined ? 'sudah' : s.n === tujuan ? 'kini' : '') + '"><span class="no">' + s.n + '</span><span class="isi"><strong>' + s.ikon + ' ' + esc(s.judul) + '</strong><small>' + esc(s.ket) + '</small></span><em>' + (v !== undefined ? v : s.n === tujuan ? 'Sekarang' : '') + '</em></button></li>' + (s.tryout ? kartuTryout(s.tryout) : '');
      }).join('') + '</ol>';
    app.querySelectorAll('[data-sesi]').forEach(function (b) { b.addEventListener('click', function () { buka(+b.getAttribute('data-sesi')); }); });
  }
  function kartuTryout(t) {
    return '<li class="tryout"><a href="' + t.url + '"><span class="no">🎯</span><span class="isi"><strong>' + esc(t.judul) + '</strong><small>' + esc(t.ket) + '</small></span><em>Buka</em></a></li>';
  }
  function ISIada(n) { return DAFTAR.some(function (s) { return s.n === n; }); }
  function judulSesi(n) { var s = DAFTAR.filter(function (x) { return x.n === n; })[0]; return s ? J.sebutan + ' ' + n + ': ' + s.judul : ''; }

  function buka(n) {
    if (ISI[n]) return mulai(n);
    var el = document.createElement('script');
    el.src = J.folder + n + '.js';
    el.onload = function () { if (ISI[n]) mulai(n); };
    el.onerror = function () { el.remove(); alert('Sesi belum bisa dibuka. Periksa internetmu, lalu coba lagi.'); };
    document.head.appendChild(el);
  }

  // ---------- Satu sesi ----------
  var S = null;
  function mulai(n) {
    var d = ls(KUNCI), isi = ISI[n];
    S = d && d.n === n && d.versi === isi.versi ? d : { n: n, versi: isi.versi, i: 0, kartu: pilihKartu(n), hasil: {}, ulang: [] };
    susun();
    document.body.classList.add('sedang-belajar');
    history.pushState({ sesi: n }, '', '#sesi-' + n);
    tampil();
  }
  function susun() {
    var isi = ISI[S.n], L = [];
    if (S.kartu.length) {
      L.push({ j: 'pembuka' });
      S.kartu.forEach(function (c, i) { L.push({ j: 'kartu', i: i, kunci: 'k' + i }); });
    }
    isi.materi.forEach(function (_, i) { L.push({ j: 'materi', i: i }); });
    L.push({ j: 'contoh' }, { j: 'trik' });
    isi.latihan.forEach(function (_, i) { L.push({ j: 'soal', i: i, kunci: 'l' + i }); });
    L.push({ j: 'soal', i: 'nyata', kunci: 'nyata' });
    S.ulang.forEach(function (i) { L.push({ j: 'soal', i: i, kunci: 'u' + i, ulang: true }); });
    L.push({ j: 'akhir' });
    S.L = L;
  }
  function simpan() { var d = {}; ['n', 'versi', 'i', 'kartu', 'hasil', 'ulang'].forEach(function (k) { d[k] = S[k]; }); ls(KUNCI, d); }
  var BAGIAN = { pembuka: 'Ingat lagi', kartu: 'Ingat lagi', materi: 'Gagasan', contoh: 'Contoh', trik: 'Trik cepat', soal: 'Latihan', akhir: 'Selesai' };

  function rangka(isi, tombol) {
    var l = S.L[S.i], nama = l.ulang ? 'Coba sekali lagi' : l.i === 'nyata' ? J.nyata || 'Soal dunia nyata' : l.j === 'materi' ? 'Gagasan ' + J.malam : BAGIAN[l.j];
    app.innerHTML = '<div class="kepala-sesi"><button type="button" class="keluar" aria-label="Kembali ke daftar sesi">✕</button><div><b>' + nama + '</b><small>' + J.sebutan + ' ' + S.n + ' · ' + esc(ISI[S.n].judul) + '</small></div></div>' +
      '<div class="progres-track"><div class="progres-isi" style="width:' + Math.round(S.i / (S.L.length - 1) * 100) + '%"></div></div>' +
      '<section class="lembar kartu">' + isi + '</section>' + (tombol ? '<button type="button" class="tombol tombol-besar maju">' + tombol + '</button>' : '');
    app.querySelector('.keluar').addEventListener('click', tutup);
    var m = app.querySelector('.maju');
    if (m) m.addEventListener('click', maju);
    window.scrollTo(0, 0);
  }
  function maju() { S.i++; simpan(); tampil(); }
  function tutup() { if (S) { S = null; if (location.hash) history.replaceState(null, '', location.pathname); beranda(); window.scrollTo(0, 0); } }

  function tampil() {
    var l = S.L[S.i], d = ISI[S.n];
    if (l.j === 'pembuka') return rangka('<div class="besar">🧠</div><h2>Ingat lagi, ' + S.kartu.length + ' pertanyaan</h2><p>Ini dari sesi sebelumnya. Jawab dulu dari ingatan, tanpa membuka catatan. Lupa itu biasa. Yang lupa akan muncul lagi di sesi berikutnya.</p>', 'Siap');
    if (l.j === 'kartu') {
      var c = S.kartu[l.i], k = cariKartu(c.id), v = k.v[c.v];
      return soal(v.tipe ? v : { t: v[0], o: [v[1]].concat(v[2].map(function (x) { return [x, '']; })), biasa: v[3], gambar: v[4] }, l, k.nama);
    }
    if (l.j === 'materi') { var m = d.materi[l.i]; return rangka('<h2>' + m.judul + '</h2>' + m.isi.join(''), 'Lanjut'); }
    if (l.j === 'contoh') return contoh(d.contoh);
    if (l.j === 'trik') return rangka('<h2>⚡ ' + d.trik.judul + '</h2><div class="trik">' + d.trik.cepat + '</div><h3>Kenapa benar?</h3><p>' + d.trik.kenapa + '</p><div class="awas"><h3>⚠️ Kapan tidak boleh dipakai?</h3><p>' + d.trik.batas + '</p></div>', 'Ayo latihan');
    if (l.j === 'soal') return soal(l.i === 'nyata' ? d.nyata : d.latihan[l.i], l, l.i === 'nyata' ? J.nyata || 'Soal dunia nyata' : l.ulang ? 'Tadi belum tepat' : 'Soal ' + (l.i + 1) + ' dari ' + d.latihan.length);
    akhir();
  }
  function contoh(c) {
    var n = 1;
    (function gambar() {
      rangka('<h2>Contoh</h2><div class="soal-contoh">' + c.soal + '</div><ol class="langkah-contoh">' + c.langkah.slice(0, n).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>', n < c.langkah.length ? 'Langkah berikutnya' : 'Lanjut');
      if (n >= c.langkah.length) return;
      var lama = app.querySelector('.maju'), baru = lama.cloneNode(true);
      lama.replaceWith(baru);
      baru.addEventListener('click', function () { n++; gambar(); baru = app.querySelector('.maju'); baru.scrollIntoView({ block: 'end' }); });
    })();
  }

  function angka(s) {
    s = String(s).trim().replace(/\s/g, '').replace('−', '-');
    // "1.200" berarti seribu dua ratus, "1,5" berarti satu setengah
    if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
    s = s.replace(',', '.');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : null;
  }
  function dekat(x, y, t) { return Math.abs(x - y) <= Math.max(Math.abs(y) * (t === undefined ? 0.01 : t), 1e-9); }
  // "1.875" bisa dimaksudkan sebagai desimal, jadi kedua bacaan diterima
  function cocok(s, q) {
    var x = angka(s);
    return x !== null && (dekat(x, q.jawab, q.toleransi) || dekat(parseFloat(s), q.jawab, q.toleransi) && !/,/.test(s));
  }
  function bentukIsian(q) {
    return (q.petunjuk ? '<ol class="petunjuk"></ol><button type="button" class="minta-petunjuk">💡 Butuh petunjuk?</button>' : '') +
      '<form class="isian" autocomplete="off"><label for="isian-jawab">Jawabanmu' + (q.satuan ? ' (dalam ' + esc(q.satuan) + ')' : '') + '</label><input id="isian-jawab" type="text" inputmode="decimal" placeholder="Tulis angkanya saja"><button type="submit" class="tombol tombol-besar periksa" disabled>Periksa</button></form>';
  }

  function soal(q, l, label) {
    var bs = q.tipe === 'bs', isian = q.tipe === 'isi', pilih = {}, opsi = bs || isian ? null : U.kocokArray(q.o.map(function (x, i) { return { i: i, t: i ? x[0] : x, k: i ? x[1] : '' }; }));
    var bergambar = opsi && /^<svg/.test(q.o[0]);
    rangka('<p class="label-soal">' + esc(label) + '</p>' + (q.stimulus ? '<div class="stimulus">' + esc(q.stimulus) + '</div>' : '') +
      (q.tabel ? '<div class="soal-tabel-wrap"><table class="soal-tabel">' + q.tabel.map(function (b, i) { return '<tr>' + b.map(function (x) { return i ? '<td>' + esc(x) + '</td>' : '<th>' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>' : '') +
      (q.gambar || '') + '<p class="tanya">' + esc(q.t).replace(/\{([^{}]+)\}/g, '<u>$1</u>') + '</p>' +
      (bs ? '<div class="bs">' + q.p.map(function (p, i) { return '<div class="bs-baris" data-b="' + i + '"><span>' + esc(p[0]) + '</span><div><button type="button" data-v="1">Benar</button><button type="button" data-v="0">Salah</button></div></div>'; }).join('') + '</div><button type="button" class="tombol tombol-besar periksa" disabled>Periksa</button>'
        : isian ? bentukIsian(q)
        : '<div class="opsi-list' + (bergambar ? ' opsi-kotak' : '') + '">' + opsi.map(function (o, i) { return '<button type="button" class="opsi-item" data-i="' + o.i + '"><span class="opsi-huruf">' + 'ABCDE'[i] + '</span><span class="opsi-teks">' + (bergambar ? o.t : esc(o.t)) + '</span></button>'; }).join('') + '</div>') +
      '<div class="umpan" role="status"></div>');
    function nilai(benar, catatan) {
      if (S.hasil[l.kunci] === undefined) S.hasil[l.kunci] = benar;
      if (!benar && l.j === 'soal' && !l.ulang && l.i !== 'nyata' && S.ulang.indexOf(l.i) < 0) { S.ulang.push(l.i); susun(); }
      var u = app.querySelector('.umpan');
      u.className = 'umpan ' + (benar ? 'ya' : 'belum');
      u.innerHTML = '<h3>' + (benar ? '✓ Benar' : 'Belum tepat') + '</h3>' + (catatan ? '<p>' + esc(catatan) + '</p>' : '') +
        (q.biasa ? '<p>' + (q.cepat ? '<b>Cara biasa.</b> ' : '') + esc(q.biasa) + '</p>' : '') + (q.cepat ? '<p class="cepat"><b>⚡ Cara cepat.</b> ' + esc(q.cepat) + '</p>' : '') +
        (!benar && l.j === 'soal' && !l.ulang && l.i !== 'nyata' ? '<p class="kecil">Soal ini muncul sekali lagi di akhir.</p>' : '');
      // Hasil disimpan sebelum pindah, supaya muat ulang tidak memberi kesempatan kedua
      S.i++; simpan(); S.i--;
      var m = document.createElement('button');
      m.type = 'button'; m.className = 'tombol tombol-besar maju'; m.textContent = 'Lanjut';
      m.addEventListener('click', maju);
      app.appendChild(m);
      u.scrollIntoView({ block: 'nearest' });
    }
    if (isian) {
      var kotak = app.querySelector('.isian input'), cek = app.querySelector('.periksa'), coba = 0, buka = 0, tp = app.querySelector('.minta-petunjuk');
      if (tp) tp.addEventListener('click', function () {
        app.querySelector('.petunjuk').insertAdjacentHTML('beforeend', '<li>' + esc(q.petunjuk[buka++]) + '</li>');
        if (buka >= q.petunjuk.length) tp.remove(); else tp.textContent = '💡 Petunjuk berikutnya';
      });
      kotak.addEventListener('input', function () { cek.disabled = angka(kotak.value) === null; });
      app.querySelector('.isian').addEventListener('submit', function (e) {
        e.preventDefault();
        var x = angka(kotak.value);
        if (x === null || cek.disabled) return;
        var ok = cocok(kotak.value, q), sebab = '';
        (q.keliru || []).forEach(function (k) { if (!ok && dekat(x, k[0], q.toleransi)) sebab = k[1]; });
        coba++;
        if (!ok && coba < 2) {
          var u = app.querySelector('.umpan');
          u.className = 'umpan belum';
          u.innerHTML = '<h3>Belum tepat, coba sekali lagi</h3><p>' + esc(sebab || 'Periksa gambar, satuan, dan hitunganmu.') + '</p>';
          cek.disabled = true; kotak.select(); u.scrollIntoView({ block: 'nearest' });
          return;
        }
        kotak.disabled = true; cek.remove(); if (tp) tp.remove();
        nilai(ok, ok ? '' : (sebab ? sebab + ' ' : '') + 'Jawabannya ' + String(q.jawab).replace('.', ',') + (q.satuan ? ' ' + q.satuan : '') + '.');
      });
      return;
    }
    if (bs) {
      var per = app.querySelector('.periksa');
      app.querySelectorAll('.bs-baris').forEach(function (b) {
        b.querySelectorAll('button').forEach(function (t) {
          t.addEventListener('click', function () {
            b.querySelectorAll('button').forEach(function (x) { x.classList.toggle('pilih', x === t); x.setAttribute('aria-pressed', x === t); });
            pilih[b.getAttribute('data-b')] = t.getAttribute('data-v') === '1';
            per.disabled = Object.keys(pilih).length < q.p.length;
          });
        });
      });
      per.addEventListener('click', function () {
        var semua = true;
        q.p.forEach(function (p, i) {
          var ok = pilih[i] === p[1], b = app.querySelector('[data-b="' + i + '"]');
          if (!ok) semua = false;
          b.classList.add(ok ? 'ya' : 'belum');
          b.insertAdjacentHTML('beforeend', '<small>' + (ok ? '✓ ' : '✕ ') + '<b>' + (p[1] ? 'Benar' : 'Salah') + '.</b> ' + esc(p[2]) + '</small>');
          b.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        });
        per.remove();
        nilai(semua, '');
      });
      return;
    }
    app.querySelectorAll('.opsi-item').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i');
        app.querySelectorAll('.opsi-item').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-i') === '0') x.classList.add('ya'); });
        if (i) b.classList.add('belum');
        nilai(i === 0, i ? opsi.filter(function (o) { return o.i === i; })[0].k : '');
      });
    });
  }

  function akhir() {
    var d = ISI[S.n], h = S.hasil, n = d.latihan.length + 1, b = (h.nyata ? 1 : 0), topik = {}, kb = 0;
    d.latihan.forEach(function (_, i) { if (h['l' + i]) b++; });
    S.kartu.forEach(function (c, i) {
      var ok = h['k' + i]; if (ok) kb++;
      // kartu pengisi yang belum waktunya: bila benar, jadwalnya tidak bergeser
      if (c.pengisi && ok) return;
      // kartu yang muncul dua kali dianggap ingat hanya bila keduanya benar
      topik[c.id] = topik[c.id] === false ? false : !!ok;
    });
    var skor = Math.round(b / n * 100), no = S.n;
    U.tambahRiwayat({
      id: nomorId(no), judul: J.judul + ' ' + no + ': ' + d.judul, kategori: 'Latihan', nama: U.namaTersimpan(), tanggal: new Date().toISOString(),
      nilai: skor, benar: b, total: n, topikUlang: [], topik: Object.keys(topik).map(function (id) { return ['k:' + id, topik[id] ? 100 : 0]; }),
    });
    ls(KUNCI, null);
    var info = DAFTAR.filter(function (s) { return s.n === no; })[0] || {}, lanjut = kemajuan().lanjut;
    rangka('<div class="besar">' + (skor >= 75 ? '🎉' : '💪') + '</div><h2>' + J.sebutan + ' ' + no + ' selesai</h2><p class="nilai-akhir">' + b + ' dari ' + n + ' soal benar' + (S.kartu.length ? '<br><small>Ingat lagi: ' + kb + ' dari ' + S.kartu.length + '</small>' : '') + '</p>' +
      '<p>' + (skor >= 75 ? 'Bagus. Gagasan ' + J.malam + ' sudah kamu pegang.' : 'Tidak apa-apa. Gagasan ini akan muncul lagi di sesi berikutnya sampai melekat.') + '</p><h3>Ingat tiga hal ini</h3><ol class="ingat">' + d.ingat.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>');
    var a = document.createElement('div');
    a.className = 'aksi';
    a.innerHTML = (info.tryout ? '<a class="tombol tombol-besar" href="' + info.tryout.url + '">🎯 Buka ' + esc(info.tryout.judul) + '</a>' : '') +
      '<button type="button" class="tombol' + (info.tryout ? ' tombol-luar' : '') + ' tombol-besar pulang">' + (info.tryout || !lanjut ? 'Kembali ke daftar sesi' : 'Selesai untuk ' + J.malam) + '</button>';
    app.appendChild(a);
    a.querySelector('.pulang').addEventListener('click', tutup);
  }

  window.Belajar = {
    isi: function (n, d) { ISI[n] = d; },
    angka: angka,
    cocok: cocok,
    mulai: function (daftar, kartu, jalur) {
      DAFTAR = daftar; KARTU = kartu;
      Object.keys(jalur || {}).forEach(function (k) { J[k] = jalur[k]; });
      if (J.draf) KUNCI = J.draf;
      beranda();
      window.addEventListener('popstate', function () { if (S) tutup(); });
      window.addEventListener('latihan:riwayat', function () { if (!S) beranda(); });
      var m = /^#sesi-(\d+)$/.exec(location.hash);
      if (m && ISIada(+m[1])) buka(+m[1]);
    },
  };
})();
