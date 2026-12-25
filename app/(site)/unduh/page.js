import { one } from '@/lib/db';
import { getT } from '@/lib/i18n';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('download_title') }; }

export default async function DownloadPage() {
  const { t } = await getT();
  const { n } = await one('SELECT COUNT(*)::int AS n FROM sites');
  return (
    <div className="wrap" style={{ maxWidth: 720 }}>
      <div className="page-head"><h1>{t('download_title')}</h1></div>
      <p>Dataset situs cagar budaya ({n} baris): nama, kategori, era, kecamatan, koordinat, ringkasan, dan deskripsi. Silakan gunakan untuk penelitian dan cantumkan sumber &quot;Kediri Digital Heritage&quot;.</p>
      <p><a className="btn" href="/api/unduh?format=csv">CSV (Excel)</a> <a className="btn ghost" href="/api/unduh?format=json">JSON</a></p>
    </div>
  );
}
