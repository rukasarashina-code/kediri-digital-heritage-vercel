'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { logoutAction } from '@/lib/actions';

const NAV = [['/', 'nav_home'], ['/situs', 'nav_sites'], ['/peta', 'nav_map'], ['/timeline', 'nav_timeline'], ['/galeri', 'nav_gallery'], ['/artikel', 'nav_articles'], ['/agenda', 'nav_events'], ['/tentang', 'nav_about']];

function changeFont(d) {
  const root = document.documentElement;
  let cur = parseInt(root.style.fontSize) || 100;
  cur = Math.max(85, Math.min(130, cur + d * 10));
  root.style.fontSize = cur + '%';
  try { localStorage.setItem('kdh-font', String(cur)); } catch {}
}
function toggleTheme() {
  const root = document.documentElement;
  const cur = root.dataset.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const nx = cur === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nx;
  try { localStorage.setItem('kdh-theme', nx); } catch {}
}

export default function Header({ dict, lang, user }) {
  const path = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);
  const t = (k) => dict[k] ?? k;
  useEffect(() => { setOpen(false); }, [path]);

  const p = new URLSearchParams(sp.toString());
  p.delete('msg');
  const here = path + (p.toString() ? '?' + p.toString() : '');
  const langHref = (l) => `/api/lang?l=${l}&next=${encodeURIComponent(here)}`;
  const isActive = (href) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'));

  return (
    <>
      <div className="utility">
        <div className="wrap utility-in">
          <div className="tools">
            <button type="button" className="tool" onClick={() => changeFont(-1)} aria-label={t('font_down')}>A−</button>
            <button type="button" className="tool" onClick={() => changeFont(1)} aria-label={t('font_up')}>A+</button>
            <button type="button" className="tool" onClick={toggleTheme} aria-label={t('theme')}>◐</button>
            <span className="langsw">
              <a href={langHref('id')} aria-current={lang === 'id' ? 'true' : undefined}>ID</a>
              <a href={langHref('en')} aria-current={lang === 'en' ? 'true' : undefined}>EN</a>
            </span>
          </div>
          <div className="acct">
            {user ? (
              <>
                <span>{t('hello')}, {user.name}</span>
                {user.role === 'admin' ? <Link href="/admin">{t('dashboard')}</Link> : <Link href="/profil">{t('profile')}</Link>}
                <form action={logoutAction} style={{ display: 'inline' }}><button type="submit" className="linkbtn">{t('logout')}</button></form>
              </>
            ) : (
              <>
                <Link href="/login">{t('login')}</Link>
                <Link className="btn-mini" href="/register">{t('register')}</Link>
              </>
            )}
          </div>
        </div>
      </div>
      <header className="site-head" id="top">
        <div className="wrap head-in">
          <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true"></span><span>Kediri <b>Digital Heritage</b></span></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span></span><span></span><span></span></button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Utama">
            {NAV.map(([href, key]) => (
              <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined}>{t(key)}</Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
