import { q } from '@/lib/db';
import { getT } from '@/lib/i18n';
import { dayMonth } from '@/lib/util';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('events_title') }; }

function Row({ ev, lang }) {
  const d = dayMonth(ev.event_date, lang);
  return (
    <div className="event">
      <div className="d"><b>{d.day}</b>{d.mon}</div>
      <div><h3>{ev.title}</h3><p className="muted small">{ev.location}</p><p>{ev.description}</p></div>
    </div>
  );
}

export default async function EventsPage() {
  const { lang, t } = await getT();
  const cols = `id, title, to_char(event_date, 'YYYY-MM-DD') AS event_date, location, description`;
  const up = await q(`SELECT ${cols} FROM events WHERE event_date >= CURRENT_DATE ORDER BY event_date ASC`);
  const past = await q(`SELECT ${cols} FROM events WHERE event_date < CURRENT_DATE ORDER BY event_date DESC LIMIT 10`);
  return (
    <div className="wrap" style={{ maxWidth: 820 }}>
      <div className="page-head"><h1>{t('events_title')}</h1></div>
      <h2>{t('upcoming_events')}</h2>
      {!up.length && <p className="muted">{t('no_events')}</p>}
      {up.map((ev) => <Row key={ev.id} ev={ev} lang={lang} />)}
      {past.length > 0 && <><h2 style={{ marginTop: '2.5rem' }}>{t('past_events')}</h2>{past.map((ev) => <Row key={ev.id} ev={ev} lang={lang} />)}</>}
    </div>
  );
}
