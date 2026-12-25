'use client';
import { useActionState } from 'react';
import ImageInput from '@/components/ImageInput';
import { uploadPhotos } from '@/lib/admin-actions';

export default function GalleryUpload({ cats, sites, articles, siteId, articleId }) {
  const [state, action, pending] = useActionState(uploadPhotos, { errors: [], ok: '', n: 0 });
  return (
    <form key={state.n} action={action} className="card-form" style={{ marginBottom: '2rem' }}>
      <h2>Unggah foto (boleh banyak sekaligus)</h2>
      {state.ok ? <div className="flash" role="status">{state.ok}</div> : null}
      {(state.errors || []).map((e, i) => <div className="flash err" key={i}>{e}</div>)}
      <div className="form-grid">
        <div className="full"><label htmlFor="ph">Foto</label><ImageInput id="ph" name="photos" multiple required /></div>
        <div><label htmlFor="ti">Judul (kosongkan untuk memakai nama file)</label><input id="ti" type="text" name="title" /></div>
        <div><label htmlFor="ca">Kategori</label><select id="ca" name="category">{cats.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label htmlFor="si">Kaitkan dengan situs (opsional)</label>
          <select id="si" name="site_id" defaultValue={siteId || ''}><option value="">- tidak ada -</option>{sites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div><label htmlFor="ar">Kaitkan dengan artikel (opsional)</label>
          <select id="ar" name="article_id" defaultValue={articleId || ''}><option value="">- tidak ada -</option>{articles.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}</select></div>
        <div className="full"><label htmlFor="al">Teks alternatif (deskripsi foto untuk pembaca layar)</label><input id="al" type="text" name="alt_text" /></div>
      </div>
      <p style={{ marginTop: '1.2rem' }}><button className="btn" type="submit" disabled={pending}>{pending ? 'Mengunggah…' : 'Unggah'}</button></p>
    </form>
  );
}
