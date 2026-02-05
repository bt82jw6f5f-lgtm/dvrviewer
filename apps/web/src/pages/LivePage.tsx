import { useMemo, useState } from 'react';
import { buildRtspUri, loadDevices } from '../lib/storage';
import { useT } from '../i18n/I18nProvider';

type PlayerStatus = 'Idle' | 'Playing';

function normalizeBaseUrl(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return 'http://127.0.0.1:8889';
  return s.replace(/\/+$/, '');
}

function normalizePath(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return 'cam1';
  return s.replace(/^\/+/, '');
}

export function LivePage() {
  const t = useT();
  const devices = useMemo(() => loadDevices(), []);
  const [deviceId, setDeviceId] = useState<string>(devices[0]?.id ?? '');

  const [status, setStatus] = useState<PlayerStatus>('Idle');
  const [iframeSrc, setIframeSrc] = useState<string>('');

  const selected = devices.find((d) => d.id === deviceId) ?? devices[0];
  const rtsp = selected ? buildRtspUri(selected) : '';

  const baseUrl = normalizeBaseUrl(import.meta.env.VITE_MEDIAMTX_BASE_URL);
  const path = normalizePath(selected?.mediamtx_path);
  const embedUrl = `${baseUrl}/${path}`;

  function play() {
    setIframeSrc(embedUrl);
    setStatus('Playing');
    console.log(`PLAY ${rtsp}`);
  }

  function stop() {
    setIframeSrc('');
    setStatus('Idle');
    console.log('STOP');
  }

  return (
    <div>
      <h1>{t('live.title')}</h1>

      <div style={{ display: 'grid', gap: 10, maxWidth: 860 }}>
        <div>
          {t('live.status.label')}: <strong>{status === 'Idle' ? t('live.status.idle') : t('live.status.playing')}</strong>
        </div>

        <label>
          {t('live.select.device.label')}
          <select value={deviceId} onChange={(e) => setDeviceId(e.target.value)}>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <div>
          {t('live.rtsp.uri.label')}: <span style={{ fontFamily: 'monospace' }}>{rtsp}</span>
        </div>

        <div>
          {t('live.embed.url.label')}: <span style={{ fontFamily: 'monospace' }}>{embedUrl}</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={play} disabled={!selected || status === 'Playing'}>
            {t('live.action.play')}
          </button>
          <button onClick={stop} disabled={status !== 'Playing'}>
            {t('live.action.stop')}
          </button>
        </div>

        {status === 'Playing' && (
          <div>
            <h2>{t('live.player.title')}</h2>
            <p style={{ opacity: 0.7, marginTop: 0 }}>{t('live.note.embed')}</p>
            <iframe
              title="MediaMTX"
              src={iframeSrc}
              style={{ width: '100%', height: 520, border: '1px solid #ccc', borderRadius: 8 }}
              allow="autoplay; fullscreen; microphone; camera"
            />
          </div>
        )}

        <p style={{ opacity: 0.7 }}>{t('live.note.constraints')}</p>
      </div>
    </div>
  );
}
