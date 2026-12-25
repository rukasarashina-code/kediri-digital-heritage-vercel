'use client';
import { useSearchParams } from 'next/navigation';

export default function FlashBanner({ flash }) {
  const sp = useSearchParams();
  const code = sp.get('msg');
  if (!code || !Object.prototype.hasOwnProperty.call(flash, code)) return null;
  const bad = code.endsWith('_bad') || code === 'login_needed';
  return (
    <div className="wrap"><div className={'flash ' + (bad ? 'err' : '')} role="status">{flash[code]}</div></div>
  );
}
