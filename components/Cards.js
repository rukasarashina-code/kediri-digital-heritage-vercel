import Link from 'next/link';
import { imgUrl, fmtDate } from '@/lib/util';
import { lf } from '@/lib/i18n';

export function SiteCard({ s, lang }) {
  return (
    <Link className="site-card" href={`/situs/${s.slug}`}>
      <div className="ph"><img loading="lazy" src={imgUrl(s.image, s.name)} alt={s.alt_text || s.name} /></div>
      <div className="bd">
        <span className="tag">{s.category}</span><span className="tag">{s.era}</span>
        <h3>{s.name}</h3><p className="muted small">{s.kecamatan}</p>
        <p>{lf(s, 'summary', lang)}</p>
      </div>
    </Link>
  );
}

export function ArticleCard({ a, lang }) {
  return (
    <Link className="row-card" href={`/artikel/${a.slug}`}>
      <img loading="lazy" src={imgUrl(a.image, a.title)} alt={a.alt_text || a.title} />
      <div className="bd">
        <p className="muted small">{fmtDate(a.created_at, lang)}</p>
        <h3>{lf(a, 'title', lang)}</h3>
        <p className="muted">{a.excerpt}</p>
      </div>
    </Link>
  );
}

export function Pager({ page, pages, params = {} }) {
  if (pages <= 1) return null;
  const href = (i) => '?' + new URLSearchParams({ ...params, page: String(i) }).toString();
  return (
    <nav className="pager" aria-label="Halaman">
      {Array.from({ length: pages }, (_, k) => k + 1).map((i) =>
        i === page ? <span key={i} aria-current="page">{i}</span> : <Link key={i} href={href(i)}>{i}</Link>
      )}
    </nav>
  );
}
