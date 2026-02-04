import { useEffect, useMemo, useState } from 'react';
import type { Device } from '../lib/storage';
import { FIXED_RTSP_URI, loadDevices, saveDevices } from '../lib/storage';

export function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>(() => loadDevices());
  const [editingId, setEditingId] = useState<string | null>(null);
  const editing = useMemo(() => devices.find((d) => d.id === editingId) || null, [devices, editingId]);

  const [name, setName] = useState('');

  useEffect(() => {
    saveDevices(devices);
  }, [devices]);

  useEffect(() => {
    if (!editing) {
      setName('');
      return;
    }
    setName(editing.name);
  }, [editing]);

  function startAdd() {
    setEditingId('NEW');
    setName('');
  }

  function startEdit(id: string) {
    setEditingId(id);
  }

  function cancel() {
    setEditingId(null);
  }

  function remove(id: string) {
    if (!confirm('Delete this device?')) return;
    setDevices((prev) => prev.filter((d) => d.id !== id));
  }

  function save() {
    if (!name.trim()) {
      alert('name is required');
      return;
    }

    if (editingId === 'NEW') {
      const d: Device = {
        id: crypto.randomUUID(),
        name: name.trim(),
        rtsp_uri: FIXED_RTSP_URI,
      };
      setDevices((prev) => [...prev, d]);
      setEditingId(null);
      return;
    }

    if (!editingId) return;
    setDevices((prev) => prev.map((d) => (d.id === editingId ? { ...d, name: name.trim() } : d)));
    setEditingId(null);
  }

  return (
    <div>
      <h1>Devices</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={startAdd}>Add</button>
      </div>

      <ul style={{ paddingLeft: 18 }}>
        {devices.map((d) => (
          <li key={d.id} style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <strong>{d.name}</strong>
              <span style={{ opacity: 0.7, fontFamily: 'monospace' }}>{d.rtsp_uri}</span>
              <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <button onClick={() => startEdit(d.id)}>Edit</button>
                <button onClick={() => remove(d.id)}>Delete</button>
              </span>
            </div>
          </li>
        ))}
      </ul>

      {editingId && (
        <div style={{ marginTop: 16, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
          <h2 style={{ marginTop: 0 }}>{editingId === 'NEW' ? 'Add device' : 'Edit device'}</h2>
          <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
            <label>
              name
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              rtsp_uri（固定假資料）
              <input value={FIXED_RTSP_URI} disabled />
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={save}>Save</button>
              <button onClick={cancel}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
