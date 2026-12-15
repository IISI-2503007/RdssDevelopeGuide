<template>
  <div>
    <article class="card" style="margin-bottom: 24px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
      <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 怎麼用這一章</strong></p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: var(--c-text-amber-800);">
        <li>各模組 PG 收到權限相關的回報，照這一章自己查、自己處理，做完交給負責人覆核。</li>
        <li>要交給 AI 工具：按右上角「下載規範MD檔」，把 <code>21-權限問題排查.md</code> 連同第 11、13、20 章的 MD 與 <code>assets/</code> 資料夾一起給它，再告訴它環境、帳號、頁面、看到什麼、誰哪天回報的。</li>
        <li>這一頁的內容直接取自那份 MD，兩邊一定相同。要改內容只改 <code>src/docs/21-權限問題排查.md</code>。</li>
      </ul>
    </article>
    <div v-html="html"></div>
  </div>
</template>

<script setup>
import raw from '@/docs/21-權限問題排查.md?raw'
import { renderMd } from '@/utils/renderMd'

const html = renderMd(raw, { skipTitle: true, skipSections: ['目錄'] })
</script>
