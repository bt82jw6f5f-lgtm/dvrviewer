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
- Devices（設備列表 / 新增 / 編輯）
- Live（Play 只 console.log，不做串流）
- Settings（空白）

## 限制條款（重要）
- 禁止實作 RTSP 播放、WebRTC、任何串流
- Live 頁 Play 只會輸出：
  `PLAY rtsp://127.0.0.1:8554/test`
