# dvrviewer

DVR 遠端監看 App（專案初始化中）。

## 任務/交付流程
- 任務來源：Notion（DVR tasks）
- 交付方式：GitHub PR

## 需求（目前）
這個 repo 目前主要目標是把工程化流程（lint/typecheck/test/CI）跑通，讓後續開發 DVR 監看 App 能穩定迭代。

## 開發環境
- Node.js 22+

## 安裝

```bash
npm ci
```

## 常用指令（以 package.json 為準）
- `npm run ci` — npm run lint && npm run typecheck && npm test
- `npm run format` — prettier -w .
- `npm run hello` — node hello.mjs
- `npm run lint` — eslint .
- `npm run test` — vitest run
- `npm run typecheck` — tsc -p tsconfig.json --noEmit

### Hello World

```bash
npm run hello
```

## 專案目錄結構（目前）
```
.
├─ src/            # 程式碼
│  └─ index.ts
├─ tests/          # 測試
│  └─ hello.test.ts
├─ .github/workflows/ci.yml
├─ hello.mjs       # Hello World 範例可執行檔
├─ package.json
├─ tsconfig.json
└─ README.md
```

## CI
- PR 與 main push 會跑 GitHub Actions：lint + typecheck + test

## 備註
- 目前為 ESM（package.json: "type": "module"）


## Web UI（Stage 1 骨架）

```bash
npm ci
npm run dev
```

- 位置：`apps/web`
- 頁面：Login / Devices / Live / Settings
- 限制：不含任何串流（Play 只 console.log）


## RTSP URI 組合規則（Stage 1）

格式：

```
rtsp://{account}:{password}@{dvr_host}:{rtsp_port}/{stream}_{channel_index}
```

- stream：main/sub（預設 sub）
- UI 的 CH1~CH16（channel_human=1~16）會轉成 channel_index=CH-1（CH1=0…CH16=15）


## Web UI（Stage 2：MediaMTX iframe）

- Live 播放先用 iframe 嵌入：http://127.0.0.1:8889/cam1
- 位置：`apps/web`
- 啟動：

```bash
npm ci
npm run dev
```


## i18n (web)

- Web UI uses i18n keys (dot-separated lowercase) with default locale `en`.
- Source of truth: `apps/web/src/i18n/locales/en.json`.

## Stage 2.1（MediaMTX URL 可配置）

- env：`VITE_MEDIAMTX_BASE_URL`（預設 http://127.0.0.1:8889）
- device：`mediamtx_path`（預設 cam1；可用 cam2）
- Live embedUrl：`<baseUrl>/<path>`
