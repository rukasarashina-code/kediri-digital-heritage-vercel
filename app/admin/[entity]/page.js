import Link from 'next/link';
import { notFound } from 'next/navigation';
import { q } from '@/lib/db';
import { ENTITIES } from '@/lib/entities';
import { deleteEntity } from '@/lib/admin-actions';
import ConfirmButton from '@/components/ConfirmButton';
import { imgUrl } from '@/lib/util';

export async function generateMetadata({ params }) {
  const { entity } = await params;
  return { title: ENTITIES[entity]?.title || 'Admin' };
}

export default async function EntityList({ params }) {
  const { entity } = await params;
  const cfg = ENTITIES[entity];
  if (!cfg) notFound();
  const rows = await q(`SELECT ${cfg.select || '*'} FROM ${cfg.table} ORDER BY ${cfg.order} LIMIT 300`);
  const cell = (r, c) => {
    const v = r[c];
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return v === null || v === undefined ? '' : String(v).length > 70 ? String(v).slice(0, 70) + '…' : String(v);
  };
  return (
    <>
      <div className="sec-head"><h1 style={{ margin: 0 }}>{cfg.title}</h1><Link className="btn" href={`/admin/${entity}/new`}>+ Tambah</Link></div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr>{cfg.thumb && <th></th>}{Object.values(cfg.cols).map((l) => <th key={l}>{l}</th>)}<th>Aksi</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                {cfg.thumb && <td><img className="th" src={imgUrl(r[cfg.thumb], r.name || r.title || '')} alt="" /></td>}
                {Object.keys(cfg.cols).map((c) => (
                  <td key={c}>{c === 'status' ? <span className={'badge ' + (r[c] === 'draft' ? 'warn' : '')}>{r[c]}</span> : cell(r, c)}</td>
                ))}
                <td>
                  <div className="row-actions">
                    <Link className="btn sm ghost" href={`/admin/${entity}/${r.id}`}>Ubah</Link>
                    {cfg.photos && <Link className="btn sm ghost" href={`/admin/gallery?${cfg.photos}=${r.id}`}>Foto</Link>}
                    {cfg.view && <a className="btn sm ghost" target="_blank" rel="noopener" href={cfg.view + r.slug}>Lihat</a>}
                    <form action={deleteEntity.bind(null, entity)}>
                      <input type="hidden" name="id" value={r.id} />
                      <ConfirmButton message="Hapus data ini beserta fotonya?">Hapus</ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={9} className="muted">Belum ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
