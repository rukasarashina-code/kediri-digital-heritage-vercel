import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import ConfirmButton from '@/components/ConfirmButton';
import { toggleRole, deleteUser } from '@/lib/admin-actions';

export const metadata = { title: 'Pengguna' };

export default async function AdminUsers() {
  const me = await requireAdmin();
  const rows = await q('SELECT id, name, username, email, role FROM users ORDER BY role, id');
  return (
    <>
      <h1>Pengguna</h1>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Nama</th><th>Username</th><th>Email</th><th>Peran</th><th></th></tr></thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td><td>{u.username}</td><td>{u.email}</td><td><span className="badge">{u.role}</span></td>
                <td>
                  {u.id !== me.id ? (
                    <div className="row-actions">
                      <form action={toggleRole}><input type="hidden" name="id" value={u.id} /><ConfirmButton className="btn sm ghost" message="Ubah peran pengguna ini?">{u.role === 'admin' ? 'Jadikan user' : 'Jadikan admin'}</ConfirmButton></form>
                      <form action={deleteUser}><input type="hidden" name="id" value={u.id} /><ConfirmButton message="Hapus pengguna ini?">Hapus</ConfirmButton></form>
                    </div>
                  ) : <span className="muted small">(Anda)</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
