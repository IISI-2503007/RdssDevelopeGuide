<template>
  <div class="flex flex-col h-screen min-w-0 overflow-hidden">
    <!-- 版面:標題列固定高度,下方左目錄／右內容各自獨立;只有內容區會滾動 -->
    <header class="hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8">
      <nav class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
        <div class="font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full">RDSS Development Guide</div>
      </nav>
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3">
        <h2 class="text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full">RDSS專案-前後端協作規範</h2>
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            @click="toggleTheme"
            :title="isDark ? '切換為白天模式' : '切換為夜晚模式'"
            :aria-label="isDark ? '切換為白天模式' : '切換為夜晚模式'"
            class="inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"
          >
            <svg v-if="isDark" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
            </svg>
            <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
            </svg>
          </button>
          <button
            @click="handleDownload"
            :disabled="isDownloading"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="!isDownloading" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <svg v-else class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            {{ isDownloading ? '打包中...' : '下載規範MD檔' }}
          </button>
          <span class="text-xs sm:text-sm text-gray-500">最後編輯日期：{{ guideVersion }}</span>
        </div>
      </div>
    </header>

    <!-- Content wrapper with responsive layout -->
    <div class="flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8">
      <!-- Sidebar - hidden on mobile, visible on desktop;佔滿高度、自己滾動,不跟內容一起動 -->
      <aside class="hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8">
        <nav class="bg-white rounded-xl p-5 shadow-lg">
          <div class="text-xl font-bold mb-4 text-slate-600">目錄</div>
          <ul class="space-y-1">
            <li 
              v-for="section in sections" 
              :key="section.id"
            >
              <a 
                :href="`#${section.id}`" 
                class="block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1"
                :class="{ 'bg-slate-100 text-slate-700 translate-x-1': activeSection === section.id }"
                @click.prevent="scrollToSection(section.id)"
              >
                {{ section.title }}
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <!-- Mobile navigation menu button -->
      <div class="lg:hidden fixed bottom-6 right-6 z-40">
        <button 
          @click="toggleMobileMenu"
          class="bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- Mobile menu overlay -->
      <div 
        v-if="showMobileMenu"
        class="lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50"
        style="height: 100dvh; height: 100vh;"
        @click="toggleMobileMenu"
      >
        <div 
          class="absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto"
          style="height: 100dvh; height: 100vh;"
          @click.stop
        >
          <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div class="text-xl font-bold text-slate-700">目錄</div>
            <button 
              @click="toggleMobileMenu"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <ul class="p-4 space-y-2">
            <li 
              v-for="section in sections" 
              :key="section.id"
            >
              <a 
                :href="`#${section.id}`" 
                class="block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700"
                :class="{ 'bg-indigo-100 text-indigo-700 font-medium': activeSection === section.id }"
                @click="scrollToSectionMobile(section.id)"
              >
                {{ section.title }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Main content with responsive width -->
      <main id="sections" ref="mainRef" class="flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden">
        <n-collapse v-model:expanded-names="expandedNames" display-directive="if" arrow-placement="right">
          <n-collapse-item 
            v-for="section in sections" 
            :key="section.id" 
            :name="section.id"
            :id="section.id"
          >
            <template #header>
              <div class="flex items-center justify-between w-full">
                <span class="text-lg md:text-xl lg:text-2xl font-bold">{{ section.title }}</span>
                <span
                  v-if="section.protected && !isProtectedUnlocked"
                  style="font-size:1rem;margin-right:8px;opacity:0.55;"
                  title="需要密碼"
                >🔒</span>
              </div>
            </template>
            <PasswordGate
              v-if="section.protected && !isProtectedUnlocked"
              @unlock="handleUnlock"
            />
            <component v-else :is="section.component" />
          </n-collapse-item>
        </n-collapse>

        <!-- Footer 跟著內容區捲動 -->
        <footer class="mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200">
          <p class="text-sm md:text-base">© 2026 RDSS Development Guide</p>
        </footer>
      </main>
    </div>
  </div>
</template>

<script setup>
import { defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { NCollapse, NCollapseItem } from 'naive-ui'
import { downloadAllDocs, guideVersion } from '@/utils/downloadDocs'
import { isDark, toggleTheme } from '@/utils/theme'
import PasswordGate from '@/content/PasswordGate.vue'

const isDownloading = ref(false)

// ── Protected section auth ─────────────────────────────────────────────
const _pk = '_p'
const isProtectedUnlocked = ref(false)

function handleUnlock(token) {
  isProtectedUnlocked.value = true
  localStorage.setItem(_pk, token)
}

// Named reference so it can be properly removed from beforeunload
const _clearAuth = () => localStorage.removeItem(_pk)
// ───────────────────────────────────────────────────────────────────────

const handleDownload = async () => {
  isDownloading.value = true
  try {
    await downloadAllDocs({ includeProtected: isProtectedUnlocked.value })
  } finally {
    isDownloading.value = false
  }
}

const sections = [
  { id: 'section-1', title: '1. API 協作規則', component: defineAsyncComponent(() => import('@/content/ApiFormat.vue')) },
  { id: 'section-2', title: '2. 參數一致性', component: defineAsyncComponent(() => import('@/content/ResponseStructure.vue')) },
  { id: 'section-3', title: '3. 日期與時間格式', component: defineAsyncComponent(() => import('@/content/DateTimeFormat.vue')) },
  { id: 'section-4', title: '4. 分頁資料格式', component: defineAsyncComponent(() => import('@/content/PaginationFormat.vue')) },
  { id: 'section-5', title: '5. API 呼叫方式', component: defineAsyncComponent(() => import('@/content/ApiCallMethod.vue')) },
  { id: 'section-6', title: '6. 文字欄位長度', component: defineAsyncComponent(() => import('@/content/TextFieldLength.vue')) },
  { id: 'section-7', title: '7. 上傳格式', component: defineAsyncComponent(() => import('@/content/UploadFormat.vue')) },
  { id: 'section-8', title: '8. 下載格式', component: defineAsyncComponent(() => import('@/content/DownloadFormat.vue')) },
  { id: 'section-9', title: '9. 下拉選單 API (待討論)', component: defineAsyncComponent(() => import('@/content/DropdownApi.vue')) },
  { id: 'section-10', title: '10. Graph API 寄信', component: defineAsyncComponent(() => import('@/content/GraphMailSpec.vue')), protected: true },
  { id: 'section-11', title: '11. 頁面權限', component: defineAsyncComponent(() => import('@/content/PagePermission.vue')), protected: true },
  { id: 'section-12', title: '12. Fortify 掃描規則', component: defineAsyncComponent(() => import('@/content/FortifyRules.vue')) },
  { id: 'section-13', title: '13. 權限模型與最大管理員規範', component: defineAsyncComponent(() => import('@/content/PermissionModel.vue')), protected: true },
  { id: 'section-14', title: '14. 地端啟動與環境 DB 切換', component: defineAsyncComponent(() => import('@/content/LocalEnvironment.vue')), protected: true },
  { id: 'section-15', title: '15. Git 上板流程', component: defineAsyncComponent(() => import('@/content/GitWorkflow.vue')) },
  { id: 'section-16', title: '16. 錯誤代碼與例外日誌', component: defineAsyncComponent(() => import('@/content/ErrorCodeLogging.vue')), protected: true },
  { id: 'section-17', title: '17. SIT 資料匯入不覆蓋表', component: defineAsyncComponent(() => import('@/content/NoOverwriteTables.vue')), protected: true },
  { id: 'section-18', title: '18. Jira 問題單建單與狀態流程', component: defineAsyncComponent(() => import('@/content/JiraTicketRules.vue')), protected: true },
  { id: 'section-19', title: '19. 異動紀錄功能代碼', component: defineAsyncComponent(() => import('@/content/AuditLogFuncCode.vue')), protected: true },
  // ⚠️ 規則：測試環境與測試帳號永遠排在最後兩項，新增規範請插在它們上方。詳見 _dev-notes/_SECTION_ORDER_RULE.md
  { id: 'section-20', title: '20. DBA 交付包', component: defineAsyncComponent(() => import('@/content/DbaDeliverable.vue')), protected: true },
  { id: 'section-21', title: '21. 權限問題排查與處理', component: defineAsyncComponent(() => import('@/content/PermissionTroubleshoot.vue')), protected: true },
  { id: 'section-22', title: '22. 簽章與憑證', component: defineAsyncComponent(() => import('@/content/SignatureCert.vue')), protected: true },
  { id: 'appendix', title: '23. 測試環境', component: defineAsyncComponent(() => import('@/content/TestEnvironment.vue')), protected: true },
  { id: 'section-last', title: '24. 測試帳號', component: defineAsyncComponent(() => import('@/content/TestAccounts.vue')), protected: true }
]

const activeSection = ref(sections[0]?.id || '')
const showMobileMenu = ref(false)
// 內容區是唯一的滾動容器(不是 window),捲動與章節定位都以它為準
const mainRef = ref(null)
let onScrollHandler
let rafId = null
// 捲軸平常隱藏,捲動中或滑鼠移上去才顯示
let scrollbarTimer = null
const showScrollbarWhileScrolling = () => {
  const el = mainRef.value
  if (!el) return
  el.classList.add('is-scrolling')
  clearTimeout(scrollbarTimer)
  scrollbarTimer = setTimeout(() => el.classList.remove('is-scrolling'), 800)
}

// 預設全部收合，點擊才展開（避免大量 DOM 造成卡頓）
const expandedNames = ref([])

// 切換移動版選單
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

// 滾動到指定章節
const scrollToSection = (sectionId) => {
  activeSection.value = sectionId
  const element = document.getElementById(sectionId)
  const container = mainRef.value
  if (element && container) {
    // 如果是第一個section，直接滾動到頂部
    if (sectionId === 'section-1') {
      container.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      return
    }

    // 其他 section 對齊內容區頂端,留一點邊距
    const topGap = 8
    const elementPosition = element.getBoundingClientRect().top - container.getBoundingClientRect().top
    const offsetPosition = elementPosition + container.scrollTop - topGap

    container.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

// 移動版滾動並關閉選單
const scrollToSectionMobile = (sectionId) => {
  scrollToSection(sectionId)
  toggleMobileMenu()
}

const updateActiveSection = () => {
  const container = mainRef.value
  if (!container) return
  const containerTop = container.getBoundingClientRect().top
  const offsetTop = 40
  const sectionElements = sections
    .map(section => document.getElementById(section.id))
    .filter(Boolean)

  if (!sectionElements.length) return

  let current = sectionElements[0]
  for (const el of sectionElements) {
    if (el.getBoundingClientRect().top - containerTop - offsetTop <= 0) {
      current = el
    } else {
      break
    }
  }

  activeSection.value = current.id
}

onMounted(() => {
  onScrollHandler = () => {
    showScrollbarWhileScrolling()
    if (rafId) return
    rafId = requestAnimationFrame(() => {
      updateActiveSection()
      rafId = null
    })
  }

  mainRef.value?.addEventListener('scroll', onScrollHandler, { passive: true })
  window.addEventListener('resize', onScrollHandler, { passive: true })
  updateActiveSection()

  // 網址帶 ?expand=all 或 ?expand=section-3,section-5 可直接展開章節(檢視版面、截圖用)
  const expandParam = new URLSearchParams(window.location.search).get('expand')
  if (expandParam) {
    const ids = expandParam === 'all'
      ? sections.map(section => section.id)
      : expandParam.split(',').filter(id => sections.some(section => section.id === id))
    expandedNames.value = ids
    if (ids.length) nextTick(() => scrollToSection(ids[0]))
  }

  // Restore auth if still within the same browser session (not yet refreshed)
  const _stored = localStorage.getItem(_pk)
  if (_stored && /^[0-9a-f]{16}$/.test(_stored)) {
    isProtectedUnlocked.value = true
  }
  // Clear auth on page unload — refresh 重置保護狀態
  window.addEventListener('beforeunload', _clearAuth)
})

onBeforeUnmount(() => {
  if (onScrollHandler) {
    mainRef.value?.removeEventListener('scroll', onScrollHandler)
    window.removeEventListener('resize', onScrollHandler)
  }
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  clearTimeout(scrollbarTimer)
  window.removeEventListener('beforeunload', _clearAuth)
})
</script>

<style scoped>
/* 使用 Tailwind 的 @apply 來保留必要的樣式 */
:deep(.n-collapse-item__header) {
  @apply mt-5 cursor-pointer;
}

:deep(.n-collapse-item__header-main) {
  @apply w-full;
}

:deep(.n-collapse-item__content) {
  @apply p-5;
}

/* 捲軸:平常透明,滑鼠移上去或捲動中才顯示(目錄與內容區各自的捲軸) */
aside,
main {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}

aside:hover,
main:hover,
main.is-scrolling {
  scrollbar-color: #cbd5e1 transparent;
}

:global(.dark) aside:hover,
:global(.dark) main:hover,
:global(.dark) main.is-scrolling {
  scrollbar-color: #475569 transparent;
}

aside::-webkit-scrollbar,
main::-webkit-scrollbar {
  width: 8px;
}

aside::-webkit-scrollbar-track,
main::-webkit-scrollbar-track {
  background: transparent;
}

aside::-webkit-scrollbar-thumb,
main::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 4px;
}

aside:hover::-webkit-scrollbar-thumb,
main:hover::-webkit-scrollbar-thumb,
main.is-scrolling::-webkit-scrollbar-thumb {
  background: #cbd5e1;
}

aside::-webkit-scrollbar-thumb:hover,
main::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

:global(.dark) aside:hover::-webkit-scrollbar-thumb,
:global(.dark) main:hover::-webkit-scrollbar-thumb,
:global(.dark) main.is-scrolling::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>
