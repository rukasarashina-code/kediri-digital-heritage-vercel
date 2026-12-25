import { q } from '@/lib/db';
import { getT } from '@/lib/i18n';
import MapView from '@/components/MapView';
import { CATS } from '@/lib/util';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('map_title') }; }

export default async function MapPage() {
  const { t } = await getT();
  const pts = (await q('SELECT name, slug, category, kecamatan, latitude, longitude FROM sites WHERE latitude IS NOT NULL AND longitude IS NOT NULL ORDER BY name'))
    .map((s) => ({ name: s.name, cat: s.category, kec: s.kecamatan, lat: s.latitude, lng: s.longitude, url: `/situs/${s.slug}` }));
  return <MapView mode="full" sites={pts} cats={CATS} allLabel={t('all')} detailLabel={t('detail')} routeLabel={t('route')} regionLabel={t('map_title')} />;
}
