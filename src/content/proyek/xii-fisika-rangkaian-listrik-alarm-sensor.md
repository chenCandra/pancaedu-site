---
kelas: XII
mapel: Fisika
bab: "Rangkaian Listrik"
judul: "Alarm Otomatis: Rancang Rangkaian Sensor Cahaya dan Buzzer"
deskripsi: "Merancang dan merakit rangkaian alarm otomatis berbasis sensor cahaya (LDR) dan buzzer, yang berbunyi saat kondisi cahaya berubah (mis. pintu/lemari dibuka), lengkap perhitungan hambatan pembagi tegangan untuk mengatur kepekaan sensornya."
masalah: "Banyak sistem keamanan sederhana (alarm lemari, pengingat pintu terbuka) sebenarnya memakai sensor cahaya murah (LDR) yang mendeteksi perubahan terang-gelap, bukan kamera/sensor canggih dan mahal. Memahami cara LDR bekerja dalam rangkaian pembagi tegangan penting untuk merancang alarm semacam ini sendiri, lengkap dengan mengatur seberapa peka alarmnya bereaksi."
pertanyaanDiskusi:
  - "Kenapa hambatan LDR berubah saat terkena cahaya, dan bagaimana perubahan itu memengaruhi tegangan yang terbaca di rangkaian pembagi tegangan?"
  - "Kalau nilai resistor pasangan LDR diubah, apa yang terjadi pada tingkat kepekaan (seberapa gelap/terang yang dibutuhkan) alarmnya untuk berbunyi?"
  - "Sistem keamanan sederhana apa di sekitarmu yang menurutmu bisa memakai prinsip sensor cahaya seperti ini?"
tantangan: "Rancang dan rakitlah sebuah rangkaian alarm otomatis memakai LDR (sensor cahaya), resistor, transistor sederhana (sebagai saklar otomatis), dan buzzer, yang berbunyi saat kondisi cahaya di sekitar LDR berubah (mis. jadi gelap karena pintu lemari ditutup/dibuka). Hitung dulu secara teoretis tegangan pembagi di titik LDR pada kondisi terang vs gelap (pakai Hukum Ohm/pembagi tegangan), pilih nilai resistor pasangan yang sesuai supaya alarm berbunyi pada ambang kondisi yang kamu targetkan, lalu uji dan verifikasi dengan multimeter apakah tegangan sungguhan sesuai perhitungan."
bahan:
  - "LDR (light dependent resistor / fotoresistor)"
  - "Beberapa resistor dengan nilai berbeda (untuk resistor pasangan LDR)"
  - "Transistor NPN sederhana (mis. BC547) sebagai saklar otomatis"
  - "Buzzer sebagai output alarm"
  - "Baterai/power bank kecil sebagai sumber tegangan"
  - "Kabel jumper/penjepit buaya, breadboard kalau tersedia"
  - "Multimeter (WAJIB dipakai, untuk verifikasi tegangan)"
langkah:
  - "Diskusikan dan rancang skema rangkaian pembagi tegangan LDR-resistor, serta bagaimana transistor dipakai sebagai saklar otomatis untuk buzzer."
  - "Hitung secara teoretis tegangan di titik tengah pembagi tegangan (LDR-resistor) pada kondisi terang DAN gelap, pakai Hukum Ohm, untuk menentukan nilai resistor pasangan yang membuat alarm berbunyi pada ambang yang diinginkan."
  - "Rakit rangkaian sesuai skema yang sudah dihitung."
  - "Uji rangkaian pada kondisi terang dan gelap, ukur tegangan sungguhan di titik pembagi tegangan dengan multimeter, bandingkan dengan hasil perhitungan teoretis."
  - "Evaluasi selisih antara perhitungan dan pengukuran (kalau ada), sesuaikan nilai resistor kalau ambang alarmnya belum tepat, lalu presentasikan rangkaian dan hasil pengujianmu."
kriteriaPenilaian:
  - "Rangkaian benar-benar berfungsi -- buzzer berbunyi saat kondisi cahaya berubah sesuai rancangan."
  - "Perhitungan tegangan pembagi tegangan (Hukum Ohm) dilakukan dengan benar untuk kondisi terang dan gelap."
  - "Ada verifikasi dengan multimeter yang membandingkan tegangan terhitung dan tegangan sungguhan."
  - "Skema rangkaian digambar dengan jelas dan sesuai rakitan sungguhan."
  - "Kerja sama kelompok (kalau dikerjakan berkelompok)."
estimasiWaktu: "1 minggu (rancang + hitung + rakit + uji + presentasi)"
draft: false
---
