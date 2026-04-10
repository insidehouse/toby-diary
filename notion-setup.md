# Notion 設定指南

## Step 1: 建立 Notion Integration
1. 前往 https://www.notion.so/my-integrations
2. 點擊「New integration」
3. 名稱：`Toby Diary`
4. 選擇你的 workspace
5. 點擊「Submit」
6. 複製 Internal Integration Secret（以 `secret_` 開頭）

## Step 2: 建立 Database
1. 在 Notion 建一個新頁面
2. 加入一個 Database（Full page）
3. 設定以下欄位：

| 欄位名稱 | 類型 | 必要 |
|---------|------|------|
| 標題 | Title | 是 |
| 內容 | Text (Rich text) | 是 |
| 日期 | Date | 是 |
| 照片 | Files & media | 否 |
| 標籤 | Multi-select | 否 |
| 心情 | Select | 否 |
| Threads | URL | 否 |

建議的標籤選項：睡姿, 路障, 撒嬌, 探索, 日常, 搞笑

4. 點擊 Database 右上角「...」→「Connections」→ 加入「Toby Diary」integration

## Step 3: 取得 Database ID
1. 打開 Database 頁面
2. 複製 URL 中的 ID：
   `https://notion.so/xxxxx?v=yyyy`
   其中 `xxxxx` 就是 Database ID

## Step 4: 設定環境變數
在專案根目錄建 `.env`：
```
NOTION_API_KEY=secret_你的key
NOTION_DATABASE_ID=你的database_id
```

## Step 5: 測試
```bash
npm run dev
```
打開 http://localhost:4321 確認日記有出現。
