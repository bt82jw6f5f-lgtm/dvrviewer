import { useEffect, useMemo, useState } from 'react';
import type { Device, Stream } from '../lib/storage';
import { buildRtspUri, clampChannelHuman, defaultDevice, loadDevices, saveDevices } from '../lib/storage';
import { useT } from '../i18n/I18nProvider';

type EditorState =
  | { mode: 'none' }
  | { mode: 'new'; draft: Device }
  | { mode: 'edit'; id: string; draft: Device };

export function DevicesPage() {
  const t = useT();
  const [devices, setDevices] = useState<Device[]>(() => loadDevices());
  const [editor, setEditor] = useState<EditorState>({ mode: 'none' });

  const editing = useMemo(() => {
    if (editor.mode === 'edit') return devices.find((d) => d.id === editor.id) || null;
    return null;
  }, [devices, editor]);

  useEffect(() => {
    saveDevices(devices);
  }, [devices]);

  useEffect(() => {
    if (editor.mode === 'edit' && editing) {
      setEditor({ mode: 'edit', id: editing.id, draft: { ...editing } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing?.id]);

  function startAdd() {
    setEditor({ mode: 'new', draft: defaultDevice() });
  }

  function startEdit(id: string) {
    const d = devices.find((x) => x.id === id);
    if (!d) return;
    setEditor({ mode: 'edit', id, draft: { ...d } });
  }

  function cancel() {
    setEditor({ mode: 'none' });
  }

  function remove(id: string) {
    if (!confirm(t('pages.devices.deleteConfirm'))) return;
    setDevices((prev) => prev.filter((d) => d.id !== id));
    if (editor.mode === 'edit' && editor.id === id) cancel();
  }

  function updateDraft(patch: Partial<Device>) {
    if (editor.mode === 'none') return;
    setEditor({ ...editor, draft: { ...editor.draft, ...patch } });
  }

  function save() {
    if (editor.mode === 'none') return;

    const d = editor.draft;
    if (!d.name.trim()) return alert(t('pages.devices.validationNameRequired'));
    if (!d.dvr_host.trim()) return alert(t('pages.devices.validationHostRequired'));

    const normalized: Device = {
      ...d,
      name: d.name.trim(),
      dvr_host: d.dvr_host.trim(),
      rtsp_port: Number(d.rtsp_port || 554) || 554,
      stream: d.stream === 'main' ? 'main' : 'sub',
      channel_human: clampChannelHuman(d.channel_human),
    };

    if (editor.mode === 'new') {
      setDevices((prev) => [...prev, normalized]);
      cancel();
      return;
    }

    setDevices((prev) => prev.map((x) => (x.id === editor.id ? normalized : x)));
    cancel();
  }

  const draft = editor.mode === 'none' ? null : editor.draft;

  return (
    <div>
      <h1>{t('pages.devices.title')}</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={startAdd}>{t('common.add')}</button>
      </div>

      <ul style={{ paddingLeft: 18 }}>
        {devices.map((d) => (
          <li key={d.id} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
              <strong>{d.name}</strong>
              <span style={{ opacity: 0.7 }}>
                {d.dvr_host}:{d.rtsp_port}
              </span>
              <span style={{ opacity: 0.7 }}>stream={d.stream}</span>
              <span style={{ opacity: 0.7 }}>
                {t('pages.devices.channelHint', { human: d.channel_human, index: d.channel_human - 1 })}
              </span>
              <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <button onClick={() => startEdit(d.id)}>{t('common.edit')}</button>
                <button onClick={() => remove(d.id)}>{t('common.delete')}</button>
              </span>
            </div>
            <div style={{ opacity: 0.7, fontFamily: 'monospace', fontSize: 12, marginTop: 4 }}>
              {buildRtspUri(d)}
            </div>
          </li>
        ))}
      </ul>

      {draft && (
        <div style={{ marginTop: 16, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
          <h2 style={{ marginTop: 0 }}>
            {editor.mode === 'new' ? t('pages.devices.addTitle') : t('pages.devices.editTitle')}
          </h2>

          <div style={{ display: 'grid', gap: 10, maxWidth: 640 }}>
            <label>
              {t('pages.devices.name')}
              <input value={draft.name} onChange={(e) => updateDraft({ name: e.target.value })} />
            </label>

            <label>
              {t('pages.devices.dvrHost')}
              <input value={draft.dvr_host} onChange={(e) => updateDraft({ dvr_host: e.target.value })} />
            </label>

            <label>
              {t('pages.devices.rtspPort')}
              <input
                value={String(draft.rtsp_port)}
                onChange={(e) => updateDraft({ rtsp_port: Number(e.target.value) || 554 })}
              />
            </label>

            <label>
              {t('pages.devices.account')}
              <input value={draft.account} onChange={(e) => updateDraft({ account: e.target.value })} />
            </label>

            <label>
              {t('pages.devices.password')}
              <input
                type="password"
                value={draft.password}
                onChange={(e) => updateDraft({ password: e.target.value })}
              />
            </label>

            <label>
              {t('pages.devices.stream')}
              <select value={draft.stream} onChange={(e) => updateDraft({ stream: e.target.value as Stream })}>
                <option value="sub">sub</option>
                <option value="main">main</option>
              </select>
            </label>

            <label>
              {t('pages.devices.channel')}
              <select
                value={draft.channel_human}
                onChange={(e) => updateDraft({ channel_human: clampChannelHuman(Number(e.target.value)) })}
              >
                {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    CH{n}
                  </option>
                ))}
              </select>
            </label>

            <div style={{ opacity: 0.7, fontFamily: 'monospace', fontSize: 12 }}>
              {t('common.preview')}: {buildRtspUri(draft)}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={save}>{t('common.save')}</button>
              <button onClick={cancel}>{t('common.cancel')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
