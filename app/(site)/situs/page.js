import { q, one } from '@/lib/db';
import { getT } from '@/lib/i18n';
import { SiteCard, Pager } from '@/components/Cards';
import { CATS, ERAS, first } from '@/lib/util';
import FilterSelect from '@/components/FilterSelect';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('sites_title') }; }

export default async function SitesPage({ searchParams }) {
  const { lang, t } = await getT();
  const sp = await searchParams;
  const qs = first(sp.q).trim(), cat = first(sp.category), kec = first(sp.kecamatan), era = first(sp.era);
  const where = ['TRUE'], params = [];
  if (qs) { params.push('%' + qs + '%'); const n = params.length; where.push(`(name ILIKE $${n} OR summary ILIKE $${n} OR description ILIKE $${n} OR kecamatan ILIKE $${n})`); }
  if (cat) { params.push(cat); where.push(`category = $${params.length}`); }
  if (kec) { params.push(kec); where.push(`kecamatan = $${params.length}`); }
  if (era) { params.push(era); where.push(`era = $${params.length}`); }
  const W = where.join(' AND ');
  const per = 9;
  const total = (await one(`SELECT COUNT(*)::int AS n FROM sites WHERE ${W}`, params)).n;
  const pages = Math.max(1, Math.ceil(total / per));
  const page = Math.min(pages, Math.max(1, parseInt(first(sp.page), 10) || 1));
  const rows = await q(`SELECT * FROM sites WHERE ${W} ORDER BY name ASC LIMIT ${per} OFFSET ${(page - 1) * per}`, params);
  const kecs = (await q('SELECT DISTINCT kecamatan FROM sites ORDER BY kecamatan')).map((r) => r.kecamatan);
  const keep = Object.fromEntries(Object.entries({ q: qs, category: cat, kecamatan: kec, era }).filter(([, v]) => v));

  return (
    <div className="wrap">
      <div className="page-head"><h1>{t('sites_title')}</h1><p className="muted">{total} {t('results')}</p></div>
      <form className="filters" method="get" role="search">
        <div><label htmlFor="q">{t('search')}</label><input id="q" type="search" name="q" defaultValue={qs} placeholder={t('search_ph')} /></div>
        <FilterSelect id="c" name="category" label={t('category')} all={t('all')} value={cat} options={CATS} />
        <FilterSelect id="k" name="kecamatan" label={t('district')} all={t('all')} value={kec} options={kecs} />
        <FilterSelect id="e" name="era" label={t('era')} all={t('all')} value={era} options={ERAS} />
        <div><button className="btn" type="submit">{t('filter')}</button> <a className="btn ghost" href="/situs">{t('reset')}</a></div>
      </form>
      {!rows.length ? <p className="muted">{t('no_results')}</p> : (
        <>
          <div className="grid">{rows.map((s) => <SiteCard key={s.id} s={s} lang={lang} />)}</div>
          <Pager page={page} pages={pages} params={keep} />
        </>
      )}
    </div>
  );
}
