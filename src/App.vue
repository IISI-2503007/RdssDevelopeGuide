<template>
  <n-config-provider
    :theme="isDark ? darkTheme : null"
    :theme-overrides="themeOverrides"
    abstract
  >
    <n-message-provider placement="top-right">
      <main v-if="!isSiteUnlocked" class="min-h-screen flex items-center justify-center">
        <PasswordGate class="w-full" @unlock="isSiteUnlocked = true" />
      </main>
      <router-view v-else />
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { ref } from 'vue'
import { NConfigProvider, NMessageProvider, darkTheme } from 'naive-ui'
import PasswordGate from '@/content/PasswordGate.vue'
import { isDark } from '@/utils/theme'

const isSiteUnlocked = ref(false)

/**
 * @type import('naive-ui').GlobalThemeOverrides
 */
const themeOverrides = {
  common: {
    fontFamily: 'Microsoft JhengHei',
  }
}
</script>

<style>
@import './style.css';
</style>
