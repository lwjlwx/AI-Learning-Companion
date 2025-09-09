<template>
  <div class="space-y-8">
    <!-- 欢迎部分 -->
    <section class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
      <div class="max-w-3xl">
        <h2 class="text-[clamp(1.8rem,4vw,2.8rem)] font-bold mb-4 text-shadow">欢迎回来，{{ user.username }}！</h2>
        <p class="text-lg opacity-90 mb-6">AI助学伴侣将帮助你更高效地学习，通过个性化习题和智能解析，让你的学习事半功倍。</p>
        <div class="flex flex-wrap gap-4">
          <router-link to="/generate" class="px-6 py-3 bg-white text-indigo-600 font-medium rounded-md hover:bg-opacity-90 transition-colors shadow-md">
            <i class="fa fa-magic mr-2"></i>生成新习题
          </router-link>
          <router-link to="/practice" class="px-6 py-3 bg-indigo-500 bg-opacity-30 border border-white border-opacity-30 text-white font-medium rounded-md hover:bg-opacity-40 transition-colors">
            <i class="fa fa-book mr-2"></i>继续练习
          </router-link>
        </div>
      </div>
    </section>

    <!-- 学习数据统计 -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-700">已完成习题</h3>
          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <i class="fa fa-check-square-o"></i>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800">{{ stats.completed }}</p>
        <p class="text-sm text-green-600 mt-2">
          <i class="fa fa-arrow-up mr-1"></i>较上周增长12%
        </p>
      </div>
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-700">正确率</h3>
          <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <i class="fa fa-line-chart"></i>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800">{{ accuracy }}%</p>
        <p class="text-sm text-green-600 mt-2">
          <i class="fa fa-arrow-up mr-1"></i>较上周增长5%
        </p>
      </div>
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-700">错题数量</h3>
          <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
            <i class="fa fa-exclamation-triangle"></i>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800">{{ stats.wrong }}</p>
        <p class="text-sm text-red-600 mt-2">
          <i class="fa fa-arrow-down mr-1"></i>较上周减少3题
        </p>
      </div>
    </section>

    <!-- 最近学习记录 -->
    <section class="bg-white rounded-xl p-6 shadow-soft">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-gray-800">最近学习记录</h2>
        <div class="flex items-center gap-3">
          <button @click="clearRecentHistory" class="text-sm text-red-600 hover:text-red-700 font-medium">清空记录</button>
          <router-link to="/mistakes" class="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
            查看全部 <i class="fa fa-chevron-right ml-1 text-xs"></i>
          </router-link>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">知识点</th>
              <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">题目数量</th>
              <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">正确率</th>
              <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">时间</th>
              <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="rec in recentRecords" :key="rec.knowledgePoint" class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-700">{{ rec.knowledgePoint }}</td>
              <td class="py-3 px-4 text-sm text-gray-700">{{ rec.total }}题</td>
              <td class="py-3 px-4 text-sm">
                <span :class="rec.accuracy >= 70 ? 'text-green-600' : 'text-red-600'" class="font-medium">{{ rec.accuracy }}%</span>
              </td>
              <td class="py-3 px-4 text-sm text-gray-500">{{ formatRelative(rec.timestamp) }}</td>
              <td class="py-3 px-4 text-sm">
                <button class="text-indigo-600 hover:text-indigo-700" @click="viewDetails(rec.knowledgePoint)">
                  <i class="fa fa-eye mr-1"></i>查看详情
                </button>
              </td>
            </tr>
            <tr v-if="recentRecords.length === 0">
              <td colspan="5" class="py-6 text-center text-gray-500 text-sm">暂无记录，去生成一套习题开始学习吧～</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 学习建议 -->
    <section class="bg-white rounded-xl p-6 shadow-soft">
      <h2 class="text-xl font-bold text-gray-800 mb-4">AI学习建议</h2>
      <div class="p-4 bg-indigo-50 border border-indigo-100 rounded-lg">
        <p class="text-gray-700 mb-3">
          <i class="fa fa-lightbulb-o text-yellow-500 mr-2"></i>
          根据你的学习记录，建议你重点复习<span class="font-medium text-indigo-700">数据结构 - 二叉树</span>相关知识点。
        </p>
        <p class="text-gray-700 mb-3">
          <i class="fa fa-bar-chart text-green-500 mr-2"></i>
          你的计算机网络知识掌握较好，但可以尝试更深入的TCP/IP协议族相关题目。
        </p>
        <p class="text-gray-700">
          <i class="fa fa-calendar-check-o text-blue-500 mr-2"></i>
          建议你每天保持15-30分钟的练习时间，以巩固所学知识。
        </p>
      </div>
    </section>

    <!-- 功能介绍 -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
          <i class="fa fa-magic text-xl"></i>
        </div>
        <h3 class="text-lg font-semibold text-gray-800 mb-2">个性化习题生成</h3>
        <p class="text-gray-600">输入任意知识点，AI将为你生成针对性的练习题，涵盖选择题和简答题。</p>
      </div>
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
          <i class="fa fa-check-circle text-xl"></i>
        </div>
        <h3 class="text-lg font-semibold text-gray-800 mb-2">智能批改解析</h3>
        <p class="text-gray-600">提交答案后，AI会自动批改并提供详细解析，帮助你理解知识点。</p>
      </div>
      <div class="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-custom">
        <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 mb-4">
          <i class="fa fa-bookmark text-xl"></i>
        </div>
        <h3 class="text-lg font-semibold text-gray-800 mb-2">错题本功能</h3>
        <p class="text-gray-600">自动收录你的错题，方便你随时复习和巩固薄弱环节。</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getJSON, KEYS } from '../services/userStorage.js'

const router = useRouter()

const user = ref({ username: '' })
const recentRecords = ref([])
const stats = ref({ completed: 0, correct: 0, wrong: 0 })

const getUserKey = () => {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null')
    return (u && (u.id || u.username)) ? String(u.id || u.username) : 'guest'
  } catch { return 'guest' }
}
const nsKey = (suffix) => `${getUserKey()}:${suffix}`

const accuracy = computed(() => {
  const c = Number(stats.value.correct || 0)
  const t = Number(stats.value.completed || 0)
  if (t === 0) return 0
  return Math.round((c / t) * 100)
})

const loadStats = () => {
  try {
    const s = JSON.parse(localStorage.getItem(nsKey('globalStudyStats')) || '{"completed":0,"correct":0,"wrong":0}')
    stats.value = { completed: Number(s.completed||0), correct: Number(s.correct||0), wrong: Number(s.wrong||0) }
  } catch { stats.value = { completed: 0, correct: 0, wrong: 0 } }
}

const viewDetails = (knowledgePoint) => {
  router.push({ path: '/mistakes', query: { kp: knowledgePoint } })
}

const clearRecentHistory = () => {
  localStorage.removeItem(nsKey('recentStudyHistory'))
  recentRecords.value = []
  loadStats() // Reload stats to reflect changes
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

const handleVisibility = () => {
  if (document.visibilityState === 'visible') {
    loadStats()
    const history = JSON.parse(localStorage.getItem(nsKey('recentStudyHistory')) || '[]')
    recentRecords.value = history.slice(0, 3)
  }
}

onMounted(() => {
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    const parsedUser = JSON.parse(savedUser)
    user.value.username = parsedUser.username || '同学'
  }
  loadStats()
  const history = JSON.parse(localStorage.getItem(nsKey('recentStudyHistory')) || '[]')
  recentRecords.value = history.slice(0, 3)
  document.addEventListener('visibilitychange', handleVisibility)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>