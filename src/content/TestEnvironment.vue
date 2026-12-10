<template>
  <div>
    <p class="muted" style="margin-bottom: 24px;">確認測試網址、API 文件、部署狀態。</p>

    <!-- 測試環境網址 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">測試環境網址</h3>
      
      <div class="table-wrap" style="margin-bottom: 24px;">
        <table>
          <thead>
            <tr>
              <th>環境</th>
              <th>網址</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>新系統 SIT</strong></td>
              <td><a href="http://104.199.242.70/" target="_blank" style="color: var(--c-text-indigo-600);">http://104.199.242.70/</a></td>
            </tr>
            <tr>
              <td><strong>新系統 UAT</strong></td>
              <td><a href="http://34.80.125.220/" target="_blank" style="color: var(--c-text-indigo-600);">http://34.80.125.220/</a></td>
            </tr>
            <tr>
              <td><strong>舊系統 SIT</strong></td>
              <td><a href="http://192.168.52.222:18080/MND_NCA/" target="_blank" style="color: var(--c-text-indigo-600);">http://192.168.52.222:18080/MND_NCA/</a></td>
            </tr>
            <tr>
              <td><strong>舊系統 UAT</strong></td>
              <td><a href="http://192.168.52.222:8080/MND_NCA/" target="_blank" style="color: var(--c-text-indigo-600);">http://192.168.52.222:8080/MND_NCA/</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">板橋新增 UAT：四組分期測試環境（2026-12-01）</h3>
      <p class="muted" style="margin-bottom: 16px;">2026-12-01 使用者已逐一測試並確認下列四個前端網址可連線。後端 API 使用 HTTP 8080、不加 /api。這批是板橋 UAT，不是資服司 RDSSUAT。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>前端包／本地 env</th><th>前端網站（HTTP 80）</th><th>後端 API Base URL</th><th>預期 DB</th><th>資料時間點</th><th>適用模組</th></tr></thead>
          <tbody>
            <tr><td><code>rdss0101f1</code></td><td><a href="http://35.221.206.17/" target="_blank" rel="noopener noreferrer" style="color: var(--c-text-indigo-600);">http://35.221.206.17/</a></td><td><code>http://34.81.189.203:8080</code></td><td><code>rdss_0101</code></td><td>1/1</td><td>管考獎懲</td></tr>
            <tr><td><code>rdss0415f2</code></td><td><a href="http://34.80.114.33/" target="_blank" rel="noopener noreferrer" style="color: var(--c-text-indigo-600);">http://34.80.114.33/</a></td><td><code>http://35.236.179.123:8080</code></td><td><code>rdss_0415</code></td><td>4/15</td><td>甄選作業、管考獎懲</td></tr>
            <tr><td><code>rdss0620f3</code></td><td><a href="http://34.80.232.15/" target="_blank" rel="noopener noreferrer" style="color: var(--c-text-indigo-600);">http://34.80.232.15/</a></td><td><code>http://35.201.182.147:8080</code></td><td><code>rdss_0620</code></td><td>6/20</td><td>員額作業、成效管理</td></tr>
            <tr><td><code>rdss0924f4</code></td><td><a href="http://34.80.133.176/" target="_blank" rel="noopener noreferrer" style="color: var(--c-text-indigo-600);">http://34.80.133.176/</a></td><td><code>http://35.201.146.142:8080</code></td><td><code>rdss_0924</code></td><td>9/24</td><td>役男管理</td></tr>
          </tbody>
        </table>
      </div>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li>「適用模組」是各模組測試要用的資料時間點（2026-11-26、11-27 彙整）：管考獎懲分 1/1 與 4/15 兩個時間點；員額作業要測原用人、績優單位的申請時，先在 6/20 這一組把成效回報做完。國民年金要用上半年的資料、基金薪資要用月初的資料，這兩項還沒有指定用哪一組，測之前先確認；出境不受資料日期影響，四組都可以測。</li>
        <li>f3 前端正確位址為 <code>34.80.232.15</code>；前次清單誤寫的 <code>34.80.23.125</code> 不使用。前端網址不加 8080。</li>
        <li>本地四個 <code>.env.rdss…</code> 的 <code>VITE_API_BASE_URL</code> 與 <code>VITE_API_BASE_URL_V2</code> 均指定對應後端的 <code>:8080</code>，不加 <code>/api</code>。env 保留本地並排除 Git。</li>
        <li>建置時載入對應 env 的值，再執行 <code>npm run build:uat</code>，保留 <code>mode=uat</code>、<code>VITE_NODE_ENV=uat</code> 與閒置逾時設定；不要直接以四個新名稱作 Vite mode。</li>
        <li>DB 由後端／SE 設定，前端 env 只選 API。表中 DB 是指定配對，仍須在後端驗證實際連線。</li>
        <li>資料選用：員額、成效用 0620；甄選、國民年金優先用 0415；管考依情境用 0101／0415；役男用 0924。成效須先填完，原用人單位、績優單位才能接續新年度員額申請。資料年份須另確認。</li>
        <li>基金薪資需月初資料，確切 DB 待確認；出境不受資料日期影響，依問題情境選庫。國民年金上半年資料皆可，考量 6/20 可能太晚，優先用 0415。</li>
        <li>2026-12-01 下載四包已核對新版 API 為本表 8080 位址；舊版 API base 未設定，為相對網址，與本地兩組明確設定不同。使用者已確認四個前端網址可連，不延伸視為全部功能或 DB 配對已驗證。</li>
        <li>下載包名稱雖為 <code>rdssuat…</code>，本批仍屬板橋 UAT；不可因檔名套用資服司 reverse proxy 設定。11/30 的後端 80 port 舊包不作為 8080 新版。</li>
        <li>上表「適用模組」是 2026-11 彙整的版本。2026-12 UAT 複測各模組用哪一天的資料，以下一段的對應表為準。</li>
      </ul>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">各模組測試用的資料日期（2026-12 UAT 複測，12/11～12/21）</h3>
      <p class="muted" style="margin-bottom: 16px;">來源：2026-12-10 取得的「研替向上專案驗測安排（預計時程 12/11～12/21）」。管考獎懲那份安排沒有列，沿用 2026-11 彙整的日期；服勤、服契算在員額模組內。要倒哪一天的資料由 SE 決定。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>資料日期</th><th>適用模組</th><th>板橋對應的資料庫</th><th>同一天的業務身分（角色表）</th></tr></thead>
          <tbody>
            <tr><td>1/1</td><td>管考獎懲、基金</td><td><code>rdss_0101</code></td><td>已重載（2026-12-10）</td></tr>
            <tr><td>4/15</td><td>甄選、績優、入口；管考獎懲</td><td><code>rdss_0415</code></td><td>已重載（2026-12-10）</td></tr>
            <tr><td>6/20</td><td>員額（含服勤、服契）、成效</td><td><code>rdss_0620</code></td><td>已重載（2026-12-10）</td></tr>
            <tr><td>11/4</td><td>自創、役男報到</td><td>尚無，待準備</td><td>舊系統 11/4 的角色表已有；等日期副本備好後重載</td></tr>
            <tr><td>12/9</td><td>役男、出境、入口</td><td>尚無，待準備</td><td>尚無：要先取得舊系統 12/9 的角色表</td></tr>
            <tr><td>9/24</td><td>這一輪沒有排（2026-11 彙整時是役男）</td><td><code>rdss_0924</code></td><td>已重載（2026-12-10）</td></tr>
          </tbody>
        </table>
      </div>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li>複測順序：員額 → 甄選 → 役男 → 獨立模組。員額核配沒完成不進甄選；成效要先填完，原用人單位、績優單位才能接續新年度員額申請。</li>
        <li>一個日期的資料要三樣都做完才算完整：倒好那一天的資料、18 張不覆蓋表用板橋 SIT 的版本回填、業務身分用舊系統同一天的角色表重載（<code>PERM-20261210-011</code>，見第 17、20 章）。少了第三樣，報表會少列單位、役男身分會對不上。</li>
        <li>要用新的資料日期時，先取得舊系統那一天的角色表 <code>NCA_USER_TO_ROLE</code>，再照同一套做。</li>
        <li>板橋 UAT（<code>rdss_n</code>）目前的資料雖然也是 11/4，但它是板橋 UAT，不當作這張表的日期副本；11/4 要另外準備一份。</li>
        <li>國民年金要用上半年的資料；出境不受資料日期影響，這一輪排在 12/9 那一份。</li>
      </ul>
    </div>

    <!-- Swagger 連結 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">Swagger 連結</h3>
      
      <div class="callout" style="margin-bottom: 16px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="color: var(--c-text-amber-800); margin: 0;">
          <strong>📌 注意：</strong>目前都使用新版為主
        </p>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>版本</th>
              <th>連結</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>新版</strong></td>
              <td><a href="http://35.194.171.114/swagger-ui/index.html#/" target="_blank" style="color: var(--c-text-indigo-600);">http://35.194.171.114/swagger-ui/index.html#/</a></td>
            </tr>
            <tr>
              <td><strong>舊版</strong></td>
              <td><a href="http://104.199.242.70:443/swagger-ui/index.html" target="_blank" style="color: var(--c-text-indigo-600);">http://104.199.242.70:443/swagger-ui/index.html</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 前端串接 API 注意事項 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">前端串接 API 須注意</h3>
      
      <article class="card" style="background: var(--c-bg-blue-50); border-color: var(--c-border-blue-300);">
        <ol style="margin: 0; padding-left: 20px; line-height: 2;">
          <li><strong>Swagger 上是否有該 API？</strong></li>
          <li><strong>Swagger 上測試是否成功？</strong></li>
          <li><strong>實際串接後是否成功？確認 request 是否有符合規範？</strong></li>
        </ol>
      </article>
    </div>

    <!-- 後端製作 API 注意事項 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">後端製作 API 須注意</h3>
      
      <article class="card" style="background: var(--c-bg-green-50); border-color: var(--c-border-green-300);">
        <ol style="margin: 0; padding-left: 20px; line-height: 2;">
          <li><strong>是否完善相關邏輯？</strong></li>
          <li><strong>Swagger 自行測試是否成功？</strong></li>
          <li><strong>若測試成功才通知前端進行串接!</strong></li>
        </ol>
      </article>
    </div>

    <!-- 部署注意事項 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">部署注意事項</h3>
      
      <article class="card" style="background: var(--c-bg-red-50); border-color: var(--c-border-red-300);">
        <p style="margin: 0; font-size: 1.05rem; color: var(--c-text-red-800);">
          <strong>⚠️ 前端 及 後端都要各自上 jenkins 確認自己上版是否成功</strong>
        </p>
      </article>
    </div>
  </div>
</template>
