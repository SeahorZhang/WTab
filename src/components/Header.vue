<script setup lang="ts">
import SettingsDialog from './SettingsDialog/index.vue'
import { settingsDialogVisible } from '@/store'
</script>

<template>
  <nav class="flex h-10 items-center justify-end gap-2 px-4">
    <button
      type="button"
      aria-label="设置"
      class="glass-dark group flex size-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition duration-200 hover:text-white active:scale-95"
      @click="settingsDialogVisible = true"
    >
      <Icon
        class="text-lg transition-transform duration-300 group-hover:rotate-60"
        icon="heroicons:cog-6-tooth-solid"
      />
    </button>
  </nav>

  <SettingsDialog v-model="settingsDialogVisible" />
</template>
