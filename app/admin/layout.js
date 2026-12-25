import Link from 'next/link';
import { Suspense } from 'react';
import AdminNav from '@/components/AdminNav';
import FlashBanner from '@/components/FlashBanner';
import { requireAdmin } from '@/lib/auth';
import { logoutAction } from '@/lib/actions';
import { one } from '@/lib/db';
import { FLASH } from '@/lib/i18n';

export const dynamic = 'force-dynamic';
export const metadata = { title: { default: 'Admin', template: '%s | Admin Kediri Digital Heritage' }, robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const me = await requireAdmin();
  const { n } = await one('SELECT COUNT(*)::int AS n FROM messages WHERE is_read = FALSE');
  const items = [
    ['/admin', 'Dashboard'], ['/admin/sites', 'Situs cagar budaya'], ['/admin/articles', 'Artikel'], ['/admin/timeline', 'Linimasa'],
    ['/admin/events', 'Agenda'], ['/admin/faq', 'FAQ'], ['/admin/gallery', 'Galeri foto'], ['/admin/messages', 'Pesan' + (n ? ` (${n})` : '')],
    ['/admin/reviews', 'Ulasan'], ['/admin/users', 'Pengguna'],
  ];
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link className="brand" href="/admin"><span className="brand-mark" aria-hidden="true"></span><span>Admin</span></Link>
        <AdminNav items={items} />
        <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,.15)', margin: '.8rem 0' }} />
        <Link className="nav" href="/profil">Ganti password</Link>
        <a className="nav" href="/" target="_blank" rel="noopener">Lihat website ↗</a>
        <form action={logoutAction}><button type="submit" className="linkbtn">Keluar ({me.username})</button></form>
      </aside>
      <main className="admin-main">
        <Suspense fallback={null}><FlashBanner flash={FLASH.id} /></Suspense>
        {children}
      </main>
    </div>
  );
}
