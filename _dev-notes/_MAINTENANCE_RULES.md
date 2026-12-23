# 維護規則（改任何內容前必讀）

> 章節排序另見 `_SECTION_ORDER_RULE.md`。

---

## ⚠️ 規則 1：改任何規範內容，必須更新「最後編輯日期」

日期來源：`src/utils/downloadDocs.js` 的 `guideVersion`，`src/views/Home.vue` header 與下載包共用。

```html
<span class="text-xs sm:text-sm text-gray-500">最後編輯日期：{{ guideVersion }}</span>
```

**這是全站共用欄位**，PG 靠它判斷手上的規範是不是最新版。忘記更新的後果是：規範已改但看的人以為沒變，繼續照舊做法施工。

適用範圍（三者任一有異動就要改）：

- `src/docs/*.md`
- `src/content/*.vue`
- `src/docs/assets/` 底下的範本

> 2026-08-10 曾因漏改此欄位而必須重新 commit、上板、部署一次。

---

## ⚠️ 規則 2：build 與 deploy 必須在 PowerShell 執行，不可用 Git Bash

```powershell
# ✅ PowerShell
npm run build
npm run deploy
```

```bash
# ❌ Git Bash：Segmentation fault，exit code 139
npm run build
```

**原因**：`node_modules/@rollup/` 底下同時安裝了 `rollup-win32-x64-gnu` 與 `rollup-win32-x64-msvc`。在 Git Bash（MSYS 環境）執行時 rollup 會誤判平台而載入 `gnu` 版原生套件，在 transform 完成後的產出階段崩潰。

**症狀**：`✓ 2848 modules transformed.` 之後直接 segfault，`dist/` 只有靜態檔沒有 JS bundle。與 `--minify false` 無關，兩種都會崩。

`npm run dev` 不受影響（不走 rollup 產出階段），Git Bash 可以跑。

### 附帶：`npm ci` 可能失敗

`npm ci` 會先刪除整個 `node_modules`，遇到檔案鎖定會失敗（`The operation was rejected by your operating system`）。改用 `npm install`，它不刪目錄。

---

## 規則 3：新增非 `.md` 的附件要同步加進下載包

`src/utils/downloadDocs.js` 只打包明列的檔案。新增 `src/docs/assets/` 底下的範本時，必須：

1. 以 `?raw` 匯入該檔
2. 加進 `assets` 陣列

否則畫面上寫「可下載取得」但 ZIP 裡沒有，PG 會找不到。

> 2026-08-10 曾發生 `assets/launch.json` 沒被打包，須補推一版。

---

## 規則 4：機敏值不寫進 `src/docs/`

`src/App.vue` 使用 `PasswordGate` 統一驗證站台入口，通過才掛載規範首頁與下載按鈕。驗證狀態只保留在目前頁面記憶體，重新整理需再輸入；不得從瀏覽器儲存值直接恢復驗證。

- **2026-12-17 使用者決議：取消各單元密碼提示及 `protected` 標記，不再依解鎖狀態過濾下載。** `src/utils/downloadDocs.js` 的 `docs`、`assets` 清單固定全部收錄；新增 MD 或附件時同步加入清單，不能另加章節解鎖條件。
- 「測試環境」「測試帳號」等只有網站內容、沒有對應 MD 的章節仍只在站台呈現，不因入口驗證改動而另外產出檔案。
- `src/docs/*.md` 與 `src/docs/assets/` 屬 repo 原始檔；入口驗證只控制網站畫面，並不保護公開 GitHub repo 的原始檔。機敏值不寫進 MD 或範本。
- 範本類檔案一律去識別化：實際值改成 `<...>` 佔位符，並在檔內說明「去哪裡取值」

---

## 規則 6：第 21 章只改 md，站台頁面自動跟著變

`src/content/PermissionTroubleshoot.vue` 不放內容，它用 `src/utils/renderMd.js` 把 `src/docs/21-權限問題排查.md` 轉成畫面。要改第 21 章只改那份 md。

- `renderMd.js` 只支援規範用到的寫法：標題、段落、清單（可巢狀）、表格、程式碼區塊、引言、行內 `code` 與粗體。表格的儲存格裡不能有 `|`；清單一項寫成一行。
- 每支查詢前面有一行 `<!-- Q01 -->` 這種定位標記，編號要連續。
- 改完跑檢查（PowerShell，先 `npm run build`）：

```powershell
node scripts/preview-md-page.mjs "src/docs/21-權限問題排查.md" dist/_preview.html
```

要回「檢查通過」。它比對 md 與轉出來的 HTML 的表格數、程式碼區塊數、標籤成對、查詢編號，並產一份本機預覽（在 `dist/` 底下，下次 build 會清掉）。

- 查詢有改動時，先在板橋 SIT 實際跑過再放進去。
- 之後有別章想比照（只維護 md），把該章的 vue 改成同樣寫法即可。
- 2026-12-15 第 22 章「簽章與憑證」比照辦理：只改 `src/docs/22-簽章與憑證.md`，頁面是 `src/content/SignatureCert.vue`；檢查指令把路徑換成這一份。
- 2026-12-18 第 23 章「對外連線清單」比照辦理：只改 `src/docs/23-對外連線.md`，頁面是 `src/content/ExternalConnections.vue`。這一章不寫 IP，位址是 IP 的只寫系統參數名稱（規則 4）。

---

## 規則 7：第 24 章「資服司包版紀錄」不手改資料，每次包資服司後重產

第 24 章是給 SE 看的：每次包給資服司（RDSSUAT、RDSSSIT）的 ZIP 檔名、SHA-256、前後端 commit。頁面 `src/content/MoiPackageRecords.vue` 只負責顯示，資料在 `src/data/moi-packages.json`，由腳本從 `C:\IISI\RDSS包版\資服司環境\` 掃出來。

每次包完資服司環境，同一輪做完這四步（PowerShell）：

```powershell
python -X utf8 scripts\collect-moi-packages.py
npm run build
git add src/data/moi-packages.json scripts/moi-packages-notes.json src/utils/downloadDocs.js
git commit -m "[GUIDE][Alvis][第 24 章:補 <日期> 資服司包版紀錄]"
git push origin main
npm run deploy
```

- 腳本最後一行要是 `OK <批數> 批 …`。出現 `WARN ZIP 現在的 SHA-256 與當時留的雜湊檔不同` 表示歸檔的 ZIP 被動過，先查清楚再上。
- 沒動過的 ZIP 沿用上次算好的雜湊，所以平常只會重算新的那一包，幾秒就好。
- 要加備註（例如凍版基準、這一包有什麼部署前要先做的事）寫在 `scripts/moi-packages-notes.json`，鍵是 `<種類>/<批次時間戳>`，種類：`merged`（合併包）、`uat`、`sit`、`sit-proxy-test`。不要直接改 `moi-packages.json`，重產會蓋掉。
- 早期批次標「推定」的 commit 是用本機 git 記下的「那個時間點 main 在哪」回推的；這種記錄過一陣子會被 git 清掉，所以腳本會沿用資料檔裡已推定的值。**不要刪掉 `moi-packages.json` 重產**，會推不回來。
- 資料檔不放 IP、主機路徑、帳密（規則 4）；交付說明裡的這類內容只留在 ZIP 裡，不搬上站台。
- 照規則 1 更新 `guideVersion`。

---

## 規則 5：顏色一律用色票變數，不寫死色碼（夜晚模式）

站台有白天／夜晚模式（標題列太陽／月亮鈕，`src/utils/theme.js`，html 加 `dark` class）。內容頁的顏色來自 `src/color-tokens.css` 的變數：

- 文字 `var(--c-text-<色相>-<深淺>)`、底色 `var(--c-bg-<色相>-<深淺>)`、框線 `var(--c-border-<色相>-<深淺>)`，例如 `color: var(--c-text-blue-800)`、`background: var(--c-bg-amber-100)`。
- 白天值就是 Tailwind 色票；夜晚值由腳本算出來。
- 夜晚配色（2026-12-23 使用者要求重排，原本底色偏紫、提示框整塊深褐配亮黃字）：
  - 底色用偏藍的深灰：頁底 `#0e1620`、卡片 `#17212d`、表頭 `#1e2a38`、框線 `#2b3a4c`、內文 `#dde5ee`。這幾個值在 `src/style.css` 的 `:root.dark` 與 `scripts/color-tokens.py` 的 `DARK_*` 各寫一次，要改兩邊一起改。
  - 靛紫（indigo、violet）在夜晚一律換成藍，標題、連結、按鈕才不會偏紫。白天不變。
  - 彩色提示框不用整塊深色：底色保留該色的色相，飽和度壓到 28%、亮度 15%～24%（接近卡片色）；框線降亮度；框裡的內文用偏淡的同色，只有標題、連結（色票 600）保留明顯的顏色。不要用「把顏色疊在藍底上」的算法，紅色、玫瑰色會被帶成紫色。
  - 白天當深色程式碼區塊用的底（紅 900、綠 900、橘 900，第 5、12 章的錯誤／正確範例）夜晚改成比卡片更深、只帶一點該色，不留整塊深紅深綠。
  - 改了夜晚對應後跑 `python -X utf8 scripts\check-dark-contrast.py`，要回「全部通過」（每個字色對上頁底、卡片、同色底的對比都在 4.5 以上）。

新增或修改 `src/content/*.vue` 時，**直接寫 `#1e40af` 這種色碼會在夜晚模式看不見**。寫完跑一次：

```powershell
python -X utf8 scripts\color-tokens.py
```

它會把 inline style 裡的色碼換成變數、重產 `color-tokens.css`，並列出對不到色票的色碼（要改成 Tailwind 色票內的顏色）。可以重複跑（2026-11-10 起頁面裡既有的 `var(--c-*)` 也會算進 css；之前重跑會把 css 砍到只剩當次新轉的幾個、並把 `var(--c-bg-white)` 再包一層）。跑完 `git status` 確認只動了預期的檔案。Tailwind 工具類（`bg-gray-100`、`text-slate-700`…）也由同一支腳本產生夜晚覆寫，不用另外處理。

檢查版面：`npm run build` 後 `npx vite preview --port 4173`，開 `http://localhost:4173/RdssDevelopeGuide/?theme=dark&expand=all`（`theme=light|dark` 指定模式、`expand=all` 或 `expand=section-3,section-5` 直接展開章節）。
