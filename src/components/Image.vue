<script setup lang="ts">
const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: String,
})

const imgRef = ref<HTMLImageElement>()
defineExpose({ imgRef })

/** 图片是否已完成解码，未完成时展示占位内容 */
const isLoaded = ref(false)
const hasLoadError = ref(false)

function markLoaded() {
  isLoaded.value = true
  hasLoadError.value = false
}

function markError() {
  isLoaded.value = false
  hasLoadError.value = true
}

function reset() {
  isLoaded.value = false
  hasLoadError.value = false
}

/**
 * 命中浏览器缓存时 load 事件可能早于监听器绑定，需要主动同步一次状态
 */
function syncFromElement() {
  const el = imgRef.value
  if (!el || !el.complete) return
  if (el.naturalWidth > 0) markLoaded()
  else markError()
}

watch(
  () => props.src,
  () => {
    reset()
    nextTick(syncFromElement)
  },
)

onMounted(() => {
  syncFromElement()
})
</script>

<template>
  <div class="relative inline-block size-full overflow-hidden">
    <img
      v-if="src && !hasLoadError"
      ref="imgRef"
      :src="src"
      @load="markLoaded"
      @error="markError"
      class="absolute inset-0 block size-full transition-opacity duration-200 ease-out"
      :class="isLoaded ? 'opacity-100' : 'opacity-0'"
      draggable="false"
      loading="eager"
      fetchpriority="high"
      decoding="async"
      :alt="alt"
    />

    <!-- 占位层：图片未就绪时立即可见，保证图标位在首帧就有内容 -->
    <div v-if="!isLoaded" class="absolute inset-0 flex items-center justify-center">
      <slot>
        <Icon
          :icon="hasLoadError ? 'tabler:photo-x' : 'tabler:photo'"
          class="text-3xl text-gray-300"
        />
      </slot>
    </div>
  </div>
</template>
