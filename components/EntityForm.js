'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import ImageInput from '@/components/ImageInput';
import { imgUrl } from '@/lib/util';

export default function EntityForm({ fields, initial, action, cancelHref }) {
  const [state, formAction, pending] = useActionState(action, { errors: [], values: null, n: 0 });
  const v = state.values ?? initial ?? {};
  return (
    <>
      {(state.errors || []).map((e, i) => <div className="flash err" key={i}>{e}</div>)}
      <form key={state.n} action={formAction} className="card-form">
        <div className="form-grid">
          {fields.map((f) => {
            const id = 'f_' + f.name;
            const val = v[f.name] ?? '';
            const lab = f.label + (f.required ? ' *' : '');
            if (f.type === 'textarea')
              return (
                <div className="full" key={f.name}>
                  <label htmlFor={id}>{lab}</label>
                  <textarea id={id} name={f.name} required={!!f.required} maxLength={f.max || undefined} defaultValue={val} style={{ minHeight: f.tall ? 240 : 90 }} />
                </div>
              );
            if (f.type === 'select')
              return (
                <div key={f.name}>
                  <label htmlFor={id}>{lab}</label>
                  <select id={id} name={f.name} defaultValue={val || f.options[0]}>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              );
            if (f.type === 'bool')
              return (
                <div className="check full" key={f.name}>
                  <input type="checkbox" id={id} name={f.name} defaultChecked={!!v[f.name]} />
                  <label htmlFor={id}>{f.label}</label>
                </div>
              );
            if (f.type === 'image')
              return (
                <div className="full" key={f.name}>
                  <label htmlFor={id}>{f.label} (JPG/PNG/WEBP; otomatis dikecilkan)</label>
                  <ImageInput id={id} name={f.name} />
                  {val ? (
                    <>
                      <img className="preview" src={imgUrl(val)} alt="" />
                      <div className="check"><input type="checkbox" id={'rm_' + f.name} name={'remove_' + f.name} value="1" /><label htmlFor={'rm_' + f.name}>Hapus foto ini</label></div>
                    </>
                  ) : null}
                </div>
              );
            const type = f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text';
            return (
              <div key={f.name}>
                <label htmlFor={id}>{lab}</label>
                <input id={id} name={f.name} type={type} inputMode={f.type === 'decimal' ? 'decimal' : undefined} required={!!f.required} defaultValue={val} />
              </div>
            );
          })}
        </div>
        <p style={{ marginTop: '1.4rem' }}>
          <button className="btn" type="submit" disabled={pending}>{pending ? 'Menyimpan…' : 'Simpan'}</button>{' '}
          <Link className="btn ghost" href={cancelHref}>Batal</Link>
        </p>
      </form>
    </>
  );
}
