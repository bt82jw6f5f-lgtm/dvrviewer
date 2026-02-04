import { useT } from '../i18n/I18nProvider';

export function SettingsPage() {
  const t = useT();
  return (
    <div>
      <h1>{t('settings.title')}</h1>
      <p style={{ opacity: 0.7 }}>{t('settings.empty')}</p>
    </div>
  );
}
