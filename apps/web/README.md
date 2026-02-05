# dvrviewer Web UI (Stage 2 - MediaMTX iframe)

此專案是 DVRViewer 的 Web UI 骨架。

- Stage 1：建立 Login / Devices / Live / Settings + RTSP URI 組合規則
- Stage 2（本次）：Live 頁用 iframe 嵌入 MediaMTX 播放頁，先達成「有畫面」

## 開發
在 repo 根目錄：

```bash
npm ci
npm run dev
```

瀏覽器開啟 Vite 顯示的網址（通常是 http://localhost:5173）。

## RTSP URI 組合規則（已實作）
格式：

```
rtsp://{account}:{password}@{dvr_host}:{rtsp_port}/{stream}_{channel_index}
```

- stream：main / sub（預設 sub）
- channel_index：0~15 對應 CH1~CH16（CH1=0…CH16=15）
- UI 顯示 CH1~CH16（channel_human = 1~16），內部轉換：`channel_index = channel_human - 1`

## Stage 2：Live 播放（最小可行）— 嵌入 MediaMTX

### 前提
- MediaMTX 已在同一台機器上跑起來
- Chrome 可直接開：
  - http://127.0.0.1:8889/cam1

### Live 頁行為
- Play：顯示 iframe，src 由 Stage 2.1 規則組合（base url + path）
- Stop：隱藏 iframe / 清空 src
- UI 顯示狀態：Idle / Playing

> 注意：此階段「不是」把 RTSP 真正播放在頁面中，而是先用 MediaMTX 的播放頁做最小可行。

## Stage 2.1：MediaMTX URL 可配置 + Device 對應播放 Path

### Environment
- `VITE_MEDIAMTX_BASE_URL`（預設 `http://127.0.0.1:8889`）

範例（在 repo 根目錄建立 `.env.local`）：

```bash
VITE_MEDIAMTX_BASE_URL=http://127.0.0.1:8889
```

### Device 欄位
- `mediamtx_path`（預設 `cam1`）
- 範例：`cam1` / `cam2`

Live 播放 embed URL 組合：

```
${VITE_MEDIAMTX_BASE_URL}/${device.mediamtx_path}
```

## MediaMTX（Docker）快速啟動範例

在 Linux 上最省事（推薦）是用 host network：

```bash
docker run --rm -it --name mediamtx --network host bluenviron/mediamtx:latest
```

若你要自行提供設定檔（含 cam1），可建立 `mediamtx.yml`：

```yml
paths:
  cam1:
    # 範例：把 cam1 對到某台 DVR 的 RTSP（請依你的帳密/主機修改）
    source: rtsp://admin:123456@192.168.3.46:554/sub_0
```

然後：

```bash
docker run --rm -it --name mediamtx --network host \
  -v "$PWD/mediamtx.yml:/mediamtx.yml" \
  bluenviron/mediamtx:latest /mediamtx.yml
```

## 下一步（不實作，只說明）
要換成「原生 WebRTC player」，方向是：
1) 移除 iframe
2) Live 頁改用 `RTCPeerConnection` 建立連線
3) 透過 MediaMTX 提供的 WebRTC/HTTP 端點交換 SDP（offer/answer）
4) 把收到的 track 掛到 `<video>` 元件

（實際端點與流程請以 MediaMTX 官方文件為準；下一階段再實作。）


## i18n

- UI text must not be hardcoded (no English/Chinese literals in components).
- Default locale: `en`
- Dictionary (source of truth): `src/i18n/locales/en.json`
- Usage: `const t = useT(); t('some.key')`
- Add a new locale: add `src/i18n/locales/<locale>.json` and wire it in `src/i18n/index.ts`.
