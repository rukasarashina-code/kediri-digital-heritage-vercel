import { notFound } from 'next/navigation';
import { one } from '@/lib/db';
import { ENTITIES } from '@/lib/entities';
import { saveEntity } from '@/lib/admin-actions';
import EntityForm from '@/components/EntityForm';

export default async function EditEntity({ params }) {
  const { entity, id } = await params;
  const cfg = ENTITIES[entity];
  const nid = parseInt(id, 10);
  if (!cfg || !nid) notFound();
  const row = await one(`SELECT ${cfg.select || '*'} FROM ${cfg.table} WHERE id = $1`, [nid]);
  if (!row) notFound();
  const initial = {};
  for (const f of cfg.fields) initial[f.name] = row[f.name] ?? (f.type === 'bool' ? false : '');
  return (
    <>
      <h1>Ubah {cfg.title.toLowerCase()}</h1>
      <EntityForm fields={cfg.fields} initial={initial} action={saveEntity.bind(null, entity, nid)} cancelHref={`/admin/${entity}`} />
    </>
  );
}
