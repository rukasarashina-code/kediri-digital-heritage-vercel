'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { loginAction, registerAction } from '@/lib/actions';

export function LoginForm({ dict }) {
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <form action={action} className="card-form">
      <h2>{dict.login}</h2>
      {state?.error ? <div className="flash err" role="alert">{state.error}</div> : null}
      <label htmlFor="i">Username / Email</label><input id="i" name="id" type="text" required autoFocus autoComplete="username" />
      <label htmlFor="p">{dict.password}</label><input id="p" name="password" type="password" required autoComplete="current-password" />
      <p style={{ marginTop: '1.2rem' }}><button className="btn" type="submit" disabled={pending}>{dict.login}</button></p>
      <p className="muted small">{dict.no_account} <Link href="/register">{dict.register}</Link></p>
    </form>
  );
}

export function RegisterForm({ dict }) {
  const [state, action, pending] = useActionState(registerAction, {});
  const v = state?.values || {};
  return (
    <form action={action} className="card-form" key={state?.error || 'x'}>
      <h2>{dict.register}</h2>
      {state?.error ? <div className="flash err" role="alert">{state.error}</div> : null}
      <label htmlFor="a">{dict.name}</label><input id="a" name="name" type="text" required defaultValue={v.name || ''} />
      <label htmlFor="b">Username</label><input id="b" name="username" type="text" required defaultValue={v.username || ''} autoComplete="username" />
      <label htmlFor="c">{dict.email}</label><input id="c" name="email" type="email" required defaultValue={v.email || ''} autoComplete="email" />
      <label htmlFor="d">{dict.password} (min. 6)</label><input id="d" name="password" type="password" required minLength={6} autoComplete="new-password" />
      <p style={{ marginTop: '1.2rem' }}><button className="btn" type="submit" disabled={pending}>{dict.register}</button></p>
    </form>
  );
}
