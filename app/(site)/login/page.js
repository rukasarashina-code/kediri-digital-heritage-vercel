import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/AuthForms';
import { getT, DICT } from '@/lib/i18n';
import { getUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Masuk' };

export default async function LoginPage() {
  const user = await getUser();
  if (user) redirect(user.role === 'admin' ? '/admin' : '/');
  const { lang } = await getT();
  return <div className="narrow"><LoginForm dict={DICT[lang]} /></div>;
}
