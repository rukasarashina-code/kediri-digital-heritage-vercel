import { q } from '@/lib/db';
import ConfirmButton from '@/components/ConfirmButton';
import { toggleMessage, deleteMessage } from '@/lib/admin-actions';

export const metadata = { title: 'Pesan' };

export default async function AdminMessages() {
  const rows = await q(`SELECT id, name, email, type, message, is_read, to_char(created_at AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI') AS created FROM messages ORDER BY id DESC LIMIT 200`);
  return (
    <>
      <h1>Pesan, saran, dan laporan data</h1>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Pengirim</th><th>Pesan</th><th>Tanggal</th><th></th></tr></thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id} style={{ fontWeight: m.is_read ? 400 : 700 }}>
                <td>{m.name}<br /><a className="small" href={`mailto:${m.email}`}>{m.email}</a><br /><span className="badge">{m.type}</span></td>
                <td style={{ maxWidth: 460, whiteSpace: 'pre-line' }}>{m.message}</td>
                <td className="small">{m.created}</td>
                <td>
                  <div className="row-actions">
                    <form action={toggleMessage}><input type="hidden" name="id" value={m.id} /><button className="btn sm ghost" type="submit">{m.is_read ? 'Tandai belum dibaca' : 'Tandai dibaca'}</button></form>
                    <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><ConfirmButton message="Hapus pesan ini?">Hapus</ConfirmButton></form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={4} className="muted">Belum ada pesan.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
