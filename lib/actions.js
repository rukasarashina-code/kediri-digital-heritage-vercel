'use server';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { q, one } from '@/lib/db';
import { createSession, destroySession, requireUser } from '@/lib/auth';
import { isEmail } from '@/lib/util';

const DUMMY_HASH = bcrypt.hashSync('tidak-dipakai', 10);
const str = (fd, k) => String(fd.get(k) ?? '').trim();

export async function loginAction(prev, fd) {
  const id = str(fd, 'id');
  const pw = String(fd.get('password') ?? '');
  if (!id || !pw) return { error: 'Isi username/email dan password.' };
  const u = await one('SELECT * FROM users WHERE username = $1 OR lower(email) = lower($1)', [id]);
  if (u?.locked_until && new Date(u.locked_until) > new Date()) return { error: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' };
  let ok = false;
  if (u) ok = await bcrypt.compare(pw, u.password);
  else await bcrypt.compare(pw, DUMMY_HASH);
  if (!ok) {
    if (u) {
      const f = u.failed_count + 1;
      if (f >= 5) await q(`UPDATE users SET failed_count = 0, locked_until = NOW() + INTERVAL '5 minutes' WHERE id = $1`, [u.id]);
      else await q('UPDATE users SET failed_count = $1 WHERE id = $2', [f, u.id]);
    }
    return { error: 'Username/email atau password salah.' };
  }
  await q('UPDATE users SET failed_count = 0, locked_until = NULL WHERE id = $1', [u.id]);
  await createSession(u.id);
  redirect(u.role === 'admin' ? '/admin' : '/');
}

export async function registerAction(prev, fd) {
  const name = str(fd, 'name'), username = str(fd, 'username'), email = str(fd, 'email').toLowerCase();
  const pw = String(fd.get('password') ?? '');
  const values = { name, username, email };
  if (!name || !/^[A-Za-z0-9_.]{3,40}$/.test(username) || !isEmail(email) || pw.length < 6)
    return { error: 'Periksa isian: username 3-40 karakter (huruf/angka/_/.), email valid, password minimal 6 karakter.', values };
  const dup = await one('SELECT id FROM users WHERE username = $1 OR lower(email) = $2', [username, email]);
  if (dup) return { error: 'Username atau email sudah terdaftar.', values };
  const row = await one(`INSERT INTO users (name, username, email, password, role) VALUES ($1,$2,$3,$4,'user') RETURNING id`, [name, username, email, bcrypt.hashSync(pw, 10)]);
  await createSession(row.id);
  redirect('/?msg=registered');
}

export async function logoutAction() {
  await destroySession();
  redirect('/');
}

export async function addReview(fd) {
  const user = await requireUser();
  const slug = str(fd, 'slug');
  const siteId = parseInt(str(fd, 'site_id'), 10);
  const rating = parseInt(str(fd, 'rating'), 10);
  const comment = str(fd, 'comment');
  const back = `/situs/${encodeURIComponent(slug)}`;
  if (!siteId || !(rating >= 1 && rating <= 5) || !comment || comment.length > 1000) redirect(`${back}?msg=review_bad#ulasan`);
  await q('INSERT INTO reviews (site_id, user_id, rating, comment) VALUES ($1,$2,$3,$4)', [siteId, user.id, rating, comment]);
  revalidatePath(back);
  redirect(`${back}?msg=review_ok#ulasan`);
}

export async function sendMessage(fd) {
  const name = str(fd, 'name'), email = str(fd, 'email'), message = str(fd, 'message');
  let type = str(fd, 'type');
  if (!['Kontak', 'Saran', 'Laporan data'].includes(type)) type = 'Kontak';
  if (!name || !isEmail(email) || !message || message.length > 3000 || name.length > 100 || email.length > 120) redirect('/tentang?msg=sent_bad#kontak');
  await q('INSERT INTO messages (name, email, type, message) VALUES ($1,$2,$3,$4)', [name, email, type, message]);
  redirect('/tentang?msg=sent_ok#kontak');
}

export async function updateName(fd) {
  const user = await requireUser();
  const name = str(fd, 'name');
  if (name && name.length <= 100) await q('UPDATE users SET name = $1 WHERE id = $2', [name, user.id]);
  revalidatePath('/', 'layout');
  redirect('/profil?msg=name_ok');
}

export async function changePassword(fd) {
  const user = await requireUser();
  const row = await one('SELECT password FROM users WHERE id = $1', [user.id]);
  const oldPw = String(fd.get('old') ?? ''), newPw = String(fd.get('new') ?? '');
  if (!(await bcrypt.compare(oldPw, row.password)) || newPw.length < 6) redirect('/profil?msg=pw_bad');
  await q('UPDATE users SET password = $1 WHERE id = $2', [bcrypt.hashSync(newPw, 10), user.id]);
  redirect('/profil?msg=pw_ok');
}
