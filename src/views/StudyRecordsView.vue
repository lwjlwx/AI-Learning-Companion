<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">学习记录</h1>
    <div class="bg-white rounded-xl shadow-soft p-4 mb-4 flex items-center justify-between">
      <div class="text-sm text-gray-600">展示最近的练习汇总（来自本地记录）</div>
      <button @click="clearHistory" class="px-3 py-1.5 text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition-colors text-sm">
        清空记录
      </button>
    </div>
    <div v-if="records.length" class="space-y-3">
      <div v-for="rec in records" :key="rec.timestamp+rec.knowledgePoint" class="bg-white rounded-xl shadow-soft p-4">
        <div class="flex items-center justify-between">
          <div class="font-medium text-gray-800">{{ rec.knowledgePoint }}</div>
          <div class="text-sm text-gray-500">{{ formatRelative(rec.timestamp) }}</div>
        </div>
        <div class="mt-2 text-sm text-gray-700">题目数量：{{ rec.total }}，正确率：
          <span :class="rec.accuracy >= 70 ? 'text-green-600' : 'text-red-600'" class="font-medium">{{ rec.accuracy }}%</span>
        </div>
      </div>
    </div>
    <div v-else class="bg-white rounded-xl shadow-soft p-8 text-center text-gray-500">暂无记录</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const records = ref([])

const getUserKey = () => {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null')
    return (u && (u.id || u.username)) ? String(u.id || u.username) : 'guest'
  } catch { return 'guest' }
}
const nsKey = (suffix) => `${getUserKey()}:${suffix}`

const load = () => {
  records.value = JSON.parse(localStorage.getItem(nsKey('recentStudyHistory')) || '[]')
}

const clearHistory = () => {
  localStorage.removeItem(nsKey('recentStudyHistory'))
  load()
}

const formatRelative = (ts) => {
  const date = new Date(ts)
  const now = new Date()
  const diff = now - date
  const day = 24 * 60 * 60 * 1000
  if (diff < day) return '今天'
  if (diff < 2 * day) return '昨天'
  const days = Math.floor(diff / day)
  return `${days}天前`
}

const onVis = () => {
  if (document.visibilityState === 'visible') load()
}

onMounted(() => {
  load()
  document.addEventListener('visibilitychange', onVis)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onVis)
})
</script> 