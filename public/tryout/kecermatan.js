// Tes Kecermatan -- simulasi tes kecermatan (bagian psikotes seleksi Polri,
// TNI, dan sekolah kedinasan). Dipakai oleh kecermatan-01.html setelah
// mesin.js dimuat (memakai LatihanKenzie.util untuk nama & riwayat).
//
// Format yang umum dipakai: setiap KOLOM punya kunci 5 karakter berlabel
// A-E. Tiap soal menampilkan 4 dari 5 karakter itu dalam urutan acak;
// peserta memilih label karakter yang HILANG. Soal di satu kolom terus
// bermunculan sampai waktu kolom habis, lalu langsung pindah ke kolom
// berikutnya dengan kunci baru. Jumlah kolom & waktu per kolom pada tes
// asli ditentukan panitia; bawaan di sini 10 kolom x 60 detik.
//
// Hasil dibagi tiga aspek yang lazim dinilai:
//   - Kecepatan  : rata-rata soal dijawab per kolom
//   - Ketelitian : persentase jawaban benar dari yang dijawab
//   - Ketahanan  : perbandingan jumlah benar 3 kolom terakhir vs 3 kolom awal

(function () {
  'use strict';

  var U = window.LatihanKenzie && window.LatihanKenzie.util;
  var LABEL = ['A', 'B', 'C', 'D', 'E'];

  var BANK = {
    angka: '0123456789'.split(''),
    huruf: 'BCDFGHJKLMNPQRSTVWXYZ'.split(''), // tanpa A-E & vokal, supaya tidak tertukar dengan label
    simbol: ['■', '□', '▲', '△', '●', '○', '◆', '◇', '★', '☆', '▼', '▽', '◐', '◑', '⊕', '⊗', '≡', '∞', 'Ω', 'Σ', '#', '%', '&', '@'],
  };
  var NAMA_JENIS = { angka: 'Angka', huruf: 'Huruf', simbol: 'Simbol', campuran: 'Campuran' };

  function acakAmbil(arr, n) {
    return U.kocokArray(arr).slice(0, n);
  }

  function mulai(cfg) {
    var elApp = document.getElementById('app');
    var jumlahKolom = cfg.jumlahKolom || 10;
    var detikPerKolom = cfg.detikPerKolom || 60;
    var esc = U.escapeHtml;

    var st = null;

    // cfg.lanjut(hasil): dipakai sebagai bagian dari tes lain (lihat dataLatihan.kecermatan di
    // mesin.js), jadi tanpa layar mulai, tanpa layar hasil, dan riwayat dicatat tes induknya.
    if (cfg.lanjut) mulaiTes(U.namaTersimpan(), cfg.jenis || 'angka');
    else renderMulai();

    function mulaiTes(nama, jenis) {
      st = { nama: nama, jenis: jenis, kolom: 0, hasil: [], selesai: false };
      window.addEventListener('beforeunload', cegahKeluar);
      document.addEventListener('keydown', tekanTombol);
      mulaiKolom();
    }

    function renderMulai() {
      elApp.innerHTML =
        '<div class="kontainer"><div class="mulai-kartu kartu">' +
        '<span class="kategori-badge">' + esc(cfg.kategori) + '</span>' +
        '<h1>' + esc(cfg.judul) + '</h1>' +
        '<p style="color:var(--tinta-lembut)">' + esc(cfg.deskripsi) + '</p>' +
        '<div class="info-baris"><span>🧮 ' + jumlahKolom + ' kolom</span><span>⏱️ ' + detikPerKolom + ' detik / kolom</span><span>⌨️ Tombol A–E atau keyboard</span></div>' +
        '<div class="contoh-kecermatan">' +
        '<p><strong>Cara mengerjakan</strong></p>' +
        '<p>Setiap kolom punya <strong>kunci</strong> berisi 5 karakter berlabel A–E. Soal menampilkan 4 karakter yang urutannya diacak. Pilih label karakter yang <strong>hilang</strong>, lalu soal berikutnya langsung muncul. Saat waktu kolom habis, tes langsung pindah ke kolom baru dengan kunci baru.</p>' +
        '<div class="kunci-kecermatan kecil">' + ['7', '2', '9', '4', '1'].map(function (c, k) { return '<div><span>' + c + '</span><small>' + LABEL[k] + '</small></div>'; }).join('') + '</div>' +
        '<p>Contoh soal: <strong class="soal-contoh">1 &nbsp;9 &nbsp;7 &nbsp;4</strong> → angka <strong>2</strong> tidak ada, jadi jawabannya <strong>B</strong>.</p>' +
        '</div>' +
        '<div class="bidang-nama"><label for="jenis-kecermatan">Jenis karakter</label>' +
        '<select id="jenis-kecermatan" class="pilih-jenis">' +
        ['angka', 'huruf', 'simbol', 'campuran'].map(function (j) { return '<option value="' + j + '"' + (j === 'angka' ? ' selected' : '') + '>' + NAMA_JENIS[j] + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="bidang-nama"><label for="input-nama-mulai">Nama kamu</label>' +
        '<input type="text" id="input-nama-mulai" placeholder="Tulis namamu di sini" value="' + esc(U.namaTersimpan()) + '" maxlength="60"></div>' +
        '<button class="tombol tombol-besar" id="btn-mulai-kuis">🚀 Mulai Tes Kecermatan</button>' +
        '<p style="margin-top:0.85rem;font-size:0.8125rem;color:var(--tinta-faint)">Kerjakan secepat dan seteliti mungkin. Jangan berhenti di tengah kolom.</p>' +
        '</div></div>';

      document.getElementById('btn-mulai-kuis').addEventListener('click', function () {
        var nama = document.getElementById('input-nama-mulai').value.trim();
        if (!nama) { window.alert('Tulis namamu dulu ya, biar hasilnya bisa dicatat.'); return; }
        U.simpanNama(nama);
        var jenis = document.getElementById('jenis-kecermatan').value;
        mulaiTes(nama, jenis);
      });
    }

    function cegahKeluar(e) {
      if (st && !st.selesai) { e.preventDefault(); e.returnValue = ''; }
    }

    function jenisKolom(k) {
      if (st.jenis !== 'campuran') return st.jenis;
      return ['angka', 'huruf', 'simbol'][k % 3];
    }

    function mulaiKolom() {
      var jenis = jenisKolom(st.kolom);
      st.kunci = acakAmbil(BANK[jenis], 5);
      st.jenisSekarang = jenis;
      st.dataKolom = { jenis: jenis, dijawab: 0, benar: 0 };
      st.akhirMs = Date.now() + detikPerKolom * 1000;
      soalBaru();
      renderKolom();
      clearInterval(st.timer);
      st.timer = setInterval(tik, 200);
    }

    function soalBaru() {
      var hilang = Math.floor(Math.random() * 5);
      // hindari soal yang sama berturut-turut
      if (st.hilang === hilang && Math.random() < 0.7) hilang = (hilang + 1 + Math.floor(Math.random() * 4)) % 5;
      st.hilang = hilang;
      st.tampil = U.kocokArray(st.kunci.filter(function (_, k) { return k !== hilang; }));
    }

    function renderKolom() {
      var sisa = Math.max(0, Math.ceil((st.akhirMs - Date.now()) / 1000));
      elApp.innerHTML =
        '<div class="header-kuis"><div class="kontainer"><div class="header-kuis-baris">' +
        '<strong>Kolom ' + (st.kolom + 1) + ' dari ' + jumlahKolom + ' · ' + NAMA_JENIS[st.jenisSekarang] + '</strong>' +
        '<span class="timer-kuis" id="timer-kuis">⏱️ ' + sisa + ' dtk</span>' +
        '</div><div class="progres-track"><div class="progres-isi" id="progres-kolom" style="width:100%"></div></div></div></div>' +
        '<div class="kontainer"><div class="kartu kartu-kecermatan">' +
        '<p class="soal-nomor-label">Kunci kolom ini</p>' +
        '<div class="kunci-kecermatan">' + st.kunci.map(function (c, k) { return '<div><span>' + esc(c) + '</span><small>' + LABEL[k] + '</small></div>'; }).join('') + '</div>' +
        '<p class="soal-nomor-label" style="margin-top:1.25rem">Soal ' + (st.dataKolom.dijawab + 1) + ' — karakter mana yang hilang?</p>' +
        '<div class="soal-kecermatan" id="soal-kecermatan">' + st.tampil.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' +
        '<div class="jawab-kecermatan">' + LABEL.map(function (h) { return '<button type="button" data-jawab="' + h + '">' + h + '</button>'; }).join('') + '</div>' +
        '<p class="catatan-kecermatan">Dijawab di kolom ini: <strong id="hitung-kolom">' + st.dataKolom.dijawab + '</strong></p>' +
        '</div></div>';
      elApp.querySelectorAll('[data-jawab]').forEach(function (b) {
        b.addEventListener('click', function () { jawab(b.getAttribute('data-jawab')); });
      });
    }

    function tekanTombol(e) {
      if (!st || st.selesai || !st.kunci) return;
      var k = e.key.toUpperCase();
      var idx = LABEL.indexOf(k);
      if (idx === -1 && /^[1-5]$/.test(k)) idx = Number(k) - 1;
      if (idx === -1) return;
      e.preventDefault();
      jawab(LABEL[idx]);
    }

    function jawab(h) {
      if (Date.now() >= st.akhirMs) return;
      st.dataKolom.dijawab++;
      if (LABEL.indexOf(h) === st.hilang) st.dataKolom.benar++;
      soalBaru();
      // perbarui hanya bagian soal supaya cepat & tidak berkedip
      var elSoal = document.getElementById('soal-kecermatan');
      if (elSoal) {
        elSoal.innerHTML = st.tampil.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('');
        elSoal.classList.remove('kedip'); void elSoal.offsetWidth; elSoal.classList.add('kedip');
      }
      var elHitung = document.getElementById('hitung-kolom');
      if (elHitung) elHitung.textContent = st.dataKolom.dijawab;
      var label = elApp.querySelectorAll('.soal-nomor-label')[1];
      if (label) label.textContent = 'Soal ' + (st.dataKolom.dijawab + 1) + ' — karakter mana yang hilang?';
    }

    function tik() {
      var sisaMs = st.akhirMs - Date.now();
      var el = document.getElementById('timer-kuis');
      if (el) {
        el.textContent = '⏱️ ' + Math.max(0, Math.ceil(sisaMs / 1000)) + ' dtk';
        el.classList.toggle('kritis', sisaMs <= 10000);
      }
      var bar = document.getElementById('progres-kolom');
      if (bar) bar.style.width = Math.max(0, (sisaMs / (detikPerKolom * 1000)) * 100) + '%';
      if (sisaMs <= 0) {
        clearInterval(st.timer);
        st.hasil.push(st.dataKolom);
        st.kolom++;
        if (st.kolom < jumlahKolom) mulaiKolom();
        else selesai();
      }
    }

    function selesai() {
      st.selesai = true;
      st.kunci = null;
      window.removeEventListener('beforeunload', cegahKeluar);
      document.removeEventListener('keydown', tekanTombol);

      var h = st.hasil;
      var totalJawab = h.reduce(function (n, x) { return n + x.dijawab; }, 0);
      var totalBenar = h.reduce(function (n, x) { return n + x.benar; }, 0);
      var kecepatan = Math.round((totalJawab / h.length) * 10) / 10;
      var ketelitian = totalJawab ? Math.round((totalBenar / totalJawab) * 100) : 0;
      var n3 = Math.min(3, Math.floor(h.length / 2)) || 1;
      var awal = h.slice(0, n3).reduce(function (n, x) { return n + x.benar; }, 0) / n3;
      var akhir = h.slice(-n3).reduce(function (n, x) { return n + x.benar; }, 0) / n3;
      var ketahanan = awal ? Math.round((akhir / awal) * 100) : 0;
      if (cfg.lanjut) {
        cfg.lanjut({ kolom: h.length, dijawab: totalJawab, benar: totalBenar, kecepatan: kecepatan, ketelitian: ketelitian, ketahanan: ketahanan });
        return;
      }
      var maksBar = Math.max.apply(null, h.map(function (x) { return x.dijawab; }).concat([1]));

      function predikat(v, batasBaik, batasCukup) { return v >= batasBaik ? 'baik' : (v >= batasCukup ? 'sedang' : 'kurang'); }
      var pTeliti = predikat(ketelitian, 95, 85);
      var pTahan = predikat(ketahanan, 95, 80);

      U.tambahRiwayat({
        id: cfg.id, judul: cfg.judul + ' (' + NAMA_JENIS[st.jenis] + ')', kategori: cfg.kategori,
        nama: st.nama, tanggal: new Date().toISOString(),
        nilai: ketelitian, benar: totalBenar, total: totalJawab,
        kelas: pTeliti === 'baik' ? 'tinggi' : (pTeliti === 'sedang' ? 'sedang' : 'rendah'),
        rincian: kecepatan + ' soal/kolom · teliti ' + ketelitian + '% · tahan ' + ketahanan + '%',
      });

      var grafik = h.map(function (x, k) {
        return '<div class="grafik-kolom"><div class="grafik-batang" style="height:' + Math.round((x.dijawab / maksBar) * 100) + '%">' +
          '<div class="grafik-benar" style="height:' + (x.dijawab ? Math.round((x.benar / x.dijawab) * 100) : 0) + '%"></div></div>' +
          '<small>' + (k + 1) + '</small><small class="grafik-angka">' + x.benar + '/' + x.dijawab + '</small></div>';
      }).join('');

      elApp.innerHTML =
        '<div class="kontainer"><div class="kartu">' +
        '<div class="hasil-nilai-wrap"><div class="hasil-nilai-angka">' + ketelitian + '<small style="font-size:0.4em;color:var(--tinta-faint)">%</small></div>' +
        '<div class="hasil-nilai-label">Ketelitian di ' + esc(cfg.judul) + ' (' + NAMA_JENIS[st.jenis] + ')</div></div>' +
        '<div class="skd-grid">' +
        '<div class="skd-subtes"><div class="skd-subtes-nama">Kecepatan</div><div class="skd-subtes-skor">' + kecepatan + '</div><div class="skd-subtes-ambang">soal per kolom</div></div>' +
        '<div class="skd-subtes ' + (pTeliti === 'kurang' ? 'gagal' : 'lolos') + '"><div class="skd-subtes-nama">Ketelitian</div><div class="skd-subtes-skor">' + ketelitian + '%</div><div class="skd-subtes-ambang">' + totalBenar + ' benar dari ' + totalJawab + '</div></div>' +
        '<div class="skd-subtes ' + (pTahan === 'kurang' ? 'gagal' : 'lolos') + '"><div class="skd-subtes-nama">Ketahanan</div><div class="skd-subtes-skor">' + ketahanan + '%</div><div class="skd-subtes-ambang">benar kolom akhir vs awal</div></div>' +
        '</div>' +
        '<h3 style="margin-top:1.5rem;font-size:1rem">Grafik per kolom</h3>' +
        '<p style="font-size:0.8125rem;color:var(--tinta-lembut);margin-top:0.25rem">Tinggi batang = jumlah dijawab, bagian hijau = proporsi benar. Grafik yang stabil atau naik menandakan konsentrasi terjaga.</p>' +
        '<div class="grafik-kecermatan">' + grafik + '</div>' +
        '<div class="kotak-ulang"><strong>📌 Cara membaca hasil</strong><br>' +
        'Ketelitian di bawah 90% berarti kamu terlalu terburu-buru: pelankan sedikit sampai salahnya berkurang. ' +
        'Kalau ketelitian sudah tinggi, latih kecepatan. Ketahanan di bawah 85% menandakan konsentrasi turun di akhir tes: latihan rutin 10 kolom penuh setiap hari membantu menjaga stamina fokus. ' +
        'Panitia tidak mengumumkan batas nilai resmi, jadi bandingkan hasilmu dengan latihan sebelumnya.</div>' +
        '<div class="baris-aksi-hasil">' +
        '<button type="button" class="tombol" id="btn-ulangi">🔁 Ulangi</button>' +
        '<a class="tombol-luar tombol" href="/latihan/" style="text-decoration:none">🏠 Kembali ke Beranda</a>' +
        '</div></div></div>';
      document.getElementById('btn-ulangi').addEventListener('click', renderMulai);
      window.scrollTo(0, 0);
    }
  }

  window.TesKecermatan = { mulai: mulai };
})();
