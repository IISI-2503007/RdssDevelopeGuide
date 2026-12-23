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
        <li>一個日期的資料要三樣都做完才算完整：倒好那一天的資料、固化清單用板橋 SIT 的最新版本補上、業務身分用舊系統同一天的角色表重載（<code>PERM-20261210-011</code>，見第 17、20 章）。少了第三樣，報表會少列單位、役男身分會對不上。完整做法與順序見下一段第 1～6 步。</li>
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
        <li><strong>日期資料的用人單位地址是測試用的假資料</strong>，郵遞區號都是 100，依縣市統計只會出現臺北市一筆。要看多個縣市，用板橋 SIT（板橋 UAT 在 2026-12-17 重建後也是遮過的資料）。其他被遮的資料見下一段「哪些環境的個資是遮過的」。</li>
        <li>發生過的例子收在本頁「資服司換資料流程與檢核表」最下面的「實際發生過的例子」。</li>
      </ul>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">哪些環境的個資是遮過的（2026-12-23 查板橋資料庫）</h3>
      <p class="muted" style="margin-bottom: 16px;">下列有遮的環境，資料庫裡的個資已經換成假資料。頁面上看到「陳ＯＸ」「ＸＸ路999號」「02-1234-5678」這類內容，是資料本來就這樣，不是程式問題。是不是倒資料時一起做的、完整範圍有哪些，跟 DBA 確認中。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>環境</th><th>資料庫</th><th>個資</th></tr></thead>
          <tbody>
            <tr><td>板橋 SIT</td><td><code>rdss</code></td><td><strong>真實資料</strong></td></tr>
            <tr><td>板橋 UAT</td><td><code>rdss_n</code></td><td>遮過。2026-12-15 查時還是真實地址，2026-12-17 重建之後是遮過的</td></tr>
            <tr><td>板橋四組日期資料庫</td><td><code>rdss_0101</code>、<code>rdss_0415</code>、<code>rdss_0620</code>、<code>rdss_0924</code></td><td>遮過，遮法與板橋 UAT 相同</td></tr>
            <tr><td>資服司 UAT</td><td>—</td><td>2026-12-15 查 11/4 資料，用人單位地址是假資料；其他欄位沒有查過，要查請 SE 跑唯讀查詢</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>遮了哪幾類資料</strong></p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 260px;">資料</th><th>在有遮的環境會看到什麼</th></tr></thead>
          <tbody>
            <tr><td>人的姓名（帳號、役男、聯絡人、負責人、主管）</td><td>只留第一個字，例「陳ＯＸ」「林ＯＯ」；英文姓名例「MＯＯ」</td></tr>
            <tr><td>單位名稱、研發部門名稱</td><td>中間的字被換掉，例「(測)勤Ｏ國Ｘ科技股份有限公司」「研ＯＯ」</td></tr>
            <tr><td>地址</td><td>「ＸＸ里99鄰ＸＸ路999號」這類，或整欄都是「(100)臺北...」</td></tr>
            <tr><td>電話、手機、傳真</td><td><code>02-1234-5678</code>、<code>0987-654321</code>、<code>02-9876-5432</code></td></tr>
            <tr><td>Email</td><td><code>A.B.C@XXX.YYY.ZZZ</code></td></tr>
            <tr><td>郵局局號、郵局帳號</td><td><code>1234567</code></td></tr>
            <tr><td>護照號碼</td><td>已換掉，跟板橋 SIT 的值不同</td></tr>
            <tr><td>統編</td><td><code>PLAN_ASK_DATA</code>、<code>ACTIVITY_SESSION_SIGNUP</code> 是 <code>12345678</code>；<code>ACCOUNT_UNIT</code> 的統編沒有遮</td></tr>
            <tr><td>生日</td><td><code>STUDENT_RESUME_LOG</code>、<code>STUDENT_RESUME_HISTORY</code>、<code>WORK_PROOF</code> 的日一律是 1 號；<code>ACCOUNT_RESUME</code> 的生日沒有改</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>測試時要注意</strong></p>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li><strong>要比對真實的基本資料，只能用板橋 SIT。</strong>在有遮的環境比對姓名、地址、電話、Email，一定對不起來。</li>
        <li><strong>用姓名或單位名稱查詢、比對會對不上。</strong>同一個人在不同資料表的假姓名也可能不同（例如一邊是「測ＯＯ」，另一邊是「測ＯＸ」）。改用帳號查。</li>
        <li><strong>原本沒填的欄位也會有假值。</strong>例如帳號的傳真、支票寄送地址，在板橋 SIT 大多是空的，在有遮的環境每一筆都有值。「沒填」的情境在這些環境測不準。</li>
        <li>有遮的資料表與欄位明細（目前查到 51 張表）跟 DBA 確認中，確認後補在這一頁。現在要知道某張表有沒有遮，問負責人。</li>
      </ul>
    </div>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">資服司換資料流程與檢核表（2026-12-11 起；2026-12-17 開會改成 SE 自己套固化清單）</h3>
      <article class="card" style="margin-bottom: 16px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 適用範圍：SE 從 DBA 的 OneDrive 拿「日期乾淨備份」和「最新版固化清單」，在資服司正式環境還原、套用這一種給資料的方式。</strong>要在哪個資服司環境做，由 SE 判斷。</p>
        <p style="margin: 0; color: var(--c-text-amber-800);">改用別的方式時（例如在資服司自己倒資料、只搬部分資料表、用檔案匯出匯入），這份流程不適用，要另外訂，不可以直接套用。</p>
      </article>
      <p style="margin-bottom: 12px;"><strong>十四個步驟缺一不可。</strong>任何一步沒有完成或沒有回報，就不算換好，不通知測試人員開始測。</p>
      <p style="margin-bottom: 12px;">做法：每個資料日期由 DBA 在板橋做一份「乾淨備份」（資料倒好、該補的都補完、還沒有人登入測過），照日期放在 DBA OneDrive「MSSQL」底下。固化清單另外放在「MSSQL &gt; 固化處理」，一版一個資料夾（固化清單，見第 20 章）。SE 換資料時拿那個日期的乾淨備份＋版號最大的固化清單：還原 → 清空 18 張表 → 套固化清單 → 身分重載。18 張表有新版本時，各日期的乾淨備份不用重做。</p>
      <p style="margin-bottom: 12px;">乾淨備份是一個備份檔，不是一個資料庫。做的時候需要一個資料庫當工作的地方，備份出來之後留的是檔案；資料庫隨時可以倒成不同日期的資料，所以板橋不再為新的日期新建資料庫。</p>
      <p style="margin-bottom: 8px;"><strong>第一段：DBA 在板橋做乾淨備份（第 1～6 步）</strong></p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 48px;">步驟</th><th style="width: 90px;">誰做</th><th>做什麼</th><th>怎麼確認做完</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>DBA</td><td>在板橋倒好這個日期的資料。實際做法是整個資料庫還原那一天的備份檔，所以還原後要補兩件事：確認系統連線用的帳號進得去；補跑備份之後才加的改資料表結構的包</td><td>「有沒有被用過」那一句查出來的日期等於資料日期；「資料表欄位有沒有少」那一句回 0 筆</td></tr>
            <tr><td>2</td><td>DBA</td><td>固化清單，用板橋 SIT 的<strong>最新版本</strong>補上（資料庫 <code>rdss</code> 目前的內容，或「固化處理」底下版號最大的固化清單）。不可以用舊的版本</td><td>驗收查詢第 02～08 項與最新版固化清單資料夾裡的結果相同</td></tr>
            <tr><td>3</td><td>DBA</td><td>執行「倒資料後密碼時間與排程總開關」包。要排在第 2 步之後（第 2 步會把排程總開關蓋回去）</td><td>該包的驗證結果是 PASS</td></tr>
            <tr><td>4</td><td>DBA</td><td>匯入舊系統同一天的角色表 <code>NCA_USER_TO_ROLE</code>，執行 <code>PERM-20261210-011</code> 重載業務身分</td><td>該包的驗證結果是 PASS</td></tr>
            <tr><td>5</td><td>DBA</td><td>在這份資料上跑「驗收查詢」與「資料表欄位有沒有少」，把結果存下來</td><td>有一份 29 項的結果；欄位那一句回 0 筆</td></tr>
            <tr><td>6</td><td>DBA</td><td><strong>第 1～5 步都做完、還沒有人登入測試之前</strong>就備份。對照下面「交出去之前要全部符合」，全部符合就放進 OneDrive「MSSQL」底下這個日期的資料夾，三樣放一起：乾淨備份、第 5 步的 29 項結果、同一天的舊系統角色表（SE 第 9 步用）。備份檔留存，不刪，檔名不用放版號。放好在群組說一聲</td><td>「交出去之前要全部符合」五項都符合。有一項不符合就不放，先回報負責人</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>第二段：SE 在資服司正式環境還原、套固化清單（第 7～14 步）</strong></p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 48px;">步驟</th><th style="width: 90px;">誰做</th><th>做什麼</th><th>怎麼確認做完</th></tr></thead>
          <tbody>
            <tr><td>7</td><td>SE</td><td>從 DBA OneDrive「MSSQL」拿兩個地方的檔案：要換的那個日期的資料夾（乾淨備份、29 項結果、同一天的角色表）；「固化處理」底下<strong>版號最大</strong>的資料夾（固化清單、29 項結果），以及同一層的「先清空固化18張表.sql」。然後還原乾淨備份</td><td>資料庫可以連線；拿的固化清單資料夾是版號最大的那一個</td></tr>
            <tr><td>8</td><td>SE</td><td><strong>先執行「先清空固化18張表.sql」，再執行固化清單</strong>。只用版號最大的那一版，不用手上留存的舊檔</td><td>兩支都執行完、沒有錯誤</td></tr>
            <tr><td>9</td><td>SE</td><td>身分重載：把同一天的角色表匯入成 <code>dbo.ZZSRC_NCA_USER_TO_ROLE</code>，照 <code>PERM-20261210-011</code> 包的執行單執行（資料庫名、執行個體名換成資服司的值）；驗證通過後刪掉這張來源表</td><td>該包 <code>02_verification.sql</code> 的結果是 <code>PASS</code></td></tr>
            <tr><td>10</td><td>SE</td><td>重啟後端</td><td>後端啟動時間晚於第 9 步做完的時間</td></tr>
            <tr><td>11</td><td>SE</td><td>目前年度對回日期資料：先跑驗收查詢，第 22、23、26 項跟日期資料夾裡的結果不同的，登入後到「系統管理 &gt; 系統參數設定」的年度資訊改成日期資料的值。第 24、25 項畫面上沒有，不同就回報負責人</td><td>第 22～26 項與日期資料夾裡的結果相同</td></tr>
            <tr><td>12</td><td>SE</td><td>再跑一次「驗收查詢」，值貼進「資服司還原確認表」</td><td>確認表自動比對全部相同（哪幾項跟哪一份比，見下面「驗收查詢怎麼比」）</td></tr>
            <tr><td>13</td><td>SE</td><td>用一個管理帳號、一個單位帳號登入</td><td>兩個都進得去，選單有出來</td></tr>
            <tr><td>14</td><td>SE 回報，負責人或 SA 確認</td><td>回傳填好的「資服司還原確認表」。負責人或 SA 看過，才通知測試人員</td><td>確認表最下面顯示「完成，可以通知測試人員」</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>驗收查詢怎麼比</strong>（第 12 步。SE 套完固化清單後，29 項分別跟兩份結果比）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th>項目</th><th>跟哪一份比</th><th>不同代表什麼</th></tr></thead>
          <tbody>
            <tr><td>第 09、10、22～26 項</td><td>日期資料夾裡的 29 項結果</td><td>第 09 項：身分重載沒做或用錯日期的角色表；第 10 項：還原的不是這個日期；第 22～26 項：第 11 步年度沒對回</td></tr>
            <tr><td>第 02～04、07、08、11～19、27、28 項</td><td>固化清單資料夾裡的 29 項結果</td><td>固化清單沒套好，或套的不是最新版</td></tr>
            <tr><td>第 05、06、29 項</td><td>要是 0</td><td>權限資料不完整，帳號會登入不了</td></tr>
            <tr><td>第 01、20、21 項</td><td>不用比</td><td>資料庫名稱本來就不同；信件筆數在板橋 SIT 隨時會變</td></tr>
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
            <tr><td>驗收查詢第 02～08 項</td><td>跟最新版固化清單資料夾裡的結果相同</td></tr>
            <tr><td>資料表欄位有沒有少</td><td>0 筆</td></tr>
            <tr><td>最後一筆操作紀錄時間（「有沒有被用過」那一句）</td><td>資料日期當天</td></tr>
            <tr><td>6/20 那一份：<code>SELECT COUNT(*) FROM dbo.PLAN_ASK_SIGNUP WHERE YY = 116;</code></td><td>0</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>資服司還原確認表</strong>（Excel 一頁，每換一次資料用一份，是給 SE 照著做的提醒清單，SE 填完回傳；檔案向負責人索取）：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 160px;">段落</th><th>內容</th></tr></thead>
          <tbody>
            <tr><td>這次換的資料</td><td>資料日期、固化清單版號、還原完成時間、執行人</td></tr>
            <tr><td>SE 要做的事</td><td>第 7～14 步各一列，其中六列做完選「是」</td></tr>
            <tr><td>驗收查詢 29 項</td><td>三欄各貼一次：日期資料夾的結果、固化清單資料夾的結果、資服司第 12 步的結果。表格照「驗收查詢怎麼比」自動比對</td></tr>
            <tr><td>結果</td><td>自動顯示「完成，可以通知測試人員」或還差什麼</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>驗收查詢</strong>（唯讀。DBA 做乾淨備份、備份固化清單時各跑一次，結果放進各自的資料夾；SE 在資服司第 11、12 步跑。怎麼比見上面「驗收查詢怎麼比」）：</p>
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
        <li><strong>為什麼 SE 要先清空。</strong>固化清單是 18 張表的全部內容，不先執行「先清空固化18張表.sql」就直接執行，會出現重複資料或主鍵衝突。2026-12-11 資服司出問題是因為回填用了舊版（11/18 那份），不是因為清空；所以現在只用「固化處理」底下版號最大的那一版。</li>
        <li><strong>為什麼套完固化清單要身分重載。</strong>角色表 <code>RDSYS_USER_TO_RXLE</code> 在 18 張表裡，套完固化清單後整張是板橋 SIT 的內容；六種業務身分（用人單位、分支部門、產業訓儲替代役用人單位、研發替代役用人單位、受訓前役男、轉調役男）每個日期不同，要換回同一天的。沒做的話，單位帳號可能登入不了、報表會少列單位。</li>
        <li><strong>為什麼要對回年度。</strong>系統設定 <code>RDSYS_CONFIG</code> 也在 18 張表裡，套完是板橋 SIT 當下的值。五個「目前年度」（驗收查詢第 22～26 項）要跟日期資料一致；2026-12-17 查到板橋 SIT 的員額申請年度是 115，四組日期資料庫是 116。</li>
        <li><strong>為什麼要在沒人測過之前備份。</strong>測過的資料庫備份出去，會帶著測試期間產生的資料，對方沒辦法從第一步開始測。</li>
        <li><strong>要重來就照同一套再做一次。</strong>資服司測到一半要回到起點，SE 從第 7 步重做（還原同一份乾淨備份、套版號最大的固化清單）。板橋的日期資料庫要重來，由 DBA 還原同一份。</li>
        <li><strong>板橋 SIT 的 18 張表有更新時，DBA 備份一版固化清單。</strong>負責人用第 20 章的制式訊息通知 DBA 並給版號（流水號 <code>v1</code>、<code>v2</code>…）；DBA 備份到「固化處理」底下的新資料夾 <code>固化&lt;月日&gt;_&lt;版號&gt;</code>，在 <code>rdss</code> 跑驗收查詢、結果放進同一個資料夾；負責人在我方的異動紀錄記同一筆。舊版本留著不刪。各日期的乾淨備份不用重做，DBA 也不用另外通知 SE。</li>
        <li><strong>乾淨備份什麼時候要重做。</strong>只有資料表結構改了的時候（乾淨備份裡沒有新欄位，固化清單補不到）：DBA 還原那份乾淨備份、執行改結構的包、重做第 5、6 步，取代舊的。權限或 18 張表的內容改了，不用重做。</li>
        <li><strong>沒有專用資料庫的日期（目前是 11/4、12/9）。</strong>借用當下沒人在用的資料庫做第 1～6 步，備份完還回去。優先借四組日期資料庫（做完還原回它自己的乾淨備份）。板橋 UAT（<code>rdss_n</code>）也可以借，借之前先把它現在的內容備份起來，做完還原回去。板橋 SIT（<code>rdss</code>）排在最後：除了先備份、做完還原，還要先確認 18 張表已經有最新版的固化清單，借的期間板橋 SIT 的後端要先停（它是排程主機，不停的話排程會跑，資料就不乾淨）。</li>
        <li><strong>第 3 步那一包鎖定了可以執行的資料庫名稱。</strong>目前只認四組日期資料庫。借板橋 UAT 或板橋 SIT 來做時，先告訴負責人，由 PG 出新版，否則執行會被擋下。</li>
        <li><strong>板橋 SIT、板橋 UAT 現在的內容直接備份出去，不算乾淨備份。</strong>這兩個環境平常都有人在測，備份出來會帶著測試資料。</li>
        <li><strong>其他系統設定不整張換成資服司的。</strong>資服司需要用自己的值時，登入後到「系統管理 &gt; 系統參數設定」只改需要的那幾項。</li>
        <li><strong>寄信排程與排程主機先不要動。</strong>固化清單會帶著板橋 SIT 的待寄信件（驗收查詢第 21 項），收件人可能是真實信箱。允許執行排程的主機是板橋的主機名稱（第 28 項），資服司的主機名稱不同，排程不會跑；要在資服司開寄信、改排程主機之前，先把待寄信件處理掉。</li>
        <li><strong>程式版本另外確認。</strong>資料換好不代表程式是新版；頁面權限資料比程式新時，選單可能出現還打不開的項目。</li>
        <li>驗收查詢的項目有增減時，改這一頁；兩邊一律用這一頁的同一支。</li>
      </ul>
      <details style="margin-top: 16px; border: 1px solid var(--c-border-gray-200); border-radius: 8px; padding: 12px 16px; background: var(--c-bg-gray-50);">
        <summary style="cursor: pointer; font-weight: 600; color: var(--c-text-indigo-600);">實際發生過的例子（3 件，點開看）</summary>
        <div class="table-wrap" style="margin-top: 12px;">
          <table>
            <thead><tr><th style="width: 100px;">日期</th><th>發生什麼事</th><th>原因</th><th>怎麼處理、之後怎麼避免</th></tr></thead>
            <tbody>
              <tr><td>2026-12-11</td><td>資服司 UAT 還原 6/20 備份後，管理帳號與單位帳號登入出現「帳號尚未設定可使用的系統權限」。</td><td>還原後執行了清空腳本，並用先前留存的表回填，權限資料變回舊的。</td><td>重新還原、不清空、不回填後恢復正常。2026-12-17 起固化清單有版號，SE 只用版號最大的那一版（第 8 步）。</td></tr>
              <tr><td>2026-12-11</td><td>資服司沒辦法從員額申請第一步開始測。</td><td>板橋 6/20 那一份 11/30 建好，12/1 起內部就在上面測試，12/10 才備份交給資服司。備份裡 116 年已經有 18 筆員額申請、審查已確認。</td><td>請 DBA 重做一份。之後每個日期都在沒人測過之前做乾淨備份。</td></tr>
              <tr><td>2026-12-15</td><td>資服司 UAT 的 11/4 資料，「用人單位區域分佈」報表只有臺北市一筆；開發在板橋 SIT 測有其他縣市。測試人員懷疑角色表與郵遞區號對照表兩邊不一致。</td><td>兩張表兩邊一致。日期資料的用人單位地址是測試用的假資料：地址都是「ＸＸ路999號」、郵遞區號都是 100，所以只會對到臺北市。板橋四組日期資料庫也一樣；當時板橋 SIT、板橋 UAT 是真實地址（板橋 UAT 在 2026-12-17 重建後也變成假資料）。</td><td>不是程式問題，也不是資料少帶，不用改。要看多個縣市，用板橋 SIT。查法：請 SE 跑唯讀查詢，看用人單位的郵遞區號有幾種。</td></tr>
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
