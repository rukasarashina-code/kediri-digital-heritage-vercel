'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminNav({ items }) {
  const path = usePathname();
  return items.map(([href, label]) => {
    const active = href === '/admin' ? path === '/admin' : path === href || path.startsWith(href + '/');
    return <Link key={href} className="nav" href={href} aria-current={active ? 'page' : undefined}>{label}</Link>;
  });
}
