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
      <h1>{t('auth.login.title')}</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
        <label>
          {t('auth.login.username.label')}
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          {t('auth.login.password.label')}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit">{t('auth.login.submit')}</button>
      </form>
      <p style={{ opacity: 0.7, marginTop: 12 }}>{t('auth.login.note')}</p>
    </div>
  );
}
