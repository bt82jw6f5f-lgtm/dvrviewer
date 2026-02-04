import { useMemo, useState } from 'react';
import { buildRtspUri, loadDevices } from '../lib/storage';

export function LivePage() {
  const devices = useMemo(() => loadDevices(), []);
  const [deviceId, setDeviceId] = useState<string>(devices[0]?.id ?? '');

  const selected = devices.find((d) => d.id === deviceId) ?? devices[0];
  const rtsp = selected ? buildRtspUri(selected) : '';

  return (
    <div>
      <h1>Live</h1>

      <div style={{ display: 'grid', gap: 8, maxWidth: 720 }}>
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

        <button
          onClick={() => {
            // 重要：此階段禁止實作串流，只做 log
            console.log(`PLAY ${rtsp}`);
          }}
          disabled={!selected}
        >
          Play
        </button>

        <p style={{ opacity: 0.7 }}>
          限制條款：此按鈕不會播放任何畫面，只會在 console 輸出 PLAY + RTSP URI。
        </p>
      </div>
    </div>
  );
}
