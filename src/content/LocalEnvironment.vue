<template>
  <div>
    <p class="muted" style="margin-bottom: 16px;">
      地端啟動後端 API 時，使用 Spring Profile 選擇 SIT 或 UAT 資料庫；切換環境不應修改 datasource 本身。
    </p>

    <div class="callout" style="margin-bottom: 24px; background: var(--c-bg-blue-50); border-color: var(--c-border-blue-300);">
      <p style="color: var(--c-text-blue-800); margin: 0;">
        <strong>快速結論：</strong>地端測 SIT 資料使用 <code>local</code>；地端測 UAT 資料使用
        <code>localuat</code>。兩者都以 <code>--server.port=8081</code> 啟動，前端
        <code>.env.dev</code> 指向 <code>http://localhost:8081/</code>。
      </p>
    </div>

    <p class="muted" style="margin-bottom: 24px;">
      2026-12-01：板橋新增四組分期 UAT 的網站／API／DB 配對請見「測試環境」章節。
      前端 HTTP 80、後端 API HTTP 8080，不加 /api；前端 env 不能切 DB，既有 local／localuat 也不會自動改連日期 DB。
      四份 env 留本地，載入各份設定後仍以 build:uat 建置。
    </p>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">Profile 與資料庫對照</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>用途</th><th>Profile</th><th>DB</th><th>地端 Port</th></tr>
          </thead>
          <tbody>
            <tr><td>SIT 測試資料</td><td><code>local</code></td><td><code>rdss</code></td><td><code>8081</code></td></tr>
            <tr><td>UAT 測試資料</td><td><code>localuat</code></td><td><code>rdss_n</code></td><td><code>8081</code></td></tr>
            <tr><td>正式／內網環境</td><td><code>prod</code>／<code>rdssuat</code></td><td>內網 DB</td><td>⛔ 地端禁用</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">啟動前先備妥金鑰（2026-11-24 起必做）</h3>
      <p style="margin: 0 0 10px;">
        <code>application-local.yml</code>、<code>application-localuat.yml</code> 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入，設定檔內不再有值。
        <strong>沒有備妥金鑰就啟動，會連不上資料庫或登入失敗。</strong>
      </p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>環境變數</th><th>用途</th></tr></thead>
          <tbody>
            <tr><td><code>JASYPT_ENCRYPTOR_PASSWORD</code></td><td>解開設定檔內 <code>ENC(...)</code> 加密值</td></tr>
            <tr><td><code>SPRING_DATASOURCE_PASSWORD</code></td><td>資料庫密碼</td></tr>
            <tr><td><code>JWT_SECRET</code></td><td>登入 token 簽章金鑰</td></tr>
          </tbody>
        </table>
      </div>
      <ol style="line-height: 1.9; padding-left: 1.25rem; margin-top: 14px;">
        <li>
          <strong>向技術負責人索取 <code>set-secrets-local.bat</code>。</strong>
          金鑰不放版控、不寫進本規範，只能跟技術負責人拿；不要自己猜值，也不要從別的環境複製。
        </li>
        <li>
          把檔案放到 <code>rdss_backend_api_new\scripts\set-secrets-local.bat</code>（同資料夾有
          <code>set-secrets-local.bat.example</code> 可對照格式）。
        </li>
        <li>
          要用 Run and Debug（<code>F5</code>）啟動的人，再建立 <code>rdss_backend_api_new\.env</code>，把 bat 裡三個變數抄成
          <code>KEY=VALUE</code> 格式：<strong>不加 <code>set</code>、不加引號</strong>。
        </li>
      </ol>
      <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 8px; padding: 14px; overflow-x: auto; font-size: 0.82rem; line-height: 1.7; margin-top: 10px;">JASYPT_ENCRYPTOR_PASSWORD=&lt;與 bat 相同&gt;
SPRING_DATASOURCE_PASSWORD=&lt;與 bat 相同&gt;
JWT_SECRET=&lt;與 bat 相同&gt;</pre>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-amber-50); border-color: var(--c-border-amber-300);">
        <p style="color: var(--c-text-amber-800); margin: 0 0 8px;">
          <code>scripts/set-secrets-*.bat</code> 與 <code>.env</code> 都已列入 <code>.gitignore</code>，<strong>不得用 <code>git add -f</code> 加入版控</strong>，
          也不要貼到 Jira、Teams 群組或任何文件。
        </p>
        <p style="color: var(--c-text-amber-800); margin: 0;">
          <code>.env</code> 與 <code>set-secrets-local.bat</code> 的值要一致；技術負責人通知換金鑰時兩個檔都要改。
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">正確操作順序：前端指向 8081，再由後端選 DB</h3>
      <ol style="line-height: 1.9; padding-left: 1.25rem;">
        <li>先完成上一節「啟動前先備妥金鑰」。</li>
        <li>
          前端確認 dev mode 的 <code>VITE_API_BASE_URL_V2</code> 為 <code>http://localhost:8081/</code>：
          可修改 <code>rdss_front/.env.dev</code>；若本機另有 <code>.env.dev.local</code>，Vite 會以後者為準，兩者不可互相矛盾。
        </li>
        <li>以前端 dev mode 啟動（<code>npm run dev</code>）；前端所有 API 會送到本機後端 8081。</li>
        <li>
          後端按 <code>Ctrl+Shift+D</code> 開啟 Run and Debug，下拉選擇：
          <code>RDSS-SIT資料</code>（<code>local</code>／<code>rdss</code>）或
          <code>RDSS-UAT資料</code>（<code>localuat</code>／<code>rdss_n</code>），再按 <code>F5</code>。
        </li>
        <li>需要切換 DB 時，先停止後端，再改選另一組 configuration 並重新按 <code>F5</code>；前端仍維持指向 8081，不必跟著切 URL。</li>
      </ol>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-green-50); border-color: var(--c-border-green-300);">
        <p style="color: var(--c-text-green-800); margin: 0;">
          <strong>責任界線：</strong><code>.env.dev</code> 只決定「前端呼叫哪個後端位址」，不決定 DB；
          <code>launch.json</code> 的 <code>--spring.profiles.active</code> 才決定後端連哪個 DB。
        </p>
        <p style="color: var(--c-text-green-800); margin: 8px 0 0;">
          後端 <code>launch.json</code> 以 <code>args</code> 傳入 profile 與 port，以 <code>envFile</code> 載入
          <code>rdss_backend_api_new/.env</code> 的三個金鑰。後端這個 <code>.env</code> 與前端的 <code>rdss_front/.env.dev</code>
          是兩個檔案、用途不同，不要混用。
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">VS Code 啟動方式</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>入口</th><th>使用設定</th><th>適合情境</th></tr></thead>
          <tbody>
            <tr>
              <td>Spring Boot Dashboard 播放鍵</td>
              <td>符合專案的第一組 <code>launch.json</code> configuration</td>
              <td>長時間固定測同一環境</td>
            </tr>
            <tr>
              <td>Run and Debug／F5</td>
              <td>下拉選擇的 configuration</td>
              <td>臨時切換 SIT／UAT</td>
            </tr>
            <tr>
              <td><code>scripts\start-local.bat</code>（備用）</td>
              <td>固定 <code>local</code>（SIT 資料）；會先載入同資料夾的 <code>set-secrets-local.bat</code></td>
              <td>不能下中斷點；要 UAT 資料請用 Run and Debug</td>
            </tr>
          </tbody>
        </table>
      </div>
      <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 8px; padding: 14px; overflow-x: auto; font-size: 0.82rem; line-height: 1.7; margin-top: 14px;">SIT：--spring.profiles.active=local --server.port=8081
UAT：--spring.profiles.active=localuat --server.port=8081
兩組都加 "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"</pre>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-amber-50); border-color: var(--c-border-amber-300);">
        <p style="color: var(--c-text-amber-800); margin: 0;">
          Dashboard 播放鍵<strong>永遠只跑第一組</strong>，下拉選了也不會生效。要臨時切換環境一律走
          <code>Ctrl+Shift+D</code> → 下拉選 → <code>F5</code>。
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">首次設定 launch.json</h3>
      <ol style="line-height: 1.9; padding-left: 1.25rem;">
        <li>按 <code>Ctrl+Shift+D</code> 開啟 Run and Debug 面板。</li>
        <li>沒有下拉選單時 → 點「<strong>建立 launch.json 檔案</strong>」→ 選 <strong>Java</strong>。</li>
        <li>把範本內容整份覆蓋進 <code>backend_new/.vscode/launch.json</code>。</li>
        <li>確認 <code>projectName</code> 與本機 Java 專案名稱相符（預設 <code>rdss-backend-api-new</code>）。</li>
        <li>
          <strong>兩組都必須有 <code>envFile</code></strong>，指向 <code>rdss_backend_api_new/.env</code>（內容見「啟動前先備妥金鑰」）。
          <div style="margin-top: 4px; color: var(--c-text-slate-500);">
            兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback，少了 <code>envFile</code> 會連不上資料庫、登入拿不到有效 token。
            <strong>不要改 yml 補預設值</strong>：Fortify 要求設定檔不得有明碼金鑰。
          </div>
        </li>
        <li>
          <code>envFile</code> 指向的檔案不存在時 VS Code 不會報錯，只會讓金鑰變成空值；啟動失敗先確認 <code>.env</code> 路徑與內容。
        </li>
        <li>存檔後下拉選單即出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。</li>
      </ol>

      <p style="margin: 12px 0 0; color: var(--c-text-slate-600); font-size: 0.9rem;">
        📎 可直接取用的範本：點右上角<strong>下載規範MD檔</strong>，解壓後在 <code>assets/launch.json</code>
        （已去識別化，依檔內中文說明填入即可）
      </p>

      <div class="callout" style="margin-top: 14px; background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
        <p style="color: var(--c-text-red-800); margin: 0;">
          <strong>只放一份。</strong>若根目錄與 <code>backend_new</code> 底下同時有 <code>launch.json</code>，
          後者優先生效；兩份一旦不同步就會「以為在測 UAT、實際連到 SIT」，而且不會有任何錯誤訊息。
          建議只保留 <code>backend_new/.vscode/launch.json</code>。
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">前端地端啟動</h3>
      <ul style="line-height: 1.9; padding-left: 1.25rem;">
        <li><code>.env.dev</code> 的 <code>VITE_API_BASE_URL_V2</code> 指向 <code>http://localhost:8081/</code>。</li>
        <li>若存在 <code>.env.dev.local</code>，其值會覆蓋 <code>.env.dev</code>；請同步確認該檔也指向 8081。</li>
        <li>若 5173 被其他工具占用，可用 <code>npx vite --mode dev --port 5180</code>。</li>
        <li><code>.env.dev</code> 是 Git 追蹤檔，地端暫時修改不可跟著推版；<code>.env.dev.local</code> 符合現有 <code>*.local</code> 忽略規則，可用於保留本機覆寫值。</li>
      </ul>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-orange-50); border-color: var(--c-border-orange-400);">
        <p style="color: var(--c-text-orange-800); margin: 0;">
          <strong>上板警示：</strong><code>.env.dev</code> 僅供 dev／地端測試使用。個人為連接本機 8081 所做的暫時修改，
          未經團隊確認不得擅自 commit、push 或隨版本上板；送版前必須以 <code>git status</code>／差異內容再次確認排除。
        </p>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">DB 連線字串參數（2026-12-17 起）</h3>
      <p style="margin: 0 0 10px;">
        各 profile 的 <code>spring.datasource.url</code> 除了主機與 <code>database=</code> 之外，<strong>連線參數一律相同</strong>：
      </p>
      <pre style="background: var(--c-bg-slate-800); color: var(--c-text-slate-100); border-radius: 8px; padding: 14px; overflow-x: auto; font-size: 0.82rem; line-height: 1.7; margin: 0 0 14px;">encrypt=true;trustServerCertificate=true;rewriteBatchedStatements=true;datetimeParameterType=datetime</pre>
      <ol style="line-height: 1.9; padding-left: 1.25rem;">
        <li>
          <strong>不得加 <code>selectMethod=cursor</code>。</strong>
          加了之後，SQL Server JDBC driver 會把每個 SELECT 都改用伺服器游標執行，<code>SELECT NEXT VALUE FOR</code>
          每次會吃掉 2 個序號、程式只拿到第 2 個，全系統用 sequence 取的號都會跳號（只跳號、不重複）。一般查詢也會變慢、大查詢容易逾時。
        </li>
        <li>
          <strong>新增 profile 不要整份複製舊檔就算完成。</strong>
          連線字串裡每個參數都要知道用途；查不出用途的參數先問技術負責人，不要照抄。
        </li>
        <li>
          <strong>問題只在某個環境發生、SIT 重現不出來時，先比對兩邊 profile 的設定差異</strong>（連線字串、port、金鑰來源等），再查程式。
        </li>
      </ol>
      <div class="callout" style="margin-top: 14px; background: var(--c-bg-amber-50); border-color: var(--c-border-amber-300);">
        <p style="color: var(--c-text-amber-800); margin: 0 0 8px;">
          <strong>踩雷紀錄（KAN-2456）：</strong>專案第一版設定檔就帶著 <code>selectMethod=cursor</code>，之後新增的 profile 都是複製前一份，參數一路沿用。
          <code>sit</code>、<code>local</code> 在 09-08 修查詢逾時時拿掉了，其他環境沒跟著拿，所以板橋 SIT 一直測不出來，到資服司 UAT 報名序號跳號（2、4）才發現。
          2026-12-17 已把全部 profile 的這個參數拿掉。
        </p>
        <p style="color: var(--c-text-amber-800); margin: 0;">
          上版後如果還是跳號，代表那台主機用環境變數覆蓋了 yml 的連線字串，要請維運確認主機設定。
        </p>
      </div>
    </div>

    <div class="callout" style="background: var(--c-bg-red-50); border-color: var(--c-border-red-400);">
      <p style="color: var(--c-text-red-800); margin: 0 0 8px 0;"><strong>禁止事項</strong></p>
      <ul style="color: var(--c-text-red-800); margin: 0; padding-left: 20px; line-height: 1.8;">
        <li>地端禁止使用 <code>prod</code>／<code>rdssuat</code>。</li>
        <li>任何 profile 的連線字串都不得加 <code>selectMethod=cursor</code>。</li>
        <li>不要為切換環境修改 <code>application-{profile}.yml</code> datasource。</li>
        <li>Dashboard 不支援用 <code>${input:...}</code> 彈出 profile 選單。</li>
        <li>不要把金鑰寫回 <code>application-{profile}.yml</code>，也不要 commit <code>set-secrets-*.bat</code>、<code>.env</code>；金鑰一律向技術負責人索取。</li>
      </ul>
    </div>
  </div>
</template>
