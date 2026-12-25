'use client';
import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';

const COLORS = { Candi: '#E54835', Arca: '#7D4896', Prasasti: '#D99A00', Situs: '#510E39', 'Bangunan kolonial': '#B3392F', Tradisi: '#C2410C' };

/** mode: 'mini' (beranda) | 'detail' (satu situs) | 'full' (halaman peta dengan filter & daftar) */
export default function MapView({ sites, mode = 'mini', cats = [], allLabel = 'Semua', detailLabel = 'Detail', routeLabel = 'Rute', regionLabel = 'Peta' }) {
  const el = useRef(null);
  const st = useRef(null);
  const [ready, setReady] = useState(false);
  const [cat, setCat] = useState('*');

  useEffect(() => {
    let map = null, cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: mode === 'full' }).setView([-7.78, 112.15], 11);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
      const markers = sites.map((s) => {
        const icon = L.divIcon({ className: '', html: `<div class="pin" style="background:${COLORS[s.cat] || '#7D4896'}"></div>`, iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -24] });
        const m = L.marker([s.lat, s.lng], { icon, title: s.name }).addTo(map);
        const pop = document.createElement('div');
        const h = document.createElement('strong'); h.textContent = s.name; pop.appendChild(h);
        pop.appendChild(document.createElement('br'));
        const sp = document.createElement('span'); sp.textContent = `${s.cat} · ${s.kec}`; pop.appendChild(sp);
        pop.appendChild(document.createElement('br'));
        if (s.url) { const a = document.createElement('a'); a.href = s.url; a.textContent = detailLabel; pop.appendChild(a); pop.appendChild(document.createTextNode(' | ')); }
        const g = document.createElement('a');
        g.href = `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`; g.target = '_blank'; g.rel = 'noopener'; g.textContent = routeLabel;
        pop.appendChild(g);
        m.bindPopup(pop);
        return m;
      });
      if (mode === 'detail' && sites[0]) map.setView([sites[0].lat, sites[0].lng], 15);
      else if (sites.length) map.fitBounds(sites.map((s) => [s.lat, s.lng]), { padding: [40, 40], maxZoom: 13 });
      st.current = { map, markers };
      setReady(true);
    })();
    return () => { cancelled = true; if (map) map.remove(); st.current = null; setReady(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready || !st.current) return;
    const { map, markers } = st.current;
    markers.forEach((m, i) => {
      const on = cat === '*' || sites[i].cat === cat;
      if (on) m.addTo(map); else map.removeLayer(m);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, ready]);

  if (mode !== 'full') return <div ref={el} className={mode === 'detail' ? 'mini-map' : 'map-teaser'} role="region" aria-label={regionLabel}></div>;

  const visible = sites.map((s, i) => ({ s, i })).filter(({ s }) => cat === '*' || s.cat === cat);
  const focus = (i) => {
    if (!st.current) return;
    const { map, markers } = st.current;
    map.flyTo(markers[i].getLatLng(), 15);
    markers[i].openPopup();
  };
  return (
    <>
      <div className="wrap" style={{ paddingTop: '1rem' }}>
        <div className="chips">
          <button className="chip" aria-pressed={cat === '*'} onClick={() => setCat('*')}>{allLabel}</button>
          {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </div>
      <div className="map-layout">
        <div className="map-side">
          {visible.map(({ s, i }) => (
            <button key={i} type="button" className="map-item" onClick={() => focus(i)}>
              <strong>{s.name}</strong><br /><small className="muted">{s.cat} · {s.kec}</small>
            </button>
          ))}
        </div>
        <div id="bigmap" ref={el} role="region" aria-label={regionLabel}></div>
      </div>
    </>
  );
}
