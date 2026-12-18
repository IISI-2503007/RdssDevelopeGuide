<template>
  <div>
    <article class="card" style="margin-bottom: 24px; background: var(--c-bg-amber-100); border-color: var(--c-border-amber-400);">
      <p style="margin: 0 0 8px; color: var(--c-text-amber-800);"><strong>📌 怎麼用這一章</strong></p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: var(--c-text-amber-800);">
        <li>後端主機會主動連出去的外部位址都記在這裡：連誰、哪個埠、用在哪、沒開通時功能會怎樣。</li>
        <li>SE 申請防火牆看第 2、3 節；PG 新增或修改對外連線時照第 8 節補這份清單並通知 SE。</li>
        <li>這一頁的內容直接取自 <code>src/docs/23-對外連線.md</code>，要改內容只改那份 MD。</li>
      </ul>
    </article>
    <div v-html="html"></div>
  </div>
</template>

<script setup>
import raw from '@/docs/23-對外連線.md?raw'
import { renderMd } from '@/utils/renderMd'

const html = renderMd(raw, { skipTitle: true, skipSections: ['目錄'] })
</script>
