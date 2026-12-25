import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { q, one } from '@/lib/db';
import { getT, lf } from '@/lib/i18n';
import { getUser } from '@/lib/auth';
import { addReview } from '@/lib/actions';
import { SiteCard } from '@/components/Cards';
import MapView from '@/components/MapView';
import PhotoGrid from '@/components/PhotoGrid';
import { imgUrl, paragraphs, fmtDate, stars } from '@/lib/util';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = await one('SELECT name, summary FROM sites WHERE slug = $1', [slug]);
  return s ? { title: s.name, description: s.summary } : { title: 'Tidak ditemukan' };
}

export default async function SiteDetail({ params }) {
  const { slug } = await params;
  const { lang, t } = await getT();
  const site = await one('SELECT * FROM sites WHERE slug = $1', [slug]);
  if (!site) notFound();
  await q('UPDATE sites SET views = views + 1 WHERE id = $1', [site.id]);
  const me = await getUser();

  const photos = await q('SELECT * FROM gallery WHERE site_id = $1 ORDER BY id DESC', [site.id]);
  const reviews = await q(`SELECT r.id, r.rating, r.comment, r.created_at, u.name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.site_id = $1 AND r.is_visible = TRUE ORDER BY r.id DESC`, [site.id]);
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;
  const related = await q('SELECT * FROM sites WHERE id <> $1 AND (category = $2 OR era = $3) ORDER BY RANDOM() LIMIT 3', [site.id, site.category, site.era]);
  const hasGeo = site.latitude !== null && site.longitude !== null;
  const img = imgUrl(site.image, site.name);

  return (
    <>
      <div className="detail-hero">
        <img className="bg" src={img} alt="" aria-hidden="true" />
        <img className="main" src={img} alt={site.alt_text || site.name} />
      </div>
      <div className="wrap detail-layout">
        <article>
          <span className="tag">{site.category}</span><span className="tag">{site.era}</span>
          <h1>{site.name}</h1>
          <p className="muted">{site.kecamatan}{site.year_label ? ' · ' + site.year_label : ''} · {site.views + 1} {t('views')}</p>
          <div className="prose">{paragraphs(lf(site, 'description', lang)).map((p, i) => <p key={i} style={{ whiteSpace: 'pre-line' }}>{p}</p>)}</div>

          {photos.length > 0 && (
            <PhotoGrid variant="grid" items={photos.map((p) => ({ src: imgUrl(p.image), cap: p.title, alt: p.alt_text || p.title }))} />
          )}

          <section id="ulasan" style={{ marginTop: '2.5rem' }}>
            <h2>
              {t('reviews')}{' '}
              {reviews.length > 0 && <><span className="star" aria-label={`${avg.toFixed(1)}/5`}>{stars(avg)}</span> <small className="muted">{avg.toFixed(1)} ({reviews.length})</small></>}
            </h2>
            {!reviews.length && <p className="muted">{t('no_reviews')}</p>}
            {reviews.map((r) => (
              <div className="review" key={r.id}>
                <strong>{r.name}</strong> <span className="star">{stars(r.rating)}</span> <span className="muted small">{fmtDate(r.created_at, lang)}</span>
                <p style={{ whiteSpace: 'pre-line' }}>{r.comment}</p>
              </div>
            ))}
            {me ? (
              <form action={addReview} className="card-form" style={{ marginTop: '1.2rem' }}>
                <input type="hidden" name="site_id" value={site.id} />
                <input type="hidden" name="slug" value={site.slug} />
                <h3>{t('write_review')}</h3>
                <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                  <legend style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('rating')}</legend>
                  <div className="rate">
                    {[5, 4, 3, 2, 1].map((i) => (
                      <Fragment key={i}>
                        <input type="radio" id={'r' + i} name="rating" value={i} required />
                        <label htmlFor={'r' + i} title={String(i)}>★</label>
                      </Fragment>
                    ))}
                  </div>
                </fieldset>
                <label htmlFor="cm">{t('comment')}</label>
                <textarea id="cm" name="comment" maxLength={1000} required></textarea>
                <p><button className="btn" type="submit">{t('send')}</button></p>
              </form>
            ) : <p><Link href="/login">{t('login_to_review')}</Link></p>}
          </section>
        </article>

        <aside>
          <div className="side-box">
            <dl>
              <dt>{t('district')}</dt><dd>{site.kecamatan}</dd>
              {site.address && <><dt>{t('address')}</dt><dd>{site.address}</dd></>}
              <dt>{t('era')}</dt><dd>{site.era}</dd>
              {hasGeo && <><dt>{t('coordinates')}</dt><dd>{site.latitude}, {site.longitude}</dd></>}
            </dl>
            {hasGeo && (
              <>
                <MapView mode="detail" regionLabel={t('map_region')} routeLabel={t('route')} sites={[{ name: site.name, cat: site.category, kec: site.kecamatan, lat: site.latitude, lng: site.longitude, url: '' }]} />
                <p>
                  <a className="btn sm" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${site.latitude},${site.longitude}`}>{t('directions')}</a>{' '}
                  <a className="btn sm ghost" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${site.latitude},${site.longitude}`}>{t('open_maps')}</a>
                </p>
              </>
            )}
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="section"><div className="wrap"><h2>{t('related')}</h2><div className="grid">{related.map((s) => <SiteCard key={s.id} s={s} lang={lang} />)}</div></div></section>
      )}
    </>
  );
}
