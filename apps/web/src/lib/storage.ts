export type Stream = 'main' | 'sub';

export type Device = {
  id: string;
  name: string;
  dvr_host: string; // IP or DDNS
  rtsp_port: number; // default 554
  account: string;
  password: string;
  stream: Stream; // main/sub
  channel_human: number; // 1~16
  mediamtx_path: string; // e.g. cam1
};

const KEY = 'dvrviewer.devices';

export function clampChannelHuman(v: number): number {
  if (!Number.isFinite(v)) return 1;
  return Math.min(16, Math.max(1, Math.floor(v)));
}

export function channelIndexFromHuman(channel_human: number): number {
  return clampChannelHuman(channel_human) - 1;
}

export function buildRtspUri(device: Pick<
  Device,
  'account' | 'password' | 'dvr_host' | 'rtsp_port' | 'stream' | 'channel_human'
>): string {
  const account = device.account ?? '';
  const password = device.password ?? '';
  const host = device.dvr_host ?? '';
  const port = device.rtsp_port || 554;
  const stream: Stream = device.stream === 'main' ? 'main' : 'sub';
  const channel_index = channelIndexFromHuman(device.channel_human);

  return `rtsp://${account}:${password}@${host}:${port}/${stream}_${channel_index}`;
}

export function defaultDevice(): Device {
  return {
    id: crypto.randomUUID(),
    name: 'Demo DVR',
    dvr_host: '127.0.0.1',
    rtsp_port: 554,
    account: 'admin',
    password: '123456',
    stream: 'sub',
    channel_human: 1,
    mediamtx_path: 'cam1',
  };
}

function isDeviceLike(x: any): x is Device {
  return (
    x &&
    typeof x === 'object' &&
    typeof x.id === 'string' &&
    typeof x.name === 'string' &&
    typeof x.dvr_host === 'string'
  );
}

export function loadDevices(): Device[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [defaultDevice()];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [defaultDevice()];

    const mapped: Device[] = parsed
      .filter(isDeviceLike)
      .map((d: any) => ({
        id: String(d.id),
        name: String(d.name ?? ''),
        dvr_host: String(d.dvr_host ?? ''),
        rtsp_port: Number(d.rtsp_port ?? 554) || 554,
        account: String(d.account ?? ''),
        password: String(d.password ?? ''),
        stream: d.stream === 'main' ? 'main' : 'sub',
        channel_human: clampChannelHuman(Number(d.channel_human ?? 1)),
        mediamtx_path: String(d.mediamtx_path ?? 'cam1'),
      }));

    return mapped.length ? mapped : [defaultDevice()];
  } catch {
    return [defaultDevice()];
  }
}

export function saveDevices(devices: Device[]): void {
  localStorage.setItem(KEY, JSON.stringify(devices, null, 2));
}
