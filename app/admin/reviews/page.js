import { q } from '@/lib/db';
import ConfirmButton from '@/components/ConfirmButton';
import { toggleReview, deleteReview } from '@/lib/admin-actions';
import { stars } from '@/lib/util';

export const metadata = { title: 'Ulasan' };

export default async function AdminReviews() {
  const rows = await q(`SELECT r.id, r.rating, r.comment, r.is_visible, u.name AS uname, s.name AS sname FROM reviews r
    JOIN users u ON u.id = r.user_id JOIN sites s ON s.id = r.site_id ORDER BY r.id DESC LIMIT 200`);
  return (
    <>
      <h1>Moderasi ulasan</h1>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Situs</th><th>Pengguna</th><th>Ulasan</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.sname}</td><td>{r.uname}</td>
                <td style={{ maxWidth: 420, whiteSpace: 'pre-line' }}><span className="star">{stars(r.rating)}</span><br />{r.comment}</td>
                <td><span className={'badge ' + (r.is_visible ? '' : 'warn')}>{r.is_visible ? 'tampil' : 'disembunyikan'}</span></td>
                <td>
                  <div className="row-actions">
                    <form action={toggleReview}><input type="hidden" name="id" value={r.id} /><button className="btn sm ghost" type="submit">{r.is_visible ? 'Sembunyikan' : 'Tampilkan'}</button></form>
                    <form action={deleteReview}><input type="hidden" name="id" value={r.id} /><ConfirmButton message="Hapus ulasan ini?">Hapus</ConfirmButton></form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="muted">Belum ada ulasan.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
