# Cara Menambah Latihan Baru

Latihan Kenzie dirancang supaya menambah latihan baru itu gampang: **cukup
taruh satu file HTML baru di folder ini, lalu push** -- tidak perlu edit
`daftar.json` secara manual, karena file itu dibuat ULANG OTOMATIS setiap
kali proyek di-build (lihat `scripts/generate-latihan-daftar.mjs`, dipanggil
dari `npm run build` di `package.json`).

## Langkah singkat

1. **Salin `_TEMPLATE.html`** jadi file baru di folder ini. Nama file pakai
   pola `<kategori>-<nomor>.html`, huruf kecil, pisah pakai tanda hubung,
   tanpa spasi. Contoh: `matematika-01.html`, `paskibra-02.html`,
   `bahasa-inggris-01.html`.

2. **Isi dua bagian metadata** di file itu (keduanya ada di template,
   ditandai `[GANTI INI]`):
   - Blok `<script type="application/json" id="latihan-meta">` -- ini yang
     dibaca skrip build untuk membuat kartu di beranda. **Harus JSON murni**
     (tanpa komentar, tanpa koma berlebih).
   - `window.DATA_LATIHAN` -- ini yang dibaca browser saat latihan
     dikerjakan. Field `id` di keduanya **harus sama persis** dengan nama
     file (tanpa `.html`).

3. **Isi array `soal`** dengan butir-butir soal pilihan ganda (A-E). Lihat
   komentar di `_TEMPLATE.html` untuk field apa saja yang wajib diisi per
   soal (`teks`, `opsi`, `jawaban`, `topik`, `tingkat`, `pembahasan`, dan
   opsional `trik` / `jebakan`).

   Urutan soal dan urutan opsi A-E **tidak perlu kamu acak sendiri** --
   mesin kuis (`mesin.js`) otomatis mengacak keduanya setiap kali latihan
   dimulai.

4. **Cek dulu sebelum push.** Jalankan salah satu dari ini di terminal,
   dari folder utama proyek (bukan dari dalam folder `public/latihan/`):

   ```
   node scripts/generate-latihan-daftar.mjs
   ```

   Kalau ada kesalahan (field kosong, `id` tidak cocok nama file, JSON
   rusak, dll), skrip ini akan menyebutkan file mana dan masalah apa, dan
   **tidak akan menulis ulang `daftar.json`** sampai kesalahan itu
   diperbaiki. Kesalahan yang sama juga akan menghentikan `npm run build`
   (dan deploy), jadi lebih baik ketahuan di langkah ini.

5. **Jalankan `astro dev` lalu buka `/latihan/`** untuk memastikan latihan
   barumu muncul di beranda dan bisa dikerjakan sampai selesai (termasuk
   cek di ukuran layar HP).

6. **Commit & push ke `main`** seperti biasa. `daftar.json` akan dibuat
   ulang otomatis lagi di proses build/deploy, jadi kamu tidak perlu commit
   perubahan `daftar.json` secara manual (walau kalau ikut ter-commit juga
   tidak masalah).

## Field metadata (`latihan-meta` / `DATA_LATIHAN`)

| Field | Wajib? | Keterangan |
|---|---|---|
| `id` | Ya | Harus sama persis dengan nama file (tanpa `.html`) |
| `judul` | Ya | Judul yang tampil di kartu beranda & judul laman |
| `kategori` | Ya | Dipakai buat mengelompokkan kartu di beranda, mis. "Try Out SKD Kedinasan", "Seleksi Paskibra", "Tes IQ", "TOEFL" |
| `deskripsi` | Tidak | Satu kalimat singkat, tampil di kartu beranda |
| `ikon` | Tidak | Satu emoji, tampil di kartu beranda (default `📝`) |
| `warna` | Tidak | Salah satu: `merah`, `kuning`, `oranye`, `biru`, `hijau`, `ungu`, `pink`, `teal` (default `biru`) |
| `jumlahSoal` | Ya | Jumlah soal (dipakai di kartu beranda) -- harus cocok dengan panjang array `soal` di `DATA_LATIHAN` |
| `waktuMenit` | Ya | Lama waktu pengerjaan dalam menit |
| `untuk` | Tidak | Sasaran peserta, tampil di kartu, mis. "Calon anggota Paskibraka" |
| `sorotan` | Tidak | Daftar 2–4 kata kunci isi latihan, tampil sebagai chip di kartu, mis. `["TWK 30 soal", "TIU 35 soal"]` |
| `tampil` | Tidak | Isi `false` agar latihan TIDAK muncul di beranda (file tetap bisa dibuka lewat URL-nya). Beranda khusus materi seleksi & tes, jadi latihan materi sekolah disembunyikan dengan ini. |

## Kalau ingin menambah mata pelajaran/kategori baru

Tidak perlu konfigurasi tambahan apa pun -- kategori di beranda otomatis
mengikuti field `kategori` yang kamu isi. Kategori baru akan otomatis
punya judul bagiannya sendiri di beranda, selama ada minimal satu file
latihan dengan kategori itu.

## Try Out SKD (mode `skd`)

Latihan dengan `mode: "skd"` di `DATA_LATIHAN` dinilai seperti SKD
sekolah kedinasan (contoh lengkap: `skd-01.html`):

- Setiap soal punya `subtes`: `"TWK"`, `"TIU"`, atau `"TKP"`. Soal hanya
  diacak di dalam subtesnya (urutan TWK → TIU → TKP tetap).
- TWK & TIU memakai `jawaban` seperti biasa (benar 5 poin, salah/kosong 0).
- TKP tidak memakai `jawaban`, tetapi `skor: { A: 5, B: 3, C: 1, D: 4, E: 2 }`
  (nilai 1–5 per opsi, kosong 0).
- `ambangBatas: { TWK: 65, TIU: 80, TKP: 156 }` menentukan status lulus.
  Cek ulang angka ini setiap tahun saat pengumuman resmi terbit.

## Bentuk soal lain (TKA, TOEFL, psikotes)

Selain pilihan ganda biasa, `mesin.js` mendukung (lihat contoh di
`tka-matematika-01.html` dan `toefl-structure-01.html`):

- `tipe: "majemuk"` -- pilihan ganda kompleks: `jawaban: ["A", "C"]`.
  Benar hanya jika semua pilihan tepat. Tambahkan `opsiTetap: true` kalau
  pembahasan menyebut huruf opsi.
- `tipe: "isian"` -- isian singkat berupa angka (gaya OSN-K, contoh
  `osn-fisika-01.html`): tanpa `opsi`, `jawaban: 12.5` (angka),
  opsional `satuan: "m/s"` (tampil di samping kotak jawaban) dan
  `toleransi` (selisih yang masih benar; default terbesar dari 0,1 dan 1%
  kunci). Peserta boleh menulis koma atau titik desimal.
- `bobot: 2.5` -- poin soal (default 1). Bila ada soal berbobot, nilai
  akhir = poin didapat / poin total, dan layar hasil menampilkan skor poin.
- `tipe: "benar-salah"` -- tanpa `opsi`, tetapi
  `pernyataan: [{ teks: "...", benar: true }, ...]` dan opsional
  `label: ["Sesuai", "Tidak sesuai"]`.
- `stimulus: "..."` -- bacaan/tabel di atas soal (baris baru tetap tampil).
- `tabel: [["Kelas", "Nilai"], ["X", 80]]` -- tabel di bawah teks soal.
- `analogi`, `infoBenar`, `infoSalah` -- tambahan di pembahasan; dua yang terakhir
  tampil sesuai jawaban siswa.
- Jaga panjang opsi: kunci (atau opsi poin 5) tidak boleh sering menjadi yang
  terpanjang. Dalam satu latihan, sebarkan merata dari terpanjang sampai terpendek.
- `{A|kata}` di teks soal -- bagian bergaris bawah berlabel A (soal
  Written Expression TOEFL).
- Di `DATA_LATIHAN`: `acakSoal: false` (urutan soal tetap),
  `formatSoal: "..."` dan `keteranganMulai: ["...", "..."]` untuk info di
  layar mulai.

Tes kecermatan memakai mesin sendiri: `kecermatan.js` (lihat
`psikotes-kecermatan-01.html`).

## Soal listening (audio dibacakan browser)

Tambahkan field `audio` pada soal:

```js
{ audio: { id: "c1", naskah: [ { p: "M", t: "Good morning..." }, { p: "W", t: "..." } ] },
  teks: "What is the talk mainly about?", opsi: {...}, jawaban: "A" }
```

- `p`: `"W"` (wanita), `"M"` (pria), `"N"` (narator). Setiap pembicara diberi suara/nada berbeda.
- Audio dibacakan `speechSynthesis` browser dan **hanya bisa diputar sekali** per `id`.
  Soal-soal yang memakai `id` yang sama (percakapan atau kuliah panjang) berbagi satu audio.
- Browser tanpa dukungan suara akan menampilkan naskah sebagai gantinya.
- Naskah lengkap tampil di halaman pembahasan.
- Wajib `acakSoal: false` agar urutan Part A/B/C terjaga.

## Soal gambar (psikotes figural)

- `gambar`: string SVG yang tampil di bawah teks soal (data sendiri, tidak di-escape -- jangan isi dari sumber luar).
- `opsiGambar: true`: setiap nilai `opsi` berupa string SVG; opsi tampil sebagai kisi 5 gambar.
- Soal psikotes-gambar-01 dibangkitkan dari spesifikasi aturan (bentuk, warna, panah, titik, posisi, ukuran),
  sehingga kunci dapat diperiksa dari aturannya.
