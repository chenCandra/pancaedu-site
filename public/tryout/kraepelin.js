// Tes Kraepelin / Pauli -- simulasi tes penjumlahan angka berkolom (bagian
// psikotes seleksi TNI, Polri, dan sekolah kedinasan). Dipakai setelah
// mesin.js dimuat (memakai LatihanKenzie.util untuk nama & riwayat).
//
// Cara kerja tes asli: lembar berisi kolom-kolom angka 0-9. Peserta
// menjumlahkan dua angka yang berdekatan (Kraepelin: dari bawah ke atas)
// dan hanya menulis ANGKA SATUAN hasilnya (7 + 8 = 15 → tulis 5). Setiap
// beberapa detik terdengar aba-aba pindah kolom. Pada tes Pauli, satu
// lajur dikerjakan terus selama waktu yang panjang dan peserta diminta
// memberi garis setiap ada aba-aba. Jumlah kolom dan waktu ditentukan
// panitia; di sini ada tiga pilihan latihan.
//
// Aspek yang lazim dinilai (istilah umum Kraepelin):
//   - Panker (kecepatan)   : rata-rata penjumlahan per kolom
//   - Tianker (ketelitian) : jumlah jawaban salah
//   - Janker (keajegan)    : rentang jumlah tertinggi - terendah antarkolom
//   - Hanker (ketahanan)   : kecenderungan naik/turun dari awal ke akhir

(function () {
  'use strict';

  var U = window.LatihanKenzie && window.LatihanKenzie.util;
  // Format yang umum dipakai: Kraepelin 50 lajur x 15 detik; Pauli 60 menit
  // dengan aba-aba "garis" tiap 3 menit. Versi singkat untuk pemanasan saja.
  var MODE = {
    standar: { nama: 'Kraepelin standar', kolom: 50, detik: 15, kontinu: false, ket: '50 lajur × 15 detik (± 12,5 menit), seperti tes asli' },
    pauli: { nama: 'Pauli standar', kolom: 20, detik: 180, kontinu: true, ket: '60 menit terus-menerus, garis tiap 3 menit, seperti tes asli' },
    singkat: { nama: 'Kraepelin singkat (pemanasan)', kolom: 20, detik: 15, kontinu: false, ket: '20 lajur × 15 detik (± 5 menit), bukan simulasi penuh' },
  };

  function angkaAcak() { return Math.floor(Math.random() * 10); }

  function mulai(cfg) {
    var elApp = document.getElementById('app');
    var esc = U.escapeHtml;
    var st = null;

    renderMulai();

    function renderMulai() {
      elApp.innerHTML =
        '<div class="kontainer"><div class="mulai-kartu kartu">' +
        '<span class="kategori-badge">' + esc(cfg.kategori) + '</span>' +
        '<h1>' + esc(cfg.judul) + '</h1>' +
        '<p style="color:var(--tinta-lembut)">' + esc(cfg.deskripsi) + '</p>' +
        '<div class="info-baris"><span>➕ Penjumlahan 2 angka</span><span>⌨️ Tombol 0–9 atau keyboard</span></div>' +
        '<div class="contoh-kecermatan">' +
        '<p><strong>Cara mengerjakan</strong></p>' +
        '<p>Jumlahkan dua angka yang disorot, lalu tekan <strong>angka satuan</strong> hasilnya saja. Contoh: 7 + 8 = 15 → tekan <strong>5</strong>; 3 + 4 = 7 → tekan <strong>7</strong>. Angka berikutnya langsung muncul. Kerjakan dari <strong>bawah ke atas</strong>, seperti lembar Kraepelin.</p>' +
        '<p>Saat waktu kolom habis, tes otomatis pindah ke kolom baru. Jangan berhenti dan jangan kembali ke soal sebelumnya.</p>' +
        '</div>' +
        '<div class="bidang-nama"><label for="mode-kraepelin">Pilihan latihan</label>' +
        '<select id="mode-kraepelin" class="pilih-jenis">' +
        Object.keys(MODE).map(function (k) { return '<option value="' + k + '">' + MODE[k].nama + ': ' + MODE[k].ket + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="bidang-nama"><label for="input-nama-mulai">Nama kamu</label>' +
        '<input type="text" id="input-nama-mulai" placeholder="Tulis namamu di sini" value="' + esc(U.namaTersimpan()) + '" maxlength="60"></div>' +
        '<button class="tombol tombol-besar" id="btn-mulai-kuis">🚀 Mulai Tes</button>' +
        '<p style="margin-top:0.85rem;font-size:0.8125rem;color:var(--tinta-faint)">Pilihan standar sama dengan tes asli. Kerjakan tanpa jeda agar terbiasa dengan waktu dan ketegangan sebenarnya; versi singkat hanya untuk pemanasan.</p>' +
        '</div></div>';

      document.getElementById('btn-mulai-kuis').addEventListener('click', function () {
        var nama = document.getElementById('input-nama-mulai').value.trim();
        if (!nama) { window.alert('Tulis namamu dulu ya, biar hasilnya bisa dicatat.'); return; }
        U.simpanNama(nama);
        var m = MODE[document.getElementById('mode-kraepelin').value];
        st = { nama: nama, mode: m, kolom: 0, hasil: [], selesai: false, deret: [], pos: 0 };
        window.addEventListener('beforeunload', cegahKeluar);
        document.addEventListener('keydown', tekanTombol);
        mulaiKolom();
      });
    }

    function cegahKeluar(e) {
      if (st && !st.selesai) { e.preventDefault(); e.returnValue = ''; }
    }

    function pastikanDeret() {
      while (st.deret.length < st.pos + 12) st.deret.push(angkaAcak());
    }

    function mulaiKolom() {
      if (!st.mode.kontinu || st.kolom === 0) { st.deret = []; st.pos = 0; }
      pastikanDeret();
      st.dataKolom = { dijawab: 0, benar: 0 };
      st.akhirMs = Date.now() + st.mode.detik * 1000;
      renderKolom();
      clearInterval(st.timer);
      st.timer = setInterval(tik, 200);
    }

    // Kolom ditampilkan dari atas ke bawah; pasangan yang dikerjakan ada di
    // bawah dan bergerak naik, meniru arah pengerjaan Kraepelin.
    function lajurHtml() {
      pastikanDeret();
      var baris = [];
      for (var k = st.pos + 6; k >= Math.max(0, st.pos - 2); k--) {
        var aktif = k === st.pos || k === st.pos + 1;
        var lewat = k < st.pos;
        baris.push('<div class="kr-angka' + (aktif ? ' aktif' : '') + (lewat ? ' lewat' : '') + '">' + st.deret[k] + '</div>');
      }
      return baris.join('');
    }

    function renderKolom() {
      var sisa = Math.max(0, Math.ceil((st.akhirMs - Date.now()) / 1000));
      var labelKolom = st.mode.kontinu ? 'Garis ' + (st.kolom + 1) + ' dari ' + st.mode.kolom + ' (tiap 3 menit)' : 'Kolom ' + (st.kolom + 1) + ' dari ' + st.mode.kolom;
      elApp.innerHTML =
        '<div class="header-kuis"><div class="kontainer"><div class="header-kuis-baris">' +
        '<strong>' + labelKolom + ' · ' + esc(st.mode.nama) + '</strong>' +
        '<span class="timer-kuis" id="timer-kuis">⏱️ ' + sisa + ' dtk</span>' +
        '</div><div class="progres-track"><div class="progres-isi" id="progres-kolom" style="width:100%"></div></div></div></div>' +
        '<div class="kontainer"><div class="kartu kartu-kecermatan">' +
        '<p class="soal-nomor-label">Jumlahkan dua angka yang disorot, tekan angka satuannya</p>' +
        '<div class="kr-lajur" id="kr-lajur">' + lajurHtml() + '</div>' +
        '<div class="jawab-kecermatan kr-papan">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button type="button" data-angka="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
        '<p class="catatan-kecermatan">Dijawab di ' + (st.mode.kontinu ? 'segmen 3 menit' : 'lajur') + ' ini: <strong id="hitung-kolom">' + st.dataKolom.dijawab + '</strong></p>' +
        '</div></div>';
      elApp.querySelectorAll('[data-angka]').forEach(function (b) {
        b.addEventListener('click', function () { jawab(Number(b.getAttribute('data-angka'))); });
      });
    }

    function tekanTombol(e) {
      if (!st || st.selesai) return;
      if (!/^[0-9]$/.test(e.key)) return;
      e.preventDefault();
      jawab(Number(e.key));
    }

    function jawab(n) {
      if (Date.now() >= st.akhirMs) return;
      var benar = (st.deret[st.pos] + st.deret[st.pos + 1]) % 10;
      st.dataKolom.dijawab++;
      if (n === benar) st.dataKolom.benar++;
      st.pos++;
      var el = document.getElementById('kr-lajur');
      if (el) el.innerHTML = lajurHtml();
      var h = document.getElementById('hitung-kolom');
      if (h) h.textContent = st.dataKolom.dijawab;
    }

    function tik() {
      var sisaMs = st.akhirMs - Date.now();
      var el = document.getElementById('timer-kuis');
      if (el) {
        el.textContent = '⏱️ ' + Math.max(0, Math.ceil(sisaMs / 1000)) + ' dtk';
        el.classList.toggle('kritis', sisaMs <= 5000);
      }
      var bar = document.getElementById('progres-kolom');
      if (bar) bar.style.width = Math.max(0, (sisaMs / (st.mode.detik * 1000)) * 100) + '%';
      if (sisaMs <= 0) {
        clearInterval(st.timer);
        st.hasil.push(st.dataKolom);
        st.kolom++;
        if (st.kolom < st.mode.kolom) mulaiKolom();
        else selesai();
      }
    }

    // Kemiringan garis tren (regresi linear) jumlah dijawab per kolom.
    function kemiringan(ys) {
      var n = ys.length; if (n < 2) return 0;
      var mx = (n - 1) / 2, my = ys.reduce(function (a, b) { return a + b; }, 0) / n, num = 0, den = 0;
      ys.forEach(function (y, x) { num += (x - mx) * (y - my); den += (x - mx) * (x - mx); });
      return den ? num / den : 0;
    }

    function selesai() {
      st.selesai = true;
      window.removeEventListener('beforeunload', cegahKeluar);
      document.removeEventListener('keydown', tekanTombol);

      var h = st.hasil;
      var per = h.map(function (x) { return x.dijawab; });
      var totalJawab = per.reduce(function (a, b) { return a + b; }, 0);
      var totalBenar = h.reduce(function (n, x) { return n + x.benar; }, 0);
      var salah = totalJawab - totalBenar;
      var panker = Math.round((totalJawab / h.length) * 10) / 10;
      var janker = Math.max.apply(null, per) - Math.min.apply(null, per);
      var miring = kemiringan(per);
      var hankerTeks = miring > 0.15 ? 'naik' : (miring < -0.15 ? 'turun' : 'stabil');
      var ketelitian = totalJawab ? Math.round((totalBenar / totalJawab) * 100) : 0;
      var maksBar = Math.max.apply(null, per.concat([1]));
      var satuan = st.mode.kontinu ? 'segmen 3 menit' : 'lajur';

      U.tambahRiwayat({
        id: cfg.id, judul: cfg.judul + ' (' + st.mode.nama + ')', kategori: cfg.kategori,
        nama: st.nama, tanggal: new Date().toISOString(),
        nilai: ketelitian, benar: totalBenar, total: totalJawab,
        kelas: ketelitian >= 95 ? 'tinggi' : (ketelitian >= 85 ? 'sedang' : 'rendah'),
        rincian: panker + '/' + satuan + ' · salah ' + salah + ' · rentang ' + janker + ' · tren ' + hankerTeks,
      });

      var grafik = h.map(function (x, k) {
        return '<div class="grafik-kolom"><div class="grafik-batang" style="height:' + Math.round((x.dijawab / maksBar) * 72) + '%">' +
          '<div class="grafik-benar" style="height:' + (x.dijawab ? Math.round((x.benar / x.dijawab) * 100) : 0) + '%"></div></div>' +
          (h.length > 20 && (k + 1) % 5 ? '<small>&nbsp;</small><small>&nbsp;</small>' : '<small>' + (k + 1) + '</small><small class="grafik-angka">' + x.dijawab + '</small>') + '</div>';
      }).join('');

      elApp.innerHTML =
        '<div class="kontainer"><div class="kartu">' +
        '<div class="hasil-nilai-wrap"><div class="hasil-nilai-angka">' + panker + '</div>' +
        '<div class="hasil-nilai-label">penjumlahan per ' + satuan + ' · ' + esc(st.mode.nama) + '</div></div>' +
        '<div class="skd-grid empat">' +
        '<div class="skd-subtes"><div class="skd-subtes-nama">Kecepatan</div><div class="skd-subtes-skor">' + panker + '</div><div class="skd-subtes-ambang">rata-rata per ' + satuan + '</div></div>' +
        '<div class="skd-subtes ' + (ketelitian < 90 ? 'gagal' : 'lolos') + '"><div class="skd-subtes-nama">Ketelitian</div><div class="skd-subtes-skor">' + salah + ' salah</div><div class="skd-subtes-ambang">' + ketelitian + '% benar dari ' + totalJawab + '</div></div>' +
        '<div class="skd-subtes ' + (janker > Math.max(6, panker * 0.4) ? 'gagal' : 'lolos') + '"><div class="skd-subtes-nama">Keajegan</div><div class="skd-subtes-skor">' + janker + '</div><div class="skd-subtes-ambang">selisih ' + satuan + ' tertinggi & terendah</div></div>' +
        '<div class="skd-subtes ' + (hankerTeks === 'turun' ? 'gagal' : 'lolos') + '"><div class="skd-subtes-nama">Ketahanan</div><div class="skd-subtes-skor">' + hankerTeks + '</div><div class="skd-subtes-ambang">tren dari awal ke akhir</div></div>' +
        '</div>' +
        '<h3 style="margin-top:1.5rem;font-size:1rem">Grafik per ' + satuan + '</h3>' +
        '<p style="font-size:0.8125rem;color:var(--tinta-lembut);margin-top:0.25rem">Tinggi batang = jumlah penjumlahan, bagian hijau = proporsi benar. Penilai biasanya melihat bentuk grafik ini: idealnya tinggi, rata, dan tidak menurun tajam di akhir.</p>' +
        '<div class="grafik-kecermatan' + (h.length > 12 ? ' rapat' : '') + '">' + grafik + '</div>' +
        '<div class="kotak-ulang kotak-info"><strong>📌 Cara membaca hasil</strong><br>' +
        '<strong>Kecepatan</strong> naik dengan latihan rutin; hafalkan pasangan yang hasilnya 10 ke atas (8+7, 9+6, dst.) supaya refleks. ' +
        '<strong>Ketelitian</strong>: usahakan salah tetap sedikit, karena kesalahan banyak dinilai lebih buruk daripada sedikit lebih lambat. ' +
        '<strong>Keajegan</strong>: selisih kecil berarti kerjamu stabil. ' +
        '<strong>Ketahanan</strong>: grafik yang turun di akhir menandakan stamina fokus perlu dilatih, misalnya dengan rutin mengerjakan versi standar dan Pauli. ' +
        'Panitia tidak mengumumkan batas nilai resmi, jadi bandingkan dengan latihanmu sebelumnya.</div>' +
        '<div class="baris-aksi-hasil">' +
        '<button type="button" class="tombol" id="btn-ulangi">🔁 Ulangi</button>' +
        '<a class="tombol-luar tombol" href="/latihan/" style="text-decoration:none">🏠 Kembali ke Beranda</a>' +
        '</div></div></div>';
      document.getElementById('btn-ulangi').addEventListener('click', renderMulai);
      window.scrollTo(0, 0);
    }
  }

  window.TesKraepelin = { mulai: mulai };
})();
