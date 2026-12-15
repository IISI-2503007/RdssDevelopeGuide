<template>
  <div>
    <article class="card" style="margin-bottom: 24px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
      <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 怎麼用這一章</strong></p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: var(--c-text-amber-800);">
        <li>系統裡要用到憑證或金鑰的簽章功能都記在這裡：用在哪、憑證放哪、怎麼換、壞掉時畫面顯示什麼。</li>
        <li>目前收錄一種：收據數位簽章（員額審查費收據、研究發展費收據）。之後有新的簽章功能比照第 2 節加一節。</li>
        <li>這一頁的內容直接取自 <code>src/docs/22-簽章與憑證.md</code>，要改內容只改那份 MD。</li>
      </ul>
    </article>
    <div v-html="html"></div>
  </div>
</template>

<script setup>
import raw from '@/docs/22-簽章與憑證.md?raw'
import { renderMd } from '@/utils/renderMd'

const html = renderMd(raw, { skipTitle: true, skipSections: ['目錄'] })
</script>
