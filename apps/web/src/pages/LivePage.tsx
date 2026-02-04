import { useMemo, useState } from 'react';
import { buildRtspUri, loadDevices } from '../lib/storage';
import { useT } from '../i18n/I18nProvider';

type PlayerStatus = 'Idle' | 'Playing';

const MEDIAMTX_CAM1_URL = 'http://127.0.0.1:8889/cam1';

export function LivePage() {
  const t = useT();
  const devices = useMemo(() => loadDevices(), []);
  const [deviceId, setDeviceId] = useState<string>(devices[0]?.id ?? '');

  const [status, setStatus] = useState<PlayerStatus>('Idle');
  const [iframeSrc, setIframeSrc] = useState<string>('');

  const selected = devices.find((d) => d.id === deviceId) ?? devices[0];
  const rtsp = selected ? buildRtspUri(selected) : '';

  function play() {
    setIframeSrc(MEDIAMTX_CAM1_URL);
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
      <h1>{t('pages.live.title')}</h1>

      <div style={{ display: 'grid', gap: 10, maxWidth: 860 }}>
        <div>
          {t('common.status')}: <strong>{status === 'Idle' ? t('common.idle') : t('common.playing')}</strong>
        </div>

        <label>
          {t('common.device')}
          <select value={deviceId} onChange={(e) => setDeviceId(e.target.value)}>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <div>
          {t('pages.live.rtspUri')}: <span style={{ fontFamily: 'monospace' }}>{rtsp}</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={play} disabled={!selected || status === 'Playing'}>
            {t('common.play')}
          </button>
          <button onClick={stop} disabled={status !== 'Playing'}>
            {t('common.stop')}
          </button>
        </div>

        {status === 'Playing' && (
          <div>
            <h2>{t('pages.live.playerTitle')}</h2>
            <p style={{ opacity: 0.7, marginTop: 0 }}>{t('pages.live.playerNote')}</p>
            <iframe
              title="MediaMTX cam1"
              src={iframeSrc}
              style={{ width: '100%', height: 520, border: '1px solid #ccc', borderRadius: 8 }}
              allow="autoplay; fullscreen; microphone; camera"
            />
          </div>
        )}

        <p style={{ opacity: 0.7 }}>{t('pages.live.constraintsNote')}</p>
      </div>
    </div>
  );
}
