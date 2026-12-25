import { redirect } from 'next/navigation';
import { RegisterForm } from '@/components/AuthForms';
import { getT, DICT } from '@/lib/i18n';
import { getUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Daftar' };

export default async function RegisterPage() {
  if (await getUser()) redirect('/');
  const { lang } = await getT();
  return <div className="narrow"><RegisterForm dict={DICT[lang]} /></div>;
}
