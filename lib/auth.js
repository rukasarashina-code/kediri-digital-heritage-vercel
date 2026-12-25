import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { one } from '@/lib/db';

const COOKIE = 'kdh_session';

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error('AUTH_SECRET belum diatur (isi teks acak minimal 32 karakter di Environment Variables).');
  return new TextEncoder().encode(s);
}

export async function createSession(uid) {
  const token = await new SignJWT({ uid }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('7d').sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7,
  });
}
export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

/** Pengguna saat ini (diverifikasi ulang ke database agar perubahan peran/hapus akun langsung berlaku). */
export const getUser = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return await one('SELECT id, name, username, email, role FROM users WHERE id = $1', [payload.uid]);
  } catch {
    return null;
  }
});

export async function requireUser() {
  const u = await getUser();
  if (!u) redirect('/login?msg=login_needed');
  return u;
}
export async function requireAdmin() {
  const u = await getUser();
  if (!u) redirect('/login?msg=login_needed');
  if (u.role !== 'admin') redirect('/');
  return u;
}
