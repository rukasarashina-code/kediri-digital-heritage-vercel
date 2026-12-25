import { put, del } from '@vercel/blob';

const MAX = 4 * 1024 * 1024;

function sniff(buf) {
  const b = buf;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', type: 'image/jpeg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', type: 'image/png' };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return { ext: 'gif', type: 'image/gif' };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45) return { ext: 'webp', type: 'image/webp' };
  return null;
}

/** Unggah ke Vercel Blob. Mengembalikan { url } atau { error }. file kosong => { url: null }. */
export async function uploadImage(file, folder = 'heritage') {
  if (!file || typeof file === 'string' || !file.size) return { url: null };
  if (file.size > MAX) return { error: 'Ukuran foto maksimal 4 MB (foto otomatis dikecilkan di browser; coba foto lain).' };
  const buf = Buffer.from(await file.arrayBuffer());
  const kind = sniff(buf);
  if (!kind) return { error: 'Format foto harus JPG, PNG, WEBP, atau GIF.' };
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { error: 'Penyimpanan foto belum aktif. Hubungkan Vercel Blob ke proyek ini (Storage > Blob).' };
  try {
    const res = await put(`${folder}/foto.${kind.ext}`, buf, { access: 'public', addRandomSuffix: true, contentType: kind.type });
    return { url: res.url };
  } catch (e) {
    return { error: 'Upload gagal: ' + (e?.message || 'kesalahan tidak dikenal') };
  }
}

/** Hapus hanya berkas milik Vercel Blob (foto bawaan di /img tidak disentuh). */
export async function removeImage(url) {
  if (!url || !/^https:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(url)) return;
  try { await del(url); } catch {}
}
