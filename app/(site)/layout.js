import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FlashBanner from '@/components/FlashBanner';
import { getT, DICT, FLASH } from '@/lib/i18n';
import { getUser } from '@/lib/auth';

export default async function SiteLayout({ children }) {
  const { lang, t } = await getT();
  const user = await getUser();
  return (
    <>
      <a className="skip" href="#main">{t('skip')}</a>
      <Suspense fallback={null}>
        <Header dict={DICT[lang]} lang={lang} user={user ? { name: user.name, role: user.role } : null} />
      </Suspense>
      <Suspense fallback={null}><FlashBanner flash={FLASH[lang]} /></Suspense>
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
