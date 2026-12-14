<template>
  <div>
    <p class="muted" style="margin-bottom: 24px;">
      使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（RDSYS_USER_OP_LOG）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 &gt; 帳號管理 &gt; 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。
    </p>

    <!-- 適用範圍 -->
    <div style="margin-bottom: 48px;">
      <h3 style="font-size: 1.25rem; margin-bottom: 20px; color: var(--text);">📋 適用範圍</h3>
      <div class="grid">
        <article class="card">
          <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--c-text-emerald-600);">後端：寫紀錄的程式都要照做</h4>
          <ul>
            <li>任何寫入 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">RDSYS_USER_OP_LOG</code> 的程式</li>
            <li><code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">LogService.createLog</code>、<code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">LogUtils.log</code>、直接組 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">RdsysUserOpLog</code></li>
          </ul>
        </article>
        <article class="card">
          <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--c-text-red-600);">前端：不產生、不寫死功能代碼</h4>
          <ul>
            <li>異動紀錄查詢的下拉內容由後端從紀錄表取出</li>
            <li>頁面不要自己放代碼清單</li>
          </ul>
        </article>
      </div>
      <p style="margin-top: 16px; color: var(--text); line-height: 1.8;">
        下拉內容 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。<strong>程式多寫出一種組合，下拉就多一列。</strong>
      </p>
    </div>

    <!-- 四條規則 -->
    <div style="margin-bottom: 48px;">
      <h3 style="font-size: 1.25rem; margin-bottom: 20px; color: var(--text);">🔢 四條規則</h3>

      <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">1. 功能代碼用查到的，不拿手邊的頁面代號來填</h4>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 12px;">
        <thead>
          <tr style="background: var(--c-bg-gray-100);">
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200); width: 60px;"></th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">寫法</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">例</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">✓</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">依規則 2 查到的功能代碼</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>ADM_0106</code>、<code>PTM_0309</code>、<code>RFM_0501</code>（舊系統有記）；<code>ADM_210B01</code>（舊系統沒有，權限表的代碼就是這個）</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">❌</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">直接拿 controller 的頁面代號／API 代號來填</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>ADM011B01</code>、<code>PTM032B01</code>、<code>QSP_042B07</code></td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">❌</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">兩種混寫</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>RFM032B01(RFM_0501)</code></td></tr>
        </tbody>
      </table>
      <p style="margin-bottom: 28px; color: var(--text); line-height: 1.8;">判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是「模組_四碼數字」，新系統才有的功能在權限表的代碼則有 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">ADM_210B01</code>、<code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">PNR_023B01</code> 這種格式，查到什麼就用什麼。</p>

      <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">2. 代碼與名稱的來源</h4>
      <p style="margin-bottom: 8px; color: var(--text);">依序判斷，逐條成立才往下：</p>
      <ol style="margin-bottom: 16px; line-height: 1.9; list-style: decimal; padding-left: 1.6em;">
        <li>舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">oldest\NCAEJB\src\nca\util\log\types\</code> 的 <code>FType*.java</code>（代碼與名稱）與 <code>LogType*.java</code>（操作行為）。</li>
        <li>舊系統沒記這個功能 → 代碼與名稱照權限表 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">RDSYS_PERMISSION</code> 的 <code>FUNC_CODE</code>／<code>NAME_TEXT</code>。</li>
        <li>兩邊都沒有 → 不自己編，提出來討論後補進本章。</li>
      </ol>
      <p style="margin-bottom: 8px; color: var(--text);">去哪裡查：</p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 12px;">
        <thead>
          <tr style="background: var(--c-bg-gray-100);">
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200); width: 100px;">來源</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">查法</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">舊系統</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">開 <code>oldest\NCAEJB\src\nca\util\log\types\FType&lt;模組&gt;.java</code>，用功能名稱找；操作行為看同目錄 <code>LogType&lt;模組&gt;.java</code></td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">權限表</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章</td></tr>
        </tbody>
      </table>
      <pre style="margin: 0 0 16px 0;">-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）
SELECT FUNC_CODE, NAME_TEXT, ACTION_PATH
  FROM dbo.RDSYS_PERMISSION
 WHERE NAME_TEXT LIKE N'%公文簽辦%';</pre>
      <div style="padding: 16px; background: var(--c-bg-amber-100); border-left: 4px solid var(--c-border-amber-500); border-radius: 8px; margin-bottom: 28px;">
        <p style="color: var(--c-text-amber-800); line-height: 1.8;">異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 <code style="background: var(--c-bg-amber-200); padding: 2px 6px; border-radius: 4px;">PTM_0309</code>，在權限表是 <code style="background: var(--c-bg-amber-200); padding: 2px 6px; border-radius: 4px;">PTM_0310</code>）。舊系統有記的功能<strong>一律照舊系統的紀錄寫法</strong>，新紀錄才會和歷史紀錄排在同一個代碼底下。</p>
      </div>

      <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">3. 功能名稱只寫功能名稱，動作寫在操作行為</h4>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 12px;">
        <thead>
          <tr style="background: var(--c-bg-gray-100);">
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">欄位</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">❌</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">✓</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">功能名稱 <code>FUNC_NAME</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">憑證啟用、憑證停用</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">工商憑證及自然人憑證設定</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">操作行為 <code>ACTION_TYPE</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">工商憑證及自然人憑證設定</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">工商憑證及自然人憑證設定-啟用、工商憑證及自然人憑證設定-停用</td></tr>
        </tbody>
      </table>
      <p style="margin-bottom: 28px; color: var(--text); line-height: 1.8;">新增、更新、刪除、啟用、停用、列印這類動作一律放 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">ACTION_TYPE</code>。</p>

      <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">4. 同一個功能代碼只配一個功能名稱</h4>
      <p style="color: var(--text); line-height: 1.8;">同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。</p>
    </div>

    <!-- 各欄位填什麼 -->
    <div style="margin-bottom: 48px;">
      <h3 style="font-size: 1.25rem; margin-bottom: 20px; color: var(--text);">📝 各欄位填什麼</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <thead>
          <tr style="background: var(--c-bg-gray-100);">
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">欄位</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">內容</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">例</th>
            <th style="text-align: left; padding: 8px; border: 1px solid var(--c-border-gray-200);">常見錯誤</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>FUNC_CODE</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">功能代碼</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">ADM_0203</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">寫成頁面代號</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>FUNC_NAME</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">功能名稱</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">系統帳號管理</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">塞進動作</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>ACTION_TYPE</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">做了什麼動作</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">帳號停用設定</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">寫成 UPDATE 或按鈕文字</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>ACTION_DETAIL</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">細節（改前改後、原因）</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">KAN-xxxx 測試停用</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">—</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>MAIN_TABLE</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">被異動的資料表</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">ACCOUNT</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">—</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>MAIN_KEYSTRING</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">被異動那筆資料的主鍵值</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">94T129</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">寫成整句說明，之後用主鍵查不到</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>USER_ACC</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><strong>登入的操作者</strong></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">NCA001</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">寫成被異動的帳號</td></tr>
          <tr><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);"><code>REMOTE_IP</code></td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">操作者 IP</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">—</td><td style="padding: 8px; border: 1px solid var(--c-border-gray-200);">—</td></tr>
        </tbody>
      </table>
      <div style="padding: 16px; background: var(--c-bg-amber-100); border-left: 4px solid var(--c-border-amber-500); border-radius: 8px;">
        <p style="color: var(--c-text-amber-800); line-height: 1.8;"><code style="background: var(--c-bg-amber-200); padding: 2px 6px; border-radius: 4px;">USER_ACC</code> 一律取登入者（controller 的 <code style="background: var(--c-bg-amber-200); padding: 2px 6px; border-radius: 4px;">authentication.getName()</code> 往下傳），不要用被異動的帳號代替。</p>
      </div>
    </div>

    <!-- 後端寫法 -->
    <div style="margin-bottom: 48px;">
      <h3 style="font-size: 1.25rem; margin-bottom: 20px; color: var(--text);">☕ 後端寫法</h3>
      <n-collapse style="margin-bottom: 24px;" default-expanded-names="example">
        <n-collapse-item name="example">
          <template #header>
            <span style="font-size: 1.1rem; font-weight: 600;">💡 範例</span>
          </template>
          <div style="margin-bottom: 20px;">
            <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者</h4>
            <pre style="margin: 0;">private static final String FUNC_CODE_MANAGE = "ADM_0203";
private static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";

logService.createLog(disableReason,            // actionDetail
        "帳號停用設定",                         // actionType
        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,
        account,                               // mainKeystring：被停用的帳號
        "ACCOUNT",                             // mainTable
        ip, operator);                         // operator：登入者</pre>
          </div>
          <div style="margin-bottom: 20px;">
            <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號</h4>
            <pre style="margin: 0;">logService.createLog(disableReason, "停用-確認送出",
        "ADM022B02", "使用者帳號管理",
        account, "ACCOUNT", ip, account);</pre>
          </div>
        </n-collapse-item>
      </n-collapse>
      <p style="color: var(--text); line-height: 1.8;">用列舉的模組（<code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">FTypeXXX</code>／<code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">LogTypeXXX</code> 搭配 <code style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px;">LogUtils.log</code>）同樣適用：FTypeXXX 的代碼與名稱照規則 2，LogTypeXXX 的第三個參數就是操作行為。</p>
    </div>

    <!-- 檢查清單 -->
    <div style="margin-bottom: 48px; padding: 20px; background: var(--c-bg-emerald-50); border-left: 4px solid var(--c-border-emerald-600); border-radius: 8px;">
      <h4 style="margin-bottom: 12px; color: var(--c-text-emerald-800); font-size: 1.1rem;">✅ 檢查清單</h4>
      <ul style="color: var(--c-text-emerald-800);">
        <li>FUNC_CODE 是照規則 2 查到的，不是順手填的頁面代號</li>
        <li>代碼與名稱查過舊系統 FType*／LogType*；舊系統沒有才用權限表</li>
        <li>動作寫在 ACTION_TYPE，FUNC_NAME 沒有「新增／啟用／停用」字樣</li>
        <li>同一個代碼在整個專案只有一種名稱</li>
        <li>USER_ACC 是登入者；MAIN_KEYSTRING 是主鍵值</li>
        <li>做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆</li>
      </ul>
    </div>

    <!-- 檢查 SQL -->
    <div style="margin-bottom: 48px;">
      <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text);">檢查有沒有寫出權限表查不到的代碼（板橋 SIT）</h4>
      <pre style="margin: 0 0 12px 0;">SELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME
  FROM dbo.RDSYS_USER_OP_LOG L
 WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)
 GROUP BY L.FUNC_CODE, L.FUNC_NAME
 ORDER BY L.FUNC_CODE;</pre>
      <p style="color: var(--text); line-height: 1.8;">2026-11-27 的結果是 8 列，都是舊系統自己的代碼：PTM_0603、PTM_0605、PTM_0607、PTM_0608、PTM_0610、PTM_0905、QSP_0107、QSP_0109。多出別的列時回規則 2 核對：舊系統 FType* 查得到就沒問題，查不到就是寫錯了。</p>
    </div>

    <!-- 現況 -->
    <div style="padding: 16px; background: var(--c-bg-gray-100); border-radius: 8px;">
      <h4 style="margin-bottom: 8px; font-size: 1rem; color: var(--text);">📌 現況（2026-11-27）</h4>
      <ul>
        <li>2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main c881057a3。</li>
        <li>板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在不覆蓋表清單）。</li>
        <li>2026-12-09 新增兩種操作行為（舊系統沒有，功能代碼沿用 <code>ADM_0213</code>／帳號功能權限設定）：<code>帳號權限儲存</code>、<code>系統權限資料重設</code>。只在「功能權限異動紀錄」（<code>ADM_0219</code>）顯示，「異動紀錄查詢」的清單與下拉都排除，見第 11 章。</li>
        <li>下拉仍有三個代碼各兩列（AEP_0302、PTM_0302、PTM_0304），是舊系統歷史紀錄本身就有兩個名稱，不處理。</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { NCollapse, NCollapseItem } from 'naive-ui'
</script>
