import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { buatKode, rapikanEntri, rapikanKode, MAKS_KODE, MAKS_PER_KIRIM, MAKS_PER_KODE } from '../../../lib/latihan/riwayat';

// WAJIB on-demand: membaca & menulis D1.
export const prerender = false;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

// { baru: true }            -> buat kode baru
// { kode, entri: [...] }    -> simpan entri (boleh kosong), balas seluruh riwayat kode itu
// Mengirim entri yang sama dua kali aman (kunci: kode + tanggal + id tes).
export const POST: APIRoute = async ({ request }) => {
  let body: { baru?: unknown; kode?: unknown; entri?: unknown };
  try {
    const mentah = await request.text();
    if (mentah.length > 300_000) return json({ error: 'Data terlalu besar' }, 413);
    body = JSON.parse(mentah);
    if (!body || typeof body !== 'object') throw new Error();
  } catch {
    return json({ error: 'Data tidak valid' }, 400);
  }

  try {
    if (body.baru === true) {
      for (let i = 0; i < 8; i++) {
        const kode = buatKode();
        const hasil = await env.DB.prepare(
          `INSERT INTO latihan_kode (kode, dibuat)
           SELECT ?1, ?2 WHERE (SELECT COUNT(*) FROM latihan_kode) < ?3
           ON CONFLICT(kode) DO NOTHING`
        )
          .bind(kode, new Date().toISOString(), MAKS_KODE)
          .run();
        if (hasil.meta.changes > 0) return json({ kode });
      }
      return json({ error: 'Kode baru belum bisa dibuat. Coba lagi nanti.' }, 503);
    }

    const kode = rapikanKode(body.kode);
    if (!kode) return json({ error: 'Tulis kode seperti ini: MANGGA-35' }, 400);
    const ada = await env.DB.prepare('SELECT 1 FROM latihan_kode WHERE kode = ?1').bind(kode).first();
    if (!ada) return json({ error: `Kode ${kode} tidak ditemukan. Periksa lagi tulisannya.` }, 404);

    const kiriman = Array.isArray(body.entri) ? body.entri : [];
    if (kiriman.length > MAKS_PER_KIRIM) return json({ error: 'Terlalu banyak data sekaligus' }, 413);
    const entri = kiriman.map(rapikanEntri).filter((e) => e !== null);
    if (entri.length) {
      await env.DB.prepare(
        `INSERT INTO latihan_riwayat (kode, latihan_id, tanggal, data)
         SELECT ?1, json_extract(value, '$.id'), json_extract(value, '$.tanggal'), json_extract(value, '$.data')
         FROM json_each(?2)
         WHERE (SELECT COUNT(*) FROM latihan_riwayat WHERE kode = ?1) < ?3
         ON CONFLICT DO NOTHING`
      )
        .bind(kode, JSON.stringify(entri), MAKS_PER_KODE)
        .run();
    }

    const { results } = await env.DB.prepare(
      'SELECT data FROM latihan_riwayat WHERE kode = ?1 ORDER BY tanggal DESC LIMIT 300'
    )
      .bind(kode)
      .all<{ data: string }>();
    return json({ kode, riwayat: results.map((r) => JSON.parse(r.data)) });
  } catch (e) {
    console.error('latihan/riwayat', e);
    return json({ error: 'Server sedang bermasalah. Nilaimu tetap aman di perangkat ini.' }, 500);
  }
};
