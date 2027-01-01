-- Riwayat nilai /latihan yang bisa dibuka dari perangkat lain lewat kode
-- pendek (mis. MANGGA-35). Kodenya mudah ditebak, jadi tabel ini SENGAJA
-- tidak menyimpan nama atau identitas apa pun -- cuma nilai per tes & topik.
CREATE TABLE latihan_kode (
  kode TEXT PRIMARY KEY,
  dibuat TEXT NOT NULL
);

CREATE TABLE latihan_riwayat (
  kode TEXT NOT NULL,
  latihan_id TEXT NOT NULL,
  tanggal TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (kode, tanggal, latihan_id)
);
