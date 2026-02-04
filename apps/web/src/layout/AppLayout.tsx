import { Link, Outlet, useNavigate } from 'react-router-dom';
import { isAuthed, logout } from '../lib/auth';

export function AppLayout() {
  const nav = useNavigate();
  const authed = isAuthed();

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16, maxWidth: 960, margin: '0 auto' }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
        <strong>dvrviewer</strong>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/devices">Devices</Link>
          <Link to="/live">Live</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <div style={{ marginLeft: 'auto' }}>
          {authed ? (
            <button
              onClick={() => {
                logout();
                nav('/login');
              }}
            >
              Logout
            </button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </header>
      <Outlet />
    </div>
  );
}
