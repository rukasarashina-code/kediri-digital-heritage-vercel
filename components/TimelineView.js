'use client';
import { useEffect, useRef, useState } from 'react';

export default function TimelineView({ items, eras, allLabel }) {
  const [era, setEra] = useState('*');
  const [open, setOpen] = useState({});
  const [p, setP] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const upd = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height)) * 100);
    };
    upd();
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    return () => { window.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); };
  }, [era]);

  const shown = items.filter((i) => era === '*' || i.era === era);
  return (
    <>
      <div className="chips">
        <button className="chip" aria-pressed={era === '*'} onClick={() => setEra('*')}>{allLabel}</button>
        {eras.map((e) => <button key={e} className="chip" aria-pressed={era === e} onClick={() => setEra(e)}>{e}</button>)}
      </div>
      <div className="tl" ref={ref}>
        <div className="tl-progress" style={{ '--p': p + '%' }}></div>
        {shown.map((r, i) => (
          <div key={r.id} className={'tl-item ' + (i % 2 ? 'r' : '')}>
            <button type="button" className="tl-card" aria-expanded={!!open[r.id]} onClick={() => setOpen((o) => ({ ...o, [r.id]: !o[r.id] }))}>
              <span className="tl-year">{r.year_label}</span><br />
              <span className="tag">{r.era}</span>
              <strong style={{ display: 'block', marginTop: '.3rem' }}>{r.title}</strong>
              <span className="tl-more"><span style={{ overflow: 'hidden', display: 'block' }}>
                <span className="muted" style={{ display: 'block', marginTop: '.6rem', whiteSpace: 'pre-line' }}>{r.description}</span>
              </span></span>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
