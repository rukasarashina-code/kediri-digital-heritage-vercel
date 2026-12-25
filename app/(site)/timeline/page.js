import { q } from '@/lib/db';
import { getT, lf } from '@/lib/i18n';
import TimelineView from '@/components/TimelineView';
import { ERAS } from '@/lib/util';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('timeline_title') }; }

export default async function TimelinePage() {
  const { lang, t } = await getT();
  const rows = await q('SELECT * FROM timeline ORDER BY sort_year ASC, id ASC');
  const items = rows.map((r) => ({ id: r.id, year_label: r.year_label, era: r.era, title: lf(r, 'title', lang), description: lf(r, 'description', lang) }));
  const eras = ERAS.filter((e) => items.some((i) => i.era === e));
  return (
    <div className="wrap">
      <div className="page-head"><h1>{t('timeline_title')}</h1><p className="muted tl-hint">{t('timeline_hint')}</p></div>
      {!items.length ? <p className="muted">{t('timeline_empty')}</p> : <TimelineView items={items} eras={eras} allLabel={t('all')} />}
    </div>
  );
}
