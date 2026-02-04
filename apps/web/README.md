# dvrviewer Web UI (Stage 1)

此專案是 DVRViewer 的 Web UI 骨架（不含任何串流/播放實作）。

## 開發
在 repo 根目錄：

```bash
npm ci
npm run dev
```

瀏覽器開啟 Vite 顯示的網址（通常是 http://localhost:5173）。

## 頁面
- Login
- Devices（設備列表 / 新增 / 編輯 / 刪除，資料存 localStorage JSON）
- Live（Play 只 console.log，不做串流）
- Settings（空白）

## RTSP URI 組合規則（已實作）
格式：

```
rtsp://{account}:{password}@{dvr_host}:{rtsp_port}/{stream}_{channel_index}
```

- stream：main / sub（預設 sub）
- channel_index：0~15 對應 CH1~CH16（CH1=0…CH16=15）
- UI 顯示 CH1~CH16（channel_human = 1~16），內部轉換：`channel_index = channel_human - 1`

## 限制條款（重要）
- 禁止實作 RTSP 播放、WebRTC、任何串流
- Live 頁 Play 只會輸出：
  `PLAY <組合後的RTSP>`
