<template>
  <div>
    <p class="muted" style="margin-bottom: 24px;">要請 DBA 在資料庫執行的任何東西（改資料、改設定、補權限、加欄位），一律做成同一種格式的交付包。不把 SQL 直接貼在訊息或 Jira 留言裡請 DBA 跑。</p>

    <!-- 交付流程 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">交付流程</h3>
      <article class="card" style="background: var(--c-bg-red-50); border-color: var(--c-border-red-300);">
        <ol style="margin: 0; padding-left: 20px; line-height: 1.9; color: var(--c-text-red-800); list-style: decimal;">
          <li>PG 依本章做出交付包（一個 zip），先在板橋 SIT 試跑（<code>@Apply=0</code>，不寫入），並對過本章最後的「交付前檢查清單」。</li>
          <li>看目標表決定誰在板橋 SIT 執行、包交給誰：
            <ul style="margin: 4px 0; padding-left: 20px; list-style: disc;">
              <li><strong>在固化清單</strong>：<strong>PG 自己</strong>在板橋 SIT 執行（試跑 → <code>@Apply=1</code> → 驗證），結果寫進執行單，再把包交給 <strong>alvis.wu</strong> 覆核（不在時交 SA）。alvis.wu 覆核後通知 DBA 同步其他板橋環境，並給一個新的 18 張表版號，請 DBA 把板橋 SIT 的 18 張表備份一次當最新版本（2026-12-11 起；版號 2026-12-16 起，見下一段）。</li>
              <li><strong>其他</strong>（一般資料表的修正、改資料表結構）：PG 只試跑，不寫入。包交給 <strong>DBA</strong>，同一則訊息副本給 alvis.wu（不在時副本給 SA）。DBA 執行板橋環境，含板橋 SIT。</li>
              <li>PG 可以自己在板橋 SIT 寫入的只有固化清單的表。同一個任務同時改到兩種表時，分成兩包。</li>
            </ul>
          </li>
          <li>交付的訊息附一句話：改了什麼、為什麼（有 Jira 單就附單號）、哪些環境要跑、什麼時候要生效。</li>
          <li>執行結果與錯誤回覆在同一則訊息。PG 收到後把執行單環境表的狀態改成「已執行」並註明日期。</li>
          <li>資服司 UAT 與正式環境 PG 不用處理：執行單照樣把這兩列要不要跑寫清楚，後續由 alvis.wu 處理。</li>
        </ol>
      </article>
      <p class="muted" style="margin-top: 12px; font-size: 0.9rem;">前端、後端 PG 都適用。權限表（RDSYS_PERMISSION*）的異動內容怎麼寫另依第 11、13 章，交付包格式同本章。</p>
    </div>

    <!-- 18 張表版號 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">固化清單的版號（2026-12-16 起；2026-12-17 開會改成 SE 自己套固化清單）</h3>
      <p style="margin-bottom: 12px;">「固化清單」是板橋 SIT（資料庫 <code>rdss</code>）倒資料時不能被覆蓋的 18 張表（以前叫「18 張不覆蓋表」），也是 DBA 每一版的備份，是各環境補表的基準。每更新一次就給一個版號，負責人、DBA、SE 都用版號溝通，不說「最新的那份」。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 180px;">項目</th><th>規則</th></tr></thead>
          <tbody>
            <tr><td>版號格式</td><td>流水號 <code>v1</code>、<code>v2</code>、<code>v3</code>…，每更新一次加 1，數字越大越新。同一天改兩次就是兩個號碼。哪一版是哪天、因為哪一包，查 <code>CHANGELOG.md</code></td></tr>
            <tr><td>誰給版號</td><td>負責人。通知 DBA 時一起給，接續 <code>CHANGELOG.md</code> 最後一個版號</td></tr>
            <tr><td>第一個版號</td><td><code>v1</code>（2026-12-16，PERM-20261216-001）。在這之前沒有版號的固化清單一律當舊版，不再使用</td></tr>
            <tr><td>固化清單放哪</td><td>DBA 的 OneDrive「MSSQL &gt; 固化處理」底下，一版一個資料夾：<code>固化&lt;月日&gt;_&lt;版號&gt;</code>（例：<code>固化1216_v1</code>、<code>固化1217_v2</code>）。版號最大的資料夾就是最新版。歷史版本留著不刪。「先清空固化18張表.sql」放在「固化處理」這一層。連結向 DBA 或負責人索取，不寫在規範</td></tr>
            <tr><td>固化清單資料夾裡要有</td><td>18 張表的內容，加一份 DBA 備份當下在 <code>rdss</code> 跑的驗收查詢 29 項結果（SE 拿來比對）</td></tr>
            <tr><td>日期乾淨備份放哪</td><td>DBA 的 OneDrive「MSSQL」底下，照各日期的資料夾放。資料夾裡要有：乾淨備份、DBA 做乾淨備份時跑的驗收查詢 29 項結果、同一天的舊系統角色表（SE 身分重載用）。檔名不用放版號：SE 還原後會套最新的固化清單，乾淨備份裡是哪一版不影響結果</td></tr>
            <tr><td>誰用</td><td>SE 換資料時：還原日期乾淨備份 → 執行「先清空固化18張表.sql」 → 執行最新版的固化清單 → 身分重載。步驟在「測試環境」頁</td></tr>
            <tr><td>我方交付包 zip</td><td>檔名不變（<code>&lt;YYYYMMDD&gt;_DBA_&lt;案名&gt;包.zip</code>）。改到 18 張表的包，執行單「備註」寫一行「執行後 18 張表版號：<code>v…</code>」</td></tr>
            <tr><td>我方紀錄</td><td><code>CHANGELOG.md</code> 每一版記一筆：版號、因為哪一包、DBA 備份的日期時間、資料夾名稱</td></tr>
            <tr><td>版號在哪裡看得到</td><td>只在資料夾名稱；套進資料庫後，資料庫裡沒有版號。實際核對靠驗收查詢：SE 套完固化清單跑的 29 項，權限、角色、設定那幾項要與固化清單資料夾裡的結果相同</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;"><strong>有更新時的順序</strong></p>
      <ol style="padding-left: 20px; line-height: 1.9; list-style: decimal; margin-bottom: 12px;">
        <li>負責人用下面的制式訊息通知 DBA，訊息裡給版號，附上交付包。</li>
        <li>DBA 把板橋 SIT <code>rdss</code> 的 18 張表備份到新的資料夾 <code>固化&lt;月日&gt;_&lt;版號&gt;</code>。</li>
        <li>DBA 在 <code>rdss</code> 跑驗收查詢（「測試環境」頁），結果存一份放進同一個資料夾。</li>
        <li>DBA 回覆負責人：版號、備份日期時間、資料夾名稱。負責人同一天更新兩份紀錄：<code>CHANGELOG.md</code> 記一筆；<code>RDSS_Task_Tracker\dba\固化清單_v&lt;版號&gt;.md</code> 的版號表加一列、改「最後更新」日期，檔名改成新版號（<code>git mv</code>，不另存新檔）。</li>
      </ol>
      <p style="margin-bottom: 16px;">各日期的乾淨備份不用因為版號變了而重做。SE 換資料時自己拿版號最大的固化清單，所以 DBA 不用另外通知 SE。</p>
      <p style="margin-bottom: 8px;"><strong>給 DBA 的制式訊息</strong>（把 <code>【】</code> 換成這次的內容，附上交付包 zip 一起傳）</p>
      <pre v-pre style="margin: 0 0 8px; white-space: pre-wrap;"><code>附上 【交付包編號】 的交付包。這包已經在板橋 SIT 執行完，結果寫在執行單裡。其他板橋環境：【照執行單環境表執行／不用跑】。
這次改到 【資料表英文名稱（中文說明），例：RDSYS_USER_TO_RXLE（角色表）】，它在固化清單裡。板橋 SIT 的固化清單從今天起是新版本，版號 【v數字】。

再麻煩協助做兩件事：
1. 把板橋 SIT rdss 的 18 張表備份到「固化處理」底下的新資料夾 固化【月日】_【v數字】。
2. 在 rdss 跑一次驗收查詢，結果存一份放進同一個資料夾。

做好跟我說：備份的日期時間、資料夾名稱。</code></pre>
      <p style="margin: 16px 0 8px;"><strong>用畫面改的也算更版（2026-12-21）</strong></p>
      <p style="margin-bottom: 12px;">要不要給新版號，看的是「板橋 SIT 固化清單的資料有沒有被改」，不是有沒有交付包。在板橋 SIT 用系統畫面改到固化清單的設定，一樣要更版。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead><tr><th style="width: 180px;">項目</th><th>規則</th></tr></thead>
          <tbody>
            <tr><td>哪些畫面會改到</td><td>「帳號功能權限設定」（個人權限、勾選紀錄、功能角色）、「系統參數設定」、「排程作業狀態」（都寫系統參數表），以及其他會寫入這 18 張表的設定畫面</td></tr>
            <tr><td>哪些不算</td><td>平常操作自然產生的資料：信件紀錄（<code>MAIL_INFO</code>）、待辦事項、核定或核配產生的業務身分。這些每天都在變，不用更版</td></tr>
            <tr><td>改的人要做什麼</td><td>當天告訴負責人：在哪個畫面、改了哪個帳號或哪一項、為什麼改（有單號附單號）</td></tr>
            <tr><td>負責人要做什麼</td><td>跟交付包一樣：給版號、用制式訊息通知 DBA、更新兩份紀錄。制式訊息第一句改成「這次在板橋 SIT 用【畫面名稱】改了【內容】」，不附交付包</td></tr>
            <tr><td>其他環境</td><td>畫面只改到板橋 SIT。板橋 UAT 等環境要同步時，仍照本章做交付包交給 DBA；資服司換資料時 SE 會套最新的固化清單，不用另外處理</td></tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;">用「帳號功能權限設定」改之前要先確認：</p>
      <ul style="padding-left: 20px; line-height: 1.9; margin-bottom: 12px;">
        <li>按「儲存」會把這個帳號的個人權限全部刪掉，照畫面上的勾選重建。畫面沒勾、帳號實際有的權限，一存就不見。</li>
        <li>先開「個人權限差異檢查」，那個帳號不在清單上才改。在清單上就先找負責人。</li>
        <li>這一頁只能編輯後台管理帳號（帳號類型或角色是 3、17、21、23）。這類帳號如果另外有不是從這一頁給的權限（例：直接下 SQL 給的、系統作業給的、帶起訖時間的），那些不在勾選裡，一存就會被拿掉；差異清單會列出來。</li>
      </ul>
      <p style="margin-bottom: 0;">沒人回報時的檢查：DBA 每一版的資料夾都有一份驗收查詢 29 項結果。在板橋 SIT <code>rdss</code> 再跑一次，第 02～08、11～19、22～28 項跟最新版資料夾裡的不同，就是有人改過、還沒更版。這只看得出筆數與那幾個設定值的變化；只改內容、筆數不變的（例：改信件範本的文字）看不出來，所以改的人當天回報才是主要做法。</p>
    </div>
    <!-- 分類 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">第一步：分類</h3>
      <p style="margin-bottom: 12px;">DBA 會把板橋 SIT 的資料整批倒進其他測試環境（<strong>倒資料</strong>）。有些表倒資料時不會被覆蓋（第 17 章的固化清單，18 張表），改這些表要在每個環境各下一次 SQL（<strong>固化</strong>）。同一支 SQL 要交給誰、要跑幾個環境，看的是目標表：</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width: 200px;">分類</th>
              <th>條件</th>
              <th style="width: 190px;">交給誰</th>
              <th>要跑哪些環境</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in categories" :key="c.name">
              <td><strong>{{ c.name }}</strong></td>
              <td>{{ c.when }}</td>
              <td>{{ c.to }}</td>
              <td>{{ c.todo }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="margin: 16px 0 8px;"><strong>執行單的第一行就寫分類與理由</strong>，例如：</p>
      <pre style="margin: 0 0 12px;"><code>B. 要固化:MAIL_TEMPLATE 在固化清單,倒資料不會帶過去,各環境要分別下 SQL。</code></pre>
      <p style="margin-bottom: 12px;">一包裡同時有兩種分類時，第一行逐項寫出哪張表屬於哪一類。</p>
      <p style="margin-bottom: 8px;">固化清單的 18 張表（清單與各表註記以第 17 章為準）：</p>
      <p style="margin-bottom: 12px; line-height: 2;">
        <code v-for="t in protectedTables" :key="t" style="background: var(--c-bg-gray-100); padding: 2px 6px; border-radius: 4px; margin-right: 6px; display: inline-block;">{{ t }}</code>
      </p>
      <p style="margin-bottom: 8px;"><code>RDSYS_USER_TO_RXLE</code> 拆成兩種處理（2026-12-10 裁定）：</p>
      <ul style="margin: 0 0 12px; padding-left: 20px; line-height: 1.8;">
        <li><strong>功能角色</strong>（下列六種以外的角色代碼）：B. 要固化。</li>
        <li><strong>業務身分</strong>（角色代碼 4、5、8、9、24、25）：D. 每次倒完資料後重跑。DBA 匯入同一天的舊系統 <code>NCA_USER_TO_ROLE</code> 後執行 <code>PERM-20261210-011</code> 整批重載；PG 不另外做交付包改這六種。</li>
      </ul>
      <article class="card" style="background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="margin: 0; color: var(--c-text-amber-800);"><strong>📌 分不清時不要猜：</strong>先對上面的清單，再查 <code>INFORMATION_SCHEMA.COLUMNS</code> 確認表名。</p>
      </article>
    </div>

    <!-- 交付包內容 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">交付包內容</h3>
      <p style="margin-bottom: 12px;">一個資料夾，固定五個檔，打成一個 zip：</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width: 240px;">檔案</th>
              <th style="width: 140px;">用途</th>
              <th>規則</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in files" :key="f.name">
              <td><code>{{ f.name }}</code></td>
              <td>{{ f.purpose }}</td>
              <td>{{ f.rule }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul style="margin: 16px 0 0; padding-left: 20px; line-height: 1.9;">
        <li>資料夾：<code>&lt;YYYYMMDD&gt;_&lt;案名&gt;</code>，例 <code>20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位</code></li>
        <li>zip：<code>&lt;YYYYMMDD&gt;_DBA_&lt;案名&gt;包.zip</code></li>
        <li>案名有 Jira 單號就帶單號，例 <code>20261126_KAN-1241_異動紀錄功能代碼換碼</code></li>
        <li><strong>一包只裝一個來源的異動。</strong>不同任務各做一包；已經交付過的包不再混進新的 zip。</li>
        <li>範本在「下載規範MD檔」的 <code>assets/dba-package/</code>，複製後把 <code>【】</code> 的地方換掉。</li>
      </ul>
    </div>

    <!-- SQL 寫法 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">SQL 寫法</h3>

      <h4 style="font-size: 1.05rem; margin-bottom: 10px;"><code>01_forward_*.sql</code></h4>
      <ul style="margin: 0 0 12px; padding-left: 20px; line-height: 1.8;">
        <li>檔頭註解第一行與執行單第一行相同（分類與理由），接著寫做什麼、只動哪些表與欄位、能不能重複執行。</li>
        <li>開頭檢查主機與資料庫名稱，連錯資料庫直接 <code>THROW</code>，不寫入。</li>
        <li><code>DECLARE @Apply bit=0;</code>：0 試跑並 ROLLBACK，1 才 COMMIT。</li>
        <li>整段包在 <code>BEGIN TRY … BEGIN TRANSACTION … END TRY BEGIN CATCH</code> 裡，出錯整批取消。</li>
        <li>異動後在同一個交易內自我檢查（筆數、殘留筆數），不符就 <code>THROW</code>。</li>
        <li>最後回一列結果：<code>RESULT</code>（<code>COMMITTED</code>／<code>DRY_RUN_ROLLED_BACK</code>）、資料庫名稱、每個異動的筆數。</li>
        <li>可重複執行：重跑不會多改、不會出錯。</li>
      </ul>
      <pre style="margin: 0 0 12px;"><code>SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';
DECLARE @Apply bit=0;
IF DB_NAME()&lt;&gt;@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))&lt;&gt;@ExpectedServer
 THROW 53000,N'Database/server mismatch.',1;

BEGIN TRY
 BEGIN TRANSACTION;
 UPDATE dbo.表名 SET 欄位=新值 WHERE 條件;
 DECLARE @UpdatedRows int=@@ROWCOUNT;
 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT,
  DB_NAME() AS DATABASE_NAME, @UpdatedRows AS UPDATED_ROWS;
END TRY
BEGIN CATCH
 IF XACT_STATE()&lt;&gt;0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;</code></pre>
      <p style="margin-bottom: 8px;">檢查主機與資料庫名稱有兩種寫法，擇一：</p>
      <div class="table-wrap" style="margin-bottom: 12px;">
        <table>
          <thead>
            <tr>
              <th>寫法</th>
              <th>什麼時候用</th>
              <th>執行單要寫什麼</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>留 <code>REPLACE_DATABASE</code>／<code>REPLACE_SERVER</code> 讓 DBA 替換</td>
              <td>同一支要跑多個環境</td>
              <td>環境表逐列寫出兩個值的實值，並註明哪個是資料庫名、哪個是執行個體名</td>
            </tr>
            <tr>
              <td>腳本內寫死允許的主機與資料庫名稱</td>
              <td>只跑固定幾個資料庫</td>
              <td>寫明「不需要替換任何參數」</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="margin-bottom: 8px;">改資料表結構（C）另外要做：加欄位前先查欄位是否已存在，存在就不再加；還原刪欄位前先列出已填值的筆數，並用第二個開關 <code>@ConfirmedDataLoss</code> 確認。</p>
      <p style="margin-bottom: 8px;">寫法限制：</p>
      <ul style="margin: 0 0 20px; padding-left: 20px; line-height: 1.8;">
        <li>用 SQL Server 語法。簡單查詢或刪除不用 <code>WITH</code> 開頭；不建 <code>#temp table</code>，除非真的要重複使用中間結果。</li>
        <li>刪除寫 <code>DELETE FROM 表 WHERE …</code>，不寫 <code>DELETE 別名 FROM 表 別名 JOIN …</code>。</li>
        <li><code>RDSYS_CONFIG</code> 只改指定 <code>S_CODE</code> 的 <code>CONTENT</code>，不整表覆蓋。</li>
        <li><code>RDSYS_PERMISSION_USER.ACCOUNT = 'NULL'</code> 是字串，不是 SQL 的 NULL。</li>
        <li>權限表的 SN 不寫死：新增取 <code>MAX+1</code>，父節點用 <code>FUNC_CODE</code> 查。</li>
        <li>動到下列任一項，同一支 forward、同一個交易要連動 <code>RDSYS_PERMISSION_SETUP</code>（個人權限設定檔），規則見「頁面權限」章「個人權限設定檔連動」：
          <ul style="padding-left: 20px;">
            <li>新增或刪除個人授權（<code>RDSYS_PERMISSION_USER.ACCOUNT</code> 不是字串 <code>'NULL'</code>）</li>
            <li>改 <code>RDSYS_PERMISSION.FUNC_CODE</code></li>
            <li>改 <code>RDSYS_PERMISSION.NAME_TEXT</code> 或 <code>ACTION_PATH</code></li>
          </ul>
        </li>
      </ul>

      <h4 style="font-size: 1.05rem; margin-bottom: 10px;"><code>02_verification.sql</code></h4>
      <ul style="margin: 0 0 20px; padding-left: 20px; line-height: 1.8;">
        <li>唯讀，不出現 <code>INSERT</code>／<code>UPDATE</code>／<code>DELETE</code>／<code>ALTER</code>／<code>DROP</code>。</li>
        <li>每一段前面用註解寫「應該看到什麼」。</li>
        <li>最後一個結果是一格 <code>CHECK_RESULT</code>：<code>PASS:…</code> 或 <code>FAIL:原因</code>。</li>
      </ul>

      <h4 style="font-size: 1.05rem; margin-bottom: 10px;"><code>03_rollback_*.sql</code></h4>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8;">
        <li>與 forward 相同的主機／資料庫檢查與 <code>@Apply</code>。</li>
        <li>還原需要執行前的舊值時，另附 <code>00_backup_select.sql</code>（唯讀，列出會被改的資料與還原語法），執行單寫明「執行前先跑並存檔」。</li>
        <li>不提供還原的項目，在檔頭與執行單寫明原因與替代做法。</li>
      </ul>
    </div>

    <!-- 執行單寫法 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">執行單寫法</h3>
      <p style="margin-bottom: 12px;">DBA 不需要懂程式，照著做就能完成。固定這幾段：</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
        <table>
          <thead>
            <tr>
              <th style="width: 160px;">段落</th>
              <th>內容</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in sheetSections" :key="s.name">
              <td><strong>{{ s.name }}</strong></td>
              <td>{{ s.content }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4 style="font-size: 1.05rem; margin-bottom: 10px;">環境表</h4>
      <ul style="margin: 0 0 16px; padding-left: 20px; line-height: 1.8;">
        <li>逐列寫<strong>板橋 SIT、板橋 UAT、資服司 UAT（rdssuat）、正式</strong>，四個都要有。不用跑的環境也要列，寫「不執行」與原因。</li>
        <li>環境名稱寫全。只寫「UAT」分不出是板橋還是資服司。</li>
        <li>每列有：主機／資料庫、要填的參數實值、查到的現況（附查詢日期）、狀態（已執行＋日期＋執行人／待執行）、由誰執行。</li>
        <li>現況是查資料庫得到的，不憑印象寫。查不到的環境寫「未查」。</li>
      </ul>

      <h4 style="font-size: 1.05rem; margin-bottom: 10px;">步驟</h4>
      <ul style="margin: 0 0 16px; padding-left: 20px; line-height: 1.8;">
        <li>每一步都有：開哪個檔、要不要改東西（改哪一行、改成什麼）、執行後應該看到的欄位與值。</li>
        <li>條件一個一行。不寫「三者皆成立」這種要讀的人自己拆的話。</li>
        <li>不用自己編的代號（G1、方案甲）。</li>
        <li>結果與錯誤怎麼回報，寫「回覆在收到這包的同一則訊息」。</li>
      </ul>

      <article class="card" style="background: var(--c-bg-red-50); border-color: var(--c-border-red-300);">
        <p style="margin: 0 0 8px; color: var(--c-text-red-800);"><strong>不能寫進交付包的東西</strong></p>
        <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: var(--c-text-red-800);">
          <li>密碼、API KEY、Token、<code>RDSYS_CONFIG</code> 整表內容。</li>
          <li>個資（身分證字號、姓名、信箱）。要指定資料用主鍵或帳號。</li>
          <li>簡體字。</li>
        </ul>
      </article>
    </div>

    <!-- 環境實值 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">環境實值</h3>
      <div class="table-wrap" style="margin-bottom: 12px;">
        <table>
          <thead>
            <tr>
              <th>環境</th>
              <th>主機</th>
              <th>資料庫名</th>
              <th>執行個體名</th>
              <th>由誰執行</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="e in environments" :key="e.env">
              <td><strong>{{ e.env }}</strong></td>
              <td>{{ e.host }}</td>
              <td><code>{{ e.db }}</code></td>
              <td><code>{{ e.server }}</code></td>
              <td>{{ e.who }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <pre style="margin: 0 0 12px;"><code>SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;</code></pre>
      <article class="card" style="background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
        <p style="margin: 0; color: var(--c-text-amber-800);"><strong>📌 兩個值不要對調：</strong>前者填資料庫名、後者填執行個體名。2026-11-06 發生過填反，腳本直接報錯。</p>
      </article>
      <p style="margin: 12px 0 8px;">板橋 SIT 一律由 PG 先試跑：<code>@Apply=0</code>，確認回 <code>DRY_RUN_ROLLED_BACK</code> 與預期筆數，把筆數寫進執行單當參考值。</p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8;">
        <li>固化清單的表：PG 接著自己 <code>@Apply=1</code> 執行、跑驗證，把板橋 SIT 那列寫成「已執行」。</li>
        <li>其他的表：PG 到試跑為止，寫入交給 DBA。</li>
        <li>板橋 SIT 以外的環境，PG 都不自己執行。</li>
      </ul>
    </div>

    <!-- 交付前檢查清單 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">交付前檢查清單</h3>
      <article class="card" style="background: var(--c-bg-green-50); border-color: var(--c-border-green-300);">
        <ul style="margin: 0; padding-left: 20px; line-height: 1.9;">
          <li v-for="item in checklist" :key="item">{{ item }}</li>
        </ul>
      </article>
      <p class="muted" style="margin-top: 12px; font-size: 0.9rem;">有裝 skill 的話，<code>python -X utf8 tools\dba_package.py check &lt;資料夾&gt;</code> 會檢查上面能自動判斷的項目。</p>
    </div>

    <!-- skill -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">用 skill 產生</h3>
      <p style="margin-bottom: 12px;">Claude Code 使用者可以裝 <code>dba-package</code> skill（向 alvis.wu 索取），打 <code>/dba-package</code> 後它會：</p>
      <article class="card" style="background: var(--c-bg-blue-50); border-color: var(--c-border-blue-300);">
        <ol style="margin: 0; padding-left: 20px; line-height: 1.9; list-style: decimal;">
          <li>問要改什麼、為什麼、哪些環境。</li>
          <li>依目標表分類（A／B／C／D）。</li>
          <li>有資料庫連線就唯讀查各環境現況。</li>
          <li>套範本產生四個檔，在板橋 SIT 試跑。</li>
          <li>跑檢查、算 SHA-256、打 zip。</li>
          <li>告訴你這包要交給誰，以及交付時要附的那一句說明。</li>
        </ol>
      </article>
      <p style="margin-top: 12px;">沒有用 Claude Code 的人，複製 <code>assets/dba-package/</code> 的範本照本章手做，格式相同。</p>
    </div>

    <!-- 範例 -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">範例</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>交付包</th>
              <th style="width: 80px;">分類</th>
              <th>重點</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="x in examples" :key="x.name">
              <td><code>{{ x.name }}</code></td>
              <td>{{ x.type }}</td>
              <td>{{ x.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const categories = [
  { name: 'A. 倒資料會帶過去', when: '改的是資料，目標表不在固化清單', to: 'DBA', todo: '板橋 SIT 一次。下次倒資料會帶到其他環境；其他板橋環境要在倒資料前就生效，執行單列出來各跑一次。' },
  { name: 'B. 要固化', when: '改的是資料，目標表在固化清單', to: 'PG 自己在板橋 SIT 執行後，交 alvis.wu 覆核', todo: '每個環境各一次：板橋 SIT、板橋 UAT、資服司 UAT，正式環境上線時。' },
  { name: 'C. 改資料表結構', when: '加欄位、建表、改型別（DDL）', to: 'DBA', todo: '倒資料不會改結構，每個環境各一次。' },
  { name: 'D. 每次倒完資料後重跑', when: '目標表會被倒資料蓋回舊值，但該環境每次都需要這個值', to: '有固化清單的表交 alvis.wu，否則交 DBA', todo: '該環境每次倒完資料後一次。' }
]

const protectedTables = [
  'RDSYS_CONFIG', 'RDSYS_PERMISSION', 'RDSYS_PERMISSION_USER', 'RDSYS_PERMISSION_SETUP', 'RDSYS_USER_TO_RXLE',
  'RDSYS_CAROUSEL', 'RDSYS_CAROUSEL_TEXT', 'CODE_UNIT_PROD', 'CODE_UNIT_RANGE1', 'CODE_UNIT_RANGE2', 'CODE_UNIT_COM',
  'JOB_QUARTZ', 'MAIL_ATTACHMENTLIST', 'MAIL_INFO', 'MAIL_TEMPLATE', 'TODO_LIST', 'RDSYS_CODE', 'RDSYS_FILE_MANAGEMENT'
]

const files = [
  { name: '00_DBA執行單.md', purpose: '給 DBA 看的說明', rule: '寫法見下方「執行單寫法」' },
  { name: '01_forward_<說明>.sql', purpose: '執行異動', rule: '@Apply=0 試跑會 ROLLBACK，改成 1 才寫入' },
  { name: '02_verification.sql', purpose: '執行後檢查', rule: '唯讀；最後一個結果回 PASS 或 FAIL' },
  { name: '03_rollback_<說明>.sql', purpose: '還原', rule: '同樣有 @Apply；不能還原的項目在檔頭與執行單寫明原因' },
  { name: 'SHA256SUMS.txt', purpose: '四個檔的 SHA-256', rule: '讓 DBA 確認拿到的檔案沒被改過' }
]

const sheetSections = [
  { name: '第一行', content: '分類與理由（A／B／C／D）' },
  { name: '標題與交付資訊', content: '案名、交付日期、做這包的 PG、來源（有 Jira 單寫單號，沒有就寫一句原因）' },
  { name: '要做什麼', content: '用人話講改了什麼、為什麼、只動哪些表；註明不改結構／不刪資料／可重複執行' },
  { name: '什麼時候跑', content: '與後端部署的先後順序；D 類寫明每次倒完資料後' },
  { name: '哪些環境', content: '環境表，見下方' },
  { name: '檔案', content: '每個檔的用途' },
  { name: '執行順序', content: '「第 1 步、第 2 步…」，每一步寫開哪個檔、改哪一行、應該看到什麼' },
  { name: '出現錯誤時', content: '表：訊息／意思／處理' },
  { name: '還原', content: '什麼情況才還原、怎麼做' },
  { name: '設定檔連動（權限包必填）', content: '動到 RDSYS_PERMISSION* 的包才有這段，二選一：「已連動：」哪些帳號、哪些代碼、新增或刪除幾筆；「免連動：」頁面權限章列的理由之一' },
  { name: '備註', content: '副作用、與其他包的關係' }
]

const environments = [
  { env: '板橋 SIT', host: '104.199.162.243', db: 'rdss', server: 'ff987e01f09eba3', who: '固化清單的表：PG 自己。其他：DBA（PG 只試跑）' },
  { env: '板橋 UAT', host: '104.199.162.243', db: 'rdss_n', server: 'ff987e01f09eba3', who: 'DBA' },
  { env: '板橋分期測試', host: '104.199.162.243', db: 'rdss_0101、rdss_0415、rdss_0620、rdss_0924', server: 'ff987e01f09eba3', who: 'DBA' },
  { env: '資服司 UAT（rdssuat）', host: '10.193.15.100', db: 'rdss', server: '執行前由執行的人查', who: 'PG 不用處理，由 alvis.wu 協調' },
  { env: '正式', host: '上線時確認', db: '同左', server: '同左', who: 'PG 不用處理，由 alvis.wu 協調' }
]

const checklist = [
  '執行單第一行是分類與理由',
  '五個檔齊全，檔名照規則',
  '環境表有板橋 SIT、板橋 UAT、資服司 UAT、正式四列，每列有實值、現況、狀態、由誰執行',
  'forward 有主機／資料庫檢查、@Apply、交易、自我檢查、結果列，可重複執行',
  'forward 在板橋 SIT 試跑過，結果寫進執行單；固化清單的包已在板橋 SIT 執行並驗證通過',
  'verification 是唯讀，最後回 PASS／FAIL',
  'rollback 可用，或已寫明為什麼不提供',
  '步驟是「第 N 步」，每步寫了應該看到什麼',
  '執行單寫了結果與錯誤回覆在同一則訊息',
  '沒有密碼、金鑰、個資、簡體字',
  '一包只有一個來源的異動',
  '權限包有「設定檔連動」段；寫「已連動」的，forward 有寫 RDSYS_PERMISSION_SETUP，verification 有設定檔一致性段',
  'SHA256SUMS.txt 與檔案相符'
]

const examples = [
  { name: '20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位', type: 'C', note: '加欄位前先查是否存在；還原要兩個開關' },
  { name: '20261126_KAN-1241_異動紀錄功能代碼換碼', type: 'A', note: '板橋 SIT 的筆數寫進執行單當參考值；附 00_backup_select.sql' },
  { name: '20261201_板橋分期測試DB_倒資料後密碼時間與排程總開關', type: 'D', note: '腳本內寫死允許的四個資料庫，不需要替換參數' }
]
</script>
