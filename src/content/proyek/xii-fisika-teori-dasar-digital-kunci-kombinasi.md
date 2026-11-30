---
kelas: XII
mapel: Fisika
bab: "Teori Dasar Digital"
judul: "Kunci Kombinasi Digital: Rancang Gerbang Logika Pengaman"
deskripsi: "Merancang dan merakit rangkaian kunci kombinasi digital (memakai beberapa saklar sebagai 'kata sandi' dan gerbang logika AND/NOT) yang hanya membuka (menyalakan LED) kalau SEMUA saklar diset pada kombinasi yang benar."
masalah: "Banyak brankas/loker/pintu memakai kunci kombinasi digital yang hanya terbuka kalau kode yang dimasukkan benar persis -- satu digit salah saja, kuncinya tidak terbuka. Di balik kesederhanaan tampilannya, mekanisme ini sebenarnya murni logika digital (gerbang AND dan NOT) yang bisa dirancang dan dirakit sendiri dengan saklar dan LED."
pertanyaanDiskusi:
  - "Kalau sebuah kunci kombinasi punya 4 saklar yang masing-masing harus di posisi tertentu (ON/OFF) supaya terbuka, berapa kombinasi berbeda yang mungkin dicoba sebelum menemukan yang benar?"
  - "Kenapa gerbang AND (bukan OR) yang dipakai untuk memastikan SEMUA kondisi 'kata sandi' terpenuhi sekaligus?"
  - "Bagaimana gerbang NOT dipakai kalau salah satu saklar HARUS dalam posisi OFF (bukan ON) agar kunci terbuka?"
tantangan: "Rancang dan rakitlah sebuah rangkaian kunci kombinasi digital dengan MINIMAL 4 saklar sebagai input 'kata sandi' (tiap saklar punya posisi benar yang HARUS dipenuhi -- ON atau OFF -- sesuai kombinasi rahasia yang kamu tentukan sendiri). Rangkaian harus memakai gerbang AND (untuk memastikan semua kondisi terpenuhi) dan gerbang NOT (untuk saklar yang posisi benarnya OFF), sehingga LED/buzzer 'terbuka' HANYA menyala kalau SEMUA saklar di posisi yang benar. Buat tabel kebenaran lengkap untuk membuktikan hanya SATU dari semua kemungkinan kombinasi yang membuat LED menyala, lalu uji semua kemungkinan itu satu per satu."
bahan:
  - "Minimal 4 saklar sederhana (atau kabel jumper sebagai pengganti saklar on/off)"
  - "LED sebagai indikator 'terbuka'"
  - "Baterai sebagai sumber tegangan"
  - "Kabel jumper/penjepit buaya, breadboard kalau tersedia"
  - "Resistor pembatas arus untuk LED"
langkah:
  - "Tentukan kombinasi 'kata sandi' rahasiamu (posisi ON/OFF yang benar untuk tiap saklar), lalu buat tabel kebenaran LENGKAP untuk semua kemungkinan kombinasi (2^n baris untuk n saklar)."
  - "Rancang skema rangkaian gerbang AND dan NOT yang mewujudkan tabel kebenaran itu -- saklar yang posisi benarnya ON langsung masuk ke AND, yang posisi benarnya OFF harus melalui NOT dulu."
  - "Rakit rangkaian sesuai skema rancanganmu."
  - "Uji SEMUA kemungkinan kombinasi saklar satu per satu (bukan cuma kombinasi yang benar), catat mana saja yang membuat LED menyala."
  - "Verifikasi bahwa HANYA kombinasi 'kata sandi' rahasiamu yang menyalakan LED, lalu presentasikan rancangan, tabel kebenaran, dan hasil ujimu."
kriteriaPenilaian:
  - "Tabel kebenaran dibuat LENGKAP untuk semua kemungkinan kombinasi (2^n baris), bukan hanya kombinasi yang benar."
  - "Rangkaian memakai gerbang AND dan NOT dengan benar sesuai posisi 'benar' tiap saklar (ON atau OFF)."
  - "SEMUA kombinasi diuji satu per satu, dan hanya SATU kombinasi (kata sandi yang benar) yang menyalakan LED."
  - "Penjelasan rancangan logis dan mudah diikuti, menunjukkan pemahaman kenapa AND dan NOT dipakai di sini (bukan OR)."
  - "Kerja sama kelompok (kalau dikerjakan berkelompok)."
estimasiWaktu: "1 minggu (tentukan kata sandi + rancang tabel kebenaran + rakit + uji semua kombinasi + presentasi)"
draft: false
---
