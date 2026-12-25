import { q } from '@/lib/db';
import GalleryUpload from '@/components/GalleryUpload';
import ConfirmButton from '@/components/ConfirmButton';
import { deletePhoto } from '@/lib/admin-actions';
import { GALLERY_CATS, imgUrl, first } from '@/lib/util';

export const metadata = { title: 'Galeri foto' };

export default async function AdminGallery({ searchParams }) {
  const sp = await searchParams;
  const siteId = parseInt(first(sp.site_id), 10) || 0;
  const articleId = parseInt(first(sp.article_id), 10) || 0;
  let where = 'TRUE', params = [];
  if (siteId) { where = 'g.site_id = $1'; params = [siteId]; }
  else if (articleId) { where = 'g.article_id = $1'; params = [articleId]; }
  const rows = await q(`SELECT g.id, g.title, g.category, g.image, s.name AS sname, a.title AS atitle FROM gallery g
    LEFT JOIN sites s ON s.id = g.site_id LEFT JOIN articles a ON a.id = g.article_id WHERE ${where} ORDER BY g.id DESC LIMIT 200`, params);
  const sites = await q('SELECT id, name FROM sites ORDER BY name');
  const arts = await q('SELECT id, title FROM articles ORDER BY id DESC');
  const back = '/admin/gallery' + (siteId ? `?site_id=${siteId}` : articleId ? `?article_id=${articleId}` : '');
  return (
    <>
      <h1>Galeri foto</h1>
      <GalleryUpload cats={GALLERY_CATS} sites={sites} articles={arts} siteId={siteId} articleId={articleId} />
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th></th><th>Judul</th><th>Kategori</th><th>Terkait</th><th></th></tr></thead>
          <tbody>
            {rows.map((g) => (
              <tr key={g.id}>
                <td><img className="th" src={imgUrl(g.image)} alt="" /></td><td>{g.title}</td><td>{g.category}</td><td>{g.sname || g.atitle || '-'}</td>
                <td>
                  <form action={deletePhoto}>
                    <input type="hidden" name="id" value={g.id} /><input type="hidden" name="back" value={back} />
                    <ConfirmButton message="Hapus foto ini?">Hapus</ConfirmButton>
                  </form>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="muted">Belum ada foto.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
