export type Device = {
  id: string;
  name: string;
  rtsp_uri: string;
};

const KEY = 'dvrviewer.devices';
const DEFAULT_RTSP = 'rtsp://127.0.0.1:8554/test';

export function defaultDevice(): Device {
  return {
    id: crypto.randomUUID(),
    name: 'Demo DVR',
    rtsp_uri: DEFAULT_RTSP,
  };
}

export function loadDevices(): Device[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [defaultDevice()];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [defaultDevice()];
    return parsed as Device[];
  } catch {
    return [defaultDevice()];
  }
}

export function saveDevices(devices: Device[]): void {
  localStorage.setItem(KEY, JSON.stringify(devices, null, 2));
}

// 需求：RTSP URI 先固定假資料
export const FIXED_RTSP_URI = DEFAULT_RTSP;
