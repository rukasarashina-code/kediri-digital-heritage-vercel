import { q } from '@/lib/db';
import { csvSafe } from '@/lib/util';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const format = new URL(request.url).searchParams.get('format');
  const rows = await q('SELECT name, category, era, year_label, kecamatan, address, latitude, longitude, summary, description FROM sites ORDER BY name');
  if (format === 'json') {
    return new Response(JSON.stringify(rows, null, 2), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': 'attachment; filename="kediri-heritage-sites.json"' },
    });
  }
  const cols = ['name', 'category', 'era', 'year_label', 'kecamatan', 'address', 'latitude', 'longitude', 'summary', 'description'];
  const esc = (v) => {
    const s = v === null || v === undefined ? '' : String(csvSafe(v));
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const csv = '\uFEFF' + [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\r\n');
  return new Response(csv, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="kediri-heritage-sites.csv"' },
  });
}
