'use client';
import { useEffect, useState } from 'react';

/** items: [{src, cap, alt, cat}] — variant 'masonry' (galeri) atau 'grid' (foto di halaman detail) */
export default function PhotoGrid({ items, filterable = false, allLabel = 'Semua', variant = 'masonry' }) {
  const [cat, setCat] = useState('*');
  const [idx, setIdx] = useState(-1);
  const cats = [...new Set(items.map((i) => i.cat).filter(Boolean))];
  const shown = items.filter((i) => cat === '*' || i.cat === cat);

  useEffect(() => {
    if (idx < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIdx(-1);
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % shown.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + shown.length) % shown.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [idx, shown.length]);

  const cur = idx >= 0 ? shown[idx] : null;
  return (
    <>
      {filterable && (
        <div className="chips">
          <button className="chip" aria-pressed={cat === '*'} onClick={() => setCat('*')}>{allLabel}</button>
          {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      )}
      {variant === 'masonry' ? (
        <div className="masonry">
          {shown.map((it, i) => (
            <figure key={it.src + i} onClick={() => setIdx(i)}>
              <img loading="lazy" src={it.src} alt={it.alt} /><figcaption>{it.cap}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="article-photos">
          {shown.map((it, i) => <img key={it.src + i} loading="lazy" src={it.src} alt={it.alt} onClick={() => setIdx(i)} />)}
        </div>
      )}
      <div className={'lightbox' + (cur ? ' open' : '')} role="dialog" aria-modal="true" aria-label="Foto" onClick={(e) => { if (e.target === e.currentTarget) setIdx(-1); }}>
        <button className="lb-btn lb-close" aria-label="Tutup" onClick={() => setIdx(-1)}>×</button>
        <button className="lb-btn lb-prev" aria-label="Sebelumnya" onClick={() => setIdx((i) => (i - 1 + shown.length) % shown.length)}>‹</button>
        <button className="lb-btn lb-next" aria-label="Berikutnya" onClick={() => setIdx((i) => (i + 1) % shown.length)}>›</button>
        {cur && <><img src={cur.src} alt={cur.alt} /><p>{cur.cap}</p></>}
      </div>
    </>
  );
}
