import Link from 'next/link';
import { q } from '@/lib/db';
import { getT } from '@/lib/i18n';
import { requireUser } from '@/lib/auth';
import { updateName, changePassword } from '@/lib/actions';
import { stars } from '@/lib/util';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Profil' };

export default async function ProfilePage() {
  const { t } = await getT();
  const me = await requireUser();
  const revs = await q('SELECT r.id, r.rating, r.comment, s.name, s.slug FROM reviews r JOIN sites s ON s.id = r.site_id WHERE r.user_id = $1 ORDER BY r.id DESC', [me.id]);
  return (
    <div className="wrap two-col" style={{ paddingTop: '2rem' }}>
      <div>
        <div className="page-head"><h1>{t('profile')}</h1><p className="muted">{me.username} · {me.email}</p></div>
        <h2>{t('reviews')}</h2>
        {!revs.length && <p className="muted">{t('no_reviews')}</p>}
        {revs.map((r) => (
          <div className="review" key={r.id}><Link href={`/situs/${r.slug}`}><strong>{r.name}</strong></Link> <span className="star">{stars(r.rating)}</span><p>{r.comment}</p></div>
        ))}
      </div>
      <div style={{ paddingTop: '2rem' }}>
        <form action={updateName} className="card-form" style={{ marginBottom: '1rem' }}>
          <label htmlFor="nm">{t('name')}</label><input id="nm" name="name" type="text" defaultValue={me.name} required maxLength={100} />
          <p><button className="btn sm" type="submit">{t('save')}</button></p>
        </form>
        <form action={changePassword} className="card-form">
          <label htmlFor="o">{t('old_password')}</label><input id="o" name="old" type="password" required autoComplete="current-password" />
          <label htmlFor="nw">{t('new_password')}</label><input id="nw" name="new" type="password" minLength={6} required autoComplete="new-password" />
          <p><button className="btn sm" type="submit">{t('change_password')}</button></p>
        </form>
      </div>
    </div>
  );
}
