'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { q, one } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { ENTITIES } from '@/lib/entities';
import { slugify, GALLERY_CATS } from '@/lib/util';
import { uploadImage, removeImage } from '@/lib/blob';

async function uniqueSlug(table, base, ignoreId = 0) {
  let slug = base, i = 2;
  while (await one(`SELECT id FROM ${table} WHERE slug = $1 AND id <> $2`, [slug, ignoreId])) slug = `${base}-${i++}`;
  return slug;
}
const refresh = () => revalidatePath('/', 'layout');

export async function saveEntity(key, id, prev, fd) {
  const admin = await requireAdmin();
  const cfg = ENTITIES[key];
  if (!cfg) return { errors: ['Entitas tidak dikenal.'], n: Date.now() };
  const old = id ? await one(`SELECT * FROM ${cfg.table} WHERE id = $1`, [id]) : null;
  if (id && !old) return { errors: ['Data tidak ditemukan.'], n: Date.now() };

  const data = {}, values = {}, errors = [];
  for (const f of cfg.fields) {
    if (f.type === 'image') continue;
    const n = f.name, label = f.label;
    if (f.type === 'bool') { data[n] = fd.get(n) === 'on'; values[n] = data[n]; continue; }
    const v = String(fd.get(n) ?? '').trim();
    values[n] = v;
    if (f.type === 'number' || f.type === 'decimal') {
      if (v === '') { if (f.required) errors.push(`${label} wajib diisi.`); data[n] = null; }
      else if (isNaN(Number(v.replace(',', '.')))) errors.push(`${label} harus berupa angka.`);
      else data[n] = f.type === 'number' ? Math.trunc(Number(v)) : Number(v.replace(',', '.'));
    } else if (f.type === 'select') {
      if (!f.options.includes(v)) errors.push(`${label} tidak valid.`); else data[n] = v;
    } else if (f.type === 'date') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) errors.push(`${label} wajib berupa tanggal valid.`); else data[n] = v;
    } else {
      if (f.required && v === '') errors.push(`${label} wajib diisi.`);
      if (f.max && v.length > f.max) errors.push(`${label} maksimal ${f.max} karakter.`);
      data[n] = v === '' && !f.required ? null : v;
    }
  }
  if (cfg.table === 'sites') {
    const la = data.latitude ?? null, lo = data.longitude ?? null;
    if ((la === null) !== (lo === null)) errors.push('Isi latitude dan longitude bersamaan, atau kosongkan keduanya.');
    else if (la !== null && (la < -90 || la > 90 || lo < -180 || lo > 180)) errors.push('Koordinat di luar rentang.');
  }
  for (const f of cfg.fields) if (f.type === 'image') values[f.name] = old?.[f.name] ?? null;
  if (errors.length) return { errors, values, n: Date.now() };

  // Unggah foto (setelah validasi lolos agar tidak ada berkas yatim)
  const newFiles = [], oldFiles = [];
  for (const f of cfg.fields) {
    if (f.type !== 'image') continue;
    const res = await uploadImage(fd.get(f.name), key);
    if (res.error) errors.push(`${f.label}: ${res.error}`);
    const cur = old?.[f.name] ?? null;
    if (res.url) { newFiles.push(res.url); data[f.name] = res.url; if (cur) oldFiles.push(cur); }
    else if (fd.get('remove_' + f.name) && cur) { data[f.name] = null; oldFiles.push(cur); }
  }
  if (errors.length) { for (const u of newFiles) await removeImage(u); return { errors, values, n: Date.now() }; }

  if (cfg.slug && !id) data.slug = await uniqueSlug(cfg.table, slugify(data[cfg.slug]));
  if (cfg.table === 'articles' && !id) data.author_id = admin.id;

  const keys = Object.keys(data);
  if (id) {
    const sets = keys.map((k, i) => `${k} = $${i + 1}`).join(', ');
    await q(`UPDATE ${cfg.table} SET ${sets} WHERE id = $${keys.length + 1}`, [...keys.map((k) => data[k]), id]);
  } else {
    await q(`INSERT INTO ${cfg.table} (${keys.join(', ')}) VALUES (${keys.map((_, i) => '$' + (i + 1)).join(', ')})`, keys.map((k) => data[k]));
  }
  for (const u of oldFiles) await removeImage(u);
  refresh();
  redirect(`/admin/${key}?msg=saved`);
}

export async function deleteEntity(key, fd) {
  await requireAdmin();
  const cfg = ENTITIES[key];
  const id = parseInt(String(fd.get('id') ?? ''), 10);
  if (!cfg || !id) redirect('/admin');
  const old = await one(`SELECT * FROM ${cfg.table} WHERE id = $1`, [id]);
  if (old) {
    for (const f of cfg.fields) if (f.type === 'image') await removeImage(old[f.name]);
    if (cfg.photos) for (const g of await q(`SELECT image FROM gallery WHERE ${cfg.photos} = $1`, [id])) await removeImage(g.image);
    await q(`DELETE FROM ${cfg.table} WHERE id = $1`, [id]);
  }
  refresh();
  redirect(`/admin/${key}?msg=deleted`);
}

export async function uploadPhotos(prev, fd) {
  await requireAdmin();
  const files = fd.getAll('photos').filter((f) => f && typeof f !== 'string' && f.size > 0);
  if (!files.length) return { errors: ['Pilih minimal satu foto.'], n: Date.now() };
  const title = String(fd.get('title') ?? '').trim();
  let cat = String(fd.get('category') ?? 'Lainnya');
  if (!GALLERY_CATS.includes(cat)) cat = 'Lainnya';
  const alt = String(fd.get('alt_text') ?? '').trim();
  const siteId = parseInt(String(fd.get('site_id') ?? ''), 10) || null;
  const articleId = parseInt(String(fd.get('article_id') ?? ''), 10) || null;
  let ok = 0; const errors = [];
  for (const file of files) {
    const res = await uploadImage(file, 'galeri');
    if (res.error) { errors.push(`${file.name}: ${res.error}`); continue; }
    const t = title || file.name.replace(/\.[^.]+$/, '');
    await q('INSERT INTO gallery (title, category, image, alt_text, site_id, article_id) VALUES ($1,$2,$3,$4,$5,$6)', [t, cat, res.url, alt || t, siteId, articleId]);
    ok++;
  }
  refresh();
  return { ok: ok ? `${ok} foto diunggah.` : '', errors, n: Date.now() };
}

export async function deletePhoto(fd) {
  await requireAdmin();
  const id = parseInt(String(fd.get('id') ?? ''), 10);
  const g = id ? await one('SELECT * FROM gallery WHERE id = $1', [id]) : null;
  if (g) { await removeImage(g.image); await q('DELETE FROM gallery WHERE id = $1', [id]); }
  refresh();
  redirect(String(fd.get('back') || '/admin/gallery').startsWith('/admin') ? String(fd.get('back') || '/admin/gallery') : '/admin/gallery');
}

const idOf = (fd) => parseInt(String(fd.get('id') ?? ''), 10);

export async function toggleMessage(fd) { await requireAdmin(); await q('UPDATE messages SET is_read = NOT is_read WHERE id = $1', [idOf(fd)]); refresh(); redirect('/admin/messages'); }
export async function deleteMessage(fd) { await requireAdmin(); await q('DELETE FROM messages WHERE id = $1', [idOf(fd)]); refresh(); redirect('/admin/messages'); }
export async function toggleReview(fd) { await requireAdmin(); await q('UPDATE reviews SET is_visible = NOT is_visible WHERE id = $1', [idOf(fd)]); refresh(); redirect('/admin/reviews'); }
export async function deleteReview(fd) { await requireAdmin(); await q('DELETE FROM reviews WHERE id = $1', [idOf(fd)]); refresh(); redirect('/admin/reviews'); }

export async function toggleRole(fd) {
  const me = await requireAdmin(); const id = idOf(fd);
  if (id === me.id) redirect('/admin/users?msg=self_bad');
  await q(`UPDATE users SET role = CASE WHEN role = 'admin' THEN 'user' ELSE 'admin' END WHERE id = $1`, [id]);
  redirect('/admin/users?msg=done');
}
export async function deleteUser(fd) {
  const me = await requireAdmin(); const id = idOf(fd);
  if (id === me.id) redirect('/admin/users?msg=self_bad');
  await q('DELETE FROM users WHERE id = $1', [id]);
  redirect('/admin/users?msg=deleted');
}
