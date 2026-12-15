// 把 src/docs 的規範 md 轉成站台頁面用的 HTML。
// 只支援規範實際用到的寫法:標題、段落、清單(可巢狀)、表格、程式碼區塊、引言、分隔線、行內 `code` 與 **粗體**。
// 來源是本 repo 自己的 md(build 時以 ?raw 匯入),不處理外部輸入。
// 顏色一律用 color-tokens.css 已有的變數(維護規則 5)。

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

const H2 = 'font-size: 1.3rem; margin: 32px 0 16px; color: var(--c-text-indigo-600);'
const H3 = 'font-size: 1.05rem; font-weight: 600; margin: 24px 0 10px;'
const H4 = 'font-weight: 600; margin: 16px 0 8px;'
const P = 'margin: 0 0 12px; line-height: 1.9;'
const LIST = 'margin: 0 0 12px; padding-left: 22px; line-height: 1.9;'
const SUBLIST = 'margin: 4px 0; padding-left: 22px; line-height: 1.9;'

const LIST_RE = /^(\s*)([-*]|\d+\.)\s+(.*)$/

function renderList(lines) {
  // lines: [{ indent, ordered, text }]
  let html = ''
  const stack = []
  const open = (item, nested) => {
    const tag = item.ordered ? 'ol' : 'ul'
    const style = (nested ? SUBLIST : LIST) + (item.ordered ? ' list-style: decimal;' : ' list-style: disc;')
    html += `<${tag} style="${style}">`
    stack.push({ indent: item.indent, tag })
  }
  for (const item of lines) {
    if (!stack.length) {
      open(item, false)
    } else if (item.indent > stack[stack.length - 1].indent) {
      open(item, true)
    } else {
      html += '</li>'
      while (stack.length > 1 && item.indent < stack[stack.length - 1].indent) {
        html += `</${stack.pop().tag}></li>`
      }
    }
    html += `<li>${inline(item.text)}`
  }
  while (stack.length) {
    html += `</li></${stack.pop().tag}>`
  }
  return html
}

function renderTable(rows) {
  const cells = (row) => row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim())
  const head = cells(rows[0])
  const body = rows.slice(2).map(cells)
  return (
    '<div class="table-wrap" style="margin-bottom: 16px;"><table><thead><tr>' +
    head.map((c) => `<th>${inline(c)}</th>`).join('') +
    '</tr></thead><tbody>' +
    body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
    '</tbody></table></div>'
  )
}

/**
 * @param {string} md
 * @param {{ skipTitle?: boolean, skipSections?: string[] }} options
 *   skipTitle: 不輸出第一個 # 標題(站台已有章節標題)
 *   skipSections: 要略過的 ## 小節標題(整節不輸出)
 */
export function renderMd(md, { skipTitle = true, skipSections = [] } = {}) {
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  let html = ''
  let i = 0
  let skipping = false

  while (i < lines.length) {
    const line = lines[i]

    // 程式碼區塊
    if (/^```/.test(line)) {
      const buf = []
      i++
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++])
      i++
      if (!skipping) {
        html += `<pre style="margin: 0 0 12px; max-height: 460px; overflow: auto;"><code>${esc(buf.join('\n'))}</code></pre>`
      }
      continue
    }

    // 標題
    const h = /^(#{1,4})\s+(.*)$/.exec(line)
    if (h) {
      const level = h[1].length
      const text = h[2].trim()
      if (level === 2) skipping = skipSections.includes(text.replace(/^\d+\.\s*/, ''))
      if (!skipping && !(level === 1 && skipTitle)) {
        if (level === 1) html += `<h3 style="${H2}">${inline(text)}</h3>`
        else if (level === 2) html += `<h3 style="${H2}">${inline(text)}</h3>`
        else if (level === 3) html += `<h4 style="${H3}">${inline(text)}</h4>`
        else html += `<p style="${H4}">${inline(text)}</p>`
      }
      i++
      continue
    }

    if (skipping) {
      i++
      continue
    }

    // 空行、分隔線、HTML 註解(md 內的定位標記)
    if (/^\s*$/.test(line) || /^---+\s*$/.test(line) || /^<!--.*-->\s*$/.test(line)) {
      i++
      continue
    }

    // 引言
    if (/^>\s?/.test(line)) {
      const buf = []
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''))
      html += `<p class="muted" style="margin: 0 0 16px; line-height: 1.8;">${buf.map(inline).join('<br>')}</p>`
      continue
    }

    // 表格
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const buf = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) buf.push(lines[i++])
      html += renderTable(buf)
      continue
    }

    // 清單(含巢狀)
    if (LIST_RE.test(line)) {
      const buf = []
      while (i < lines.length && LIST_RE.test(lines[i])) {
        const m = LIST_RE.exec(lines[i++])
        buf.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] })
      }
      html += renderList(buf)
      continue
    }

    // 段落
    const buf = []
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^```/.test(lines[i]) &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !/^\s*\|/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !LIST_RE.test(lines[i])
    ) {
      buf.push(lines[i++])
    }
    html += `<p style="${P}">${buf.map(inline).join('<br>')}</p>`
  }

  return html
}
