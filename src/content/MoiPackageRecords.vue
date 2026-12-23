<template>
  <div class="moi-pkg">
    <article class="card" style="margin-bottom: 24px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
      <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 怎麼用這一章</strong></p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: var(--c-text-amber-800); list-style: disc;">
        <li>每次包給資服司（資服司 UAT＝RDSSUAT、資服司 SIT＝RDSSSIT）的版本都記在這裡，最新的排最上面。</li>
        <li>SE 拿到 ZIP 先對檔名和 SHA-256，跟這一頁寫的一樣才是對的那一包；再照第 2 節部署。</li>
        <li>這一頁只記包了什麼版本，不代表已經部署；部署由 SE 處理。</li>
        <li>資料由 <code>scripts/collect-moi-packages.py</code> 從包版歸檔資料夾產生，每次包版後更新（這份資料產生時間：{{ generatedAt }}）。</li>
      </ul>
    </article>

    <!-- 1. 最新一包 -->
    <h3 class="sec-title">1. 最新一包</h3>
    <div v-if="latest" class="latest">
      <div class="latest-head">
        <span class="latest-date">{{ latest.date }} {{ latest.time }}</span>
        <span v-for="env in latest.envs" :key="env" class="chip chip-env">{{ envLabel(env) }}</span>
        <span v-if="isFreezeBase(latest)" class="chip chip-note">凍版基準</span>
      </div>
      <dl class="kv">
        <dt>ZIP 檔名</dt>
        <dd><code>{{ latest.zip }}</code></dd>
        <dt>大小</dt>
        <dd>{{ formatSize(latest.size) }}（{{ latest.size.toLocaleString('en-US') }} 位元組，{{ latest.files.toLocaleString('en-US') }} 個檔案）</dd>
        <dt>SHA-256</dt>
        <dd>
          <code class="hash">{{ latest.sha256 }}</code>
          <button type="button" class="copy-btn" @click="copy(latest.sha256, 'latest-sha')">{{ copied === 'latest-sha' ? '已複製' : '複製' }}</button>
        </dd>
        <dt>前端 commit</dt>
        <dd><code class="hash">{{ latest.front }}</code></dd>
        <dt>後端 commit</dt>
        <dd><code class="hash">{{ latest.back }}</code></dd>
        <dt>跟上一包比</dt>
        <dd>{{ deltaText(latest) }}<span v-if="latest.prevBatch" class="sub">（上一包：{{ batchDate(latest.prevBatch) }}）</span></dd>
        <template v-if="latest.receiptKey">
          <dt>部署前注意</dt>
          <dd>兩台主機要先放好收據簽章金鑰檔，服務帳號要讀得到，再啟動新版；ZIP 裡不含金鑰檔（見第 22 章「簽章與憑證」）。</dd>
        </template>
        <template v-if="latest.note">
          <dt>備註</dt>
          <dd>{{ latest.note }}</dd>
        </template>
      </dl>
    </div>

    <!-- 2. 拿到 ZIP 之後 -->
    <h3 class="sec-title">2. 拿到 ZIP 之後</h3>
    <ol class="steps">
      <li>
        <strong>第 1 步：核對檔案。</strong>在放 ZIP 的資料夾開 PowerShell 執行下面這行，印出來的雜湊值要跟這一頁的 SHA-256 完全相同；不同就不要部署，回頭找包版的人重拿。
        <pre>Get-FileHash -Algorithm SHA256 .\資服司環境包版&lt;日期&gt;.zip</pre>
      </li>
      <li>
        <strong>第 2 步：解壓縮，依環境拿對資料夾。</strong>ZIP 裡一個環境一個資料夾，兩個環境的前端不能互換。
        <div class="table-wrap" style="margin-top: 10px;">
          <table>
            <thead>
              <tr><th>環境</th><th>ZIP 裡的資料夾</th><th>前端</th><th>後端啟動參數</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>資服司 UAT</strong></td>
                <td><code>RDSSUAT/</code></td>
                <td><code>dist/</code> 裡的檔案放到網站根目錄</td>
                <td><code>--spring.profiles.active=rdssuat</code></td>
              </tr>
              <tr>
                <td><strong>資服司 SIT</strong></td>
                <td><code>RDSSSIT/</code></td>
                <td><code>dist/</code> 裡的檔案放到網站根目錄</td>
                <td><code>--spring.profiles.active=rdssSit</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </li>
      <li>
        <strong>第 3 步：照資料夾裡的 <code>SE-reverse-proxy.txt</code> 部署。</strong>每個環境資料夾都有一份，寫這一包的前後端版本、後端監聽的協定與埠、反向代理怎麼轉。重點：
        <ul>
          <li>後端 JAR 兩個環境是同一個檔，檔名保留 <code>rdss-backend-api-new-0.0.1-SNAPSHOT.jar</code>，靠啟動參數分環境，各自連自己的資料庫。</li>
          <li>前端呼叫的 API 入口是 <code>https://rdssnew.moi.gov.tw/api</code>；反向代理把 <code>/api/…</code> 去掉 <code>/api</code> 前綴後轉給後端，API 的路由要排在前端頁面之前。</li>
          <li>ZIP 只有前端與後端程式，不含資料庫異動，也不含憑證、金鑰、密碼。資料庫異動另外走 DBA 交付包（第 20 章）。</li>
        </ul>
      </li>
    </ol>

    <!-- 3. 歷次紀錄 -->
    <h3 class="sec-title">3. 歷次紀錄</h3>
    <div class="tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        :aria-selected="activeTab === tab.key"
        class="tab"
        :class="{ 'tab-on': activeTab === tab.key }"
        @click="switchTab(tab.key)"
      >
        {{ tab.label }}<span class="tab-count">{{ tab.rows.length }}</span>
      </button>
    </div>
    <p class="tab-desc">{{ currentTab.desc }}</p>

    <div class="table-wrap">
      <table class="rec-table">
        <thead>
          <tr>
            <th>交付時間</th>
            <th>ZIP 檔名</th>
            <th class="num">大小</th>
            <th>前端 commit</th>
            <th>後端 commit</th>
            <th>跟上一包比</th>
            <th class="note-col">備註</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <template v-for="row in currentTab.rows" :key="rowKey(row)">
            <tr class="rec-row" :class="{ 'rec-open': opened === rowKey(row) }" @click="toggle(row)">
              <td class="nowrap"><strong>{{ row.date }}</strong> {{ row.time }}</td>
              <td class="nowrap">
                <code v-if="row.zip">{{ row.zip }}</code>
                <span v-else class="sub" style="margin-left: 0;">沒有壓 ZIP</span>
              </td>
              <td class="num nowrap">{{ row.size ? formatSize(row.size) : '—' }}</td>
              <td class="nowrap">
                <code :title="row.front">{{ shortSha(row.front) }}</code>
                <span v-if="row.commitSource === 'inferred'" class="chip chip-guess">推定</span>
              </td>
              <td class="nowrap">
                <code :title="row.back">{{ shortSha(row.back) }}</code>
                <span v-if="row.commitSource === 'inferred'" class="chip chip-guess">推定</span>
              </td>
              <td class="nowrap">{{ deltaText(row) }}</td>
              <td class="note-col">
                <span v-if="row.kind === 'sit-proxy-test'" class="chip chip-note">測試包</span>
                {{ row.note }}
              </td>
              <td class="nowrap"><span class="more">{{ opened === rowKey(row) ? '收合' : '詳細' }}</span></td>
            </tr>
            <tr v-if="opened === rowKey(row)" class="rec-detail">
              <td colspan="8">
                <dl class="kv">
                  <dt>內含環境</dt>
                  <dd>{{ row.envs.map(envLabel).join('、') }}</dd>
                  <template v-if="row.sha256">
                    <dt>SHA-256</dt>
                    <dd>
                      <code class="hash">{{ row.sha256 }}</code>
                      <button type="button" class="copy-btn" @click.stop="copy(row.sha256, rowKey(row))">{{ copied === rowKey(row) ? '已複製' : '複製' }}</button>
                      <span class="sub">{{ checkText(row) }}</span>
                    </dd>
                    <dt>檔案數</dt>
                    <dd>{{ row.files.toLocaleString('en-US') }} 個（{{ row.size.toLocaleString('en-US') }} 位元組）</dd>
                  </template>
                  <dt>前端 commit</dt>
                  <dd><code class="hash">{{ row.front || '查不到' }}</code></dd>
                  <dt>後端 commit</dt>
                  <dd><code class="hash">{{ row.back || '查不到' }}</code></dd>
                  <dt>版本來源</dt>
                  <dd>{{ sourceText(row) }}</dd>
                  <dt>API 連線方式</dt>
                  <dd>{{ row.reverseProxy ? 'HTTPS 反向代理（/api 入口）' : '直連後端（2026-11-12 以前的做法）' }}</dd>
                  <dt>歸檔批次</dt>
                  <dd><code>{{ row.batch }}</code></dd>
                </dl>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <ul class="legend">
      <li><strong>跟上一包比</strong>：這一包比同一個環境的上一包多了幾筆程式 commit。「同一版」表示程式沒變，只是重新整理或重包。</li>
      <li><span class="chip chip-guess">推定</span>：2026-11-12 以前有些批次當時沒把版本寫進交付檔，這裡用包版那個時間點 <code>main</code> 分支的位置回推。拿有留紀錄的批次驗過，52 個值對了 50 個；不對的兩個都是包版前後幾分鐘剛好有人上板。所以標「推定」的版本可能差一兩筆，要精確比對時以 ZIP 的 SHA-256 為準。</li>
      <li>commit 只顯示前 8 碼，滑鼠移上去或按「詳細」看完整 40 碼。</li>
    </ul>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import data from '@/data/moi-packages.json'

const records = data.records
const generatedAt = data.generatedAt

const ENV_LABEL = { RDSSUAT: '資服司 UAT（RDSSUAT）', RDSSSIT: '資服司 SIT（RDSSSIT）' }
const envLabel = (env) => ENV_LABEL[env] || env

const merged = records.filter(r => r.kind === 'merged')
const latest = merged[0] || null

const tabs = [
  {
    key: 'merged',
    label: '合併包（2026-12-02 起）',
    desc: '現行做法：一次包版一個 ZIP，裡面同時有資服司 UAT 與資服司 SIT 兩個環境。',
    rows: merged
  },
  {
    key: 'uat',
    label: '資服司 UAT（舊：分環境包）',
    desc: '2026-12-02 以前資服司 UAT 自己一個 ZIP。同一天有兩三批是當天重包，以時間最晚的為準。',
    rows: records.filter(r => r.kind === 'uat')
  },
  {
    key: 'sit',
    label: '資服司 SIT（舊：分環境包）',
    desc: '2026-12-02 以前資服司 SIT 自己一個 ZIP（2026-10-12 開始交付）。含一包 2026-10-22 的反向代理測試包。',
    rows: records.filter(r => r.kind === 'sit' || r.kind === 'sit-proxy-test')
  }
]

const activeTab = ref('merged')
const opened = ref('')
const copied = ref('')
const currentTab = computed(() => tabs.find(t => t.key === activeTab.value))

const rowKey = (row) => `${row.kind}/${row.batch}`
const switchTab = (key) => {
  activeTab.value = key
  opened.value = ''
}
const toggle = (row) => {
  opened.value = opened.value === rowKey(row) ? '' : rowKey(row)
}

const shortSha = (sha) => (sha ? sha.slice(0, 8) : '—')
const formatSize = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
const batchDate = (batch) => `${batch.slice(0, 4)}-${batch.slice(4, 6)}-${batch.slice(6, 8)} ${batch.slice(9, 11)}:${batch.slice(11, 13)}`
const isFreezeBase = (row) => row.note.startsWith('凍版基準')

const deltaText = (row) => {
  if (!row.prevBatch) return '—（第一包）'
  if (row.frontDelta === null || row.backDelta === null) return '查不到'
  if (row.frontDelta === 0 && row.backDelta === 0) return row.deltaInferred ? '應該是同一版' : '同一版，程式沒變'
  const text = `前端 +${row.frontDelta}、後端 +${row.backDelta}`
  return row.deltaInferred ? `約 ${text}` : text
}

const checkText = (row) => {
  if (row.sha256Check === true) return '跟包版當時留的雜湊檔相同'
  if (row.sha256Check === false) return '⚠ 跟包版當時留的雜湊檔不同'
  return '包版當時沒留雜湊檔，這是現在從歸檔的 ZIP 算出來的'
}

const sourceText = (row) => {
  if (row.commitSource === 'recorded') return '包版當時寫在交付說明裡的版本'
  if (row.commitSource === 'inferred') return '推定：當時沒留，用包版時間點 main 分支的位置回推'
  return '查不到'
}

const copy = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    area.remove()
  }
  copied.value = key
  setTimeout(() => {
    if (copied.value === key) copied.value = ''
  }, 1500)
}
</script>

<style scoped>
.moi-pkg {
  font-size: 1rem;
}

.moi-pkg strong {
  font-size: inherit;
}

.moi-pkg .steps > li > strong {
  font-size: 1.08rem;
}

.sec-title {
  font-size: 1.3rem;
  margin: 32px 0 14px;
  color: var(--c-text-indigo-600);
}

.latest {
  border: 1px solid var(--c-border-indigo-600);
  border-left-width: 6px;
  border-radius: 12px;
  padding: 20px 24px;
  background: var(--c-bg-white);
}

.latest-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.latest-date {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--c-text-slate-800);
}

.kv {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 8px 20px;
  margin: 0;
  line-height: 1.7;
}

.kv dt {
  color: var(--c-text-slate-500);
  white-space: nowrap;
}

.kv dd {
  margin: 0;
  min-width: 0;
  color: var(--c-text-slate-800);
}

.hash {
  word-break: break-all;
}

.sub {
  color: var(--c-text-slate-500);
  font-size: 0.9rem;
  margin-left: 6px;
}

.chip {
  display: inline-block;
  padding: 1px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  line-height: 1.6;
  white-space: nowrap;
  border: 1px solid transparent;
}

.chip-env {
  background: var(--c-bg-blue-100);
  color: var(--c-text-blue-800);
  border-color: var(--c-border-blue-300);
}

.chip-note {
  background: var(--c-bg-green-100);
  color: var(--c-text-green-800);
  border-color: var(--c-border-green-300);
}

.chip-guess {
  background: var(--c-bg-amber-100);
  color: var(--c-text-amber-800);
  border-color: var(--c-border-amber-400);
  margin-left: 4px;
}

.copy-btn {
  margin-left: 8px;
  padding: 1px 10px;
  font-size: 0.8rem;
  border-radius: 6px;
  border: 1px solid var(--c-border-slate-300);
  background: var(--c-bg-slate-100);
  color: var(--c-text-slate-700);
  cursor: pointer;
}

.steps {
  padding-left: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
  line-height: 1.8;
}

.steps pre {
  margin: 10px 0 0;
  padding: 12px 16px;
  font-size: 0.95rem;
}

.steps ul {
  margin: 8px 0 0;
  padding-left: 22px;
  list-style: disc;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tab {
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid var(--c-border-slate-300);
  background: var(--c-bg-white);
  color: var(--c-text-slate-700);
  font-size: 0.95rem;
  cursor: pointer;
}

.tab-on {
  background: var(--c-bg-indigo-600);
  border-color: var(--c-border-indigo-600);
  color: var(--c-text-white);
  font-weight: 600;
  box-shadow: 0 0 0 2px var(--c-border-indigo-600);
}

.tab-count {
  display: inline-block;
  margin-left: 8px;
  padding: 0 8px;
  border-radius: 999px;
  font-size: 0.8rem;
  background: var(--c-bg-slate-100);
  color: var(--c-text-slate-700);
}

.tab-desc {
  margin: 12px 0;
  color: var(--c-text-slate-600);
}

.rec-table th,
.rec-table td {
  font-size: 0.95rem;
  vertical-align: top;
}

.rec-table th {
  white-space: nowrap;
}

/* 備註欄吃掉剩下的寬度,其他欄照內容寬 */
.rec-table .note-col {
  width: 100%;
  min-width: 220px;
}

.rec-row {
  cursor: pointer;
}

.rec-row:hover,
.rec-open {
  background: var(--c-bg-slate-50);
}

.rec-detail td {
  background: var(--c-bg-slate-50);
  padding: 14px 24px 18px;
}

.nowrap {
  white-space: nowrap;
}

.num {
  text-align: right;
}

.more {
  color: var(--c-text-indigo-600);
  font-size: 0.9rem;
}

.legend {
  margin: 16px 0 0;
  padding-left: 22px;
  line-height: 1.8;
  color: var(--c-text-slate-600);
  font-size: 0.95rem;
  list-style: disc;
}
</style>
