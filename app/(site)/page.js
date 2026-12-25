import Link from 'next/link';
import Hero from '@/components/Hero';
import Counter from '@/components/Counter';
import MapView from '@/components/MapView';
import { ArticleCard } from '@/components/Cards';
import { q, one } from '@/lib/db';
import { getT, lf } from '@/lib/i18n';
import { imgUrl, dayMonth } from '@/lib/util';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { lang, t } = await getT();
  const [c1, c2, c3, c4] = await Promise.all([
    one('SELECT COUNT(*)::int AS n FROM sites'),
    one(`SELECT COUNT(*)::int AS n FROM articles WHERE status = 'published'`),
    one(`SELECT (SELECT COUNT(*) FROM gallery) + (SELECT COUNT(*) FROM sites WHERE image IS NOT NULL AND image <> '')::int AS n`),
    one('SELECT COUNT(*)::int AS n FROM timeline'),
  ]);
  const stats = [['stat_sites', c1.n], ['stat_articles', c2.n], ['stat_photos', Number(c3.n)], ['stat_timeline', c4.n]];

  let featured = await q('SELECT * FROM sites WHERE is_featured = TRUE ORDER BY id DESC LIMIT 3');
  if (!featured.length) featured = await q('SELECT * FROM sites ORDER BY id DESC LIMIT 3');
  const tl = await q('SELECT * FROM timeline ORDER BY sort_year ASC LIMIT 8');
  const arts = await q(`SELECT *, created_at FROM articles WHERE status = 'published' ORDER BY created_at DESC LIMIT 3`);
  const evs = await q(`SELECT id, title, to_char(event_date, 'YYYY-MM-DD') AS event_date, location FROM events WHERE event_date >= CURRENT_DATE ORDER BY event_date ASC LIMIT 3`);
  const pts = (await q('SELECT name, slug, category, kecamatan, latitude, longitude FROM sites WHERE latitude IS NOT NULL AND longitude IS NOT NULL'))
    .map((s) => ({ name: s.name, cat: s.category, kec: s.kecamatan, lat: s.latitude, lng: s.longitude, url: `/situs/${s.slug}` }));
  const [big, ...rest] = featured;

  return (
    <>
      <Hero photo="/img/hero-simpang-lima-gumul.jpg" alt="Monumen Simpang Lima Gumul, ikon Kabupaten Kediri, saat matahari terbenam" caption={t('hero_cap')}>
        <div className="hero-in">
          <p className="kicker">{t('hero_kicker')}</p>
          <h1 id="h1">Kediri <span className="grad-text">Digital Heritage</span></h1>
          <p className="lead">{t('hero_sub')}</p>
          <form className="hero-search" action="/situs" method="get" role="search">
            <label htmlFor="hq" className="sr">{t('search')}</label>
            <input id="hq" type="search" name="q" placeholder={t('search_ph')} />
            <button className="btn gold" type="submit">{t('search')}</button>
          </form>
          <div className="hero-actions">
            <Link className="btn" href="/situs">{t('explore_sites')}</Link>
            <Link className="btn ghost" href="/peta">{t('open_map')}</Link>
          </div>
        </div>
      </Hero>

      <div className="stats">
        {stats.map(([k, n]) => <div className="stat" key={k}><Counter to={n} />{t(k)}</div>)}
      </div>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>{t('featured')}</h2><Link href="/situs">{t('view_all')}</Link></div>
          {big && (
            <div className="featured-grid">
              <Link className="feature-big" href={`/situs/${big.slug}`}>
                <img src={imgUrl(big.image, big.name)} alt={big.alt_text || big.name} />
                <div className="bd">
                  <span className="tag">{big.category}</span><span className="tag">{big.era}</span>
                  <h3>{big.name}</h3><p>{lf(big, 'summary', lang)}</p>
                </div>
              </Link>
              {rest.map((s) => (
                <Link className="row-card" key={s.id} href={`/situs/${s.slug}`}>
                  <img loading="lazy" src={imgUrl(s.image, s.name)} alt={s.alt_text || s.name} />
                  <div className="bd"><span className="tag">{s.category}</span><h3>{s.name}</h3><p className="muted">{lf(s, 'summary', lang)}</p></div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><h2>{t('timeline_teaser')}</h2><Link href="/timeline">{t('view_all')}</Link></div>
          {tl.length ? (
            <div className="strip" tabIndex={0} aria-label={t('timeline_teaser')}>
              {tl.map((r) => (
                <Link className="tl-mini" key={r.id} href="/timeline" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <span className="tl-year">{r.year_label}</span>
                  <strong>{lf(r, 'title', lang)}</strong>
                  <p className="muted small">{lf(r, 'description', lang).slice(0, 110)}…</p>
                </Link>
              ))}
            </div>
          ) : <p className="muted">{t('timeline_empty')}</p>}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>{t('map_teaser')}</h2><Link href="/peta">{t('open_map')}</Link></div>
          <MapView sites={pts} mode="mini" detailLabel={t('detail')} routeLabel={t('route')} regionLabel={t('map_title')} />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap two-col">
          <div>
            <div className="sec-head"><h2>{t('latest_articles')}</h2><Link href="/artikel">{t('view_all')}</Link></div>
            <div style={{ display: 'grid', gap: '1rem' }}>{arts.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}</div>
          </div>
          <div>
            <div className="sec-head"><h2>{t('upcoming_events')}</h2></div>
            {!evs.length && <p className="muted">{t('no_events')}</p>}
            {evs.map((ev) => {
              const d = dayMonth(ev.event_date, lang);
              return (
                <div className="event" key={ev.id}>
                  <div className="d"><b>{d.day}</b>{d.mon}</div>
                  <div><strong>{ev.title}</strong><br /><span className="muted small">{ev.location}</span></div>
                </div>
              );
            })}
            <p><Link href="/agenda">{t('view_all')}</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
