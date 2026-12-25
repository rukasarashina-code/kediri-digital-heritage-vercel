import { q, one } from '@/lib/db';
import { getT } from '@/lib/i18n';
import { ArticleCard, Pager } from '@/components/Cards';
import { first } from '@/lib/util';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('articles_title') }; }

export default async function ArticlesPage({ searchParams }) {
  const { lang, t } = await getT();
  const sp = await searchParams;
  const qs = first(sp.q).trim();
  const per = 8;
  const where = [`status = 'published'`], params = [];
  if (qs) { params.push('%' + qs + '%'); where.push(`(title ILIKE $1 OR excerpt ILIKE $1 OR body ILIKE $1)`); }
  const W = where.join(' AND ');
  const total = (await one(`SELECT COUNT(*)::int AS n FROM articles WHERE ${W}`, params)).n;
  const pages = Math.max(1, Math.ceil(total / per));
  const page = Math.min(pages, Math.max(1, parseInt(first(sp.page), 10) || 1));
  const rows = await q(`SELECT * FROM articles WHERE ${W} ORDER BY created_at DESC LIMIT ${per} OFFSET ${(page - 1) * per}`, params);
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{t('articles_title')}</h1>
        <form method="get" role="search" style={{ display: 'flex', gap: '.5rem', maxWidth: 460 }}>
          <label className="sr" htmlFor="aq">{t('search')}</label>
          <input id="aq" type="search" name="q" defaultValue={qs} placeholder={t('search') + '…'} />
          <button className="btn" type="submit">{t('search')}</button>
        </form>
      </div>
      {!rows.length && <p className="muted">{t('no_results')}</p>}
      <div style={{ display: 'grid', gap: '1.1rem', maxWidth: 860 }}>{rows.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}</div>
      <Pager page={page} pages={pages} params={qs ? { q: qs } : {}} />
    </div>
  );
}
