# Ragic Snippet Helper

> A browser extension for Ragic workflow developers — instantly search and copy API snippets without leaving the editor.
>
> 專為 Ragic workflow 開發者設計的瀏覽器擴充套件，快速查詢並複製 API 程式碼片段，不需離開編輯器。

---

## Screenshot / 截圖

<!-- Add a screenshot of the extension panel here -->
<!-- 請在此放入 Extension 面板截圖 -->

---

## Why / 為什麼做這個

Writing Ragic server-side JavaScript means constantly referencing the API docs or digging through a notepad for common patterns. This extension puts everything one click away — right in your browser while you code.

在 Ragic 的 Nashorn workflow 編輯器裡寫程式碼，常常需要翻文件或從記事本找常用的 API 寫法。這個套件把所有官方 API 整理成可搜尋的片段庫，點一下複製，不用離開瀏覽器。

---

## Features / 功能

- 🔍 **Instant search** — type a few letters to filter by name, keyword, or tag
- 📋 **One-click copy** — click Copy and paste directly into the Ragic editor
- 📂 **Organized by category** — `db`, `query`, `entry`, `subtable`, `param`, `response`, `mailer`, `util`, `log`, `user`, `approval`, `account`, and common **Patterns**
- ✏️ **Custom snippets** — add your own frequently-used functions
- 💾 **Export / Import** — back up your custom snippets as JSON
- 🔒 **100% local** — no data sent anywhere, works offline

---

- 🔍 **即時搜尋** — 輸入幾個字母，依名稱、關鍵字或 tag 過濾
- 📋 **一鍵複製** — 點複製後直接貼入 Ragic 編輯器
- 📂 **分類瀏覽** — `db`、`query`、`entry`、`subtable`、`param`、`response`、`mailer`、`util`、`log`、`user`、`approval`、`account` 及常見 **Patterns**
- ✏️ **自訂片段** — 新增自己常用的 function
- 💾 **匯出 / 匯入** — 自訂片段可備份為 JSON
- 🔒 **完全本地** — 不傳送任何資料，離線可用

---

## Installation / 安裝

This extension is not on the Chrome Web Store. Install it manually in developer mode — no account or payment required.

此套件未上架 Chrome 線上應用程式商店，使用開發者模式手動安裝，不需帳號或付費。

### Steps / 步驟

**1. Download / 下載**

Click **Code → Download ZIP** on this page, or clone the repo:

點擊本頁右上角 **Code → Download ZIP**，或 clone：

```bash
git clone https://github.com/YOUR_USERNAME/ragic-snippet-helper.git
```

**2. Open extensions page / 開啟擴充套件頁面**

- **Chrome:** `chrome://extensions/`
- **Brave:** `brave://extensions/`
- **Edge:** `edge://extensions/`

**3. Enable Developer Mode / 開啟開發人員模式**

Toggle **Developer mode** in the top-right corner.

開啟右上角的「**開發人員模式**」。

**4. Load the extension / 載入套件**

Click **Load unpacked** and select the `ragic-snippets` folder.

點「**載入未封裝項目**」，選擇 `ragic-snippets` 資料夾。

**5. Done / 完成**

The Ragic Snippet Helper icon appears in your toolbar. Click it to open the panel.

工具列出現 Ragic Snippet Helper 圖示，點擊即可開啟面板。

---

## Usage / 使用方式

1. Open the Ragic workflow editor in your browser
2. Click the extension icon to open the snippet panel
3. Search or browse by category
4. Click a snippet title to preview the code
5. Click **Copy** — then paste (`Ctrl+V`) into the editor

---

1. 在瀏覽器開啟 Ragic workflow 編輯器
2. 點擊工具列的套件圖示開啟面板
3. 搜尋或依分類瀏覽
4. 點擊片段標題展開預覽程式碼
5. 點「**複製**」後貼入（`Ctrl+V`）編輯器

---

## Adding Custom Snippets / 新增自訂片段

Click **自訂片段 →** at the bottom of the panel, then click **＋ 新增片段**. Fill in the title, category, and code. Your snippets are stored locally in Chrome storage and persist across sessions.

點面板底部「**自訂片段 →**」，再點「**＋ 新增片段**」，填入名稱、分類和程式碼即可。自訂片段儲存在本機 Chrome storage，重開瀏覽器不會消失。

To back up your custom snippets, click **匯出 JSON**. To restore them on another machine, click **匯入 JSON**.

備份請點「**匯出 JSON**」，換電腦時點「**匯入 JSON**」還原。

---

## Built-in Snippet Coverage / 內建片段涵蓋範圍

| Category | Examples |
|---|---|
| `db` | `getAPIQuery`, `recalculateAll`, `loadLinkAndLoadAll`, `deleteOldRecords` |
| `query` | `getAPIResult`, `getAPIResultsFull`, `addFilter`, `insertAPIEntry`, `setOrder` |
| `entry` | `getFieldValue`, `setFieldValue`, `save`, `recalculateAllFormulas`, `lock/unlock` |
| `subtable` | loop, add row, delete row, `getSubtableFieldValue` |
| `param` | `getNewValue`, `getOldValue`, `getUpdatedEntry`, `isCreateNew` |
| `response` | `setStatus`, `setMessage`, `setOpenURL` |
| `mailer` | `compose`, `sendMail`, `sendAppNotification`, quota check |
| `util` | `getURL`, `postURL`, `setHeader`, `downloadFile` |
| `log` | `info`, `warn`, `error`, `setToConsole` |
| `user` | `getEmail`, `isInGroup`, `getGroups` |
| `approval` | `create`, `cancel`, special signers (`$DS`, `$SS`) |
| `account` | `getApname`, `getUserName`, `getSheetPathByName` |
| `patterns` | CRUD, validation, email notify, external API, daily reminder, pagination, inventory |

80+ snippets total / 共 80+ 個片段

---

## Compatibility / 相容性

- Chromium-based browsers: Chrome, Brave, Edge
- Ragic server-side JavaScript (Nashorn / ECMAScript 5.1)
- Manifest V3

---

## Contributing / 貢獻

Found a missing API or want to add a snippet? PRs are welcome.

發現缺少的 API 或想新增片段？歡迎送 PR。

1. Fork this repo
2. Edit `snippets.json` to add or update snippets
3. Submit a Pull Request

---

## License / 授權

MIT
