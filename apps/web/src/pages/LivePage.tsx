import { useMemo, useState } from 'react';
import { buildRtspUri, loadDevices } from '../lib/storage';

type PlayerStatus = 'Idle' | 'Playing';

const MEDIAMTX_CAM1_URL = 'http://127.0.0.1:8889/cam1';

export function LivePage() {
  const devices = useMemo(() => loadDevices(), []);
  const [deviceId, setDeviceId] = useState<string>(devices[0]?.id ?? '');

  const [status, setStatus] = useState<PlayerStatus>('Idle');
  const [iframeSrc, setIframeSrc] = useState<string>('');

  const selected = devices.find((d) => d.id === deviceId) ?? devices[0];
  const rtsp = selected ? buildRtspUri(selected) : '';

  function play() {
    // Stage 2：先用嵌入 MediaMTX 的播放頁達成「有畫面」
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
      <h1>Live</h1>

      <div style={{ display: 'grid', gap: 10, maxWidth: 860 }}>
        <div>
          Status: <strong>{status}</strong>
        </div>

        <label>
          Device
          <select value={deviceId} onChange={(e) => setDeviceId(e.target.value)}>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <div>
          RTSP URI（組合結果）：<span style={{ fontFamily: 'monospace' }}>{rtsp}</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={play} disabled={!selected || status === 'Playing'}>
            Play
          </button>
          <button onClick={stop} disabled={status !== 'Playing'}>
            Stop
          </button>
        </div>

        {status === 'Playing' && (
          <div>
            <h2>Player（MediaMTX iframe）</h2>
            <p style={{ opacity: 0.7, marginTop: 0 }}>
              此版本不實作原生 WebRTC，先用 iframe 嵌入 MediaMTX 播放頁。
            </p>
            <iframe
              title="MediaMTX cam1"
              src={iframeSrc}
              style={{ width: '100%', height: 520, border: '1px solid #ccc', borderRadius: 8 }}
              allow="autoplay; fullscreen; microphone; camera"
            />
          </div>
        )}

        <p style={{ opacity: 0.7 }}>
          限制條款：此版本不引入任何 WebRTC library、不做多路/回放/雲端；播放器先用 MediaMTX 的頁面。
        </p>
      </div>
    </div>
  );
}
