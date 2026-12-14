---
title: "Akses eRapor/Dapodik Lokal dari Rumah Tanpa Ribet Setting Router: Kenalan dengan SambungIn"
description: "Online-kan aplikasi lokal sekolah (misalnya eRapor Mobile) pakai domain sendiri -- tanpa IP publik, tanpa bongkar-pasang setting router."
aplikasi: "eRapor"
tags: ["eRapor", "Dapodik", "Jaringan Sekolah", "TataKarya"]
pubDate: 2026-12-14
rekomendasiTools:
  - nama: "SambungIn dari TataKarya"
    url: "https://lynk.id/a/3373644078/159y3dw7d959"
    deskripsi: "Online-kan server lokal sekolah (misal eRapor Mobile/Dapodik offline) pakai domain sendiri, tanpa perlu IP publik atau setting router rumit."
draft: false
---

Banyak sekolah menjalankan aplikasi seperti eRapor Mobile atau helper Dapodik offline di satu komputer -- biasanya di ruang TU atau lab komputer -- dan cuma bisa diakses dari perangkat lain yang nyambung ke WiFi/LAN sekolah yang sama. Begitu wali kelas mau input nilai dari rumah, atau kepala sekolah mau cek rekap dari HP di luar jam sekolah, aplikasinya tidak bisa dijangkau sama sekali.

Solusi "klasiknya" adalah port forwarding di router supaya server lokal itu bisa diakses dari internet. Masalahnya: butuh IP publik (banyak internet rumah/sekolah sekarang sudah CGNAT, jadi tidak dapat IP publik sama sekali), harus masuk ke setting router yang aksesnya kadang dipegang ISP, dan kalau salah konfigurasi malah jadi celah keamanan.

## Apa itu SambungIn

SambungIn adalah aplikasi Windows dari TataKarya yang membungkus Cloudflare Tunnel jadi tinggal pakai -- tanpa perlu paham istilah jaringan yang rumit. Dipasang di komputer yang menjalankan server lokal (misalnya eRapor Mobile), lalu SambungIn yang membuka "jalan keluar" dari komputer itu ke internet lewat domain sendiri, tanpa perlu IP publik atau otak-atik setting router sama sekali.

Prinsip kerjanya: komputer sekolah yang menghubungi ke luar (bukan sebaliknya internet mencoba masuk), jadi tidak perlu membuka port apa pun di router -- lebih aman dibanding port forwarding manual.

## Yang Perlu Diperhatikan

- Lisensinya per komputer, per semester -- jadi dipasang di komputer yang jadi "server" (yang menjalankan aplikasi lokalnya), bukan di tiap perangkat yang mengakses.
- Butuh komputer server-nya tetap menyala & terhubung internet selama ingin diakses dari luar.
- Untuk harga pastinya, silakan cek langsung di halaman produk lewat tautan di kartu bawah tulisan ini -- saya tidak mau menulis angka yang belum saya konfirmasi ulang.

## Cocok untuk Siapa

Sekolah yang aplikasi lokalnya (eRapor Mobile, Dapodik offline, atau aplikasi sejenis) cuma bisa diakses dari jaringan sekolah, tapi ada kebutuhan staf mengakses dari luar -- misalnya wali kelas yang mau menuntaskan input nilai dari rumah menjelang tenggat eRapor.

Sama seperti tulisan VALID sebelumnya: saya affiliate TataKarya, jadi dapat komisi kalau sekolah Anda berlangganan lewat tautan di kartu bawah ini.
