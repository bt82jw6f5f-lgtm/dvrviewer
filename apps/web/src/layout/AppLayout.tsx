import { Link, Outlet, useNavigate } from 'react-router-dom';
import { isAuthed, logout } from '../lib/auth';
import { useT } from '../i18n/I18nProvider';

export function AppLayout() {
  const t = useT();
  const nav = useNavigate();
  const authed = isAuthed();

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16, maxWidth: 960, margin: '0 auto' }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
        <strong>{t('app.title')}</strong>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/devices">{t('nav.devices')}</Link>
          <Link to="/live">{t('nav.live')}</Link>
          <Link to="/settings">{t('nav.settings')}</Link>
        </nav>
        <div style={{ marginLeft: 'auto' }}>
          {authed ? (
            <button
              onClick={() => {
                logout();
                nav('/login');
              }}
            >
              {t('nav.logout')}
            </button>
          ) : (
            <Link to="/login">{t('nav.login')}</Link>
          )}
        </div>
      </header>
      <Outlet />
    </div>
  );
}
