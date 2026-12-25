export const CATS = ['Candi', 'Arca', 'Prasasti', 'Situs', 'Bangunan kolonial', 'Tradisi'];
export const ERAS = ['Mataram Kuno', 'Kadiri', 'Majapahit', 'Kolonial', 'Modern'];
export const GALLERY_CATS = ['Candi', 'Arca', 'Prasasti', 'Situs', 'Kegiatan', 'Lainnya'];

export const first = (v) => (Array.isArray(v) ? v[0] : v) ?? '';

export function slugify(s) {
  const out = String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return out || 'item';
}

export function paragraphs(text) {
  return String(text || '').trim().split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
}

export function fmtDate(value, lang = 'id') {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return String(value);
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(d);
}
export function dayMonth(value, lang = 'id') {
  const d = new Date(value);
  const tz = { timeZone: 'Asia/Jakarta' };
  const loc = lang === 'en' ? 'en-GB' : 'id-ID';
  return {
    day: new Intl.DateTimeFormat(loc, { day: 'numeric', ...tz }).format(d),
    mon: new Intl.DateTimeFormat(loc, { month: 'short', year: 'numeric', ...tz }).format(d),
  };
}

export const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

/** URL gambar: path statis (/img/...) atau URL Vercel Blob dipakai langsung; selain itu ilustrasi pengganti. */
export function imgUrl(file, seed = '') {
  if (file && (file.startsWith('/') || file.startsWith('http'))) return file;
  let h = 0;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const hue = 285 + (h % 40);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
    `<stop offset="0" stop-color="hsl(${hue},38%,32%)"/><stop offset="1" stop-color="hsl(${hue + 15},55%,16%)"/></linearGradient></defs>` +
    '<rect width="800" height="500" fill="url(#g)"/><circle cx="620" cy="120" r="46" fill="#F9BB32" opacity=".6"/>' +
    '<path d="M250 500V430h40v-50h30v-50h30v-50h25v-40l25-40 25 40v40h25v50h30v50h30v50h40v70z" fill="#0a1514" opacity=".62"/></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || '');
export const csvSafe = (v) => (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v);
