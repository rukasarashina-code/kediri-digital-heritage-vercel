import { q } from '@/lib/db';
import { getT } from '@/lib/i18n';
import PhotoGrid from '@/components/PhotoGrid';
import { imgUrl } from '@/lib/util';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('gallery_title') }; }

export default async function GalleryPage() {
  const { t } = await getT();
  const rows = await q(`SELECT title, category, image, alt_text FROM gallery
    UNION ALL SELECT name, category, image, alt_text FROM sites WHERE image IS NOT NULL AND image <> ''
    ORDER BY 1`);
  const items = rows.map((r) => ({ src: imgUrl(r.image), cap: r.title, alt: r.alt_text || r.title, cat: r.category }));
  return (
    <div className="wrap">
      <div className="page-head"><h1>{t('gallery_title')}</h1></div>
      {!items.length ? <p className="muted">{t('gallery_empty')}</p> : <PhotoGrid items={items} filterable allLabel={t('all')} />}
    </div>
  );
}
