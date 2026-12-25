import { runSetup } from '@/lib/setup';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Pemasangan awal database: /api/setup?key=SETUP_KEY  (tambahkan &reset=1 untuk menghapus dan membuat ulang semua tabel). */
export async function GET(request) {
  const key = process.env.SETUP_KEY;
  const url = new URL(request.url);
  const txt = (body, status = 200) => new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (!key) return txt('Not found', 404);
  if (url.searchParams.get('key') !== key) return txt('Kunci salah.', 403);
  try {
    const { log, adminPw, demoPw } = await runSetup({ reset: url.searchParams.get('reset') === '1' });
    return txt(
      ['SETUP SELESAI', '', ...log, '', 'Akun percobaan:',
        `  Admin     -> username: admin       | password: ${adminPw}`,
        `  Pengunjung-> username: pengunjung  | password: ${demoPw}`, '',
        'Langkah berikutnya: hapus variabel SETUP_KEY di Vercel (Settings > Environment Variables) lalu redeploy,',
        'dan ganti password admin untuk penggunaan sebenarnya.'].join('\n')
    );
  } catch (e) {
    return txt('SETUP GAGAL:\n' + (e && e.message ? e.message : String(e)), 500);
  }
}
