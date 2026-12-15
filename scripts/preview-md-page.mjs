// 檢查「頁面內容直接取自 md」的章節(目前是第 21 章)轉成 HTML 有沒有轉壞,並產一份本機預覽。
// 用法(PowerShell,在 repo 根目錄;先 npm run build 才有站台的 css):
//   node scripts/preview-md-page.mjs src/docs/21-權限問題排查.md dist/_preview.html
// 預覽檔放在 dist/ 底下,下次 build 會被清掉,不會進版控也不會被部署。
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { renderMd } from '../src/utils/renderMd.js'

const [mdPath, outPath] = process.argv.slice(2)
if (!mdPath) {
  console.error('用法: node scripts/preview-md-page.mjs <md 路徑> [輸出 html 路徑]')
  process.exit(2)
}

const md = readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n')
const html = renderMd(md, { skipTitle: true, skipSections: ['目錄'] })

const count = (re, s) => (s.match(re) || []).length
const problems = []

// md 與 html 的數量要對得上
const mdFences = count(/^```/gm, md) / 2
const htmlPre = count(/<pre /g, html)
if (mdFences !== htmlPre) problems.push(`程式碼區塊數量不符: md ${mdFences}、html ${htmlPre}`)

const mdTables = count(/^\s*\|[\s:|-]+\|\s*$/gm, md)
const htmlTables = count(/<table>/g, html)
if (mdTables !== htmlTables) problems.push(`表格數量不符: md ${mdTables}、html ${htmlTables}`)

// 標籤要成對
for (const tag of ['ul', 'ol', 'li', 'table', 'tr', 'pre', 'p', 'h3', 'h4']) {
  const open = count(new RegExp(`<${tag}[ >]`, 'g'), html)
  const close = count(new RegExp(`</${tag}>`, 'g'), html)
  if (open !== close) problems.push(`<${tag}> 開 ${open}、關 ${close},不成對`)
}

// 程式碼區塊以外不應該留下 md 記號
const outside = html.replace(/<pre [\s\S]*?<\/pre>/g, '')
if (/```/.test(outside)) problems.push('程式碼區塊以外還有 ``` 記號')
if (/\*\*/.test(outside)) problems.push('還有沒轉掉的 ** 粗體記號')
if (/(^|>)\s*\|[^<]*\|/.test(outside)) problems.push('還有沒轉掉的表格列')
if (/&lt;!--/.test(outside)) problems.push('md 的定位註解被當成文字輸出')

// 查詢編號要連續且不重複
const ids = [...md.matchAll(/^<!-- (Q\d\d) -->$/gm)].map((m) => m[1])
const expected = ids.map((_, i) => 'Q' + String(i + 1).padStart(2, '0'))
if (ids.join() !== expected.join()) problems.push(`查詢編號不連續或重複: ${ids.join('、')}`)

console.log(`程式碼區塊 ${htmlPre}、表格 ${htmlTables}、清單 ${count(/<(ul|ol) /g, html)}、查詢 ${ids.length} 支、HTML ${html.length} 字元`)

if (outPath) {
  const assetsDir = join(dirname(outPath), 'assets')
  const css = existsSync(assetsDir) ? readdirSync(assetsDir).filter((f) => f.endsWith('.css')) : []
  const links = css.map((f) => `<link rel="stylesheet" href="assets/${f}">`).join('')
  const dark = process.argv.includes('--dark') ? ' class="dark"' : ''
  writeFileSync(
    outPath,
    `<!doctype html><html lang="zh-Hant"${dark}><head><meta charset="utf-8"><title>預覽</title>${links}</head>` +
      `<body><main style="max-width: 1100px; margin: 0 auto; padding: 24px;">${html}</main></body></html>`,
    'utf8'
  )
  console.log(`預覽: ${outPath}`)
}

if (problems.length) {
  console.error('有問題:\n- ' + problems.join('\n- '))
  process.exit(1)
}
console.log('檢查通過')
