<script setup lang="ts">
import { motion, AnimatePresence } from 'motion-v'
const emit = defineEmits(['update:modelValue', 'open', 'close'])
const modelValue = defineModel({ default: false })
watch(modelValue,(bl)=>{
  if(bl){
    emit('open')
  } else {
    emit('close')
  }
})
</script>
<template>
  <AnimatePresence>
    <motion.div
      v-if="modelValue"
      :initial="{ opacity: 0 }"
      :animate="{ opacity: 1 }"
      :exit="{ opacity: 0 }"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 backdrop-blur-xl"
    >
    </motion.div>
    <motion.div
      class="fixed inset-0 z-51 flex items-center justify-center"
      v-if="modelValue"
      :initial="{ opacity: 0, scale: 0.8 }"
      :animate="{ opacity: 1, scale: 1 }"
      :exit="{ opacity: 0, scale: 0.4 }"
    >
      <slot />
    </motion.div>
  </AnimatePresence>
</template>
