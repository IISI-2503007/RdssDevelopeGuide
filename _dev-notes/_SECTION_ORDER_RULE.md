# 章節排序規則

> 本文件記錄 `src/views/Home.vue` 中 `sections` 陣列的排序慣例，
> 所有維護者在新增或調整章節時，**必須遵守此規則**。

---

## ⚠️ 核心規則

**「測試環境」與「測試帳號」兩個章節永遠排在 sections 陣列的最後兩項。**

```
...所有規範章節...
  ↓
倒數第二：測試環境（TestEnvironment.vue）
最後一項：測試帳號（TestAccounts.vue）
```

---

## 目前章節順序（2026-12-23）

| 順序 | id | 標題 | 元件 |
| --- | --- | --- | --- |
| 1 | `section-1` | API 協作規則 | ApiFormat.vue |
| 2 | `section-2` | 參數一致性 | ResponseStructure.vue |
| 3 | `section-3` | 日期與時間格式 | DateTimeFormat.vue |
| 4 | `section-4` | 分頁資料格式 | PaginationFormat.vue |
| 5 | `section-5` | API 呼叫方式 | ApiCallMethod.vue |
| 6 | `section-6` | 文字欄位長度 | TextFieldLength.vue |
| 7 | `section-7` | 上傳格式 | UploadFormat.vue |
| 8 | `section-8` | 下載格式 | DownloadFormat.vue |
| 9 | `section-9` | 下拉選單 API | DropdownApi.vue |
| 10 | `section-10` | GraphAPI 寄信 | GraphMailSpec.vue |
| 11 | `section-11` | 頁面權限 | PagePermission.vue |
| 12 | `section-12` | Fortify 掃描規則 | FortifyRules.vue |
| 13 | `section-13` | 權限模型與最大管理員規範 | PermissionModel.vue |
| 14 | `section-14` | 地端啟動與環境 DB 切換 | LocalEnvironment.vue |
| 15 | `section-15` | Git 上板流程 | GitWorkflow.vue |
| 16 | `section-16` | 錯誤代碼與例外日誌 | ErrorCodeLogging.vue |
| 17 | `section-17` | SIT 資料匯入不覆蓋表（僅網站顯示，無對應 .md） | NoOverwriteTables.vue |
| 18 | `section-18` | Jira 問題單建單與狀態流程 | JiraTicketRules.vue |
| 19 | `section-19` | 異動紀錄功能代碼 | AuditLogFuncCode.vue |
| 20 | `section-20` | DBA 交付包（範本在 `src/docs/assets/dba-package/`） | DbaDeliverable.vue |
| 21 | `section-21` | 權限問題排查與處理（頁面內容直接取自 `src/docs/21-權限問題排查.md`，只改 md） | PermissionTroubleshoot.vue |
| 22 | `section-22` | 簽章與憑證（頁面內容直接取自 `src/docs/22-簽章與憑證.md`，只改 md） | SignatureCert.vue |
| 23 | `section-23` | 對外連線清單（頁面內容直接取自 `src/docs/23-對外連線.md`，只改 md） | ExternalConnections.vue |
| 24 | `section-24` | 資服司包版紀錄（僅網站顯示，無對應 .md；資料檔 `src/data/moi-packages.json` 由 `scripts/collect-moi-packages.py` 產生，見維護規則 7） | MoiPackageRecords.vue |
| **25（倒數第二）** | `appendix` | **測試環境** ⚠️ | TestEnvironment.vue |
| **26（最後）** | `section-last` | **測試帳號** ⚠️ | TestAccounts.vue |

2026-12-17 起全站改為 `App.vue` 入口統一輸入密碼，取消章節 `protected` 標記與單元驗證。下載固定包含清單中的全部 MD 與附件；僅網站顯示、沒有對應 MD 的章節不另外產出下載檔。章節順序維持上表。

---

## 新增章節時的 SOP

1. 在 `src/views/Home.vue` 的 `sections` 陣列中，將新章節**插入到「測試環境」的上方**。
2. 更新上方表格的順序紀錄。
3. 若新章節有對應 Markdown 文件，同步在 `src/utils/downloadDocs.js` 加入匯入與清單項目。
4. 更新 `src/utils/downloadDocs.js` 的 `guideVersion`（首頁與下載包共用的「最後編輯日期」）。

---

## 違反規則的影響

若「測試環境」或「測試帳號」未排在最後，會導致：

- 使用者在閱讀規範時先看到測試資訊，閱讀邏輯錯亂。
- 側邊欄目錄順序不符合預期，影響導覽體驗。

---

## 文件命名規則

`src/docs/` 下的 md 檔命名格式：`數字-主題.md`

- 主題用最短的詞描述內容，不加「規範／格式／說明／指南」等贅字
- 放在這裡的就是規範，不需要再強調
- 參考既有命名：`API協作規則`、`參數一致性`、`上傳格式`、`GraphAPI寄信`
