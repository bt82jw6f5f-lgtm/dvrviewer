import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../lib/auth';
import { useT } from '../i18n/I18nProvider';

export function LoginPage() {
  const t = useT();
  const nav = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    login();
    console.log('LOGIN', { username });
    nav('/devices');
  }

  return (
    <div>
      <h1>{t('pages.login.title')}</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
        <label>
          {t('common.username')}
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          {t('common.password')}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit">{t('common.signIn')}</button>
      </form>
      <p style={{ opacity: 0.7, marginTop: 12 }}>{t('pages.login.note')}</p>
    </div>
  );
}
