import './globals.css';
import { getLang } from '@/lib/i18n';

export const metadata = {
  title: { default: 'Kediri Digital Heritage', template: '%s | Kediri Digital Heritage' },
  description: 'Arsip digital candi, arca, prasasti, dan sejarah Kabupaten Kediri: peta, linimasa, galeri, dan artikel.',
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#510E39' };

const THEME_SCRIPT = `try{var d=document.documentElement,th=localStorage.getItem('kdh-theme');if(th)d.dataset.theme=th;var fs=localStorage.getItem('kdh-font');if(fs)d.style.fontSize=fs+'%';}catch(e){}`;

export default async function RootLayout({ children }) {
  const lang = await getLang();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700&family=Marcellus&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
