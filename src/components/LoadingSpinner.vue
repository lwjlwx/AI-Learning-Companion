<template>
  <div class="flex flex-col items-center justify-center">
    <div class="relative">
      <div class="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <div v-if="showOverlay" class="absolute inset-0 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
        <div class="w-10 h-10 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    </div>
    <p v-if="message" class="mt-3 text-sm text-gray-600">{{ message }}</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  message: {
    type: String,
    default: ''
  },
  showOverlay: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>