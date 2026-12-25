import Link from 'next/link';
import { notFound } from 'next/navigation';
import { q, one } from '@/lib/db';
import { getT, lf } from '@/lib/i18n';
import { getUser } from '@/lib/auth';
import PhotoGrid from '@/components/PhotoGrid';
import { imgUrl, paragraphs, fmtDate } from '@/lib/util';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = await one(`SELECT title, excerpt FROM articles WHERE slug = $1 AND status = 'published'`, [slug]);
  return a ? { title: a.title, description: a.excerpt } : { title: 'Tidak ditemukan' };
}

export default async function ArticleDetail({ params }) {
  const { slug } = await params;
  const { lang, t } = await getT();
  const me = await getUser();
  const a = await one(`SELECT a.*, u.name AS author FROM articles a LEFT JOIN users u ON u.id = a.author_id WHERE a.slug = $1`, [slug]);
  if (!a || (a.status !== 'published' && me?.role !== 'admin')) notFound();
  const photos = await q('SELECT * FROM gallery WHERE article_id = $1 ORDER BY id', [a.id]);
  return (
    <div className="wrap" style={{ paddingTop: '2.5rem' }}>
      <article className="article-body">
        <p className="muted small">
          {fmtDate(a.created_at, lang)}{a.author ? ` · ${t('by')} ${a.author}` : ''}
          {a.status === 'draft' && <> · <span className="badge warn">DRAFT</span></>}
        </p>
        <h1>{lf(a, 'title', lang)}</h1>
        {a.image && <img src={imgUrl(a.image)} alt={a.alt_text || a.title} style={{ borderRadius: 12, margin: '1.2rem 0', width: '100%' }} />}
        {paragraphs(lf(a, 'body', lang)).map((p, i) => <p key={i} style={{ whiteSpace: 'pre-line' }}>{p}</p>)}
        {photos.length > 0 && <PhotoGrid variant="grid" items={photos.map((p) => ({ src: imgUrl(p.image), cap: p.title, alt: p.alt_text || p.title }))} />}
        <p><Link href="/artikel">← {t('back')}</Link></p>
      </article>
    </div>
  );
}
