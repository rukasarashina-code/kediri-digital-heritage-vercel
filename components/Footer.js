import Link from 'next/link';
import { getT } from '@/lib/i18n';

export default async function Footer() {
  const { t } = await getT();
  return (
    <footer className="site-foot">
      <div className="wrap foot-in">
        <div>
          <p className="foot-brand">Kediri Digital Heritage</p>
          <p className="muted">{t('footer_tag')}</p>
        </div>
        <ul className="foot-links">
          <li><Link href="/situs">{t('nav_sites')}</Link></li>
          <li><Link href="/peta">{t('nav_map')}</Link></li>
          <li><Link href="/unduh">{t('download_title')}</Link></li>
          <li><Link href="/tentang">{t('nav_about')}</Link></li>
        </ul>
        <p className="muted small">© {new Date().getFullYear()} Capstone Project, UN PGRI Kediri.</p>
      </div>
    </footer>
  );
}
