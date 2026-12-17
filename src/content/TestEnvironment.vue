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
            <tr><td>11/4</td><td>自創、役男報到</td><td>沒有專用的資料庫，借用現有的來做（見下一段）</td><td>舊系統 11/4 的角色表已有；做乾淨備份時重載</td></tr>
            <tr><td>12/9</td><td>役男、出境、入口</td><td>沒有專用的資料庫，借用現有的來做（見下一段）</td><td>尚無：要先取得舊系統 12/9 的角色表</td></tr>
            <tr><td>9/24</td><td>這一輪沒有排（2026-11 彙整時是役男）</td><td><code>rdss_0924</code></td><td>已重載（2026-12-10）</td></tr>
          </tbody>
        </table>
      </div>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li>複測順序：員額 → 甄選 → 役男 → 獨立模組。員額核配沒完成不進甄選；成效要先填完，原用人單位、績優單位才能接續新年度員額申請。</li>
        <li>一個日期的資料要三樣都做完才算完整：倒好那一天的資料、18 張不覆蓋表用板橋 SIT 的最新版本補上、業務身分用舊系統同一天的角色表重載（<code>PERM-20261210-011</code>，見第 17、20 章）。少了第三樣，報表會少列單位、役男身分會對不上。完整做法與順序見下一段第 1～6 步。</li>
        <li>要用新的資料日期時，先取得舊系統那一天的角色表 <code>NCA_USER_TO_ROLE</code>，再照同一套做。</li>
        <li>板橋 UAT（<code>rdss_n</code>）目前的資料雖然也是 11/4，但平常有人在上面測，直接備份出去不算乾淨備份；11/4 的乾淨備份要照下一段第 1～6 步做一份。</li>
        <li>國民年金要用上半年的資料；出境不受資料日期影響，這一輪排在 12/9 那一份。</li>
      </ul>
      <p style="margin: 16px 0 8px;"><strong>這一輪各日期的乾淨備份進度</strong>（狀態更新到 2026-12-14；規則是要用的前一個工作天做好）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 56px;">順序</th><th>資料日期</th><th>在哪個資料庫做</th><th>哪天要用</th><th>最晚哪天做好</th><th>狀態</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>6/20</td><td><code>rdss_0620</code></td><td>12/11、12/14 上午</td><td>12/11</td><td><strong>完成</strong></td></tr>
            <tr><td>2</td><td>11/4</td><td>借用</td><td>12/14 下午</td><td>12/14 上午</td><td><strong>完成</strong></td></tr>
            <tr><td>3</td><td>4/15</td><td><code>rdss_0415</code></td><td>12/15、12/16</td><td>12/14</td><td>還沒完成</td></tr>
            <tr><td>4</td><td>12/9</td><td>借用</td><td>12/21</td><td>12/18</td><td>還沒完成</td></tr>
            <tr><td>5</td><td>1/1</td><td><code>rdss_0101</code></td><td>12/21</td><td>12/18</td><td>還沒完成</td></tr>
            <tr><td>6</td><td>9/24</td><td><code>rdss_0924</code></td><td>這一輪沒有排</td><td>不急</td><td>還沒完成</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>板橋四組日期資料庫現在的內容是怎麼來的</strong>（2026-12-15 查板橋資料庫主機的還原紀錄）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>資料庫</th><th>資料日期</th><th>還原的備份檔是哪天備份的</th><th>哪天還原的</th></tr></thead>
          <tbody>
            <tr><td><code>rdss_0101</code></td><td>1/1</td><td>2026-10-12</td><td>2026-11-30</td></tr>
            <tr><td><code>rdss_0415</code></td><td>4/15</td><td>2026-11-02</td><td>2026-11-30</td></tr>
            <tr><td><code>rdss_0620</code></td><td>6/20</td><td>2026-11-02</td><td>2026-11-30；2026-12-11 14:20 用同一份重新還原</td></tr>
            <tr><td><code>rdss_0924</code></td><td>9/24</td><td>2026-10-05</td><td>2026-11-30</td></tr>
          </tbody>
        </table>
      </div>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li>四組都是整個資料庫還原一份備份檔。還原之後，資料表結構與資料庫內的帳號權限都回到備份當時，所以下一段第 1 步要補這兩件事。</li>
        <li>板橋資料庫主機上沒有 11/4、12/9 專用的資料庫。這兩個日期是借用現有資料庫做出乾淨備份，備份完就還回去，所以在板橋找不到一個固定的資料庫可以對照。</li>
        <li><strong>兩個環境的資料對不起來時，先確認對照的是不是同一個資料日期。</strong>資服司 UAT 現在是哪一天的資料，看最近一次回傳的「資服司還原確認表」。板橋 SIT（<code>rdss</code>）不是任何一個日期的乾淨資料。日期不同，筆數與內容本來就不一樣。</li>
        <li>同一個日期還對不起來，請 SE 在資服司跑唯讀查詢（只回筆數），跟板橋同一個日期的資料庫比。資服司環境一律找 SE，不找 DBA。</li>
        <li><strong>日期資料的用人單位地址是測試用的假資料</strong>，郵遞區號都是 100，依縣市統計只會出現臺北市一筆。要看多個縣市，用板橋 SIT 或板橋 UAT。</li>
        <li>發生過的例子收在本頁「資服司換資料流程與檢核表」最下面的「實際發生過的例子」。</li>
      </ul>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">資服司換資料流程與檢核表（2026-12-11 起）</h3>
      <article class="card" style="margin-bottom: 16px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 適用範圍：只適用「板橋做好的日期副本，整個資料庫備份後交給 SE 還原」這一種給資料的方式。</strong></p>
        <p style="margin: 0; color: var(--c-text-amber-800);">改用別的方式時（例如在資服司自己倒資料、只搬部分資料表、用檔案匯出匯入），這份流程不適用，要另外訂，不可以直接套用。</p>
      </article>
      <p style="margin-bottom: 12px;"><strong>十二個步驟缺一不可。</strong>任何一步沒有完成或沒有回報，就不算換好，不通知測試人員開始測。</p>
      <p style="margin-bottom: 12px;">做法：每個資料日期由 DBA 在板橋做一份「乾淨備份」（資料倒好、該補的都補完、還沒有人登入測過）。之後任何環境要換這個日期的資料，或測到一半要重來，都是還原這一份，不用重倒，也不用再執行任何 SQL。</p>
      <p style="margin-bottom: 12px;">乾淨備份是一個備份檔，不是一個資料庫。做的時候需要一個資料庫當工作的地方，備份出來之後留的是檔案；資料庫隨時可以倒成不同日期的資料，所以板橋不再為新的日期新建資料庫。</p>
      <p style="margin-bottom: 8px;"><strong>第一段：DBA 在板橋做乾淨備份（第 1～6 步）</strong></p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 48px;">步驟</th><th style="width: 90px;">誰做</th><th>做什麼</th><th>怎麼確認做完</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>DBA</td><td>在板橋倒好這個日期的資料。實際做法是整個資料庫還原那一天的備份檔，所以還原後要補兩件事：確認系統連線用的帳號進得去；補跑備份之後才加的改資料表結構的包</td><td>「有沒有被用過」那一句查出來的日期等於資料日期；「資料表欄位有沒有少」那一句回 0 筆</td></tr>
            <tr><td>2</td><td>DBA</td><td>18 張不覆蓋表，用板橋 SIT 的<strong>最新版本</strong>補上（平常就是資料庫 <code>rdss</code> 目前的內容）。不可以用舊的版本</td><td>驗收查詢第 02～08 項與最新版本記的數字相同</td></tr>
            <tr><td>3</td><td>DBA</td><td>執行「倒資料後密碼時間與排程總開關」包。要排在第 2 步之後（第 2 步會把排程總開關蓋回去）</td><td>該包的驗證結果是 PASS</td></tr>
            <tr><td>4</td><td>DBA</td><td>匯入舊系統同一天的角色表 <code>NCA_USER_TO_ROLE</code>，執行 <code>PERM-20261210-011</code> 重載業務身分</td><td>該包的驗證結果是 PASS</td></tr>
            <tr><td>5</td><td>DBA</td><td>在這份資料上跑「驗收查詢」與「資料表欄位有沒有少」，把結果存下來</td><td>有一份 29 項的結果；欄位那一句回 0 筆</td></tr>
            <tr><td>6</td><td>DBA</td><td><strong>第 1～5 步都做完、還沒有人登入測試之前</strong>就備份。備份檔留存，不刪。對照下面「交出去之前要全部符合」，全部符合就直接交給 SE。交的時候把「資服司還原確認表」的藍底格子填好一起給：資料日期、備份時間、18 張表版號、第 5 步 29 項結果的「值」那一欄；同一則訊息貼在群組。備份檔名照第 20 章的規則放 18 張表版號（例：<code>260620_乾淨備份_v1.bak</code>）</td><td>「交出去之前要全部符合」五項都符合。有一項不符合就不交，先回報負責人</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>第二段：SE 在資服司還原（第 7～12 步）</strong></p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 48px;">步驟</th><th style="width: 90px;">誰做</th><th>做什麼</th><th>怎麼確認做完</th></tr></thead>
          <tbody>
            <tr><td>7</td><td>SE</td><td>在資服司還原這份備份</td><td>備份檔的時間等於 DBA 給的備份時間（同一個日期可能留有較舊的備份檔）；檔名裡的 18 張表版號等於 DBA 通知的最新版號</td></tr>
            <tr><td>8</td><td>SE</td><td><strong>不執行「先清空固化18張表.sql」，不回填任何表，系統設定不整張換掉</strong>。DBA 的 <code>18張表_v1.sql</code> 這類檔案也不執行：<code>.bak</code> 裡的 18 張表已經是同一版</td><td>驗收查詢結果與 DBA 的相同，就代表沒有動過</td></tr>
            <tr><td>9</td><td>SE</td><td>重啟後端</td><td>後端啟動時間晚於還原時間</td></tr>
            <tr><td>10</td><td>SE</td><td>在資服司跑同一支「驗收查詢」</td><td><strong>29 項與 DBA 第 5 步的結果逐項相同</strong>（第 01 項資料庫名稱除外）</td></tr>
            <tr><td>11</td><td>SE</td><td>用一個管理帳號、一個單位帳號登入</td><td>兩個都進得去，選單有出來</td></tr>
            <tr><td>12</td><td>SE 回報，負責人或 SA 確認</td><td>回傳填好的「資服司還原確認表」。負責人或 SA 看過，才通知測試人員</td><td>確認表最下面顯示「完成，可以通知測試人員」</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>有沒有被用過</strong>（唯讀。第 6 步備份前跑一次；SE 懷疑拿到舊備份時也可以跑）：</p>
      <pre v-pre style="margin: 0 0 8px;"><code>SELECT MAX(ACTION_TIME) AS 最後一筆操作紀錄時間 FROM dbo.RDSYS_USER_OP_LOG;</code></pre>
      <p style="margin-bottom: 16px;">剛倒完的資料，這個時間會落在資料日期當天（例如 6/20 的資料是 6/20）。比資料日期晚，就代表倒完之後有人登入操作過，這份不能當乾淨備份。</p>
      <p style="margin-bottom: 8px;"><strong>資料表欄位有沒有少</strong>（唯讀。只有 DBA 在板橋跑；列出板橋 SIT 有、這個資料庫沒有的欄位，要回 0 筆。把 <code>rdss_0620</code> 換成要檢查的資料庫名稱，共兩處）：</p>
      <pre v-pre style="margin: 0 0 8px;"><code>SELECT st.name AS 表名, sc.name AS 欄位
FROM rdss.sys.columns sc
JOIN rdss.sys.tables st ON st.object_id = sc.object_id
JOIN rdss.sys.schemas ss ON ss.schema_id = st.schema_id
WHERE ss.name = 'dbo' AND st.name NOT LIKE 'ZZ%'
  AND st.name NOT LIKE '%[_]BAK[_]%' AND st.name &lt;&gt; 'sysdiagrams'
  AND NOT EXISTS (SELECT 1 FROM rdss_0620.sys.columns dc
                  JOIN rdss_0620.sys.tables dt ON dt.object_id = dc.object_id
                  JOIN rdss_0620.sys.schemas ds ON ds.schema_id = dt.schema_id
                  WHERE ds.name = 'dbo' AND dt.name = st.name AND dc.name = sc.name)
ORDER BY 1, 2;</code></pre>
      <p style="margin-bottom: 16px;">有回東西，就是還有改資料表結構的包沒補跑。目前已知要補的一包：<code>STUDENT_LIMIT_YEAR</code> 加 <code>LIMIT_YEAR_AFTER</code> 欄位。</p>
      <p style="margin-bottom: 8px;"><strong>交出去之前要全部符合</strong>（第 6 步，DBA 自己對照，不用等人看過）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>項目</th><th>要是多少</th></tr></thead>
          <tbody>
            <tr><td>驗收查詢第 05、06、29 項</td><td>0</td></tr>
            <tr><td>驗收查詢第 02～08 項</td><td>跟 18 張表最新版本記的數字相同</td></tr>
            <tr><td>資料表欄位有沒有少</td><td>0 筆</td></tr>
            <tr><td>最後一筆操作紀錄時間（「有沒有被用過」那一句）</td><td>資料日期當天</td></tr>
            <tr><td>6/20 那一份：<code>SELECT COUNT(*) FROM dbo.PLAN_ASK_SIGNUP WHERE YY = 116;</code></td><td>0</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>資服司還原確認表</strong>（Excel 一頁，每換一次資料用一份，是給 SE 照著做的提醒清單。藍底由 DBA 交備份時填好，黃底由 SE 還原後填，填完回傳；檔案向負責人索取）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 160px;">段落</th><th>內容</th></tr></thead>
          <tbody>
            <tr><td>這次換的資料</td><td>資料日期、備份時間、18 張表版號（DBA 填）；還原完成時間、執行人（SE 填）</td></tr>
            <tr><td>SE 還原後要做的事</td><td>第 7～12 步各一列，其中四列做完選「是」</td></tr>
            <tr><td>驗收查詢 29 項</td><td>DBA 的值由 DBA 先貼好，SE 把資服司的值整欄複製貼上，表格自動比對</td></tr>
            <tr><td>結果</td><td>自動顯示「完成，可以通知測試人員」或還差什麼</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>驗收查詢</strong>（唯讀。DBA 在板橋跑一次、SE 在資服司跑一次，兩邊的結果要一樣）：</p>
      <pre v-pre style="margin: 0 0 16px; max-height: 420px; overflow: auto;"><code>SELECT N'01 資料庫名稱' AS 項目, CONVERT(nvarchar(100), DB_NAME()) AS 值
UNION ALL SELECT N'02 頁面清單筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION
UNION ALL SELECT N'03 授權:整類規則筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT='NULL'
UNION ALL SELECT N'04 授權:個人授權筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT!='NULL'
UNION ALL SELECT N'05 授權:帳號欄是空值的筆數(要是 0)', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT IS NULL
UNION ALL SELECT N'06 授權指不到頁面的筆數(要是 0)', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER PU WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.SN=PU.PERMISSION_SN)
UNION ALL SELECT N'07 勾選簿筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_SETUP
UNION ALL SELECT N'08 角色表:功能角色筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE NOT IN (4,5,8,9,24,25)
UNION ALL SELECT N'09 角色表:業務身分筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE IN (4,5,8,9,24,25)
UNION ALL SELECT N'10 帳號筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.ACCOUNT
UNION ALL SELECT N'11 系統設定筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_CONFIG
UNION ALL SELECT N'12 系統代碼筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_CODE
UNION ALL SELECT N'13 信件範本筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.MAIL_TEMPLATE
UNION ALL SELECT N'14 排程定義筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.JOB_QUARTZ
UNION ALL SELECT N'15 輪播筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_CAROUSEL
UNION ALL SELECT N'16 輪播文字筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_CAROUSEL_TEXT
UNION ALL SELECT N'17 檔案管理筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_FILE_MANAGEMENT
UNION ALL SELECT N'18 待辦事項筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.TODO_LIST
UNION ALL SELECT N'19 單位對照表四張合計筆數', CONVERT(nvarchar(100), (SELECT COUNT(*) FROM dbo.CODE_UNIT_PROD)+(SELECT COUNT(*) FROM dbo.CODE_UNIT_RANGE1)+(SELECT COUNT(*) FROM dbo.CODE_UNIT_RANGE2)+(SELECT COUNT(*) FROM dbo.CODE_UNIT_COM))
UNION ALL SELECT N'20 信件筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.MAIL_INFO
UNION ALL SELECT N'21 待寄信件筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.MAIL_INFO WHERE STATUS='N'
UNION ALL SELECT N'22 目前員額申請年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='PA_YY'))
UNION ALL SELECT N'23 目前甄選作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='SE_YY'))
UNION ALL SELECT N'24 目前成效回報作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='REM_YY'))
UNION ALL SELECT N'25 目前管考計算研發成果年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='AEP_YY'))
UNION ALL SELECT N'26 目前受訓作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='TR_YY'))
UNION ALL SELECT N'27 寄信排程開關', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='SCHEDULE_JOB_MAIL_ENABLED'))
UNION ALL SELECT N'28 允許執行排程的主機', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE='SCHEDULE_RUN_HOST'))
UNION ALL SELECT N'29 狀態正常卻查不到任何權限的管理類帳號數(要是 0)', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.ACCOUNT A WHERE A.STATUS='1' AND A.ACC_TYPE IN (2,3,17,21,23) AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER PU WHERE PU.ACCOUNT=A.ACCOUNT) AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER PU WHERE PU.ACCOUNT='NULL' AND (PU.USER_TYPE=A.ACC_TYPE OR PU.USER_TYPE IN (-1,-2)))
ORDER BY 1;</code></pre>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li><strong>為什麼不能再清空。</strong>整個資料庫還原會把 18 張不覆蓋表一起換掉，以前才要在還原後清空、再用板橋 SIT 的版本回填。現在板橋交出去的備份裡，18 張表已經是回填好的版本，業務身分也已經重載；還原後再清空、用資服司手上較舊的表回填，權限資料就會變回舊的。</li>
        <li><strong>為什麼要在沒人測過之前備份。</strong>測過的資料庫備份出去，會帶著測試期間產生的資料，對方沒辦法從第一步開始測。</li>
        <li><strong>要重來就還原同一份。</strong>資服司測到一半要回到起點，SE 再還原一次同一份乾淨備份，從第 7 步做起。板橋的日期資料庫要重來，由 DBA 還原同一份。前提是那份備份檔名裡的 18 張表版號還是最新的；DBA 通知過有新版號，SE 就先跟 DBA 要新的備份，不再還原手上的舊檔。</li>
        <li><strong>板橋 SIT 的 18 張表有更新時，備份一次當最新版本。</strong>板橋 SIT（資料庫 <code>rdss</code>）的 18 張不覆蓋表任何一張有更新，負責人用第 20 章的制式訊息通知 DBA 改了哪張、為什麼改，並給一個版號（流水號 <code>v1</code>、<code>v2</code>…，2026-12-16 起）；DBA 把 18 張表備份一份當最新版本，檔名放版號，記錄備份日期時間、因為哪一次異動、檔案放在哪，並在 <code>rdss</code> 跑驗收查詢，把第 02～09 項、第 11～19 項的數字跟版號記在一起；DBA 當天通知 SE 新版號，SE 手上檔名不是這個版號的備份都不再還原；負責人在我方的異動紀錄記同一筆。舊版本留著不刪，但之後只用最新的。</li>
        <li><strong>乾淨備份什麼時候要更新。</strong>各日期的資料與 18 張表的最新版本分開管。權限或資料表結構改了，只更新 18 張表的最新版本，各日期的乾淨備份先不動。SE 跟 DBA 要某個日期的備份時（DBA 不用知道測試時程，SE 來要就是觸發點），DBA 看那份乾淨備份檔名裡的 18 張表版號：是最新版號就直接交；比較舊，才還原那份乾淨備份、重做第 2～6 步（有改資料表結構時先執行那一包），用最新版號命名新的備份，取代舊的。資料本身不用重倒，這一輪沒排到的日期不用動。</li>
        <li><strong>沒有專用資料庫的日期（目前是 11/4、12/9）。</strong>借用當下沒人在用的資料庫做第 1～6 步，備份完還回去。優先借四組日期資料庫（做完還原回它自己的乾淨備份）。板橋 UAT（<code>rdss_n</code>）也可以借，借之前先把它現在的內容備份起來，做完還原回去。板橋 SIT（<code>rdss</code>）排在最後：除了先備份、做完還原，還要先確認 18 張表已經有最新版本的備份，借的期間板橋 SIT 的後端要先停（它是排程主機，不停的話排程會跑，資料就不乾淨）。</li>
        <li><strong>第 3 步那一包鎖定了可以執行的資料庫名稱。</strong>目前只認四組日期資料庫。借板橋 UAT 或板橋 SIT 來做時，先告訴負責人，由 PG 出新版，否則執行會被擋下。</li>
        <li><strong>板橋 SIT、板橋 UAT 現在的內容直接備份出去，不算乾淨備份。</strong>這兩個環境平常都有人在測，備份出來會帶著測試資料。</li>
        <li><strong>系統設定不整張換。</strong>設定表裡有五個「目前年度」跟著資料日期走（驗收查詢第 22～26 項），整張換成別份會對不上。資服司需要用自己的值時，登入後到「系統管理 &gt; 系統參數設定」只改需要的那幾項。</li>
        <li><strong>寄信排程與排程主機先不要開。</strong>備份會帶著板橋的待寄信件（驗收查詢第 21 項），收件人可能是真實信箱。備份裡寄信排程是關的、排程主機是板橋的主機，所以原樣使用不會寄出；要在資服司開寄信之前，先把待寄信件處理掉。</li>
        <li><strong>程式版本另外確認。</strong>資料換好不代表程式是新版；頁面權限資料比程式新時，選單可能出現還打不開的項目。</li>
        <li>驗收查詢的項目有增減時，改這一頁；兩邊一律用這一頁的同一支。</li>
      </ul>
      <details style="margin-top: 16px; border: 1px solid var(--c-border-gray-200); border-radius: 8px; padding: 12px 16px; background: var(--c-bg-gray-50);">
        <summary style="cursor: pointer; font-weight: 600; color: var(--c-text-indigo-600);">實際發生過的例子（3 件，點開看）</summary>
        <div class="table-wrap" style="margin-top: 12px;">
          <table>
            <thead><tr><th style="width: 100px;">日期</th><th>發生什麼事</th><th>原因</th><th>怎麼處理、之後怎麼避免</th></tr></thead>
            <tbody>
              <tr><td>2026-12-11</td><td>資服司 UAT 還原 6/20 備份後，管理帳號與單位帳號登入出現「帳號尚未設定可使用的系統權限」。</td><td>還原後執行了清空腳本，並用先前留存的表回填，權限資料變回舊的。</td><td>重新還原、不清空、不回填後恢復正常。之後照第 8 步：還原後不清空、不回填。</td></tr>
              <tr><td>2026-12-11</td><td>資服司沒辦法從員額申請第一步開始測。</td><td>板橋 6/20 那一份 11/30 建好，12/1 起內部就在上面測試，12/10 才備份交給資服司。備份裡 116 年已經有 18 筆員額申請、審查已確認。</td><td>請 DBA 重做一份。之後每個日期都在沒人測過之前做乾淨備份。</td></tr>
              <tr><td>2026-12-15</td><td>資服司 UAT 的 11/4 資料，「用人單位區域分佈」報表只有臺北市一筆；開發在板橋 SIT 測有其他縣市。測試人員懷疑角色表與郵遞區號對照表兩邊不一致。</td><td>兩張表兩邊一致。日期資料的用人單位地址是測試用的假資料：地址都是「ＸＸ路999號」、郵遞區號都是 100，所以只會對到臺北市。板橋四組日期資料庫也一樣；板橋 SIT、板橋 UAT 是真實地址。</td><td>不是程式問題，也不是資料少帶，不用改。要看多個縣市，用板橋 SIT 或板橋 UAT。查法：請 SE 跑唯讀查詢，看用人單位的郵遞區號有幾種。</td></tr>
            </tbody>
          </table>
        </div>
      </details>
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
