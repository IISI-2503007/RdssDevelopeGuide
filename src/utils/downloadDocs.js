import JSZip from 'jszip'
import { saveAs } from 'file-saver'

// 使用 Vite 的 ?raw 語法匯入 md 檔案為純文字
import doc01 from '@/docs/01-API協作規則.md?raw'
import doc02 from '@/docs/02-參數一致性.md?raw'
import doc03 from '@/docs/03-日期與時間格式.md?raw'
import doc04 from '@/docs/04-分頁資料格式.md?raw'
import doc05 from '@/docs/05-API呼叫方式.md?raw'
import doc06 from '@/docs/06-文字欄位長度.md?raw'
import doc07 from '@/docs/07-上傳格式.md?raw'
import doc08 from '@/docs/08-下載格式.md?raw'
import doc09 from '@/docs/09-下拉選單API.md?raw'
import doc10 from '@/docs/10-GraphAPI寄信.md?raw'
import doc11 from '@/docs/11-頁面權限.md?raw'
import doc12 from '@/docs/12-Fortify掃描規則.md?raw'
import doc13 from '@/docs/13-權限模型與最大管理員規範.md?raw'
import doc14 from '@/docs/14-地端啟動與環境DB切換.md?raw'
import doc15 from '@/docs/15-Git上板流程.md?raw'
import doc16 from '@/docs/16-錯誤代碼與例外日誌.md?raw'
import doc18 from '@/docs/18-Jira問題單.md?raw'
import doc19 from '@/docs/19-異動紀錄功能代碼.md?raw'
import doc20 from '@/docs/20-DBA交付包.md?raw'
import doc21 from '@/docs/21-權限問題排查.md?raw'
import doc22 from '@/docs/22-簽章與憑證.md?raw'

// 附件：非 .md 的可取用範本
import launchJson from '@/docs/assets/launch.json?raw'
import dbaSheet from '@/docs/assets/dba-package/00_DBA執行單.md?raw'
import dbaForward from '@/docs/assets/dba-package/01_forward_範本.sql?raw'
import dbaVerification from '@/docs/assets/dba-package/02_verification.sql?raw'
import dbaRollback from '@/docs/assets/dba-package/03_rollback_範本.sql?raw'
import setupConsistencyCheck from '@/docs/assets/permission/setup_consistency_check.sql?raw'
import updateSkill from '@/docs/assets/rdss-guide-update/SKILL.md?raw'
import updateSkillMetadata from '@/docs/assets/rdss-guide-update/agents/openai.yaml?raw'
import updateUsage from '@/docs/assets/guide-update-usage.md?raw'

export const guideVersion = '2026-12-15'

// protected: true 的項目對應 Home.vue 上鎖的章節，未解鎖時不打包。
// Home.vue 的 sections 改了哪章上鎖，這裡要一起改。
const docs = [
  { name: '01-API協作規則.md', content: doc01 },
  { name: '02-參數一致性.md', content: doc02 },
  { name: '03-日期與時間格式.md', content: doc03 },
  { name: '04-分頁資料格式.md', content: doc04 },
  { name: '05-API呼叫方式與後端輸入驗證.md', content: doc05 },
  { name: '06-文字欄位長度.md', content: doc06 },
  { name: '07-上傳格式.md', content: doc07 },
  { name: '08-下載格式.md', content: doc08 },
  { name: '09-下拉選單API.md', content: doc09 },
  { name: '10-GraphAPI寄信.md', content: doc10, protected: true },
  { name: '11-頁面權限.md', content: doc11, protected: true },
  { name: '12-Fortify掃描規則.md', content: doc12 },
  { name: '13-權限模型與最大管理員規範.md', content: doc13, protected: true },
  { name: '14-地端啟動與環境DB切換.md', content: doc14, protected: true },
  { name: '15-Git上板流程.md', content: doc15 },
  { name: '16-錯誤代碼與例外日誌.md', content: doc16, protected: true },
  { name: '18-Jira問題單.md', content: doc18, protected: true },
  { name: '19-異動紀錄功能代碼.md', content: doc19, protected: true },
  { name: '20-DBA交付包.md', content: doc20, protected: true },
  { name: '21-權限問題排查.md', content: doc21, protected: true },
  { name: '22-簽章與憑證.md', content: doc22, protected: true }
]

// 非 .md 的附件，放在 ZIP 內的 assets/ 子資料夾
const assets = [
  { name: 'launch.json', content: launchJson, protected: true },
  { name: 'dba-package/00_DBA執行單.md', content: dbaSheet, protected: true },
  { name: 'dba-package/01_forward_範本.sql', content: dbaForward, protected: true },
  { name: 'dba-package/02_verification.sql', content: dbaVerification, protected: true },
  { name: 'dba-package/03_rollback_範本.sql', content: dbaRollback, protected: true },
  { name: 'permission/setup_consistency_check.sql', content: setupConsistencyCheck, protected: true }
]

export function createDocsZip({ includeProtected = false } = {}) {
  const zip = new JSZip()
  const folder = zip.folder('RDSS專案-前後端協作規範')
  const allowed = item => includeProtected || !item.protected
  const allowedDocs = docs.filter(allowed)
  const allowedAssets = assets.filter(allowed)

  for (const doc of allowedDocs) {
    folder.file(doc.name, doc.content)
  }

  if (allowedAssets.length) {
    const assetFolder = folder.folder('assets')
    for (const asset of allowedAssets) {
      assetFolder.file(asset.name, asset.content)
    }
  }

  folder.file('使用說明-更新規範.md', updateUsage)
  folder.file('skills/rdss-guide-update/SKILL.md', updateSkill)
  folder.file('skills/rdss-guide-update/agents/openai.yaml', updateSkillMetadata)
  folder.file('規範版本.json', JSON.stringify({
    schemaVersion: 1,
    guideVersion,
    includesProtected: includeProtected,
    documents: allowedDocs.map(doc => doc.name),
    assets: allowedAssets.map(asset => `assets/${asset.name}`),
    note: '只列本包實際收錄的規範與附件；未收錄不代表刪除，不含僅在網站顯示的章節。'
  }, null, 2))
  return zip
}

export async function downloadAllDocs(options = {}) {
  const zip = createDocsZip(options)
  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, 'RDSS專案-前後端協作規範.zip')
}
