import Link from 'next/link';
import { q, one } from '@/lib/db';

export default async function Dashboard() {
  const r = await one(`SELECT
    (SELECT COUNT(*) FROM sites)::int AS sites, (SELECT COUNT(*) FROM articles)::int AS articles, (SELECT COUNT(*) FROM gallery)::int AS photos,
    (SELECT COUNT(*) FROM timeline)::int AS tl, (SELECT COUNT(*) FROM users)::int AS users, (SELECT COUNT(*) FROM reviews)::int AS reviews,
    (SELECT COUNT(*) FROM messages WHERE is_read = FALSE)::int AS unread`);
  const k = [['Situs', r.sites], ['Artikel', r.articles], ['Foto galeri', r.photos], ['Linimasa', r.tl], ['Pengguna', r.users], ['Ulasan', r.reviews], ['Pesan baru', r.unread]];
  const top = await q('SELECT name, views FROM sites ORDER BY views DESC LIMIT 5');
  const msgs = await q('SELECT id, name, type, message FROM messages ORDER BY id DESC LIMIT 5');
  return (
    <>
      <h1>Dashboard</h1>
      <div className="kpis">{k.map(([l, v]) => <div className="kpi" key={l}><b>{v}</b>{l}</div>)}</div>
      <p>
        <Link className="btn" href="/admin/articles/new">+ Tambah artikel</Link>{' '}
        <Link className="btn ghost" href="/admin/sites/new">+ Tambah situs</Link>{' '}
        <Link className="btn ghost" href="/admin/gallery">Unggah foto</Link>
      </p>
      <div className="form-grid" style={{ marginTop: '2rem' }}>
        <div><h2>Situs paling banyak dilihat</h2><div className="tbl-wrap"><table className="tbl"><tbody>{top.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.views}×</td></tr>)}</tbody></table></div></div>
        <div><h2>Pesan terbaru</h2><div className="tbl-wrap"><table className="tbl"><tbody>
          {msgs.map((m) => <tr key={m.id}><td><span className="badge">{m.type}</span> {m.name}<br /><span className="muted small">{m.message.slice(0, 80)}</span></td></tr>)}
          {!msgs.length && <tr><td className="muted">Belum ada pesan.</td></tr>}
        </tbody></table></div></div>
      </div>
    </>
  );
}
