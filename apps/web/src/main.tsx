import React from 'react';
import ReactDOM from 'react-dom/client';
import { I18nProvider } from './i18n/I18nProvider';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import './index.css';
import { AppLayout } from './layout/AppLayout';
import { DevicesPage } from './pages/DevicesPage';
import { LivePage } from './pages/LivePage';
import { LoginPage } from './pages/LoginPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProtectedRoute } from './routes/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/devices" replace /> },
      { path: 'login', element: <LoginPage /> },
      {
        path: 'devices',
        element: (
          <ProtectedRoute>
            <DevicesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'live',
        element: (
          <ProtectedRoute>
            <LivePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'settings',
        element: (
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>
  </React.StrictMode>
);
