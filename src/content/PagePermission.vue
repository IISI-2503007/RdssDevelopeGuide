<template>
  <div>
    <p class="muted" style="margin-bottom: 8px;">
      說明系統頁面權限的多層防護機制、核心資料表結構，以及新增頁面時的標準實作流程。
    </p>
    <div class="callout" style="margin-bottom: 24px; background: var(--c-bg-blue-50); border-color: var(--c-border-blue-300);">
      <p style="color: var(--c-text-blue-800); margin: 0;">
        <strong>📌 適用對象：</strong>所有後端工程師，包含接手新功能開發者。新增任何頁面前請先閱讀本章節，尤其是 <strong>Step 1～5 的 SOP</strong> 與 <strong>normalization 比對規則</strong>。
      </p>
    </div>

    <!-- 整體架構 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">整體架構</h3>
      <p style="margin-bottom: 12px;">系統的頁面權限採用多層防護機制，由前往後依序為：</p>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.9;">HTTP 請求
    │
    ▼
[1] JwtTokenFilter              → 驗證 JWT Token，解析使用者身份，注入 SecurityContext
    │
    ▼
[2] Spring Security             → 確認使用者是否已登入（hasAnyAuthority 規則）
    │
    ▼
[3] WebUriAuthorizationFilter   → 比對請求 URI 與使用者角色擁有的 FUNC_CODE，決定是否放行
    │
    ▼
[4] Controller / Service        → 業務邏輯內部可再依角色細分行為（如 isRdssOffice()）</pre>
    </div>

    <!-- 核心資料表 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">核心資料表</h3>

      <p style="margin-bottom: 8px; font-weight: 600;">RDSYS_PERMISSION（功能頁面主檔）</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">Entity：<code>moi.rdss.platform.entity.RdsysPermission</code></p>
      <div class="table-wrap" style="margin-bottom: 24px;">
        <table>
          <thead>
            <tr><th>欄位</th><th>型別</th><th>說明</th></tr>
          </thead>
          <tbody>
            <tr><td><code>SN</code></td><td>DECIMAL(10)</td><td>主鍵，流水號</td></tr>
            <tr><td><code>FUNC_CODE</code></td><td>VARCHAR(15)</td><td>功能代碼（如 QSP042B02、ADM011B04）— 核心欄位</td></tr>
            <tr><td><code>ACTION_PATH</code></td><td>NVARCHAR(60)</td><td>前端頁面路由路徑。格式為 <code>/{模組前綴}/{頁面名稱}Action.do</code>，前端會 strip 掉 <code>Action.do</code> 後與路由比對。必須以 <code>/</code> 開頭，由前端資料夾結構決定，後端照填</td></tr>
            <tr><td><code>NAME_TEXT</code></td><td>NVARCHAR(80)</td><td>選單顯示名稱</td></tr>
            <tr><td><code>PARENT_SN</code></td><td>DECIMAL(10)</td><td>上層選單的 SN（NULL 表示根節點）</td></tr>
            <tr><td><code>ITEM_ORDER</code></td><td>DECIMAL(6)</td><td>選單排序</td></tr>
            <tr><td><code>VISIBILITY</code></td><td>DECIMAL(1)</td><td>全域顯示開關：1 = 開放，0 = 全域關閉</td></tr>
            <tr><td><code>LINK_DISABLE</code></td><td>DECIMAL(1)</td><td>連結是否停用</td></tr>
            <tr><td><code>CERT_USAGE</code></td><td>DECIMAL(2)</td><td>是否啟用憑證：0=否，1=是，-1=強制</td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">RDSYS_PERMISSION_USER（角色與功能對應表）</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">Entity：<code>moi.rdss.platform.entity.RdsysPermissionUser</code></p>
      <div class="callout" style="margin-bottom: 12px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>⚠️ 重要：</strong>
          <code>ACCOUNT</code> 欄位儲存字串 <code>'NULL'</code>（4個字元），不是 SQL NULL，代表「適用整個 USER_TYPE」。<br />
          <code>S_TIME_ZONE</code> / <code>E_TIME_ZONE</code> 欄位設定為 NOT NULL，無時區限制時必須填字串 <code>'NULL'</code>，不可填 SQL NULL 或空字串。
        </p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>欄位</th><th>說明</th></tr>
          </thead>
          <tbody>
            <tr><td><code>PERMISSION_SN</code></td><td>對應 RDSYS_PERMISSION.SN</td></tr>
            <tr><td><code>USER_TYPE</code></td><td>角色代碼，對應 Role enum 的 accType</td></tr>
            <tr><td><code>ACCOUNT</code></td><td>字串 <code>'NULL'</code> = 角色預設權限；填實際帳號 = 個人特殊權限</td></tr>
            <tr><td><code>START_TIME</code> / <code>STOP_TIME</code></td><td>權限起迄時間（可為 SQL NULL）</td></tr>
            <tr><td><code>S_TIME_ZONE</code> / <code>E_TIME_ZONE</code></td><td>NOT NULL 欄位，無時區限制時填字串 <code>'NULL'</code></td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-top: 24px; margin-bottom: 8px; font-weight: 600;">RDSYS_PERMISSION_SETUP（個人權限設定檔）</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">Entity：<code>moi.rdss.platform.entity.RdsysPermissionSetup</code>　後台「系統管理 &gt; 帳號管理 &gt; 帳號功能權限設定」的勾選資料，使用者也稱「功能權限表」。只記個人授權，不記角色授權、功能角色、起訖時間。</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>欄位</th><th>說明</th></tr></thead>
          <tbody>
            <tr><td><code>ACCOUNT</code></td><td>帳號（主鍵之一）</td></tr>
            <tr><td><code>FUNC_CODE</code></td><td>功能代碼（主鍵之一）。靠它對回 <code>RDSYS_PERMISSION</code>，所以功能代碼必須唯一</td></tr>
            <tr><td><code>ACTION_PATH</code></td><td>功能路徑，<code>RDSYS_PERMISSION</code> 同代碼那一筆的複本。只用在下載檔與「系統權限資料重設」的差異比對</td></tr>
            <tr><td><code>NAME_TEXT</code></td><td>功能名稱，用途同上</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout" style="margin-top: 12px; background: var(--c-bg-amber-50); border-color: var(--c-border-amber-300);">
        <p style="color: var(--c-text-amber-800); margin: 0;">
          <strong>⚠️ 注意：</strong>畫面「儲存」與「系統權限資料重設」都會依這張表重建 <code>RDSYS_PERMISSION_USER</code> 的個人授權。改個人授權、功能代碼、頁面名稱或路徑時，要依下方「個人權限設定檔連動」一起改這張表。
        </p>
      </div>
    </div>

    <!-- 角色系統 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">角色（Role）系統</h3>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">位置：<code>moi.rdss.platform.enumeration.Role</code></p>
      <p style="margin-bottom: 8px; font-weight: 600;">主要角色（RoleType = T）</p>
      <div class="table-wrap" style="margin-bottom: 20px;">
        <table>
          <thead>
            <tr><th>accType</th><th>Role 名稱</th><th>說明</th></tr>
          </thead>
          <tbody>
            <tr><td>2</td><td>ROLE_NCA</td><td>研發替代役管理帳號</td></tr>
            <tr><td>3</td><td>ROLE_NCA_DIRECTOR</td><td>役政司主管帳號</td></tr>
            <tr><td>4</td><td>ROLE_COMPANY</td><td>用人單位</td></tr>
            <tr><td>11</td><td>ROLE_STUDENT</td><td>學生</td></tr>
            <tr><td>14</td><td>ROLE_COMPANY_ASKING</td><td>員額申請單位</td></tr>
            <tr><td>17</td><td>ROLE_RDSS_OFFICE</td><td>專案辦公室</td></tr>
            <tr><td>18</td><td>ROLE_RDSSMAN</td><td>研發替代役男</td></tr>
            <tr><td>21</td><td>ROLE_RDSS_OFFICE_PARTNER</td><td>合作單位</td></tr>
            <tr><td>23</td><td>ROLE_NCA_NORMAL</td><td>內政部一般帳號</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px; font-weight: 600;">功能權限角色（RoleType = F，附加在主要角色上）</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>accType</th><th>Role 名稱</th><th>說明</th></tr>
          </thead>
          <tbody>
            <tr><td>29</td><td>ROLE_RDSS_OFFICE_SYSOP</td><td>專案辦公室系統管理人員</td></tr>
            <tr><td>30</td><td>ROLE_RDSS_OFFICE_ADMIN</td><td>專案辦公室管理人員</td></tr>
            <tr><td>60</td><td>ROLE_REC_UNIT</td><td>收件執行單位</td></tr>
            <tr><td>61</td><td>ROLE_EXAM_HANDLE_UNIT</td><td>審查作業執行單位</td></tr>
            <tr><td>90</td><td>ROLE_RFM_ADMIN</td><td>基金管理負責人</td></tr>
            <tr><td>181</td><td>ROLE_QSP_ADMIN</td><td>帳號啟用權限</td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-top: 24px; margin-bottom: 8px; font-weight: 600;">角色如何被載入</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">登入時，<code>AuthenticationService.loadUserByUsername()</code> 查 <code>AccountRepository.selectRolesByAccount()</code> 回傳使用者擁有的所有 ACC_TYPE（ACCOUNT 表主角色 + RDSYS_USER_TO_RXLE 附加角色），每個 ACC_TYPE 轉換成 Role enum 存入 <code>AccountDetails.authorities</code>。</p>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 14px; overflow-x: auto; font-size: 0.82rem; line-height: 1.7;">-- selectRolesByAccount SQL
SELECT DISTINCT T.ACC_TYPE FROM (
  SELECT -1 AS ACC_TYPE   -- 所有已登入使用者都有 ROLE_ALL
  UNION ALL
  SELECT ACC_TYPE FROM ACCOUNT WHERE ACCOUNT = :account AND STATUS = '1'
  UNION ALL
  SELECT ACC_TYPE FROM RDSYS_USER_TO_RXLE WHERE ACCOUNT = ...
) T</pre>
    </div>

    <!-- URI 比對規則 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">URI 比對規則（normalization）</h3>
      <p style="margin-bottom: 12px;">
        <code>WebUriAuthorizationFilter</code> 將請求 URI 正規化後，與 FUNC_CODE 前 6 碼做 <code>startsWith</code> 比對。
      </p>
      <div class="callout" style="margin-bottom: 16px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="color: var(--c-text-amber-800); margin: 0;">
          <strong>⚠️ 關鍵：</strong>只取 FUNC_CODE 前 6 碼比對，代表同模組下所有子頁面共用模組前綴授權。<br />
          例如 FUNC_CODE = <code>QSP042B02</code>，前 6 碼為 <code>QSP042</code>，<code>/QSP042B02/xxx</code> 和 <code>/QSP042B03/xxx</code> 都會被比對到。
        </p>
      </div>
      <div class="callout" style="margin-bottom: 16px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>⚠️ 個人 ACCOUNT 權限限制：</strong>
          目前 <code>RdsysPermissionRepository.selectFunctionCodeByRole</code> 只依
          <code>USER_TYPE</code> 查 FUNC_CODE，沒有依 <code>ACCOUNT</code> 過濾。
          個人 ACCOUNT 可以控制 menu，但同一 FUNC_CODE 仍可能被相同 USER_TYPE 的其他帳號用於 URI 放行。
          若需求是逐帳號 API 隔離，必須同步修改後端授權查詢與
          <code>functionCodesCacheStore</code> 的 cache key，不能只改 DB。
        </p>
      </div>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.7;">// 例：/adm_011b04/showPermissions
// 1. 去除開頭 '/'   → adm_011b04/showPermissions
// 2. 轉大寫         → ADM_011B04/SHOWPERMISSIONS
// 3. 去除第 4 位 '_' → ADM011B04/SHOWPERMISSIONS
// 比對 FUNC_CODE 前 6 碼：ADM011 → startsWith 符合 ✅

private String normalization(String str) {
    StringBuilder sb = new StringBuilder(StringUtils.upperCase(str));
    if (sb.length() > 1 &amp;&amp; sb.charAt(0) == '/') sb.deleteCharAt(0);
    if (sb.length() > 3 &amp;&amp; sb.charAt(3) == '_') sb.deleteCharAt(3);
    return sb.toString();
}</pre>
    </div>

    <!-- 快取機制 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">快取機制</h3>
      <div class="callout" style="background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>⚠️ 重要：</strong><code>functionCodesCacheStore</code> 過期時間為 <strong>7 天</strong>，登出登入不會清除。<br />
          修改 <code>RDSYS_PERMISSION_USER</code> 後，只有新增<strong>全新 FUNC_CODE 前綴</strong>的 API 時才需要重啟服務（Jenkins 重新部署）。若前端呼叫的是已存在的 API，不需要重啟。
        </p>
      </div>
      <div class="table-wrap" style="margin-top: 16px;">
        <table>
          <thead>
            <tr><th>快取</th><th>Key</th><th>Value</th><th>用途</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code>authenticationCacheStore</code></td>
              <td>account</td>
              <td>Authentication</td>
              <td>快取使用者 Authentication，避免重複查 DB</td>
            </tr>
            <tr>
              <td><code>functionCodesCacheStore</code></td>
              <td>目前為 role (accType string)；逐帳號隔離時必須納入 account</td>
              <td>List&lt;String&gt;</td>
              <td>快取每個 Role 對應的 FUNC_CODE 前 6 碼</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Menu Tree 顯示邏輯 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">Menu Tree 顯示邏輯</h3>
      <p style="margin-bottom: 12px; color: var(--c-text-slate-600);">Menu Tree 是前端依據後端回傳的頁面清單動態組合的，後端提供的資料來源為：</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">API：<code>POST /ADM_011B04/showPermissions</code>　Service：<code>Adm011b04Service.getShowPermissions()</code></p>
      <ul style="margin: 0; padding-left: 20px; line-height: 2; color: var(--c-text-slate-600);">
        <li>所有 RDSYS_PERMISSION 中的頁面節點（遞迴樹狀結構）</li>
        <li>每個節點附帶哪些 USER_TYPE 有存取權限（roles 欄位）</li>
        <li>前端根據當前登入使用者的 USER_TYPE，過濾出可見節點後組成 Menu Tree</li>
      </ul>
    </div>

    <!-- 新增頁面 SOP -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">新增頁面權限 SOP</h3>
      <p style="margin-bottom: 16px;">適用兩種情境：</p>
      <div class="table-wrap" style="margin-bottom: 20px;">
        <table>
          <thead>
            <tr><th>情境</th><th>說明</th></tr>
          </thead>
          <tbody>
            <tr><td>情境 A</td><td>在已有功能群組下新增子頁面（例如 QSP042B02 下再加 QSP042B03）</td></tr>
            <tr><td>情境 B</td><td>全新獨立頁面，模組前綴或功能群組代碼尚不存在</td></tr>
          </tbody>
        </table>
      </div>

      <div style="display: flex; flex-direction: column; gap: 16px;">

        <!-- 前置 -->
        <div style="background: var(--c-bg-blue-50); border-left: 4px solid var(--c-border-blue-500); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-blue-700);">前置　與前端協調確認命名</p>
          <p style="margin: 0 0 10px 0; color: var(--c-text-slate-600); font-size: 0.9rem;">在開始任何 DB 操作前，必須先和前端確認：</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>項目</th><th>誰決定</th><th>說明</th></tr></thead>
              <tbody>
                <tr><td><code>ACTION_PATH</code></td><td>前端</td><td>由前端資料夾路徑決定，格式為 <code>/{模組前綴}/{頁面名稱}Action.do</code>，後端照填</td></tr>
                <tr><td><code>FUNC_CODE</code></td><td>前後端協調</td><td>後端用於 URI 比對，Controller 的 <code>@RequestMapping</code> 也對應此值</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout" style="margin-top: 12px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
            <p style="color: var(--c-text-red-800); margin: 0; font-size: 0.9rem;">⚠️ 未與前端確認就自行決定 ACTION_PATH，會導致前端路由比對不到，出現 403。</p>
          </div>
        </div>

        <!-- Step 1 -->
        <div style="background: var(--c-bg-slate-50); border-left: 4px solid var(--c-border-indigo-600); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-indigo-600);">Step 1　確認 FUNC_CODE 命名</p>
          <p style="margin: 0 0 10px 0; color: var(--c-text-slate-600); font-size: 0.9rem;">格式：<code>{模組前綴 3碼}{功能群組 3碼}{頁面代碼 3碼}</code>，例如 <code>QSP042B03</code></p>
          <div class="table-wrap" style="margin-bottom: 12px;">
            <table>
              <thead><tr><th>前綴</th><th>模組說明</th></tr></thead>
              <tbody>
                <tr><td>RDP</td><td>一般公開頁面</td></tr>
                <tr><td>ADM</td><td>行政管理</td></tr>
                <tr><td>PNR</td><td>員額申請／審查</td></tr>
                <tr><td>QSP</td><td>甄選作業</td></tr>
                <tr><td>REM</td><td>役男管理</td></tr>
                <tr><td>MTM</td><td>管訓作業</td></tr>
                <tr><td>PTM</td><td>役男薪資</td></tr>
                <tr><td>AEP</td><td>績效評核</td></tr>
                <tr><td>RFM</td><td>基金管理</td></tr>
              </tbody>
            </table>
          </div>
          <p style="margin: 0 0 6px 0; color: var(--c-text-slate-600); font-size: 0.9rem;"><strong>情境 B — 查詢未使用的群組代碼：</strong></p>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0;">SELECT DISTINCT SUBSTRING(FUNC_CODE, 1, 6) AS GROUP_CODE
FROM RDSYS_PERMISSION
WHERE FUNC_CODE LIKE 'QSP%'  -- 換成目標模組前綴
ORDER BY GROUP_CODE;</pre>
        </div>

        <!-- Step 2 -->
        <div style="background: var(--c-bg-slate-50); border-left: 4px solid var(--c-border-indigo-600); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-indigo-600);">Step 2　在 RDSYS_PERMISSION 新增頁面資料</p>
          <div class="callout" style="margin-bottom: 12px; background: var(--c-bg-blue-50); border-color: var(--c-border-blue-300);">
            <p style="color: var(--c-text-blue-800); margin: 0; font-size: 0.9rem;">
              <strong>★ ACTION_PATH 由前端資料夾結構決定，後端照填。</strong><br />
              格式：<code>/{模組前綴}/{頁面名稱}Action.do</code>，必須以 <code>/</code> 開頭。<br />
              填錯格式會導致前端 Local Storage 比對不到路由（前端 403）。
            </p>
          </div>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0 0 10px 0;">-- 先確認 SN 及不重複
SELECT MAX(SN) FROM RDSYS_PERMISSION;
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';</pre>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0;">INSERT INTO RDSYS_PERMISSION (
    SN, FUNC_CODE, ACTION_PATH, NAME_TEXT, DESCRIPTION,
    PARENT_SN, ITEM_ORDER, VISIBILITY, LINK_DISABLE, LINK_PARAMETER, CERT_USAGE
) VALUES (
    999,
    'QSP042B03',
    '/qsp/qsp042b03Action.do',  -- ★ ACTION_PATH 由前端資料夾結構決定，後端照填
    '新頁面名稱',
    '功能說明文字',
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B02'),  -- 情境 A
    10, 1, 0, NULL, 0
);</pre>
        </div>

        <!-- Step 3 -->
        <div style="background: var(--c-bg-slate-50); border-left: 4px solid var(--c-border-indigo-600); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-indigo-600);">Step 3　在 RDSYS_PERMISSION_USER 新增角色權限</p>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0 0 10px 0;">-- 先確認不重複
SELECT * FROM RDSYS_PERMISSION_USER
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03')
  AND USER_TYPE = 17;</pre>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0;">INSERT INTO RDSYS_PERMISSION_USER (
    PERMISSION_SN, USER_TYPE, ACCOUNT,
    START_TIME, STOP_TIME, S_TIME_ZONE, E_TIME_ZONE
) VALUES (
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03'),
    17,       -- USER_TYPE，對應 Role.accType
    'NULL',   -- 字串 'NULL' = 整個角色預設可見
    NULL, NULL,
    'NULL',   -- NOT NULL 欄位，無時區填字串 'NULL'
    'NULL'
);</pre>
        </div>

        <!-- Step 4 -->
        <div style="background: var(--c-bg-slate-50); border-left: 4px solid var(--c-border-indigo-600); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-indigo-600);">Step 4　建立 Controller</p>
          <p style="margin: 0 0 8px 0; color: var(--c-text-slate-600); font-size: 0.9rem;"><code>@RequestMapping</code> 路徑必須與 FUNC_CODE 對應，normalization 比對才能通過：</p>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0;">// normalization('/QSP042B03/queryList') → 'QSP042B03/QUERYLIST'
// findFunctionCodesByRole 回傳前 6 碼：'QSP042'
// 'QSP042B03/QUERYLIST'.startsWith('QSP042') → true ✅

@RestController
@RequestMapping("/QSP042B03")
public class Qsp042b03Controller {

    @PostMapping("/queryList")
    public ResponseEntity&lt;?&gt; queryList(...) { ... }
}</pre>
        </div>

        <!-- Step 5 -->
        <div style="background: var(--c-bg-slate-50); border-left: 4px solid var(--c-border-indigo-600); border-radius: 0 8px 8px 0; padding: 16px;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: var(--c-text-indigo-600);">Step 5　Service 內的角色細分（選用）</p>
          <p style="margin: 0 0 8px 0; color: var(--c-text-slate-600); font-size: 0.9rem;">若同一頁面對不同角色有不同行為，在 Service 層使用 <code>AccountDetails</code> 判斷：</p>
          <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 6px; padding: 12px; font-size: 0.82rem; line-height: 1.6; margin: 0 0 12px 0;">AccountDetails accountDetails = (AccountDetails) authentication.getPrincipal();

if (accountDetails.isRdssOffice()) {
    // 專案辦公室：可看全部資料
} else if (accountDetails.isNCAAccount()) {
    // 役政司：只能看自己管轄的資料
}</pre>
          <div class="table-wrap">
            <table>
              <thead><tr><th>方法</th><th>說明</th></tr></thead>
              <tbody>
                <tr><td><code>isRdssOffice()</code></td><td>是否為專案辦公室（accType=17）</td></tr>
                <tr><td><code>isNCAAccount()</code></td><td>是否為役政司管理帳號（accType=2）</td></tr>
                <tr><td><code>isNCANormalAccount()</code></td><td>是否為內政部一般帳號（accType=23）</td></tr>
                <tr><td><code>isRdssOfficeAdmin()</code></td><td>是否擁有後台管理人員附加角色（accType=30）</td></tr>
                <tr><td><code>isAuditorAccount()</code></td><td>是否為審查委員（accType=12）</td></tr>
                <tr><td><code>isCompanyAccount()</code></td><td>是否為用人單位</td></tr>
                <tr><td><code>isPowerUser()</code></td><td>是否為可查詢全單位資料的 Power User</td></tr>
                <tr><td><code>hasRole(Role)</code></td><td>通用角色判斷</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- VISIBILITY vs RDSYS_PERMISSION_USER -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">VISIBILITY vs RDSYS_PERMISSION_USER 使用時機</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>需求</th><th>應調整的位置</th></tr></thead>
          <tbody>
            <tr><td>讓某個角色看不到某頁面</td><td>刪除 RDSYS_PERMISSION_USER 中該角色的對應資料</td></tr>
            <tr><td>讓某個特定帳號才能看到</td><td>在 RDSYS_PERMISSION_USER 中加入指定 ACCOUNT（非 <code>'NULL'</code>），並在 RDSYS_PERMISSION_SETUP 加同帳號、同 FUNC_CODE 一筆（見下方「個人權限設定檔連動」）</td></tr>
            <tr><td>收回某個帳號的個人授權</td><td>刪除 RDSYS_PERMISSION_USER 中該帳號的對應資料，並刪 RDSYS_PERMISSION_SETUP 同帳號、同 FUNC_CODE 那一筆</td></tr>
            <tr><td>讓所有角色都看不到（暫停功能）</td><td>將 RDSYS_PERMISSION.VISIBILITY 設為 0</td></tr>
            <tr><td>恢復頁面可見</td><td>將 RDSYS_PERMISSION.VISIBILITY 設為 1，並確認 RDSYS_PERMISSION_USER 有對應資料</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>🔴 注意：</strong>不要用 <code>VISIBILITY = 0</code> 來調整單一角色權限，這是全域關閉，所有角色都會看不到。應優先調整 <code>RDSYS_PERMISSION_USER</code>。
        </p>
      </div>
    </div>

    <!-- 個人權限設定檔連動 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">個人權限設定檔連動（RDSYS_PERMISSION_SETUP）</h3>
      <p style="margin-bottom: 12px; color: var(--c-text-slate-600); font-size: 0.9rem;">2026-12-03 定。交付包檢查工具 <code>dba_package.py check</code> 會擋沒寫「設定檔連動」段的權限包。</p>
      <div class="callout" style="margin-bottom: 16px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>🔴 設定檔整理完成前：</strong>任何環境都不按「系統權限資料重設」的「確定重設」，也不在「帳號功能權限設定」編輯畫面按「儲存」。兩顆按鈕都沒有確認視窗，一按就依設定檔重建個人授權。
        </p>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">為什麼要連動</p>
      <ul style="margin: 0 0 12px; padding-left: 20px; line-height: 1.8;">
        <li>編輯畫面按「儲存」：先刪該帳號的設定檔與全部個人授權，再依畫面勾選重寫設定檔、依設定檔寫回個人授權並補上層選單（<code>Adm011b04Service.updateRoleAndPermission</code>）。</li>
        <li>「系統權限資料重設」按「確定重設」：對設定檔有資料的帳號，刪個人授權後依設定檔重建（<code>Adm011b04Service.resetPermissions</code>）。</li>
        <li>編輯畫面的勾選從設定檔帶出（<code>getToEditAccount</code>），不是從實際授權帶。</li>
      </ul>
      <p style="margin-bottom: 16px;">所以只改 <code>RDSYS_PERMISSION_USER</code>、沒改設定檔，下一次儲存或重設就會被洗掉；設定檔留著已收回的代碼，下一次儲存或重設就會把頁面加回去。</p>

      <p style="margin-bottom: 8px; font-weight: 600;">三層定位</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>層</th><th>表</th><th>管什麼</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><code>RDSYS_PERMISSION</code></td><td>選單與頁面</td></tr>
            <tr><td>2</td><td><code>RDSYS_PERMISSION_USER</code>、<code>RDSYS_USER_TO_RXLE</code></td><td>誰看得到（實際生效）</td></tr>
            <tr><td>3</td><td><code>RDSYS_PERMISSION_SETUP</code></td><td>個人授權的鏡像，必須與第 2 層的個人授權一致</td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">哪些異動要連動（「有路徑的頁面」指 <code>ACTION_PATH</code> 有值的那一筆）</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>異動</th><th>設定檔要做什麼</th></tr></thead>
          <tbody>
            <tr><td>新增個人授權（有路徑的頁面）</td><td>同一包、同一交易新增同帳號、同代碼一筆</td></tr>
            <tr><td>刪除個人授權（有路徑的頁面），含用刪個人授權的方式關閉頁面</td><td>同一包、同一交易刪除同帳號、同代碼那一筆</td></tr>
            <tr><td>換 <code>FUNC_CODE</code></td><td>持有舊代碼的帳號逐筆對實際授權，決定補新代碼或不補，不整批換</td></tr>
            <tr><td>改 <code>NAME_TEXT</code>、<code>ACTION_PATH</code></td><td>同步設定檔同代碼列中有值的名稱、路徑欄</td></tr>
            <tr><td>只動角色授權（<code>ACCOUNT = 'NULL'</code>）</td><td>不用</td></tr>
            <tr><td>只動上層選單的個人授權</td><td>不用。儲存與重設會自動補上層</td></tr>
            <tr><td>只改 <code>VISIBILITY</code>、排序、上層</td><td>不用</td></tr>
            <tr><td>只動功能角色（<code>RDSYS_USER_TO_RXLE</code>）</td><td>不用。但刪功能角色時，<code>REL_UNIT</code> 是 <code>''</code> 與 <code>'NULL'</code> 的列都要刪（畫面儲存只刪 <code>''</code>）</td></tr>
            <tr><td>審查委員（類型 12）等帶起訖時間的個人授權</td><td>絕對不寫進設定檔。重建時不帶起訖時間，寫進去就會變成永久授權</td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">寫法規則</p>
      <ol style="margin: 0 0 12px; padding-left: 20px; line-height: 1.8;">
        <li>授權異動與設定檔連動放在同一支 <code>01_forward_*.sql</code>、同一個交易。</li>
        <li>新增設定檔列的 <code>ACTION_PATH</code>、<code>NAME_TEXT</code>：
          <ul style="padding-left: 20px;">
            <li>原則上從 <code>RDSYS_PERMISSION</code> 同代碼那一筆帶入。</li>
            <li>該帳號既有設定列的這兩欄全部是 NULL 時，新列也先留 NULL，等存量對齊那一包一起補，避免同一個帳號出現一筆有值、其餘全空。</li>
            <li>該帳號既有設定列有值也有 NULL（混填）時，停下來列給負責人決定。</li>
          </ul>
        </li>
        <li>帳號第一次寫入設定檔時，要把它現有全部「有路徑的頁面」個人授權一起寫進去，不只寫這次那一筆；帳號有帶起訖時間的個人授權時，不寫設定檔，在執行單說明原因。</li>
        <li>換 <code>FUNC_CODE</code> 前，先確認新代碼在 <code>RDSYS_PERMISSION</code> 沒有其他列在用。</li>
        <li><code>02_verification.sql</code> 要有一段「本包動到的帳號與代碼，設定檔與實際個人授權一致」，不一致回 <code>FAIL</code>。帳號清單用 <code>VALUES</code> 寫，不用 <code>INSERT INTO</code> 表變數（檢查工具會判成寫入）。</li>
        <li>執行單要有「設定檔連動（權限包必填）」一段，二選一：
          <ul style="padding-left: 20px;">
            <li><code>已連動：</code>哪些帳號、哪些代碼、新增或刪除幾筆。</li>
            <li><code>免連動：</code>理由只能是：只動角色授權／只動上層選單／只改顯示或排序／只動功能角色／審查委員程式管理授權／設定檔無此代碼（附查詢筆數 0）／設定檔名稱路徑欄為空（只改名稱或路徑時，設定檔同代碼列這兩欄全是 NULL）。</li>
          </ul>
        </li>
        <li>異動前、異動後各跑一次 <code>setup_consistency_check.sql</code>（下載包的 <code>assets/permission/</code> 有這支），把前後的落差總數寫進執行單。異動後的落差不能比異動前多。負責人另外把結果存 <code>permission-control\audits\&lt;YYYYMMDD&gt;\</code>。</li>
        <li>權限表的寫入一律跑交付包的 forward（先 <code>@Apply=0</code>），不用 MCP 直接下 INSERT／UPDATE／DELETE。</li>
      </ol>
    </div>

    <!-- 帳號功能權限設定能改什麼 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">「帳號功能權限設定」能改什麼、不能改什麼（2026-12-09）</h3>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>項目</th><th>能不能在畫面上改</th><th>怎麼改</th></tr></thead>
          <tbody>
            <tr><td>個別帳號的頁面權限、功能角色</td><td>能</td><td>編輯畫面勾選後按「儲存」</td></tr>
            <tr><td>各帳號類別（角色）的預設頁面權限（<code>ACCOUNT = 'NULL'</code> 的列）</td><td>不能</td><td>只能出 DBA 交付包（第 20 章），並記在 <code>permission-control\CHANGELOG.md</code></td></tr>
            <tr><td>頁面清單（<code>RDSYS_PERMISSION</code>）</td><td>不能</td><td>同上</td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">「確定重設」新舊系統不同</p>
      <div class="table-wrap" style="margin-bottom: 8px;">
        <table>
          <thead><tr><th></th><th>舊系統</th><th>新系統</th></tr></thead>
          <tbody>
            <tr><td>頁面清單、帳號類別的預設頁面權限</td><td>全部刪除，依程式內建定義（<code>PermissionInitiator</code>、<code>NCA_PERMISSION_01</code>～<code>09</code>）重建</td><td>不動。新系統沒有程式內建定義，規則只存在資料庫</td></tr>
            <tr><td>個人授權</td><td>全部刪除，依設定檔重建</td><td>只重建設定檔有資料的帳號</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 16px;">新系統的規則定版 = 板橋 SIT 的資料 + 交付包 + <code>CHANGELOG.md</code>。沒有任何按鈕可以把規則還原。</p>

      <p style="margin-bottom: 8px; font-weight: 600;">「確定重設」已停用（2026-12-10）</p>
      <ul style="margin: 0 0 16px; padding-left: 20px; line-height: 1.8;">
        <li>前端拿掉「確定重設」按鈕；入口按鈕由「系統權限資料重設」改名「個人權限差異檢查」（負責人同意），進去後的頁面標題「帳號功能權限設定結果」與管理畫面小標題「版更相關選單、權限異動」維持原名；該頁只列出設定檔與實際個人授權不一致的項目，不異動資料。</li>
        <li>後端 <code>/ADM_011B04/resetPermissions</code> 一律回 410；<code>Adm011b04Service.resetPermissions</code> 保留但沒有呼叫端。</li>
        <li>原因：重設在舊系統的用途是把程式內建的選單與角色權限灌進資料庫，新系統沒有這份內建定義；整批重建個人授權沒有確認步驟，設定檔有誤時會整批照錯的重建。</li>
        <li>改版時的做法：選單、角色權限的異動一律出 DBA 交付包；需要整批重建個人授權時也出交付包（有試跑與還原）。</li>
        <li>上一段「個人權限設定檔連動」提到「按確定重設」的地方，指的是停用前的行為；「儲存」的行為不變。</li>
        <li>差異清單不列審查委員（<code>ACC_TYPE</code> 12）「實際有、勾選沒有」的列（2026-12-18，KAN-1986 後續）：那些是指派審查委員的作業給的，本來就不經過勾選。清單剩下的由系統維護人員處理：一般帳號在編輯畫面勾好按「儲存」；帳號已刪除但授權還在的，出交付包清理。</li>
        <li>差異清單不列上層選單（2026-12-22）：上層選單不是勾選項目，存檔時由程式自動補回。權限表只有 <code>PNR_023B01</code>「員額審查平台」這筆上層選單的 <code>ACTION_PATH</code> 是空字串、其他是 NULL，原本只排除 NULL 會把它當成頁面列出來，查詢改成空字串也排除。</li>
      </ul>

      <p style="margin-bottom: 8px; font-weight: 600;"><code>ADM_0219</code> 功能權限異動紀錄不是合約功能</p>
      <p style="margin-bottom: 16px;">開發維護與測試用的頁面，不在合約功能項目內，只給 NCA001 個人授權。盤點合約功能、產程式碼清單或測試紀錄表時不要列入。</p>

      <p style="margin-bottom: 8px; font-weight: 600;">異動紀錄</p>
      <ul style="margin: 0 0 16px; padding-left: 20px; line-height: 1.8;">
        <li>「儲存」寫一筆 <code>ACTION_TYPE = 帳號權限儲存</code>，「確定重設」寫一筆 <code>ACTION_TYPE = 系統權限資料重設</code>（<code>FUNC_CODE = ADM_0213</code>）。內容比的是儲存或重設前後的實際個人授權（<code>RDSYS_PERMISSION_USER</code>）。</li>
        <li>這兩種紀錄只在「功能權限異動紀錄」（<code>ADM_0219</code>）查得到；「異動紀錄查詢」不顯示。</li>
        <li><code>ADM_0219</code> 的查詢 API 以完整功能代碼檢核（<code>AuthorizationService.hasFunctionCode</code>）；自己沒有 <code>ADM_0219</code> 的操作者，在「帳號功能權限設定」替別人勾或取消這一頁都不會生效。</li>
        <li>「儲存」提交後會清掉被編輯帳號的功能代碼快取（<code>AuthorizationService.evictAccountFunctionCodes</code>）。</li>
        <li>直接下 SQL 的異動系統記不到，一律走交付包並記在 <code>CHANGELOG.md</code>。</li>
      </ul>

      <p style="margin-bottom: 8px; font-weight: 600;">角色表 <code>RDSYS_USER_TO_RXLE</code> 有兩種資料</p>
      <div class="table-wrap" style="margin-bottom: 8px;">
        <table>
          <thead><tr><th>種類</th><th>例</th><th>誰寫的</th></tr></thead>
          <tbody>
            <tr><td>功能角色</td><td>專案辦公室管理人員 30、基金管理負責人 90</td><td>「帳號功能權限設定」</td></tr>
            <tr><td>業務身分（固定六種）</td><td>用人單位 4、用人單位分支部門 5、產業訓儲替代役用人單位 8、研發替代役用人單位 9、受訓前役男 24、轉調役男 25</td><td>業務流程（員額核定、役男、甄選）</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;">兩種資料倒資料時的處理不同（2026-12-10 裁定）：</p>
      <div class="table-wrap" style="margin-bottom: 8px;">
        <table>
          <thead><tr><th>種類</th><th>倒資料時</th><th>要改時走哪裡</th></tr></thead>
          <tbody>
            <tr><td>功能角色</td><td>固化：用板橋 SIT 的最新版本補上</td><td>交付包（第 20 章分類 B），記進 <code>CHANGELOG.md</code></td></tr>
            <tr><td>業務身分（六種）</td><td>跟著倒資料走：DBA 每次倒完資料後，匯入同一天的舊系統 <code>NCA_USER_TO_ROLE</code>，執行 <code>PERM-20261210-011</code> 整批重載</td><td>不用交付包去改。資料不對時先查那個環境倒完資料後有沒有跑重載</td></tr>
          </tbody>
        </table>
      </div>
      <ul style="margin: 0 0 16px; padding-left: 20px; line-height: 1.8;">
        <li>業務身分的帳號有身分證字號（受訓前役男、轉調役男），不寫進 SQL 檔、交付包或訊息。</li>
        <li>報表少列單位時先查是不是缺角色列（KAN-2215）。</li>
        <li>正式上線搬資料當天，業務身分用搬移當天的舊系統角色表重載一次。</li>
      </ul>

      <p style="margin-bottom: 8px; font-weight: 600;">板橋 SIT 的固化清單有更新時（2026-12-11）</p>
      <p style="margin-bottom: 0;">頁面清單、授權、設定檔、角色表都在固化清單內。板橋 SIT（資料庫 <code>rdss</code>）任何一張有更新，負責人通知 DBA 把 18 張表備份一次當最新版本，並給一個版號（流水號 <code>v1</code>、<code>v2</code>…，2026-12-16 起，見第 20 章）；DBA 記錄備份日期時間與原因，負責人在 <code>CHANGELOG.md</code> 記同一筆。各環境補 18 張表時只用最新版本。細節見第 17 章與「測試環境」頁。</p>
    </div>

    <!-- 常見錯誤 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">常見錯誤排查</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>症狀</th><th>可能原因</th><th>解法</th></tr></thead>
          <tbody>
            <tr>
              <td>DB 設定正確但仍 403</td>
              <td>Controller <code>@RequestMapping</code> 路徑未對應 FUNC_CODE</td>
              <td>normalization 比對的是請求 URI，Controller 路徑必須使 <code>normalization(URI).startsWith(funcCode前6碼)</code> 成立。ACTION_PATH 管的是前端頁面能不能開（見「前端權限與頁面路由對應機制」），兩者各自維護</td>
            </tr>
            <tr>
              <td>DB 設定正確但仍 403</td>
              <td>快取尚未清除</td>
              <td>functionCodesCacheStore 過期 7 天，需重啟服務（Jenkins 重新部署）</td>
            </tr>
            <tr>
              <td>DB 設定正確但仍 403</td>
              <td>ACCOUNT 填的是 SQL NULL 而非字串 <code>'NULL'</code></td>
              <td>應填字串 <code>'NULL'</code>（4個字元），可用 <code>LEN(ACCOUNT)</code> 確認</td>
            </tr>
            <tr>
              <td>DB 設定正確但仍 403</td>
              <td>VISIBILITY = 0</td>
              <td>全域關閉狀態，將 VISIBILITY 改回 1</td>
            </tr>
            <tr>
              <td>Menu Tree 沒有顯示新頁面</td>
              <td>VISIBILITY 或 RDSYS_PERMISSION_USER 未設定</td>
              <td>確認 VISIBILITY = 1 且 RDSYS_PERMISSION_USER 有該角色資料</td>
            </tr>
            <tr>
              <td>SQL 給的個人授權過一陣子不見了，或已收回的頁面又出現</td>
              <td>有人在「帳號功能權限設定」按了儲存或確定重設，系統依 RDSYS_PERMISSION_SETUP 重建了個人授權</td>
              <td>依「個人權限設定檔連動」把設定檔與實際授權對齊；以後改個人授權一律同包連動設定檔</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 驗證 Checklist -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">異動驗證 Checklist</h3>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.7;">-- 確認頁面主檔
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';

-- 確認角色權限對應
SELECT * FROM RDSYS_PERMISSION_USER
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03');</pre>
      <ul style="margin: 16px 0 0 0; padding-left: 20px; line-height: 2; color: var(--c-text-slate-600);">
        <li><strong>重新登入</strong>（刷新前端 Local Storage 的 permissions，ACTION_PATH 異動後必做）</li>
        <li>確認 Menu Tree 是否正確顯示新頁面</li>
        <li>點擊頁面確認不再 403</li>
        <li>以無授權角色嘗試存取，確認是否回傳 403</li>
        <li>若有新增<strong>全新 FUNC_CODE 前綴</strong>的 API endpoint，需重啟服務才能清除後端快取</li>
        <li>若動到個人授權、FUNC_CODE、頁面名稱或路徑：<code>02_verification.sql</code> 的設定檔一致性段回 <code>PASS</code>；<code>setup_consistency_check.sql</code>（下載包的 <code>assets/permission/</code>）異動後的落差不比異動前多</li>
        <li>若動到個人授權：打開受影響帳號的「帳號功能權限設定」編輯畫面，勾選要與實際授權一致。只看，不按儲存，也不按「確定重設」</li>
      </ul>
    </div>

    <!-- 前端權限對應機制 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">前端權限與頁面路由對應機制</h3>

      <p style="margin-bottom: 12px; font-weight: 600;">整體流程</p>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.9;">登入
 ↓
後端 /RDP022A01/permission 回傳 permissions 陣列
 ↓
前端將每筆 actionPath 轉換成 href（存入 Local Storage）
 ↓
使用者進入任一頁面
 ↓
前端比對 href === 當前路由路徑
 ↓
相符 → 有權限；不符 → 顯示 403</pre>

      <p style="margin-bottom: 8px; font-weight: 600; margin-top: 20px;">前端轉換邏輯（src/store/auth.js）</p>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.7;">// actionPath 轉換成 href
href: permission.actionPath?.replace('Action.do', '')

// 比對方式
hasPermission = path =>
  flattenMenus.some(({ href }) => href === path)</pre>

      <p style="margin-bottom: 8px; font-weight: 600; margin-top: 20px;">前端路由產生規則（unplugin-vue-router File-based Routing）</p>
      <div class="table-wrap" style="margin-bottom: 20px;">
        <table>
          <thead><tr><th>前端檔案位置</th><th>自動產生路由</th></tr></thead>
          <tbody>
            <tr><td><code>src/private/std/studentResumeQuery/index.vue</code></td><td><code>/std/studentResumeQuery</code></td></tr>
            <tr><td><code>src/private/work/personQuery/index.vue</code></td><td><code>/work/personQuery</code></td></tr>
            <tr><td><code>src/private/test/tst001a01/index.vue</code></td><td><code>/test/tst001a01</code></td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">後端 actionPath 填寫規則</p>
      <p style="margin-bottom: 10px; color: var(--c-text-slate-600); font-size: 0.9rem;">格式：<code>/{模組前綴}/{頁面名稱}Action.do</code>，replace 後必須與前端路由<strong>完全相符</strong>。</p>
      <div class="table-wrap" style="margin-bottom: 20px;">
        <table>
          <thead><tr><th>後端 actionPath</th><th>前端 replace 後</th><th>對應前端檔案</th></tr></thead>
          <tbody>
            <tr>
              <td><code>/std/studentResumeQueryAction.do</code></td>
              <td><code>/std/studentResumeQuery</code></td>
              <td><code>src/private/std/studentResumeQuery/index.vue</code></td>
            </tr>
            <tr>
              <td><code>/work/personQueryAction.do</code></td>
              <td><code>/work/personQuery</code></td>
              <td><code>src/private/work/personQuery/index.vue</code></td>
            </tr>
            <tr>
              <td><code>/test/tst001a01Action.do</code></td>
              <td><code>/test/tst001a01</code></td>
              <td><code>src/private/test/tst001a01/index.vue</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">現有模組前綴對照表</p>
      <div class="table-wrap" style="margin-bottom: 20px;">
        <table>
          <thead><tr><th>模組前綴</th><th>對應功能</th></tr></thead>
          <tbody>
            <tr><td><code>/admin</code></td><td>系統管理</td></tr>
            <tr><td><code>/aep</code></td><td>管考獎懲</td></tr>
            <tr><td><code>/auth</code></td><td>帳號驗證</td></tr>
            <tr><td><code>/info</code></td><td>資訊需求</td></tr>
            <tr><td><code>/mtm</code></td><td>受訓管理</td></tr>
            <tr><td><code>/pnask</code></td><td>員額申請</td></tr>
            <tr><td><code>/pnexam</code></td><td>員額審查</td></tr>
            <tr><td><code>/qsp</code></td><td>甄選作業</td></tr>
            <tr><td><code>/rem</code></td><td>成效管理</td></tr>
            <tr><td><code>/rfm</code></td><td>基金管理</td></tr>
            <tr><td><code>/std</code></td><td>甄選 / 學生</td></tr>
            <tr><td><code>/work</code></td><td>役男管理</td></tr>
            <tr><td><code>/test</code></td><td>測試用</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout" style="margin-bottom: 16px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="color: var(--c-text-amber-800); margin: 0;">
          <strong>⚠️ 新增模組前綴時：</strong>前端 <code>src/router/index.js</code> 的 <code>authPaths</code> 需同步加入該前綴，否則路由不受權限保護。
        </p>
      </div>

      <p style="margin-bottom: 8px; font-weight: 600;">actionPath 常見錯誤（以 TST001A01 為例）</p>
      <pre style="background: var(--c-bg-red-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-red-300); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.7;">// ❌ 錯誤：後端 actionPath = "TST001A01"
"TST001A01"
 ↓ replace('Action.do', '')
"TST001A01"   ← 無 / 開頭，永遠無法比對到前端路由 → 403

// ✅ 正確：後端 actionPath = "/test/tst001a01Action.do"
"/test/tst001a01Action.do"
 ↓ replace('Action.do', '')
"/test/tst001a01"  ← 完全符合前端路由 → 通過</pre>

      <p style="margin-bottom: 8px; font-weight: 600; margin-top: 16px;">修正後同步事項</p>
      <ul style="margin: 0; padding-left: 20px; line-height: 2; color: var(--c-text-slate-600);">
        <li>後端將 <code>actionPath</code> 改為正確格式（<code>/模組/頁面Action.do</code>）</li>
        <li>前端建立對應路由檔案（例如 <code>src/private/test/tst001a01/index.vue</code>）</li>
        <li>前端 <code>src/router/index.js</code> 的 <code>authPaths</code> 加入新模組前綴</li>
        <li><strong>必須重新登入</strong>以刷新 Local Storage 中的 permissions 快取</li>
      </ul>
    </div>

    <!-- 程式碼位置速查 -->
    <div style="margin-bottom: 0;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">主要程式碼位置速查</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>元件</th><th>路徑</th></tr></thead>
          <tbody>
            <tr><td>安全設定入口</td><td><code>config/SecurityConfig.java</code></td></tr>
            <tr><td>JWT 解析 Filter</td><td><code>config/filter/JwtTokenFilter.java</code></td></tr>
            <tr><td>URI 權限 Filter</td><td><code>config/filter/WebUriAuthorizationFilter.java</code></td></tr>
            <tr><td>授權核心 Service</td><td><code>service/AuthorizationService.java</code></td></tr>
            <tr><td>使用者載入 Service</td><td><code>service/AuthenticationService.java</code></td></tr>
            <tr><td>使用者詳細資料模型</td><td><code>model/AccountDetails.java</code></td></tr>
            <tr><td>角色 Enum</td><td><code>enumeration/Role.java</code></td></tr>
            <tr><td>免驗證路徑清單</td><td><code>Constants.java</code></td></tr>
            <tr><td>頁面主檔 Entity</td><td><code>entity/RdsysPermission.java</code></td></tr>
            <tr><td>角色權限對應 Entity</td><td><code>entity/RdsysPermissionUser.java</code></td></tr>
            <tr><td>角色權限查詢（核心 SQL）</td><td><code>repository/impl/RdsysPermissionRepositoryCustImpl.java</code></td></tr>
            <tr><td>角色權限對應查詢</td><td><code>repository/impl/RdsysPermissionUserRepositoryCustImpl.java</code></td></tr>
            <tr><td>帳號角色查詢</td><td><code>repository/AccountRepository.java → selectRolesByAccount</code></td></tr>
            <tr><td>帳號功能設定 Entity</td><td><code>entity/RdsysPermissionSetup.java</code></td></tr>
            <tr><td>頁面主檔 Repository</td><td><code>repository/RdsysPermissionRepository.java</code></td></tr>
            <tr><td>權限管理後台 Service</td><td><code>service/adm/Adm011b04Service.java</code></td></tr>
            <tr><td>權限管理後台 Controller</td><td><code>controller/adm/Adm011b04Controller.java</code></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 資料關聯圖 -->
    <div style="margin-bottom: 0;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">資料關聯圖</h3>
      <pre style="background: var(--c-bg-slate-50); color: var(--c-text-slate-800); border: 1px solid var(--c-border-slate-200); border-radius: 8px; padding: 16px; overflow-x: auto; font-size: 0.82rem; line-height: 1.8;">ACCOUNT（使用者帳號）
  │ accType
  ├── RDSYS_USER_TO_RXLE（附加角色）
  │     └── accType
  │
  └──── Role Enum（-1, 2, 3, 4, 11, 14, 17, 18, 23, 29, 30...）
              │ accType = USER_TYPE
              │
              ▼
        RDSYS_PERMISSION_USER
          ├── PERMISSION_SN ──→ RDSYS_PERMISSION.SN
          ├── USER_TYPE
          ├── ACCOUNT（'NULL'=角色預設 / 具體帳號=個人特殊權限）
          └── START_TIME / STOP_TIME
                    │
                    ▼
              RDSYS_PERMISSION（頁面主檔）
                ├── SN
                ├── FUNC_CODE（前6碼用於後端 URI 比對）
                ├── ACTION_PATH（前端路由，格式 /module/pageAction.do）
                ├── PARENT_SN（樹狀結構）
                └── VISIBILITY（全域開關）</pre>
    </div>

  </div>
</template>
