import { NextResponse } from 'next/server';

export async function GET(request) {
  const url = new URL(request.url);
  const l = url.searchParams.get('l') === 'en' ? 'en' : 'id';
  let next = url.searchParams.get('next') || '/';
  if (!next.startsWith('/') || next.startsWith('//')) next = '/';
  const res = NextResponse.redirect(new URL(next, url.origin));
  res.cookies.set('lang', l, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  return res;
}
