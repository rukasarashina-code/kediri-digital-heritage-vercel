import { notFound } from 'next/navigation';
import { ENTITIES } from '@/lib/entities';
import { saveEntity } from '@/lib/admin-actions';
import EntityForm from '@/components/EntityForm';

export default async function NewEntity({ params }) {
  const { entity } = await params;
  const cfg = ENTITIES[entity];
  if (!cfg) notFound();
  const today = new Date().toISOString().slice(0, 10);
  const initial = { status: 'published', sort_order: 0, event_date: today };
  return (
    <>
      <h1>Tambah {cfg.title.toLowerCase()}</h1>
      <EntityForm fields={cfg.fields} initial={initial} action={saveEntity.bind(null, entity, 0)} cancelHref={`/admin/${entity}`} />
    </>
  );
}
