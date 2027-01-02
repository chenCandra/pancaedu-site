// Latihan Kenzie -- mesin kuis & beranda bersama, dipakai semua laman di
// folder ini. Vanilla JS polos, tanpa build/library eksternal (pola sama
// seperti public/tools/assets/katalog.js). Satu file ini dipakai dua cara:
//   - laman kuis (skd-01.html dkk) memanggil LatihanKenzie.mulaiKuis(DATA)
//     setelah mesin.js dimuat, dengan DATA = window.DATA_LATIHAN dari file itu.
//   - Beranda (index.html) memanggil LatihanKenzie.mulaiBeranda().
//
// Struktur satu objek `soal` yang diharapkan (lihat _TEMPLATE.html):
//   {
//     teks: "...",
//     opsi: { A: "...", B: "...", C: "...", D: "...", E: "..." },
//     jawaban: "C",              // huruf kunci jawaban benar, SEBELUM diacak
//     topik: "Nama Topik",       // dipakai untuk rekap penguasaan per topik
//     tingkat: "mudah|sedang|sulit",
//     pembahasan: "...",
//     trik: "...",
//     jebakan: "..."
//   }
//
// MODE TRY OUT SKD (dataLatihan.mode === "skd"), lihat skd-01.html:
//   - tiap soal punya `subtes`: "TWK" | "TIU" | "TKP"
//   - TWK/TIU: pakai `jawaban` seperti biasa, benar = 5 poin, salah/kosong = 0
//   - TKP: TIDAK pakai `jawaban`, tapi `skor: { A: 5, B: 3, C: 1, D: 4, E: 2 }`
//     (setiap opsi bernilai 1-5, kosong = 0)
//   - dataLatihan.ambangBatas = { TWK: 65, TIU: 80, TKP: 156 } -- lulus jika
//     ketiga nilai subtes >= ambang batasnya
//   - soal tetap dikelompokkan TWK -> TIU -> TKP (diacak di dalam subtes saja)

(function () {
  'use strict';

  var KUNCI_NAMA = 'latihanKenzie_nama';
  var KUNCI_RIWAYAT = 'latihanKenzie_riwayat';
  var KUNCI_KODE = 'latihanKenzie_kode';
  var MAKS_RIWAYAT = 300;
  var WAKTU_DEFAULT_DETIK = 30 * 60;
  var AMBANG_PERLU_ULANG = 70; // persen -- topik di bawah ini masuk daftar "perlu diulang"

  // ---------- Util kecil ----------

  function ambilLS(kunci, fallback) {
    try {
      var v = window.localStorage.getItem(kunci);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  }

  function simpanLS(kunci, nilai) {
    try {
      window.localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch (e) {
      /* localStorage tidak tersedia (mis. mode privat penuh) -- diamkan */
    }
  }

  function kocokArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function escapeHtml(teks) {
    var d = document.createElement('div');
    d.textContent = teks == null ? '' : String(teks);
    return d.innerHTML;
  }

  function formatWaktu(totalDetik) {
    var m = Math.floor(totalDetik / 60);
    var s = totalDetik % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function formatTanggal(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) +
        ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return iso;
    }
  }

  function namaTersimpan() {
    return (ambilLS(KUNCI_NAMA, '') || '').toString();
  }

  function simpanNama(nama) {
    simpanLS(KUNCI_NAMA, (nama || '').trim());
  }

  function riwayatTersimpan() {
    var r = ambilLS(KUNCI_RIWAYAT, []);
    return Array.isArray(r) ? r : [];
  }

  function tambahRiwayat(entri) {
    var r = riwayatTersimpan();
    r.unshift(entri);
    if (r.length > MAKS_RIWAYAT) r = r.slice(0, MAKS_RIWAYAT);
    simpanLS(KUNCI_RIWAYAT, r);
    if (kodeTersimpan()) sinkronRiwayat().catch(function () { /* dikirim ulang saat beranda dibuka */ });
  }

  // ---------- Riwayat lintas perangkat (kode mis. MANGGA-35) ----------
  // Riwayat selalu disimpan di perangkat dulu. Kalau ada kode, entri yang belum
  // terkirim (r.awan !== kode) dikirim ke server, lalu riwayat dari perangkat
  // lain digabungkan. Nama peserta TIDAK pernah dikirim.
  function kodeTersimpan() {
    return (ambilLS(KUNCI_KODE, '') || '').toString();
  }

  function kirimRiwayat(isi) {
    return fetch('/api/latihan/riwayat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(isi),
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (d) {
        if (!res.ok) throw new Error(d.error || 'Server belum bisa dihubungi.');
        return d;
      });
    });
  }

  function kunciEntri(r) {
    var t = Date.parse(r.tanggal);
    return r.id + '|' + (isNaN(t) ? r.tanggal : t);
  }

  function sinkronRiwayat(kodeBaru) {
    var kode = kodeBaru || kodeTersimpan();
    var antre = riwayatTersimpan().filter(function (r) { return r.awan !== kode; }).map(function (r) {
      var salinan = {};
      Object.keys(r).forEach(function (k) { if (k !== 'nama' && k !== 'awan') salinan[k] = r[k]; });
      return salinan;
    });
    function kirimPotongan() {
      return kirimRiwayat({ kode: kode, entri: antre.splice(0, 50) }).then(function (d) {
        return antre.length ? kirimPotongan() : d;
      });
    }
    return kirimPotongan().then(function (d) {
      // Baca ulang: bisa saja ada hasil baru yang masuk selama pengiriman
      var gabung = {}, lokal = riwayatTersimpan();
      (d.riwayat || []).forEach(function (r) { r.awan = d.kode; gabung[kunciEntri(r)] = r; });
      lokal.forEach(function (r) {
        var k = kunciEntri(r);
        if (gabung[k]) gabung[k].nama = r.nama;
        else gabung[k] = r;
      });
      var semua = Object.keys(gabung).map(function (k) { return gabung[k]; });
      semua.sort(function (a, b) { return Date.parse(b.tanggal) - Date.parse(a.tanggal); });
      simpanLS(KUNCI_RIWAYAT, semua.slice(0, MAKS_RIWAYAT));
      simpanLS(KUNCI_KODE, d.kode);
      // laman /latihan menggambar ulang kemajuannya setelah riwayat berubah
      window.dispatchEvent(new Event('latihan:riwayat'));
      return d.kode;
    });
  }

  // ====================================================================
  // BAGIAN KUIS
  // ====================================================================

  // ---------- Tipe soal ----------
  // tipe default  : pilihan ganda satu jawaban (jawaban: "C")
  // "majemuk"     : pilihan ganda kompleks, jawaban lebih dari satu
  //                 (jawaban: ["A", "C"]) -- benar jika SEMUA pilihan tepat
  // "benar-salah" : pilihan ganda kompleks kategori; tanpa opsi, tetapi
  //                 pernyataan: [{ teks: "...", benar: true }, ...] dan
  //                 opsional label: ["Benar", "Salah"] -- benar jika semua
  //                 pernyataan dinilai tepat
  // "isian"       : isian singkat berupa angka (gaya OSN-K): tanpa opsi;
  //                 jawaban: 12.5 (angka), satuan: "m/s" (opsional),
  //                 toleransi: selisih mutlak yang masih dianggap benar
  //                 (default: terbesar dari 0,1 dan 1% kunci, karena jawaban
  //                 dibulatkan 1 angka di belakang koma). Peserta boleh
  //                 menulis koma atau titik desimal.
  // Field opsional lain:
  //   bobot    : poin soal (default 1); nilai akhir = poin didapat / poin total
  //   stimulus : teks bacaan/data yang ditampilkan di atas soal (soal grup)
  //   tabel    : [["Kelas", "Nilai"], ["X", 80], ...] tampil di bawah teks soal;
  //              baris pertama jadi judul kolom kalau semuanya teks tanpa simbol gambar
  //   analogi  : perumpamaan sederhana, tampil di pembahasan
  //   infoBenar / infoSalah : catatan tambahan di pembahasan, sesuai hasil jawaban
  //   Di teks soal/stimulus, tulis {A|kata} untuk bagian bergaris bawah
  //   berlabel A (dipakai soal Written Expression TOEFL).
  // Di DATA_LATIHAN: acakSoal: false agar urutan soal tidak diacak
  // (wajib untuk soal grup yang berbagi satu stimulus), dan
  // keteranganMulai: ["...", "..."] untuk catatan format di layar mulai.

  function teksSoalHtml(teks) {
    return escapeHtml(teks).replace(/\{([A-E])\|([^}]+)\}/g, '<span class="garis-opsi"><u>$2</u><sup>$1</sup></span>');
  }

  // Soal gambar: soal.gambar = string SVG (data milik sendiri, tidak di-escape);
  // soal.opsiGambar = true berarti setiap opsi berisi string SVG.
  function gambarHtml(soal) {
    return soal.gambar ? '<div class="soal-gambar">' + soal.gambar + '</div>' : '';
  }
  function tabelHtml(soal) {
    if (!soal.tabel) return '';
    var berjudul = soal.tabelJudul !== false && soal.tabel[0].every(function (x) { return typeof x === 'string' && /[A-Za-z0-9]/.test(x); });
    return '<div class="soal-tabel-wrap"><table class="soal-tabel">' + soal.tabel.map(function (baris, i) {
      var tag = berjudul && i === 0 ? 'th' : 'td';
      return '<tr>' + baris.map(function (x) { return '<' + tag + '>' + escapeHtml(String(x)) + '</' + tag + '>'; }).join('') + '</tr>';
    }).join('') + '</table></div>';
  }
  function opsiIsiHtml(soal, h) {
    return soal.opsiGambar ? '<span class="opsi-gambar">' + soal.opsi[h] + '</span>' : teksSoalHtml(soal.opsi[h]);
  }

  function stimulusHtml(soal) {
    return soal.stimulus ? '<div class="stimulus">' + teksSoalHtml(soal.stimulus) + '</div>' : '';
  }

  // Ubah teks isian ("4,7", " -12.5 ") jadi angka; NaN jika bukan angka.
  function angkaIsian(teks) {
    var t = String(teks === undefined || teks === null ? '' : teks).replace(/\s+/g, '').replace(',', '.');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return NaN;
    return Number(t);
  }
  function toleransiIsian(soal) {
    if (typeof soal.toleransi === 'number') return soal.toleransi;
    return Math.max(0.1, Math.abs(soal.jawaban) * 0.01) + 1e-9;
  }
  function angkaTampil(x) {
    return String(x).replace('.', ',');
  }

  function sudahDijawab(soal, j) {
    if (j === undefined || j === null) return false;
    if (soal.tipe === 'isian') return !isNaN(angkaIsian(j));
    if (soal.tipe === 'benar-salah') return Object.keys(j).length > 0;
    if (soal.tipe === 'majemuk') return j.length > 0;
    return true;
  }

  function jawabanBenar(soal, j) {
    if (!sudahDijawab(soal, j)) return false;
    if (soal.skor) return soal.skor[j] === 5;
    if (soal.tipe === 'isian') {
      var v = angkaIsian(j);
      return !isNaN(v) && Math.abs(v - soal.jawaban) <= toleransiIsian(soal);
    }
    if (soal.tipe === 'benar-salah') {
      return soal.pernyataan.every(function (p, k) { return j[k] === p.benar; });
    }
    if (soal.tipe === 'majemuk') {
      var a = j.slice().sort().join(','), b = soal.jawaban.slice().sort().join(',');
      return a === b;
    }
    return j === soal.jawaban;
  }

  var URUTAN_SUBTES = ['TWK', 'TIU', 'TKP'];
  var NAMA_SUBTES = {
    TWK: 'Tes Wawasan Kebangsaan',
    TIU: 'Tes Intelegensia Umum',
    TKP: 'Tes Karakteristik Pribadi',
  };

  function mulaiKuis(dataLatihan) {
    var modeSkd = dataLatihan.mode === 'skd';
    var elApp = document.getElementById('app');
    if (!elApp) {
      console.error('Latihan Kenzie: elemen #app tidak ditemukan di laman ini.');
      return;
    }

    var state = {
      dataLatihan: dataLatihan,
      soalAcak: null, // diisi saat tombol "Mulai Latihan" ditekan
      jawabanUser: {}, // { idx: "A" }
      raguUser: {}, // { idx: true }
      idxSekarang: 0,
      waktuSisaDetik: (dataLatihan.waktuMenit || 30) * 60,
      waktuAkhirMs: null,
      timerId: null,
      selesai: false,
      hasil: null,
      audioDiputar: {}, // { idAudio: true } -- audio listening hanya boleh diputar sekali
      audioSedang: null,
    };

    // ---------- Audio listening (dibacakan suara browser, hanya sekali) ----------
    // soal.audio = { id: "a1", naskah: [{ p: "W"|"M"|"N", t: "teks" }, ...] }
    // Soal-soal yang berbagi id yang sama memakai satu audio (percakapan/talk panjang).
    function audioDidukung() {
      return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
    }
    function pilihSuara() {
      var semua = audioDidukung() ? window.speechSynthesis.getVoices() : [];
      var en = semua.filter(function (v) { return /^en[-_]?(US|GB)?/i.test(v.lang); });
      if (!en.length) en = semua.filter(function (v) { return /^en/i.test(v.lang); });
      var cariNama = function (re) { return en.filter(function (v) { return re.test(v.name); })[0]; };
      var w = cariNama(/female|samantha|zira|susan|karen|jenny|aria|libby|sonia|serena|victoria|google us english/i) || en[0] || null;
      var m = cariNama(/\bmale|daniel|david|alex|fred|guy|ryan|george|mark|google uk english male/i) || en[1] || en[0] || null;
      if (m && w && m === w && en.length > 1) m = en[1];
      return { W: w, M: m, N: w || m };
    }
    function naskahHtml(audio) {
      var nama = { W: 'Woman', M: 'Man', N: 'Narrator' };
      return audio.naskah.map(function (b) {
        return '<p><strong>' + (nama[b.p] || b.p) + ':</strong> ' + escapeHtml(b.t) + '</p>';
      }).join('');
    }
    function audioHtml(soal) {
      if (!soal.audio) return '';
      var id = soal.audio.id;
      if (!audioDidukung()) {
        return '<div class="audio-blok"><p class="audio-catatan">Browser ini tidak bisa membacakan audio. Baca naskahnya sebagai gantinya:</p>' +
          '<div class="audio-naskah">' + naskahHtml(soal.audio) + '</div></div>';
      }
      var label, dis = false;
      if (state.audioSedang === id) { label = '🔊 Sedang diputar… dengarkan baik-baik'; dis = true; }
      else if (state.audioDiputar[id]) { label = '✔️ Audio sudah diputar'; dis = true; }
      else label = '▶️ Putar audio';
      return '<div class="audio-blok">' +
        '<button type="button" class="tombol tombol-audio" id="btn-audio"' + (dis ? ' disabled' : '') + '>' + label + '</button>' +
        '<p class="audio-catatan">' + (state.audioDiputar[id] || state.audioSedang === id ? 'Seperti tes asli, audio hanya diputar satu kali.' : 'Audio hanya bisa diputar SATU kali. Siapkan diri sebelum menekan tombol.') + '</p>' +
        '</div>';
    }
    function putarAudio(audio) {
      if (!audioDidukung() || state.audioDiputar[audio.id] || state.audioSedang) return;
      var synth = window.speechSynthesis;
      synth.cancel();
      var suara = pilihSuara();
      state.audioSedang = audio.id;
      var sisa = audio.naskah.length;
      var selesai = function () {
        if (state.audioSedang !== audio.id) return;
        state.audioSedang = null;
        state.audioDiputar[audio.id] = true;
        if (!state.selesai) renderSoal();
      };
      audio.naskah.forEach(function (b) {
        var u = new SpeechSynthesisUtterance(b.t);
        u.lang = 'en-US';
        if (suara[b.p]) u.voice = suara[b.p];
        u.rate = 0.92;
        u.pitch = b.p === 'M' ? 0.8 : (b.p === 'W' ? 1.15 : 1);
        u.onend = u.onerror = function () { sisa--; if (sisa <= 0) selesai(); };
        synth.speak(u);
      });
      // Pengaman: beberapa browser tidak memicu onend. Setelah perkiraan durasi
      // (± 2 kata/detik) ditambah jeda, audio dianggap selesai.
      var jumlahKata = audio.naskah.reduce(function (t, b) { return t + b.t.split(/\s+/).length; }, 0);
      setTimeout(selesai, (jumlahKata / 2 + audio.naskah.length * 2 + 10) * 1000);
      renderSoal();
    }
    if (audioDidukung()) {
      // daftar suara di Chrome baru tersedia setelah event ini
      try { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = function () {}; } catch (e) {}
    }

    renderMulai();

    // ---------- Layar Mulai ----------
    function renderMulai() {
      var namaAwal = escapeHtml(namaTersimpan());
      elApp.innerHTML =
        '<div class="kontainer">' +
        '<div class="mulai-kartu kartu">' +
        '<span class="kategori-badge">' + escapeHtml(dataLatihan.kategori) + '</span>' +
        '<h1>' + escapeHtml(dataLatihan.judul) + '</h1>' +
        (dataLatihan.deskripsi ? '<p style="color:var(--tinta-lembut)">' + escapeHtml(dataLatihan.deskripsi) + '</p>' : '') +
        '<div class="info-baris">' +
        '<span>📝 ' + dataLatihan.soal.length + ' soal</span>' +
        '<span>⏱️ ' + (dataLatihan.waktuMenit || 30) + ' menit</span>' +
        '<span>🔤 ' + escapeHtml(dataLatihan.formatSoal || 'Pilihan ganda A–E') + '</span>' +
        '</div>' +
        (modeSkd ? infoSkdHtml() : '') +
        (Array.isArray(dataLatihan.keteranganMulai) && dataLatihan.keteranganMulai.length
          ? '<ul class="keterangan-mulai">' + dataLatihan.keteranganMulai.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ul>'
          : '') +
        '<div class="bidang-nama">' +
        '<label for="input-nama-mulai">Nama kamu</label>' +
        '<input type="text" id="input-nama-mulai" placeholder="Tulis namamu di sini" value="' + namaAwal + '" maxlength="60">' +
        '<p class="kode-mulai">🔑 ' + (kodeTersimpan()
          ? 'Nilai disimpan ke kode <strong>' + escapeHtml(kodeTersimpan()) + '</strong>'
          : 'Nilai hanya disimpan di perangkat ini. <a href="/tryout/#kode-riwayat">Buat atau isi kodemu</a>') + '</p>' +
        '</div>' +
        '<button class="tombol tombol-besar" id="btn-mulai-kuis">🚀 Mulai Try Out</button>' +
        '<p style="margin-top:0.85rem;font-size:0.8125rem;color:var(--tinta-faint)">' + (modeSkd ? 'Soal diacak di dalam tiap subtes (TWK &rarr; TIU &rarr; TKP), pilihan jawaban juga diacak.' : (dataLatihan.acakSoal === false ? 'Urutan soal mengikuti format tes asli.' : 'Urutan soal &amp; pilihan jawaban akan diacak setiap kamu mulai.')) + '</p>' +
        '</div>' +
        '</div>';

      document.getElementById('btn-mulai-kuis').addEventListener('click', function () {
        var nama = document.getElementById('input-nama-mulai').value.trim();
        if (!nama) {
          window.alert('Tulis namamu dulu ya, biar hasilnya bisa dicatat.');
          return;
        }
        simpanNama(nama);
        state.namaPeserta = nama;
        mulaiPengerjaan();
      });
    }

    function infoSkdHtml() {
      var ab = dataLatihan.ambangBatas || {};
      var baris = URUTAN_SUBTES.map(function (st) {
        var n = dataLatihan.soal.filter(function (s) { return s.subtes === st; }).length;
        return '<tr><td><strong>' + st + '</strong> <span style="color:var(--tinta-faint)">' + NAMA_SUBTES[st] + '</span></td><td>' + n + '</td><td>' + (n * 5) + '</td><td>' + (ab[st] !== undefined ? ab[st] : '-') + '</td></tr>';
      }).join('');
      return (
        '<table class="tabel-skd"><thead><tr><th>Subtes</th><th>Soal</th><th>Maks</th><th>Ambang</th></tr></thead><tbody>' + baris + '</tbody></table>' +
        '<p class="catatan-skd">TWK &amp; TIU: benar 5 poin, salah/kosong 0. TKP: setiap pilihan bernilai 1&ndash;5, kosong 0. Lulus jika <em>ketiga</em> subtes mencapai ambang batas.</p>'
      );
    }

    function skorSoal(soal, huruf) {
      if (!huruf) return 0;
      if (soal.skor) return soal.skor[huruf] || 0;
      if (modeSkd) return huruf === soal.jawaban ? 5 : 0;
      return huruf === soal.jawaban ? 1 : 0;
    }

    function mulaiPengerjaan() {
      var urutanSoal;
      if (modeSkd) {
        // Acak di dalam tiap subtes saja, urutan subtes tetap TWK -> TIU -> TKP
        urutanSoal = [];
        URUTAN_SUBTES.forEach(function (st) {
          urutanSoal = urutanSoal.concat(kocokArray(dataLatihan.soal.filter(function (s) { return s.subtes === st; })));
        });
      } else if (dataLatihan.bagian) {
        // Tes bertahap: soal disusun per bagian (urutan bagian tetap), acak hanya di dalam bagian.
        urutanSoal = [];
        var awal = 0;
        state.bagian = dataLatihan.bagian.map(function (b) {
          var potong = dataLatihan.soal.slice(awal, awal + b.jumlah);
          urutanSoal = urutanSoal.concat(dataLatihan.acakSoal === false || b.acak === false ? potong : kocokArray(potong));
          var info = { nama: b.nama, menit: b.menit, petunjuk: b.petunjuk, ambang: b.ambang, hafalan: b.hafalan, mulai: awal, akhir: awal + b.jumlah };
          awal += b.jumlah;
          return info;
        });
      } else {
        urutanSoal = dataLatihan.acakSoal === false ? dataLatihan.soal.slice() : kocokArray(dataLatihan.soal);
      }
      state.soalAcak = urutanSoal.map(function (s) {
        if (s.tipe === 'benar-salah' || s.tipe === 'isian') return s;
        var majemuk = s.tipe === 'majemuk';
        var hurufAsli = ['A', 'B', 'C', 'D', 'E'].filter(function (h) {
          return s.opsi[h] !== undefined && s.opsi[h] !== null && s.opsi[h] !== '';
        });
        var pasangan = hurufAsli.map(function (h) {
          return { teks: s.opsi[h], benar: majemuk ? s.jawaban.indexOf(h) !== -1 : h === s.jawaban, skor: s.skor ? (s.skor[h] || 0) : null };
        });
        // Opsi yang ditandai `opsiTetap: true` (mis. soal "semua benar") tidak diacak
        var pasanganAcak = s.opsiTetap ? pasangan : kocokArray(pasangan);
        var opsiBaru = {};
        var skorBaru = s.skor ? {} : null;
        var hurufJawabanBaru = majemuk ? [] : null;
        pasanganAcak.forEach(function (item, i) {
          var hurufBaru = ['A', 'B', 'C', 'D', 'E'][i];
          opsiBaru[hurufBaru] = item.teks;
          if (item.benar) { if (majemuk) hurufJawabanBaru.push(hurufBaru); else hurufJawabanBaru = hurufBaru; }
          if (skorBaru) skorBaru[hurufBaru] = item.skor;
        });
        var klon = {};
        for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) klon[k] = s[k];
        klon.opsi = opsiBaru;
        klon.jawaban = hurufJawabanBaru;
        if (skorBaru) {
          klon.skor = skorBaru;
          // huruf dengan skor tertinggi dipakai sebagai "jawaban terbaik" di pembahasan
          klon.jawaban = Object.keys(skorBaru).reduce(function (a, b) { return skorBaru[a] >= skorBaru[b] ? a : b; });
        }
        return klon;
      });

      state.idxSekarang = 0;
      state.jawabanUser = {};
      state.raguUser = {};
      state.kecermatan = null;
      window.addEventListener('beforeunload', konfirmasiKeluar);
      // Tes daya ingat: tampilkan bahan hafalan dulu (dataLatihan.hafalan =
      // { judul, teks, detik }); bahan hilang saat soal dimulai.
      if (state.bagian) mulaiBagian(0);
      else if (dataLatihan.hafalan) renderHafalan(dataLatihan.hafalan, mulaiTimerSoal);
      else mulaiTimerSoal();
    }

    function mulaiTimerSoal() {
      state.waktuSisaDetik = (dataLatihan.waktuMenit || 30) * 60;
      state.waktuAkhirMs = Date.now() + state.waktuSisaDetik * 1000;
      renderSoal();
      state.timerId = setInterval(tikTimer, 500);
    }

    // ---------- Tes bertahap (dataLatihan.bagian) ----------
    // Setiap bagian punya waktu sendiri seperti tes asli (TOEFL ITP, IST):
    // bagian yang sudah lewat tidak bisa dibuka lagi.
    function bagianSekarang() { return state.bagian ? state.bagian[state.bagianIdx] : null; }

    function mulaiBagian(k) {
      clearInterval(state.timerId);
      state.bagianIdx = k;
      var b = state.bagian[k];
      window.scrollTo(0, 0);
      elApp.innerHTML =
        '<div class="kontainer"><div class="mulai-kartu kartu">' +
        '<span class="kategori-badge">Bagian ' + (k + 1) + ' dari ' + jumlahBagian() + '</span>' +
        '<h1>' + escapeHtml(b.nama) + '</h1>' +
        '<div class="info-baris"><span>📝 ' + (b.akhir - b.mulai) + ' soal</span><span>⏱️ ' + String(b.menit).replace('.', ',') + ' menit</span>' + (b.hafalan ? '<span>🧠 + hafalan ' + Math.round((b.hafalan.detik || 180) / 60) + ' menit</span>' : '') + '</div>' +
        (b.petunjuk ? '<div class="contoh-kecermatan"><p>' + escapeHtml(b.petunjuk) + '</p></div>' : '') +
        '<p class="petunjuk-tipe">Waktu bagian ini mulai berjalan saat tombol ditekan. Setelah pindah bagian, kamu tidak bisa kembali ke bagian sebelumnya.</p>' +
        '<button type="button" class="tombol tombol-besar" id="btn-mulai-bagian">▶️ Mulai Bagian ' + (k + 1) + '</button>' +
        '</div></div>';
      document.getElementById('btn-mulai-bagian').addEventListener('click', function () {
        if (b.hafalan) renderHafalan(b.hafalan, mulaiTimerBagian);
        else mulaiTimerBagian();
      });
    }

    function mulaiTimerBagian() {
      var b = bagianSekarang();
      state.idxSekarang = b.mulai;
      state.waktuSisaDetik = b.menit * 60;
      state.waktuAkhirMs = Date.now() + state.waktuSisaDetik * 1000;
      renderSoal();
      state.timerId = setInterval(tikTimer, 500);
    }

    // dataLatihan.kecermatan = { nama, kolom, detik, petunjuk, target }: bagian penutup
    // berupa tes kecermatan (laman harus memuat kecermatan.js), mis. Simulasi Psikotes Polri.
    // Nilai akhir = rata-rata nilai semua bagian, dibandingkan dengan dataLatihan.nilaiLulus.
    function jumlahBagian() { return state.bagian.length + (dataLatihan.kecermatan ? 1 : 0); }

    function akhiriBagianAtauKuis(habisWaktu) {
      if (state.bagian && state.bagianIdx < state.bagian.length - 1) mulaiBagian(state.bagianIdx + 1);
      else if (state.bagian && dataLatihan.kecermatan) mulaiBagianKecermatan();
      else selesaikanKuis(habisWaktu);
    }

    function mulaiBagianKecermatan() {
      clearInterval(state.timerId);
      var kc = dataLatihan.kecermatan;
      window.scrollTo(0, 0);
      elApp.innerHTML =
        '<div class="kontainer"><div class="mulai-kartu kartu">' +
        '<span class="kategori-badge">Bagian ' + jumlahBagian() + ' dari ' + jumlahBagian() + '</span>' +
        '<h1>' + escapeHtml(kc.nama) + '</h1>' +
        '<div class="info-baris"><span>🧮 ' + kc.kolom + ' kolom</span><span>⏱️ ' + kc.detik + ' detik per kolom</span></div>' +
        '<div class="contoh-kecermatan"><p>' + escapeHtml(kc.petunjuk) + '</p></div>' +
        '<p class="petunjuk-tipe">Kolom berikutnya langsung muncul saat waktu kolom habis. Tes ini berjalan tanpa jeda.</p>' +
        '<button type="button" class="tombol tombol-besar" id="btn-mulai-bagian">▶️ Mulai Bagian ' + jumlahBagian() + '</button>' +
        '</div></div>';
      document.getElementById('btn-mulai-bagian').addEventListener('click', function () {
        window.TesKecermatan.mulai({
          id: dataLatihan.id, judul: kc.nama, kategori: dataLatihan.kategori, deskripsi: '',
          jumlahKolom: kc.kolom, detikPerKolom: kc.detik, jenis: 'campuran',
          lanjut: function (hasil) { state.kecermatan = hasil; selesaikanKuis(false); },
        });
      });
    }

    function renderHafalan(hf, lanjut) {
      var akhir = Date.now() + (hf.detik || 180) * 1000;
      elApp.innerHTML =
        '<div class="header-kuis"><div class="kontainer"><div class="header-kuis-baris">' +
        '<strong>' + escapeHtml(hf.judul || 'Hafalkan bahan berikut') + '</strong>' +
        '<span class="timer-kuis" id="timer-hafalan">⏱️ ' + formatWaktu(hf.detik || 180) + '</span>' +
        '</div></div></div>' +
        '<div class="kontainer"><div class="kartu">' +
        '<p class="soal-nomor-label">Waktu menghafal</p>' +
        '<div class="stimulus hafalan-teks">' + escapeHtml(hf.teks) + '</div>' +
        '<p class="petunjuk-tipe">Saat waktu habis, bahan ini disembunyikan dan soal dimulai. Bahan tidak bisa dilihat lagi.</p>' +
        '<button type="button" class="tombol tombol-besar" id="btn-hafalan-siap">Saya sudah hafal, mulai soal →</button>' +
        '</div></div>';
      var t = setInterval(function () {
        var sisa = Math.max(0, Math.ceil((akhir - Date.now()) / 1000));
        var el = document.getElementById('timer-hafalan');
        if (el) el.textContent = '⏱️ ' + formatWaktu(sisa);
        if (sisa <= 0) { clearInterval(t); lanjut(); }
      }, 500);
      document.getElementById('btn-hafalan-siap').addEventListener('click', function () { clearInterval(t); lanjut(); });
    }

    function konfirmasiKeluar(e) {
      if (state.selesai) return;
      e.preventDefault();
      e.returnValue = '';
    }

    function tikTimer() {
      var sisaMs = state.waktuAkhirMs - Date.now();
      state.waktuSisaDetik = Math.max(0, Math.round(sisaMs / 1000));
      perbaruiTimerTampilan();
      if (state.waktuSisaDetik <= 0) {
        clearInterval(state.timerId);
        akhiriBagianAtauKuis(true);
      }
    }

    function perbaruiTimerTampilan() {
      var el = document.getElementById('timer-kuis');
      if (!el) return;
      el.textContent = '⏱️ ' + formatWaktu(state.waktuSisaDetik);
      el.classList.toggle('waspada', state.waktuSisaDetik <= 300 && state.waktuSisaDetik > 60);
      el.classList.toggle('kritis', state.waktuSisaDetik <= 60);
    }

    // ---------- Layar Soal ----------
    function renderSoal() {
      var total = state.soalAcak.length;
      var i = state.idxSekarang;
      var soal = state.soalAcak[i];
      var hurufDijawab = state.jawabanUser[i];

      var bg = bagianSekarang();
      var navMulai = bg ? bg.mulai : 0, navAkhir = bg ? bg.akhir : total;
      var navHtml = '';
      for (var n = navMulai; n < navAkhir; n++) {
        var kelas = 'nav-' + n;
        var cls = [];
        if (sudahDijawab(state.soalAcak[n], state.jawabanUser[n])) cls.push('terjawab');
        if (state.raguUser[n]) cls.push('ragu');
        if (n === i) cls.push('aktif');
        if (modeSkd && (n === 0 || state.soalAcak[n].subtes !== state.soalAcak[n - 1].subtes)) {
          navHtml += '<span class="nav-subtes">' + escapeHtml(state.soalAcak[n].subtes) + '</span>';
        }
        navHtml += '<button type="button" data-goto="' + n + '" class="' + cls.join(' ') + '">' + (n + 1) + '</button>';
      }

      var opsiHtml = '';
      var petunjukTipe = '';
      if (soal.tipe === 'benar-salah') {
        var label = soal.label || ['Benar', 'Salah'];
        var jBs = hurufDijawab || {};
        petunjukTipe = 'Tentukan ' + label[0] + ' atau ' + label[1] + ' untuk setiap pernyataan.';
        opsiHtml = '<table class="tabel-bs"><thead><tr><th>Pernyataan</th><th>' + escapeHtml(label[0]) + '</th><th>' + escapeHtml(label[1]) + '</th></tr></thead><tbody>' +
          soal.pernyataan.map(function (p, k) {
            return '<tr><td>' + teksSoalHtml(p.teks) + '</td>' +
              [true, false].map(function (v) {
                return '<td><button type="button" class="bs-pilih' + (jBs[k] === v ? ' terpilih' : '') + '" data-bs="' + k + '" data-nilai="' + (v ? '1' : '0') + '" aria-label="' + escapeHtml(v ? label[0] : label[1]) + '">' + (jBs[k] === v ? '●' : '○') + '</button></td>';
              }).join('') + '</tr>';
          }).join('') + '</tbody></table>';
      } else if (soal.tipe === 'isian') {
        petunjukTipe = 'Tulis jawaban berupa angka saja (pakai koma untuk desimal, tanpa satuan).';
        opsiHtml = '<div class="isian-baris">' +
          '<input type="text" inputmode="decimal" autocomplete="off" class="isian-input" id="input-isian" aria-label="Jawaban soal ' + (i + 1) + '" placeholder="Jawabanmu" maxlength="20" value="' + escapeHtml(hurufDijawab || '') + '">' +
          (soal.satuan ? '<span class="isian-satuan">' + escapeHtml(soal.satuan) + '</span>' : '') +
          '</div>' +
          '<p class="isian-cek" id="isian-cek" aria-live="polite"></p>';
      } else {
        var majemuk = soal.tipe === 'majemuk';
        if (majemuk) petunjukTipe = soal.pilihTepat ? 'Pilih tepat ' + soal.pilihTepat + ' jawaban. Ketuk lagi untuk membatalkan.' : 'Pilih SEMUA jawaban yang benar (bisa lebih dari satu).';
        ['A', 'B', 'C', 'D', 'E'].forEach(function (h) {
          if (soal.opsi[h] === undefined) return;
          var terpilih = majemuk ? (hurufDijawab || []).indexOf(h) !== -1 : hurufDijawab === h;
          opsiHtml +=
            '<div class="opsi-item' + (majemuk ? ' opsi-majemuk' : '') + (terpilih ? ' terpilih' : '') + '" data-pilih="' + h + '" role="' + (majemuk ? 'checkbox' : 'button') + '"' + (majemuk ? ' aria-checked="' + terpilih + '"' : '') + ' tabindex="0">' +
            '<span class="opsi-huruf">' + (majemuk ? (terpilih ? '☑' : '☐') : h) + '</span>' +
            '<span class="opsi-teks">' + (majemuk ? '<strong>' + h + '.</strong> ' : '') + opsiIsiHtml(soal, h) + '</span>' +
            '</div>';
        });
      }

      // Daftar nomor: panel samping di layar lebar. Di HP, daftar panjang
      // (> 30 soal) dilipat supaya soal langsung terlihat.
      var panelLama = elApp.querySelector('.nav-nomor');
      var gulirNav = panelLama ? panelLama.scrollTop : 0;
      var jumlahNav = navAkhir - navMulai, terjawabNav = 0;
      for (var t = navMulai; t < navAkhir; t++) if (sudahDijawab(state.soalAcak[t], state.jawabanUser[t])) terjawabNav++;

      elApp.innerHTML =
        '<div class="header-kuis"><div class="kontainer kontainer-soal">' +
        '<div class="header-kuis-baris">' +
        '<strong>' + escapeHtml(dataLatihan.judul) + '</strong>' +
        '<span class="timer-kuis" id="timer-kuis">⏱️ ' + formatWaktu(state.waktuSisaDetik) + '</span>' +
        '</div>' +
        '<div class="progres-track"><div class="progres-isi" style="width:' + Math.round(((i + 1) / total) * 100) + '%"></div></div>' +
        '</div></div>' +
        '<div class="kontainer kontainer-soal tata-soal">' +
        '<div class="nav-panel' + (jumlahNav > 30 ? ' bisa-lipat' : '') + (state.navBuka ? ' buka' : '') + '">' +
        '<button type="button" class="nav-lipat" id="btn-nav-lipat" aria-expanded="' + !!state.navBuka + '">📋 Daftar soal <span>' + terjawabNav + ' dari ' + jumlahNav + ' terjawab</span></button>' +
        '<div class="nav-nomor">' + navHtml + '</div>' +
        '</div>' +
        '<div class="kartu">' +
        '<span class="soal-nomor-label">Soal ' + (i + 1) + ' dari ' + total + (bg ? ' &middot; ' + escapeHtml(bg.nama) : '') + (modeSkd && soal.subtes ? ' &middot; ' + escapeHtml(soal.subtes) + ' (' + NAMA_SUBTES[soal.subtes] + ')' : '') + '</span>' +
        stimulusHtml(soal) +
        audioHtml(soal) +
        '<div class="soal-teks">' + teksSoalHtml(soal.teks) + '</div>' + tabelHtml(soal) +
        gambarHtml(soal) +
        (petunjukTipe ? '<p class="petunjuk-tipe">' + petunjukTipe + '</p>' : '') +
        '<div class="opsi-list' + (soal.opsiGambar ? ' opsi-list-gambar' : '') + (soal.opsiBesar ? ' opsi-besar' : '') + '">' + opsiHtml + '</div>' +
        '<div class="baris-aksi-soal">' +
        '<button type="button" class="tombol-luar tombol" id="btn-ragu">' + (state.raguUser[i] ? '🚩 Batal Tandai' : '🚩 Tandai Ragu-ragu') + '</button>' +
        '<button type="button" class="tombol-merah tombol" id="btn-selesai">' + (bg && state.bagianIdx < jumlahBagian() - 1 ? '⏭️ Selesai Bagian' : '✅ Selesai') + '</button>' +
        '</div>' +
        '<div class="baris-navigasi-soal">' +
        '<button type="button" class="tombol-luar tombol" id="btn-prev"' + (i === navMulai ? ' disabled' : '') + '>← Sebelumnya</button>' +
        '<button type="button" class="tombol tombol-hijau" id="btn-next"' + (i === navAkhir - 1 ? ' disabled' : '') + '>Selanjutnya →</button>' +
        '</div>' +
        '</div>' +
        '</div>' +
        modalKonfirmasiHtml();

      perbaruiTimerTampilan();

      var elNav = elApp.querySelector('.nav-nomor');
      elNav.scrollTop = gulirNav;
      var elAktif = elNav.querySelector('.aktif');
      if (elAktif && elNav.scrollHeight > elNav.clientHeight) {
        var kotakNav = elNav.getBoundingClientRect(), kotakAktif = elAktif.getBoundingClientRect();
        if (kotakAktif.top < kotakNav.top + 8) elNav.scrollTop -= kotakNav.top + 40 - kotakAktif.top;
        else if (kotakAktif.bottom > kotakNav.bottom - 8) elNav.scrollTop += kotakAktif.bottom - kotakNav.bottom + 40;
      }
      document.getElementById('btn-nav-lipat').addEventListener('click', function () {
        state.navBuka = !state.navBuka;
        elApp.querySelector('.nav-panel').classList.toggle('buka', state.navBuka);
        this.setAttribute('aria-expanded', String(state.navBuka));
      });

      elApp.querySelectorAll('.opsi-item').forEach(function (el) {
        var pilihOpsi = function () {
          var h = el.getAttribute('data-pilih');
          if (soal.tipe === 'majemuk') {
            var arr = (state.jawabanUser[i] || []).slice();
            var pos = arr.indexOf(h);
            if (pos === -1) arr.push(h); else arr.splice(pos, 1);
            // soal "pilih tepat N": pilihan berlebih menggantikan pilihan paling awal
            if (soal.pilihTepat && arr.length > soal.pilihTepat) arr.shift();
            if (arr.length) state.jawabanUser[i] = arr; else delete state.jawabanUser[i];
          } else {
            state.jawabanUser[i] = h;
          }
          renderSoal();
        };
        el.addEventListener('click', pilihOpsi);
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pilihOpsi();
          }
        });
      });
      var elIsian = document.getElementById('input-isian');
      if (elIsian) {
        var perbaruiIsian = function () {
          var nilaiIsian = elIsian.value;
          if (nilaiIsian.trim() === '') delete state.jawabanUser[i]; else state.jawabanUser[i] = nilaiIsian;
          var cek = document.getElementById('isian-cek');
          if (cek) cek.textContent = nilaiIsian.trim() !== '' && isNaN(angkaIsian(nilaiIsian)) ? 'Isi dengan angka saja, contoh: 4,7 atau -12' : '';
          var tombolNav = elApp.querySelector('[data-goto="' + i + '"]');
          if (tombolNav) tombolNav.classList.toggle('terjawab', sudahDijawab(soal, state.jawabanUser[i]));
        };
        elIsian.addEventListener('input', perbaruiIsian);
        elIsian.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            if (state.idxSekarang < navAkhir - 1) { state.idxSekarang++; renderSoal(); }
          }
        });
        perbaruiIsian();
      }
      elApp.querySelectorAll('[data-bs]').forEach(function (el) {
        el.addEventListener('click', function () {
          var obj = {};
          var lama = state.jawabanUser[i] || {};
          for (var kk in lama) if (Object.prototype.hasOwnProperty.call(lama, kk)) obj[kk] = lama[kk];
          obj[el.getAttribute('data-bs')] = el.getAttribute('data-nilai') === '1';
          state.jawabanUser[i] = obj;
          renderSoal();
        });
      });
      elApp.querySelectorAll('[data-goto]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.idxSekarang = parseInt(el.getAttribute('data-goto'), 10);
          state.navBuka = false;
          renderSoal();
        });
      });
      var elAudio = document.getElementById('btn-audio');
      if (elAudio) elAudio.addEventListener('click', function () { putarAudio(soal.audio); });
      document.getElementById('btn-ragu').addEventListener('click', function () {
        state.raguUser[i] = !state.raguUser[i];
        renderSoal();
      });
      document.getElementById('btn-prev').addEventListener('click', function () {
        if (state.idxSekarang > navMulai) { state.idxSekarang--; renderSoal(); }
      });
      document.getElementById('btn-next').addEventListener('click', function () {
        if (state.idxSekarang < navAkhir - 1) { state.idxSekarang++; renderSoal(); }
      });
      document.getElementById('btn-selesai').addEventListener('click', bukaModalKonfirmasi);
      var elBatal = document.getElementById('btn-modal-batal');
      if (elBatal) elBatal.addEventListener('click', tutupModalKonfirmasi);
      var elYa = document.getElementById('btn-modal-ya');
      if (elYa) elYa.addEventListener('click', function () { akhiriBagianAtauKuis(false); });
    }

    function modalKonfirmasiHtml() {
      var bg = bagianSekarang();
      var dariM = bg ? bg.mulai : 0, sampaiM = bg ? bg.akhir : state.soalAcak.length;
      var total = sampaiM - dariM;
      var terjawab = state.soalAcak.filter(function (s, k) { return k >= dariM && k < sampaiM && sudahDijawab(s, state.jawabanUser[k]); }).length;
      var belum = total - terjawab;
      var raguJumlah = Object.keys(state.raguUser).filter(function (k) { return state.raguUser[k] && k >= dariM && k < sampaiM; }).length;
      var lanjutBagian = bg && state.bagianIdx < jumlahBagian() - 1;
      return (
        '<div class="overlay-modal" id="modal-konfirmasi">' +
        '<div class="modal-kartu">' +
        '<h2>' + (lanjutBagian ? 'Selesai dengan bagian ini?' : 'Yakin sudah selesai?') + '</h2>' +
        '<p>Terjawab: <strong>' + terjawab + '</strong> dari ' + total + '.<br>' +
        (belum > 0 ? 'Masih ada <strong>' + belum + ' soal belum dijawab</strong>.<br>' : '') +
        (raguJumlah > 0 ? 'Ada <strong>' + raguJumlah + ' soal ditandai ragu-ragu</strong>.' : '') +
        '</p>' +
        '<div class="baris-tombol-modal">' +
        '<button type="button" class="tombol-luar tombol" id="btn-modal-batal">Kembali Mengerjakan</button>' +
        '<button type="button" class="tombol-merah tombol" id="btn-modal-ya">' + (lanjutBagian ? 'Ya, ke Bagian Berikutnya' : 'Ya, Selesai') + '</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }

    function bukaModalKonfirmasi() {
      var el = document.getElementById('modal-konfirmasi');
      if (el) el.classList.add('tampil');
    }
    function tutupModalKonfirmasi() {
      var el = document.getElementById('modal-konfirmasi');
      if (el) el.classList.remove('tampil');
    }

    // ---------- Hitung & Layar Hasil ----------
    function selesaikanKuis(habisWaktu) {
      clearInterval(state.timerId);
      if (audioDidukung()) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      state.audioSedang = null;
      state.selesai = true;
      window.removeEventListener('beforeunload', konfirmasiKeluar);

      var total = state.soalAcak.length;
      var benar = 0;
      var totalPoin = 0;
      var totalBobot = 0;
      var pakaiBobot = state.soalAcak.some(function (s) { return typeof s.bobot === 'number'; });
      var perTopik = {}; // { topik: { benar, total, poin } }

      // Soal bertipe skor (gaya TKP / sikap kerja) dinilai bertingkat:
      // poin = skor/5, jadi pilihan terbaik = 1 dan pilihan lain tetap dapat bagian.
      state.soalAcak.forEach(function (soal, i) {
        var topik = soal.topik || 'Umum';
        if (!perTopik[topik]) perTopik[topik] = { benar: 0, total: 0, poin: 0 };
        perTopik[topik].total++;
        var tepat = jawabanBenar(soal, state.jawabanUser[i]);
        var poin = soal.skor ? skorSoal(soal, state.jawabanUser[i]) / 5 : (tepat ? 1 : 0);
        var bobot = typeof soal.bobot === 'number' ? soal.bobot : 1;
        totalPoin += poin * bobot;
        totalBobot += bobot;
        perTopik[topik].poin += poin;
        if (tepat) {
          benar++;
          perTopik[topik].benar++;
        }
      });

      var nilai = Math.round((totalPoin / totalBobot) * 100);
      var topikRingkas = Object.keys(perTopik).map(function (t) {
        var d = perTopik[t];
        return { topik: t, benar: d.benar, total: d.total, persen: Math.round((d.poin / d.total) * 100) };
      });
      topikRingkas.sort(function (a, b) { return a.persen - b.persen; });
      var topikUlang = topikRingkas.filter(function (t) { return t.persen < AMBANG_PERLU_ULANG; });

      state.hasil = {
        nilai: nilai, benar: benar, total: total, poin: pakaiBobot ? totalPoin : null, poinMaks: pakaiBobot ? totalBobot : null, topikRingkas: topikRingkas, topikUlang: topikUlang, habisWaktu: !!habisWaktu,
      };

      // Tes bertahap dengan nilai minimal per bagian (bagian[].ambang, skala 0-100),
      // mis. seleksi Paskibraka: gugur jika salah satu bagian kurang dari batasnya.
      if (state.bagian && state.bagian.some(function (b) { return b.ambang !== undefined; })) {
        state.hasil.bagianRingkas = state.bagian.map(function (b) {
          var n = 0;
          for (var i = b.mulai; i < b.akhir; i++) if (jawabanBenar(state.soalAcak[i], state.jawabanUser[i])) n++;
          var persen = Math.round((n / (b.akhir - b.mulai)) * 100);
          return { nama: b.nama, benar: n, jumlah: b.akhir - b.mulai, nilai: persen, ambang: b.ambang, lolos: b.ambang === undefined || persen >= b.ambang };
        });
      }

      if (state.kecermatan) {
        var kcm = state.kecermatan, target = dataLatihan.kecermatan.target || 40;
        // Jawaban salah mengurangi jawaban benar supaya menekan tombol asal tidak menaikkan nilai.
        var bersih = Math.max(0, kcm.benar - (kcm.dijawab - kcm.benar)) / kcm.kolom;
        var bagianNilai = state.bagian.map(function (b) {
          var p = 0;
          for (var i = b.mulai; i < b.akhir; i++) {
            var sl = state.soalAcak[i];
            p += sl.skor ? skorSoal(sl, state.jawabanUser[i]) / 5 : (jawabanBenar(sl, state.jawabanUser[i]) ? 1 : 0);
          }
          var terisi = 0;
          for (var j = b.mulai; j < b.akhir; j++) if (sudahDijawab(state.soalAcak[j], state.jawabanUser[j])) terisi++;
          return { nama: b.nama, nilai: Math.round((p / (b.akhir - b.mulai)) * 100), ket: 'Dijawab ' + terisi + '/' + (b.akhir - b.mulai) };
        });
        bagianNilai.push({
          nama: dataLatihan.kecermatan.nama, nilai: Math.min(100, Math.round((bersih / target) * 100)),
          ket: 'Benar ' + angkaTampil(Math.round((kcm.benar / kcm.kolom) * 10) / 10) + ' per kolom · teliti ' + kcm.ketelitian + '% · tahan ' + kcm.ketahanan + '%',
        });
        nilai = Math.round(bagianNilai.reduce(function (a, x) { return a + x.nilai; }, 0) / bagianNilai.length);
        topikRingkas.push({ topik: dataLatihan.kecermatan.nama, benar: kcm.benar, total: kcm.dijawab, persen: bagianNilai[bagianNilai.length - 1].nilai });
        topikRingkas.sort(function (a, b) { return a.persen - b.persen; });
        topikUlang = topikRingkas.filter(function (t) { return t.persen < AMBANG_PERLU_ULANG; });
        state.hasil.nilai = nilai;
        state.hasil.topikRingkas = topikRingkas;
        state.hasil.topikUlang = topikUlang;
        state.hasil.gabungan = { daftar: bagianNilai, lulus: nilai >= dataLatihan.nilaiLulus, minimal: dataLatihan.nilaiLulus };
      }

      if (modeSkd) {
        var ab = dataLatihan.ambangBatas || {};
        var perSubtes = {};
        URUTAN_SUBTES.forEach(function (st) { perSubtes[st] = { skor: 0, maks: 0, terjawab: 0, jumlah: 0 }; });
        // TKP dinilai per topik dari skornya, bukan benar/salah
        var perTopikSkd = {};
        state.soalAcak.forEach(function (soal, i) {
          var d = perSubtes[soal.subtes];
          if (!d) return;
          var sk = skorSoal(soal, state.jawabanUser[i]);
          d.skor += sk; d.maks += 5; d.jumlah++;
          if (state.jawabanUser[i] !== undefined) d.terjawab++;
          var t = soal.subtes + ' · ' + (soal.topik || 'Umum');
          if (!perTopikSkd[t]) perTopikSkd[t] = { skor: 0, maks: 0 };
          perTopikSkd[t].skor += sk; perTopikSkd[t].maks += 5;
        });
        var totalSkd = 0, maksSkd = 0, lulus = true;
        var subtesRingkas = URUTAN_SUBTES.map(function (st) {
          var d = perSubtes[st];
          totalSkd += d.skor; maksSkd += d.maks;
          var lolos = ab[st] === undefined || d.skor >= ab[st];
          if (!lolos) lulus = false;
          return { subtes: st, skor: d.skor, maks: d.maks, ambang: ab[st], lolos: lolos, terjawab: d.terjawab, jumlah: d.jumlah };
        });
        topikRingkas = Object.keys(perTopikSkd).map(function (t) {
          var d = perTopikSkd[t];
          return { topik: t, benar: d.skor, total: d.maks, persen: Math.round((d.skor / d.maks) * 100) };
        });
        topikRingkas.sort(function (a, b) { return a.persen - b.persen; });
        topikUlang = topikRingkas.filter(function (t) { return t.persen < AMBANG_PERLU_ULANG; });
        nilai = totalSkd;
        state.hasil = {
          skd: true, nilai: totalSkd, maks: maksSkd, lulus: lulus, subtesRingkas: subtesRingkas,
          benar: benar, total: total, topikRingkas: topikRingkas, topikUlang: topikUlang, habisWaktu: !!habisWaktu,
        };
      }

      tambahRiwayat({
        id: dataLatihan.id,
        judul: dataLatihan.judul,
        kategori: dataLatihan.kategori,
        nama: state.namaPeserta || namaTersimpan(),
        tanggal: new Date().toISOString(),
        nilai: nilai,
        benar: benar,
        total: total,
        topikUlang: topikUlang.map(function (t) { return t.topik; }),
        topik: topikRingkas.map(function (t) { return [t.topik, t.persen]; }),
        skd: modeSkd || undefined,
        maks: modeSkd ? state.hasil.maks : undefined,
        lulus: modeSkd ? state.hasil.lulus : undefined,
        rincian: modeSkd ? state.hasil.subtesRingkas.map(function (x) { return x.subtes + ' ' + x.skor; }).join(' · ') : undefined,
      });

      renderHasil();
    }

    function kelasNilai(persen) {
      if (persen >= 80) return 'baik';
      if (persen >= AMBANG_PERLU_ULANG) return 'sedang';
      return 'kurang';
    }

    function hasilSkdHtml(h) {
      var kartu = h.subtesRingkas.map(function (x) {
        return (
          '<div class="skd-subtes ' + (x.lolos ? 'lolos' : 'gagal') + '">' +
          '<div class="skd-subtes-nama">' + x.subtes + '</div>' +
          '<div class="skd-subtes-skor">' + x.skor + '<small>/' + x.maks + '</small></div>' +
          '<div class="skd-subtes-ambang">' + (x.lolos ? '✓' : '✗') + ' ambang ' + (x.ambang !== undefined ? x.ambang : '-') + '</div>' +
          '<div class="skd-subtes-ambang">Dijawab ' + x.terjawab + '/' + x.jumlah + '</div>' +
          '</div>'
        );
      }).join('');
      var kurang = h.subtesRingkas.filter(function (x) { return !x.lolos; }).map(function (x) {
        return x.subtes + ' kurang ' + (x.ambang - x.skor) + ' poin';
      });
      return (
        '<div class="hasil-nilai-wrap">' +
        '<div class="hasil-nilai-angka">' + h.nilai + '<small style="font-size:0.4em;color:var(--tinta-faint)">/' + h.maks + '</small></div>' +
        '<div class="skd-status ' + (h.lulus ? 'lolos' : 'gagal') + '">' + (h.lulus ? '🎉 MEMENUHI AMBANG BATAS' : '❌ BELUM MEMENUHI AMBANG BATAS') + '</div>' +
        (kurang.length ? '<p style="color:var(--tinta-lembut);font-size:0.875rem;margin-top:0.5rem">' + escapeHtml(kurang.join(', ')) + '</p>' : '') +
        '</div>' +
        '<div class="skd-grid">' + kartu + '</div>' +
        targetPeringkatHtml(h)
      );
    }

    function hasilBagianHtml(daftar) {
      var lulus = daftar.every(function (x) { return x.lolos; });
      return (
        '<div class="hasil-nilai-wrap"><div class="skd-status ' + (lulus ? 'lolos' : 'gagal') + '">' + (lulus ? '🎉 MEMENUHI NILAI MINIMAL' : '❌ ADA BAGIAN DI BAWAH NILAI MINIMAL') + '</div></div>' +
        '<div class="skd-grid empat">' + daftar.map(function (x) {
          return (
            '<div class="skd-subtes ' + (x.lolos ? 'lolos' : 'gagal') + '">' +
            '<div class="skd-subtes-nama">' + escapeHtml(x.nama) + '</div>' +
            '<div class="skd-subtes-skor">' + x.nilai + '</div>' +
            '<div class="skd-subtes-ambang">' + (x.lolos ? '✓' : '✗') + ' minimal ' + x.ambang + '</div>' +
            '<div class="skd-subtes-ambang">Benar ' + x.benar + '/' + x.jumlah + '</div>' +
            '</div>'
          );
        }).join('') + '</div>'
      );
    }

    function hasilGabunganHtml(g) {
      return (
        '<div class="hasil-nilai-wrap"><div class="skd-status ' + (g.lulus ? 'lolos' : 'gagal') + '">' + (g.lulus ? '🎉 NILAI AKHIR MENCAPAI ' : '❌ NILAI AKHIR DI BAWAH ') + g.minimal + '</div></div>' +
        '<div class="skd-grid gabungan">' + g.daftar.map(function (x) {
          return (
            '<div class="skd-subtes ' + (x.nilai >= g.minimal ? 'lolos' : 'gagal') + '">' +
            '<div class="skd-subtes-nama">' + escapeHtml(x.nama) + '</div>' +
            '<div class="skd-subtes-skor">' + x.nilai + '</div>' +
            '<div class="skd-subtes-ambang">' + escapeHtml(x.ket) + '</div>' +
            '</div>'
          );
        }).join('') + '</div>' +
        (dataLatihan.catatanNilai ? '<p class="catatan-skd">' + escapeHtml(dataLatihan.catatanNilai) + '</p>' : '')
      );
    }

    // Lolos ambang batas belum berarti lolos seleksi: peserta harus masuk peringkat
    // 3x formasi. Skor yang dilaporkan lolos peringkat kedinasan berkisar 430-480.
    var TARGET_PERINGKAT = { total: 430, TIU: 120 };
    function targetPeringkatHtml(h) {
      var tiu = 0;
      h.subtesRingkas.forEach(function (x) { if (x.subtes === 'TIU') tiu = x.skor; });
      var okTotal = h.nilai >= TARGET_PERINGKAT.total, okTiu = tiu >= TARGET_PERINGKAT.TIU;
      var zona = !h.lulus ? 'Belum memenuhi ambang batas, jadi gugur sebelum peringkat.'
        : h.nilai >= 460 ? 'Zona kompetitif, termasuk untuk sekolah favorit seperti PKN STAN.'
        : h.nilai >= 430 ? 'Zona aman untuk banyak sekolah kedinasan. Untuk sekolah favorit, kejar 460+.'
        : h.nilai >= 400 ? 'Zona tanggung: lolos ambang batas, tetapi sering kalah di peringkat.'
        : 'Lolos ambang batas, tetapi skor ini biasanya belum cukup untuk masuk peringkat.';
      return (
        '<div class="skd-target" style="margin-top:1rem;padding:0.875rem 1rem;border:1px solid var(--garis, #d6dbe6);border-radius:12px;text-align:left">' +
        '<div style="font-weight:700;margin-bottom:0.25rem">🎯 Target peringkat (lebih ketat dari ambang batas)</div>' +
        '<div style="font-size:0.9rem">' + (okTotal ? '✓' : '✗') + ' Total ' + h.nilai + ' dari target ' + TARGET_PERINGKAT.total +
        ' &nbsp;·&nbsp; ' + (okTiu ? '✓' : '✗') + ' TIU ' + tiu + ' dari target ' + TARGET_PERINGKAT.TIU + '</div>' +
        '<div style="font-size:0.875rem;color:var(--tinta-lembut);margin-top:0.375rem">' + escapeHtml(zona) +
        ' Seleksi asli memakai peringkat: hanya 3× jumlah kursi yang lanjut, dan skor peserta yang lolos biasanya 430–480.</div>' +
        '</div>'
      );
    }

    function renderHasil() {
      // Paket bernilai bertingkat (semua soal pakai skor 1–5): "salah" kurang tepat.
      var bertingkat = !modeSkd && dataLatihan.soal.every(function (s) { return !!s.skor; });
      var h = state.hasil;
      var topikHtml = h.topikRingkas.map(function (t) {
        var kls = kelasNilai(t.persen);
        return (
          '<div class="topik-item">' +
          '<span class="nama-topik">' + escapeHtml(t.topik) + '</span>' +
          '<div class="topik-bar-track"><div class="topik-bar-isi ' + kls + '" style="width:' + t.persen + '%"></div></div>' +
          '<span class="topik-persen">' + t.persen + '%</span>' +
          '</div>'
        );
      }).join('');

      var ulangHtml = '';
      if (h.topikUlang.length > 0) {
        ulangHtml =
          '<div class="kotak-ulang"><strong>📌 Topik yang perlu diulang:</strong><br>' +
          h.topikUlang.slice(0, h.skd ? 6 : undefined).map(function (t) { return escapeHtml(t.topik) + ' (' + t.persen + '%)'; }).join(', ') +
          (h.skd && h.topikUlang.length > 6 ? ', dan ' + (h.topikUlang.length - 6) + ' topik lainnya (lihat daftar di atas)' : '') +
          '</div>';
      } else {
        ulangHtml = '<div class="kotak-ulang" style="background:var(--benar-lembut)"><strong style="color:var(--benar)">🎉 Mantap, semua topik sudah dikuasai dengan baik!</strong></div>';
      }

      elApp.innerHTML =
        '<div class="kontainer">' +
        '<div class="kartu">' +
        (h.habisWaktu ? '<p style="text-align:center;color:var(--salah);font-weight:700">⏰ Waktu habis -- jawaban otomatis dikumpulkan.</p>' : '') +
        (h.skd ? hasilSkdHtml(h) : '') +
        '<div class="hasil-nilai-wrap"' + (h.skd ? ' hidden' : '') + '>' +
        '<div class="hasil-nilai-angka">' + h.nilai + '</div>' +
        '<div class="hasil-nilai-label">Nilai kamu di &ldquo;' + escapeHtml(dataLatihan.judul) + '&rdquo;</div>' +
        (h.poin !== null && h.poin !== undefined ? '<p class="hasil-poin">Skor ' + escapeHtml(angkaTampil(Math.round(h.poin * 10) / 10)) + ' dari ' + escapeHtml(angkaTampil(h.poinMaks)) + ' poin</p>' : '') +
        '<div class="hasil-ringkas">' +
        '<div class="hasil-ringkas-item"><div class="angka" style="color:var(--benar)">' + h.benar + '</div><div class="label">' + (bertingkat ? 'Pilihan terbaik' : h.gabungan ? 'Jawaban terbaik' : 'Benar') + '</div></div>' +
        '<div class="hasil-ringkas-item"><div class="angka" style="color:var(--salah)">' + (h.total - h.benar) + '</div><div class="label">' + (bertingkat ? 'Pilihan lain' : h.gabungan ? 'Lainnya' : 'Salah') + '</div></div>' +
        '<div class="hasil-ringkas-item"><div class="angka">' + h.total + '</div><div class="label">Total Soal</div></div>' +
        '</div>' +
        '</div>' +
        (h.bagianRingkas ? hasilBagianHtml(h.bagianRingkas) : '') +
        (h.gabungan ? hasilGabunganHtml(h.gabungan) : '') +
        '<h3 style="margin-top:1.5rem;margin-bottom:0.25rem;font-size:1rem">' + (h.skd ? 'Penguasaan per Topik (persen dari skor maksimal)' : 'Penguasaan per Topik') + '</h3>' +
        '<div class="topik-list">' + topikHtml + '</div>' +
        ulangHtml +
        '<div class="baris-aksi-hasil">' +
        '<button type="button" class="tombol" id="btn-lihat-pembahasan">📖 Lihat Pembahasan</button>' +
        '<button type="button" class="tombol tombol-hijau" id="btn-kirim-wa">💬 Kirim ke WhatsApp</button>' +
        '</div>' +
        '<div class="baris-aksi-hasil">' +
        '<button type="button" class="tombol-luar tombol" id="btn-ulangi">🔁 Ulangi Try Out</button>' +
        '<a class="tombol-luar tombol" href="/tryout/" style="text-decoration:none">🏠 Kembali ke Beranda</a>' +
        '</div>' +
        '</div>' +
        '</div>';

      document.getElementById('btn-lihat-pembahasan').addEventListener('click', function () { renderPembahasan('semua'); });
      document.getElementById('btn-kirim-wa').addEventListener('click', kirimWhatsApp);
      document.getElementById('btn-ulangi').addEventListener('click', mulaiPengerjaan);
    }

    function kirimWhatsApp() {
      var h = state.hasil;
      var nama = state.namaPeserta || namaTersimpan() || '(tanpa nama)';
      var teks = 'Hasil Try Out Kenzie\n';
      teks += 'Nama: ' + nama + '\n';
      teks += 'Latihan: ' + dataLatihan.judul + ' (' + dataLatihan.kategori + ')\n';
      if (h.skd) {
        teks += 'Skor SKD: ' + h.nilai + '/' + h.maks + ' -- ' + (h.lulus ? 'MEMENUHI ambang batas' : 'BELUM memenuhi ambang batas') + '\n';
        h.subtesRingkas.forEach(function (x) {
          teks += '- ' + x.subtes + ': ' + x.skor + '/' + x.maks + ' (ambang ' + x.ambang + ') ' + (x.lolos ? 'lolos' : 'belum') + '\n';
        });
        teks += '\n';
      } else {
        teks += 'Nilai: ' + h.nilai + '/100 (benar ' + h.benar + ' dari ' + h.total + ')\n\n';
      }
      teks += 'Penguasaan per topik:\n';
      h.topikRingkas.forEach(function (t) {
        teks += '- ' + t.topik + ': ' + t.persen + '%\n';
      });
      if (h.topikUlang.length > 0) {
        teks += '\nPerlu diulang: ' + h.topikUlang.map(function (t) { return t.topik; }).join(', ');
      }
      var url = 'https://wa.me/?text=' + encodeURIComponent(teks);
      window.open(url, '_blank', 'noopener');
    }

    // ---------- Layar Pembahasan ----------
    function renderPembahasan(filter) {
      filter = filter || 'semua';
      var itemHtml = state.soalAcak.map(function (soal, i) {
        var hurufUser = state.jawabanUser[i];
        var benar = jawabanBenar(soal, hurufUser);
        if (filter === 'salah' && benar) return '';
        var majemuk = soal.tipe === 'majemuk';
        var opsiHtml;
        if (soal.tipe === 'isian') {
          var sat = soal.satuan ? ' ' + escapeHtml(soal.satuan) : '';
          var adaJawab = sudahDijawab(soal, hurufUser);
          opsiHtml = '<div class="pembahasan-opsi jawaban-benar">Kunci: ' + escapeHtml(angkaTampil(soal.jawaban)) + sat + ' ✓</div>' +
            (adaJawab ? '<div class="pembahasan-opsi' + (benar ? ' jawaban-benar' : ' jawaban-salah-dipilih') + '">Jawabanmu: ' + escapeHtml(String(hurufUser).trim()) + sat + (benar ? ' ✓' : ' ✗') + '</div>' : '');
        } else if (soal.tipe === 'benar-salah') {
          var lbl = soal.label || ['Benar', 'Salah'];
          var jb = hurufUser || {};
          opsiHtml = '<table class="tabel-bs tabel-bs-bahas"><thead><tr><th>Pernyataan</th><th>Kunci</th><th>Jawabanmu</th></tr></thead><tbody>' +
            soal.pernyataan.map(function (p, k) {
              var jw = jb[k] === undefined ? '–' : (jb[k] ? lbl[0] : lbl[1]);
              var cocok = jb[k] === p.benar;
              return '<tr class="' + (cocok ? 'bs-cocok' : 'bs-tidak') + '"><td>' + teksSoalHtml(p.teks) + '</td><td>' + escapeHtml(p.benar ? lbl[0] : lbl[1]) + '</td><td>' + escapeHtml(jw) + (cocok ? ' ✓' : ' ✗') + '</td></tr>';
            }).join('') + '</tbody></table>';
        } else opsiHtml = ['A', 'B', 'C', 'D', 'E'].filter(function (h) { return soal.opsi[h] !== undefined; }).map(function (h) {
          var kunci = majemuk ? soal.jawaban.indexOf(h) !== -1 : h === soal.jawaban;
          var dipilih = majemuk ? (hurufUser || []).indexOf(h) !== -1 : h === hurufUser;
          var cls = '';
          if (kunci) cls = 'jawaban-benar';
          else if (dipilih) cls = 'jawaban-salah-dipilih';
          var tanda = kunci ? ' ✓' : (dipilih ? ' ✗' : '');
          if (majemuk && kunci && !dipilih) tanda = ' ✓ (tidak kamu pilih)';
          if (soal.skor) {
            tanda = ' <span class="skor-opsi">' + soal.skor[h] + ' poin</span>' + (h === hurufUser ? ' ← pilihanmu' : '');
          }
          return '<div class="pembahasan-opsi ' + cls + '">' + h + '. ' + opsiIsiHtml(soal, h) + tanda + '</div>';
        }).join('');
        var status = benar ? 'Benar' : (sudahDijawab(soal, hurufUser) ? 'Salah' : 'Tidak Dijawab');
        if (soal.skor) status = hurufUser ? ('Skor ' + soal.skor[hurufUser] + '/5') : 'Tidak Dijawab (0)';
        if (typeof soal.bobot === 'number') status += ' · ' + angkaTampil(soal.bobot) + ' poin';

        var blokTambahan = '';
        if (soal.audio) blokTambahan += '<details class="audio-naskah-review"><summary>📜 Naskah audio</summary><div class="audio-naskah">' + naskahHtml(soal.audio) + '</div></details>';
        if (soal.pembahasan) blokTambahan += '<div class="pembahasan-blok"><strong>💡 Pembahasan</strong><p>' + escapeHtml(soal.pembahasan) + '</p></div>';
        if (soal.trik) blokTambahan += '<div class="pembahasan-blok"><strong>⚡ Trik Cepat</strong><p>' + escapeHtml(soal.trik) + '</p></div>';
        if (soal.analogi) blokTambahan += '<div class="pembahasan-blok"><strong>🧩 Bayangkan Begini</strong><p>' + escapeHtml(soal.analogi) + '</p></div>';
        var info = benar ? soal.infoBenar : soal.infoSalah;
        if (info) blokTambahan += '<div class="pembahasan-blok pembahasan-info"><strong>' + (benar ? '🌟 Sudah Tepat! Info Tambahan' : soal.skor ? '🔧 Biar Dapat Poin 5' : '🔧 Biar Lain Kali Benar') + '</strong><p>' + escapeHtml(info) + '</p></div>';
        if (soal.jebakan) blokTambahan += '<div class="pembahasan-blok"><strong>⚠️ Jebakan Umum</strong><p>' + escapeHtml(soal.jebakan) + '</p></div>';

        return (
          '<div class="pembahasan-item ' + (benar ? 'benar' : 'salah') + '">' +
          '<span class="pembahasan-status">' + status + (modeSkd && soal.subtes ? ' · ' + escapeHtml(soal.subtes) : '') + '</span>' +
          (soal.stimulus && (i === 0 || state.soalAcak[i - 1].stimulus !== soal.stimulus) ? stimulusHtml(soal) : '') +
          '<div class="pembahasan-soal">' + (i + 1) + '. ' + teksSoalHtml(soal.teks) + '</div>' +
          tabelHtml(soal) +
          gambarHtml(soal) +
          opsiHtml +
          blokTambahan +
          '</div>'
        );
      }).join('');

      elApp.innerHTML =
        '<div class="kontainer">' +
        '<h2 style="margin-block:1.25rem 1rem">Pembahasan -- ' + escapeHtml(dataLatihan.judul) + '</h2>' +
        '<div class="baris-filter">' +
        '<button type="button" class="tombol' + (filter === 'semua' ? '' : ' tombol-luar') + '" data-filter="semua">Semua soal</button>' +
        '<button type="button" class="tombol' + (filter === 'salah' ? '' : ' tombol-luar') + '" data-filter="salah">' + (modeSkd ? 'Hanya yang belum maksimal' : 'Hanya yang salah') + '</button>' +
        '</div>' +
        (itemHtml || '<p class="pesan-kosong">Tidak ada soal yang salah. Mantap!</p>') +
        '<div class="baris-aksi-hasil">' +
        '<button type="button" class="tombol-luar tombol" id="btn-kembali-hasil">← Kembali ke Hasil</button>' +
        '<a class="tombol tombol-hijau" href="/tryout/" style="text-decoration:none">🏠 Kembali ke Beranda</a>' +
        '</div>' +
        '</div>';

      document.getElementById('btn-kembali-hasil').addEventListener('click', renderHasil);
      elApp.querySelectorAll('[data-filter]').forEach(function (el) {
        el.addEventListener('click', function () { renderPembahasan(el.getAttribute('data-filter')); });
      });
      window.scrollTo(0, 0);
    }
  }

  // ====================================================================
  // BAGIAN BERANDA
  // ====================================================================

  function mulaiBeranda() {
    var elInputNama = document.getElementById('input-nama-beranda');
    var elGrid = document.getElementById('grid-latihan');
    var elRiwayat = document.getElementById('daftar-riwayat');
    var elRiwayatKosong = document.getElementById('riwayat-kosong');
    var elHapusRiwayat = document.getElementById('btn-hapus-riwayat');
    var elKode = document.getElementById('kode-riwayat');
    var elTopik = document.getElementById('topik-perlu');
    var daftarTes = null, tampilSemua = false;

    if (elInputNama) {
      elInputNama.value = namaTersimpan();
      elInputNama.addEventListener('input', function () {
        simpanNama(elInputNama.value);
        var elPemilik = document.getElementById('kode-pemilik');
        if (elPemilik) elPemilik.textContent = labelKode();
      });
    }

    if (elGrid) {
      fetch('/tryout/daftar.json')
        .then(function (res) { return res.json(); })
        .then(function (daftar) { daftarTes = daftar; renderDaftar(daftar); })
        .catch(function (err) {
          elGrid.innerHTML = '<p class="pesan-error">Gagal memuat daftar try out. Coba muat ulang halaman ini.</p>';
          console.error('Gagal memuat daftar.json:', err);
        });
    }

    function renderDaftar(daftar) {
      if (!Array.isArray(daftar) || daftar.length === 0) {
        elGrid.innerHTML = '<p class="pesan-kosong">Belum ada try out yang tersedia.</p>';
        return;
      }
      // Ringkasan riwayat per latihan: nilai terakhir & berapa kali dikerjakan
      var riwayat = riwayatTersimpan();
      var terakhir = {}, kali = {};
      riwayat.forEach(function (r) {
        kali[r.id] = (kali[r.id] || 0) + 1;
        if (terakhir[r.id] === undefined) terakhir[r.id] = r;
      });
      function nilaiRingkas(r) {
        if (r.skd) return r.nilai + '/' + r.maks + (r.lulus ? ' ✓' : '');
        if (r.kelas && r.rincian) return r.nilai + '%';
        return String(r.nilai);
      }

      var elStatLatihan = document.getElementById('stat-latihan');
      var elStatSoal = document.getElementById('stat-soal');
      if (elStatLatihan) elStatLatihan.textContent = daftar.length;
      if (elStatSoal) elStatSoal.textContent = daftar.reduce(function (n, x) { return n + (x.satuanSoal ? 0 : (Number(x.jumlahSoal) || 0)); }, 0);

      // Kelompokkan per jenis tes (field kategori). Try Out paling atas.
      var grup = {}, urutan = [];
      daftar.forEach(function (x) {
        if (!grup[x.kategori]) { grup[x.kategori] = []; urutan.push(x.kategori); }
        grup[x.kategori].push(x);
      });
      // Urutan belajar yang disarankan untuk Kenzie (kelas X): tes yang tidak
      // bergantung pada pelajaran sekolah dulu, materi kelas XI-XII belakangan.
      // Jenis tes yang belum ada di daftar ini tampil paling bawah.
      var URUTAN_BELAJAR = [
        { kategori: 'Seleksi Paskibra', warna: 'merah', alasan: 'Seleksi kabupaten/kota biasanya awal tahun. Kerjakan Paket 1–5 berurutan.' },
        { kategori: 'Try Out SKD Kedinasan', warna: 'biru', alasan: 'Tes tertulis sekolah kedinasan & Unhan 2026. Tidak butuh materi kelas XI–XII.' },
        { kategori: 'Seleksi PKN STAN', warna: 'hijau', alasan: 'Lanjutan setelah SKD: TPA & bahasa Inggris, mirip TIU.' },
        { kategori: 'Psikotes', warna: 'oranye', alasan: 'Ada di seleksi STAN, Unhan, Polri & TNI. Mulai dari Sikap Kerja Paket 1, lalu Tes IQ, kecermatan, dan Kraepelin.' },
        { kategori: 'Simulasi Akademik Polri', warna: 'indigo', alasan: 'Materi SMA tingkat lanjut. Mulai setelah SKD lancar.' },
        { kategori: 'Seleksi Unhan', warna: 'teal', alasan: 'Format lama (2025). Sejak 2026 Unhan memakai SKD, jadi cukup sebagai tambahan.' },
        { kategori: 'Simulasi UTBK-SNBT', warna: 'ungu', alasan: 'Mulai serius di kelas XI–XII.' },
        { kategori: 'Olimpiade Sains (OSN)', warna: 'pink', alasan: 'Latihan sampingan sejak kelas X, mulai dari bab yang sudah dipelajari.' },
        { kategori: 'Simulasi TKA SMA', warna: 'oranye', alasan: 'Latihan sampingan. Mulai Matematika & bahasa; Fisika setelah bab gerak & gaya.' },
        { kategori: 'Simulasi TOEFL ITP', warna: 'biru', alasan: 'Bahasa Inggris naik pelan-pelan; target 500+ di kelas XII.' },
        { kategori: 'Seleksi TNI', warna: 'hijau', alasan: 'Pancasila & wawasan kebangsaan, sejalan dengan TWK di SKD.' }
      ];
      // Urutan paket di dalam satu jenis tes (yang tidak disebut: urut nama file).
      var URUTAN_PAKET = [
        'paskibra-simulasi-01', 'paskibra-simulasi-02', 'paskibra-simulasi-03', 'paskibra-simulasi-04', 'paskibra-simulasi-05',
        'psikotes-sikap-kerja-01', 'psikotes-polri-01', 'psikotes-ist-lengkap-01', 'psikotes-iq-01', 'psikotes-kecermatan-01', 'psikotes-kraepelin-01',
        'psikotes-gambar-01', 'psikotes-sikap-kerja-02', 'psikotes-ist-lengkap-02', 'psikotes-iq-02', 'psikotes-gambar-02',
        'tka-matematika-01', 'tka-bahasa-indonesia-01', 'tka-bahasa-inggris-01',
        'tka-matematika-02', 'tka-bahasa-indonesia-02', 'tka-bahasa-inggris-02',
        'tka-fisika-01', 'tka-fisika-02',
        'psikotes-sikap-kerja-03', 'psikotes-ist-lengkap-03', 'psikotes-iq-03', 'psikotes-gambar-03',
        'tka-matematika-03', 'tka-bahasa-indonesia-03', 'tka-bahasa-inggris-03', 'tka-fisika-03'
      ];
      function posisi(daftarUrut, nilai) {
        var i = daftarUrut.indexOf(nilai);
        return i === -1 ? daftarUrut.length : i;
      }
      var namaUrutan = URUTAN_BELAJAR.map(function (u) { return u.kategori; });
      var alasanUrutan = {}, warnaUrutan = {};
      URUTAN_BELAJAR.forEach(function (u) { alasanUrutan[u.kategori] = u.alasan; warnaUrutan[u.kategori] = u.warna; });
      urutan.sort(function (a, b) { return posisi(namaUrutan, a) - posisi(namaUrutan, b); });
      Object.keys(grup).forEach(function (kat) {
        grup[kat] = grup[kat].map(function (x, i) { return { x: x, i: i }; })
          .sort(function (a, b) { return (posisi(URUTAN_PAKET, a.x.id) - posisi(URUTAN_PAKET, b.x.id)) || (a.i - b.i); })
          .map(function (o) { return o.x; });
      });

      var BATAS_TAMPIL = 5; // paket berikutnya disembunyikan di balik tombol "Lihat semua"

      function barisPaket(item, k, batas) {
        var r = terakhir[item.id];
        var status = r
          ? '<span class="paket-status sudah">Nilai terakhir ' + escapeHtml(nilaiRingkas(r)) + (kali[item.id] > 1 ? ' · ' + kali[item.id] + '×' : '') + '</span>'
          : '<span class="paket-status">Belum dikerjakan</span>';
        var label = item.label || (item.judul.indexOf(' — ') !== -1 ? item.judul.split(' — ').pop() : item.judul);
        return (
          '<a class="paket-baris' + (r ? ' paket-sudah' : '') + '" href="' + item.path + '"' + (k >= (batas || BATAS_TAMPIL) ? ' data-lebih hidden' : '') + '>' +
          '<span class="paket-centang" aria-hidden="true">' + (r ? '✓' : (k + 1)) + '</span>' +
          '<span class="paket-info"><strong>' + escapeHtml(label) + '</strong>' +
          '<small>📝 ' + item.jumlahSoal + ' ' + escapeHtml(item.satuanSoal || 'soal') + ' · ⏱️ ' + item.waktuMenit + ' menit</small>' + status + '</span>' +
          '<span class="paket-mulai">' + (r ? 'Ulangi' : 'Mulai') + ' →</span>' +
          '</a>'
        );
      }

      var html = '';
      if (urutan.length > 1) {
        html += '<div class="filter-kategori" role="group" aria-label="Saring jenis tes">' +
          '<button type="button" class="aktif" data-saring="">Semua</button>' +
          urutan.map(function (k) { return '<button type="button" data-saring="' + escapeHtml(k) + '">' + escapeHtml(k) + '</button>'; }).join('') +
          '</div>';
      }
      html += '<p class="urutan-catatan">📌 Disusun sesuai <strong>urutan belajar yang disarankan</strong>: kerjakan dari atas ke bawah. Keterangan di tiap jenis tes menjelaskan kapan sebaiknya dimulai.</p>';
      html += '<div class="grid-jenis">';
      urutan.forEach(function (kat, noKat) {
        // Paket utama = simulasi utuh. Paket berjenis "sesi" hanya latihan satu
        // bagian tes dan ditampilkan terpisah agar tidak dikira paket lengkap.
        var semuaIsi = grup[kat];
        var isiSesi = semuaIsi.filter(function (x) { return x.jenisPaket === 'sesi'; })
          .sort(function (a, b) { return String(a.label || a.judul).localeCompare(String(b.label || b.judul), 'id'); });
        var isi = semuaIsi.filter(function (x) { return x.jenisPaket !== 'sesi'; });
        if (!isi.length) { isi = isiSesi; isiSesi = []; }
        var contoh = isi[0];
        var selesai = isi.filter(function (x) { return terakhir[x.id]; }).length;
        var persen = Math.round((selesai / isi.length) * 100);
        var unggulan = noKat === 0;
        var batas = unggulan ? BATAS_TAMPIL + 1 : BATAS_TAMPIL; // kartu unggulan 2 kolom: jumlah genap
        html +=
          '<section class="kartu-jenis warna-' + escapeHtml(warnaUrutan[kat] || contoh.warna || 'biru') + (unggulan ? ' kartu-unggulan' : '') + '" data-kategori="' + escapeHtml(kat) + '">' +
          '<div class="urutan-label"><span class="urutan-no">Langkah ' + (noKat + 1) + '</span>' +
          (noKat === 0 ? '<span class="urutan-mulai">⭐ Mulai di sini</span>' : '') + '</div>' +
          '<div class="kartu-jenis-kepala">' +
          '<span class="kartu-latihan-ikon" aria-hidden="true">' + escapeHtml(contoh.ikon || '📝') + '</span>' +
          '<div><h3>' + escapeHtml(kat) + '</h3>' +
          (contoh.untuk ? '<span class="kartu-latihan-untuk">👥 ' + escapeHtml(contoh.untuk) + '</span>' : '') + '</div>' +
          '<span class="kartu-jenis-jumlah">' + isi.length + ' paket</span>' +
          '</div>' +
          (alasanUrutan[kat] ? '<p class="urutan-alasan">' + escapeHtml(alasanUrutan[kat]) + '</p>' : '') +
          (isi.length === 1 && contoh.deskripsi ? '<p class="kartu-jenis-desk">' + escapeHtml(contoh.deskripsi) + '</p>' : '') +
          '<div class="kartu-jenis-progres" title="Paket yang sudah dikerjakan di perangkat ini">' +
          '<div class="progres-track"><div class="progres-isi" style="width:' + persen + '%"></div></div>' +
          '<small>' + selesai + ' dari ' + isi.length + ' paket sudah dikerjakan</small></div>' +
          '<div class="paket-list">' + isi.map(function (x, k) { return barisPaket(x, k, batas); }).join('') + '</div>' +
          (isi.length > batas ? '<button type="button" class="tombol-luar tombol paket-lebih" data-buka>Lihat semua ' + isi.length + ' paket ↓</button>' : '') +
          (isiSesi.length ? '<details class="paket-sesi"><summary>🧩 Latihan per sesi (' + isiSesi.length + ') <small>bukan paket lengkap</small></summary>' +
            '<div class="paket-list">' + isiSesi.map(function (x, k) { return barisPaket(x, k).replace(' data-lebih hidden', ''); }).join('') + '</div></details>' : '') +
          '</section>';
      });
      html += '</div>';
      elGrid.innerHTML = html;

      elGrid.querySelectorAll('[data-buka]').forEach(function (b) {
        b.addEventListener('click', function () {
          b.closest('.kartu-jenis').querySelectorAll('[data-lebih]').forEach(function (x) { x.hidden = false; });
          b.remove();
        });
      });
      elGrid.querySelectorAll('[data-saring]').forEach(function (tombol) {
        tombol.addEventListener('click', function () {
          var k = tombol.getAttribute('data-saring');
          elGrid.querySelectorAll('[data-saring]').forEach(function (t) { t.classList.toggle('aktif', t === tombol); });
          elGrid.querySelectorAll('.kartu-jenis').forEach(function (kartu) {
            kartu.hidden = !!k && kartu.getAttribute('data-kategori') !== k;
          });
        });
      });
    }

    // Sesi laman /latihan memakai riwayat yang sama, tetapi bukan nilai try out.
    function riwayatTes() {
      return riwayatTersimpan().filter(function (r) { return !/^latihan-(sesi|osn)-/.test(r.id); });
    }

    function renderRiwayat() {
      if (!elRiwayat) return;
      var riwayat = riwayatTes();
      if (riwayat.length === 0) {
        elRiwayat.innerHTML = '';
        if (elRiwayatKosong) elRiwayatKosong.hidden = false;
        if (elHapusRiwayat) elHapusRiwayat.hidden = true;
        return;
      }
      if (elRiwayatKosong) elRiwayatKosong.hidden = true;
      if (elHapusRiwayat) elHapusRiwayat.hidden = false;

      // Percobaan ke berapa untuk tes yang sama, dihitung dari yang paling lama
      var hitung = {}, sebelum = {};
      riwayat.slice().reverse().forEach(function (r) {
        hitung[r.id] = (hitung[r.id] || 0) + 1;
        r.ke = hitung[r.id];
        r.selisih = sebelum[r.id] === undefined ? null : r.nilai - sebelum[r.id];
        sebelum[r.id] = r.nilai;
      });
      elRiwayat.innerHTML = riwayat.slice(0, tampilSemua ? riwayat.length : 20).map(function (r) {
        var kelas = r.kelas ? r.kelas : r.skd ? (r.lulus ? 'tinggi' : 'rendah') : (r.nilai >= 80 ? 'tinggi' : (r.nilai >= 60 ? 'sedang' : 'rendah'));
        return (
          '<div class="riwayat-item">' +
          '<div class="riwayat-item-info">' +
          '<div class="riwayat-item-judul">' + escapeHtml(r.judul) + '</div>' +
          '<div class="riwayat-item-tanggal">' + (r.nama ? escapeHtml(r.nama) + ' &middot; ' : '') + formatTanggal(r.tanggal) + (r.rincian ? ' &middot; ' + escapeHtml(r.rincian) : '') + '</div>' +
          '<div class="riwayat-item-ke">Percobaan ke-' + r.ke + (r.selisih === null ? '' : r.selisih > 0 ? ' &middot; <b class="naik">▲ naik ' + r.selisih + '</b>' : r.selisih < 0 ? ' &middot; <b class="turun">▼ turun ' + (-r.selisih) + '</b>' : ' &middot; nilai tetap') + '</div>' +
          '</div>' +
          '<span class="riwayat-item-nilai ' + kelas + '">' + r.nilai + '</span>' +
          '</div>'
        );
      }).join('') + (!tampilSemua && riwayat.length > 20 ? '<button type="button" class="tombol-luar tombol" id="btn-riwayat-semua">Tampilkan semua (' + riwayat.length + ')</button>' : '');
      var elSemua = document.getElementById('btn-riwayat-semua');
      if (elSemua) elSemua.addEventListener('click', function () { tampilSemua = true; renderRiwayat(); });
    }

    // Topik di bawah ambang pada percobaan TERAKHIR tiap tes, jadi topik yang
    // sudah membaik hilang sendiri dari daftar ini.
    function renderTopik() {
      if (!elTopik) return;
      var sudah = {}, topik = {};
      riwayatTes().forEach(function (r) {
        if (sudah[r.id]) return;
        sudah[r.id] = true;
        var persen = {};
        (r.topik || []).forEach(function (t) { persen[t[0]] = t[1]; });
        (r.topikUlang || []).forEach(function (nama) {
          var k = (r.kategori || '') + '|' + nama;
          if (!topik[k]) topik[k] = { nama: nama, kategori: r.kategori || '', tes: 0, jumlah: 0, n: 0 };
          topik[k].tes++;
          if (persen[nama] !== undefined) { topik[k].jumlah += persen[nama]; topik[k].n++; }
        });
      });
      var urut = Object.keys(topik).map(function (k) { return topik[k]; });
      urut.forEach(function (t) { t.persen = t.n ? Math.round(t.jumlah / t.n) : null; });
      urut.sort(function (a, b) { return b.tes - a.tes || (a.persen === null ? 101 : a.persen) - (b.persen === null ? 101 : b.persen); });
      elTopik.hidden = urut.length === 0;
      elTopik.innerHTML = urut.length === 0 ? '' : '<h3>📌 Topik yang perlu ditingkatkan</h3><ul>' + urut.slice(0, 8).map(function (t) {
        return '<li><span><strong>' + escapeHtml(t.nama) + '</strong><small>' + escapeHtml(t.kategori) + '</small></span><em>' +
          (t.persen === null ? '' : t.persen + '%') + (t.tes > 1 ? (t.persen === null ? '' : ' &middot; ') + 'lemah di ' + t.tes + ' tes' : '') + '</em></li>';
      }).join('') + '</ul><p>Dihitung dari percobaan terakhir setiap tes. Topik hilang dari daftar ini setelah nilainya mencapai ' + AMBANG_PERLU_ULANG + '%.</p>';
    }

    function renderSemua() {
      renderRiwayat();
      renderTopik();
      if (daftarTes) renderDaftar(daftarTes);
    }

    function labelKode() {
      var nama = namaTersimpan();
      return nama ? '🔑 Kode ' + nama : '🔑 Kode kamu';
    }

    function renderKode(pesan, galat) {
      if (!elKode) return;
      var kode = kodeTersimpan();
      var formKode = '<form class="kode-form" id="form-kode"><label for="input-kode">' + (kode ? 'Bukan kamu? Isi kode lain' : '1. Sudah pernah punya kode? Isi di sini') + '</label>' +
        '<input type="text" id="input-kode" placeholder="Contoh: MANGGA-35" maxlength="20" autocomplete="off" autocapitalize="characters">' +
        '<button type="submit" class="' + (kode ? 'tombol-luar ' : '') + 'tombol">' + (kode ? 'Pakai' : 'Masuk') + '</button></form>';
      elKode.innerHTML = (kode
        ? '<div class="kode-aktif"><span id="kode-pemilik">' + escapeHtml(labelKode()) + '</span><strong>' + escapeHtml(kode) + '</strong></div>' +
          '<p class="panel-nama-catatan">Di perangkat ini kamu langsung masuk tanpa mengetik kode lagi. Di HP atau laptop lain, cukup isi kode ini. <strong>Jangan membuat kode baru</strong>, supaya riwayatmu tidak terpisah. Catat kodenya supaya tidak lupa.</p>' +
          formKode
        : formKode +
          '<p class="panel-nama-catatan">Kode lama berlaku di semua HP dan laptop. Semua nilaimu akan muncul.</p>' +
          '<div class="kode-baru"><span>2. Baru pertama kali?</span><button type="button" class="tombol-luar tombol" id="btn-kode-baru">🔑 Buat kode saya</button></div>' +
          '<p class="panel-nama-catatan">Satu orang cukup membuat kode <strong>satu kali</strong> untuk semua tes. Nilai yang sudah ada di perangkat ini ikut masuk. Namamu hanya disimpan di perangkat ini.</p>') +
        '<p class="kode-pesan' + (galat ? ' galat' : '') + '" role="status">' + escapeHtml(pesan || '') + '</p>';
      function jalankan(janji, sukses) {
        elKode.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        janji.then(function () { renderSemua(); renderKode(sukses); })
          .catch(function (e) { renderKode(e instanceof TypeError ? 'Tidak ada sambungan internet. Coba lagi.' : e.message, true); });
      }
      var elBaru = document.getElementById('btn-kode-baru');
      if (elBaru) elBaru.addEventListener('click', function () {
        if (!namaTersimpan()) {
          renderKode('Tulis namamu dulu di atas, lalu tekan tombol ini lagi.', true);
          if (elInputNama) elInputNama.focus();
          return;
        }
        if (!window.confirm('Apakah ini pertama kalinya kamu membuat kode?\n\nKalau SUDAH pernah punya kode, tekan Batal lalu isi kode lamamu. Kode baru akan memulai riwayat yang terpisah.\n\nTekan OK kalau memang belum pernah punya kode.')) {
          renderKode('Isi kode lamamu di kolom nomor 1. Kalau lupa, lihat di perangkat yang pernah kamu pakai.');
          document.getElementById('input-kode').focus();
          return;
        }
        jalankan(kirimRiwayat({ baru: true }).then(function (d) { return sinkronRiwayat(d.kode); }), 'Kode berhasil dibuat. Catat kodenya ya!');
      });
      document.getElementById('form-kode').addEventListener('submit', function (e) {
        e.preventDefault();
        var isi = document.getElementById('input-kode').value.trim();
        if (!isi) return;
        var lama = kodeTersimpan();
        if (lama && isi.toUpperCase().replace(/[^A-Z0-9]/g, '') !== lama.replace('-', '')) {
          if (!window.confirm('Ganti dari ' + lama + ' ke kode lain? Daftar di perangkat ini akan diganti dengan riwayat kode itu. Nilai di ' + lama + ' tetap tersimpan.')) return;
          // Simpan dulu sisa nilai ke kode lama, lalu kosongkan supaya dua riwayat tidak tercampur
          jalankan(kirimRiwayat({ kode: isi, entri: [] }).then(function () { return sinkronRiwayat(); }).then(function () {
            simpanLS(KUNCI_RIWAYAT, []);
            return sinkronRiwayat(isi);
          }), 'Kode sudah diganti.');
          return;
        }
        jalankan(sinkronRiwayat(isi), 'Kode tersambung. Semua nilai sudah digabungkan.');
      });
    }

    renderRiwayat();
    renderTopik();
    renderKode();
    if (kodeTersimpan()) {
      sinkronRiwayat().then(function () { renderSemua(); renderKode('Riwayat sudah terbaru.'); })
        .catch(function () { renderKode('Belum tersambung ke server. Nilai baru tetap aman di perangkat ini dan dikirim nanti.', true); });
    }

    if (elHapusRiwayat) {
      elHapusRiwayat.addEventListener('click', function () {
        var kode = kodeTersimpan();
        if (window.confirm(kode
          ? 'Hapus riwayat dan lepas kode dari perangkat ini? Nilai yang sudah terkirim tetap tersimpan di kode ' + kode + '. Catat dulu kodenya.'
          : 'Hapus semua riwayat nilai di perangkat ini?')) {
          simpanLS(KUNCI_RIWAYAT, []);
          simpanLS(KUNCI_KODE, '');
          renderSemua();
          renderKode();
        }
      });
    }
  }

  window.LatihanKenzie = {
    mulaiKuis: mulaiKuis,
    mulaiBeranda: mulaiBeranda,
    // dipakai laman latihan khusus (mis. kecermatan.js) yang punya mesin sendiri
    util: {
      escapeHtml: escapeHtml,
      formatWaktu: formatWaktu,
      namaTersimpan: namaTersimpan,
      simpanNama: simpanNama,
      tambahRiwayat: tambahRiwayat,
      riwayatTersimpan: riwayatTersimpan,
      kocokArray: kocokArray,
    },
  };
})();
