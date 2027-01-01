// Kode riwayat /latihan: nama buah atau negara + dua angka.
const KATA = [
  'MANGGA', 'PISANG', 'JERUK', 'APEL', 'DURIAN', 'RAMBUTAN', 'SALAK', 'PEPAYA', 'NANAS', 'JAMBU',
  'ANGGUR', 'MELON', 'SEMANGKA', 'ALPUKAT', 'SIRSAK', 'MANGGIS', 'DUKU', 'LECI', 'KELAPA', 'MARKISA',
  'JEPANG', 'KOREA', 'INDIA', 'MESIR', 'TURKI', 'BRASIL', 'KANADA', 'PRANCIS', 'ITALIA', 'JERMAN',
  'SPANYOL', 'BELANDA', 'NORWEGIA', 'SWEDIA', 'SWISS', 'MAROKO', 'KENYA', 'PERU', 'CILE', 'QATAR',
];

export const MAKS_KODE = 1000;
export const MAKS_PER_KODE = 500;
export const MAKS_PER_KIRIM = 50;

export function buatKode(): string {
  const acak = crypto.getRandomValues(new Uint32Array(2));
  return `${KATA[acak[0] % KATA.length]}-${10 + (acak[1] % 90)}`;
}

/** "mangga 35" -> "MANGGA-35"; null kalau bentuknya salah. */
export function rapikanKode(nilai: unknown): string | null {
  if (typeof nilai !== 'string' || nilai.length > 30) return null;
  const m = /^([A-Z]{3,12})(\d{2})$/.exec(nilai.toUpperCase().replace(/[^A-Z0-9]/g, ''));
  return m ? `${m[1]}-${m[2]}` : null;
}

const teks = (v: unknown, maks: number) => (typeof v === 'string' && v ? v.slice(0, maks) : undefined);
const angka = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

export interface Entri {
  id: string;
  tanggal: string;
  data: string;
}

/** Hanya field yang dikenal yang disimpan. Nama peserta sengaja dibuang. */
export function rapikanEntri(mentah: unknown): Entri | null {
  if (!mentah || typeof mentah !== 'object') return null;
  const r = mentah as Record<string, unknown>;
  const id = typeof r.id === 'string' && /^[a-z0-9-]{1,80}$/.test(r.id) ? r.id : '';
  const waktu = typeof r.tanggal === 'string' ? Date.parse(r.tanggal) : NaN;
  const nilai = angka(r.nilai);
  if (!id || Number.isNaN(waktu) || nilai === undefined) return null;
  const tanggal = new Date(waktu).toISOString();
  const data = {
    id,
    tanggal,
    nilai,
    judul: teks(r.judul, 120) ?? id,
    kategori: teks(r.kategori, 80),
    benar: angka(r.benar),
    total: angka(r.total),
    maks: angka(r.maks),
    skd: r.skd === true || undefined,
    lulus: typeof r.lulus === 'boolean' ? r.lulus : undefined,
    kelas: r.kelas === 'tinggi' || r.kelas === 'sedang' || r.kelas === 'rendah' ? r.kelas : undefined,
    rincian: teks(r.rincian, 200),
    topikUlang: Array.isArray(r.topikUlang)
      ? r.topikUlang.slice(0, 40).map((t) => teks(t, 80)).filter(Boolean)
      : undefined,
    topik: Array.isArray(r.topik)
      ? r.topik
          .slice(0, 60)
          .filter((t) => Array.isArray(t) && teks(t[0], 80) && angka(t[1]) !== undefined)
          .map((t) => [teks(t[0], 80), angka(t[1])])
      : undefined,
  };
  return { id, tanggal, data: JSON.stringify(data) };
}
