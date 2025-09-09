<template>
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-8">
      <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-2">错题本</h1>
      <p class="text-gray-600">整理您的错题，帮助您巩固薄弱知识点</p>
    </div>

    <!-- 知识点筛选 -->
    <div class="bg-white rounded-xl shadow-soft p-4 mb-6">
      <div class="flex flex-wrap items-center gap-4">
        <label class="text-sm font-medium text-gray-700">筛选知识点：</label>
        <select
          v-model="selectedKnowledgePoint"
          class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
          @change="filterMistakes"
        >
          <option value="all">全部知识点</option>
          <option v-for="kp in knowledgePoints" :key="kp" :value="kp">{{ kp }}</option>
        </select>
        <div class="ml-auto">
          <button @click="clearAllMistakes" class="px-3 py-1.5 text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition-colors text-sm">
            <i class="fa fa-trash-o mr-1"></i>清空错题本
          </button>
        </div>
      </div>
    </div>

    <!-- 错题列表 -->
    <div v-if="filteredMistakes.length > 0" class="space-y-6">
      <div v-for="(mistake, index) in filteredMistakes" :key="mistake.id" class="bg-white rounded-xl shadow-soft overflow-hidden">
        <div class="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
          <div>
            <span class="inline-block px-2 py-0.5 bg-indigo-100 text-indigo-600 text-xs font-medium rounded">
              {{ mistake.knowledgePoint || mistake.question?.knowledgePoint || '未分类' }}
            </span>
            <span class="ml-3 text-sm text-gray-500">
              {{ formatDate(mistake.timestamp) }}
            </span>
          </div>
          <button 
            @click="deleteMistake(mistake.id)"
            class="text-red-500 hover:text-red-600 transition-colors"
          >
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="p-6">
          <div class="flex items-start mb-4">
            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-600 text-xs font-medium mr-2 mt-1">
              {{ index + 1 }}
            </span>
            <p class="text-gray-800">{{ (mistake.question && mistake.question.content) || mistake.questionContent || '（无题干）' }}</p>
          </div>
          
          <!-- 选择题选项 -->
          <div v-if="mistake.question && mistake.question.type === 'multipleChoice'" class="ml-8 space-y-2 mb-4">
            <div 
              v-for="(option, optIndex) in (mistake.question.options || [])" 
              :key="optIndex"
              class="flex items-center p-2 rounded-md"
              :class="{
                'bg-green-50 border border-green-100': optIndex === mistake.question.correctAnswerIndex,
                'bg-red-50 border border-red-100': optIndex === mistake.userAnswer,
                'border border-gray-100': optIndex !== mistake.question.correctAnswerIndex && optIndex !== mistake.userAnswer
              }"
            >
              <div class="flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center mr-2" :class="{
                'border-green-600 bg-green-600 text-white': optIndex === mistake.question.correctAnswerIndex,
                'border-red-600 bg-red-600 text-white': optIndex === mistake.userAnswer,
                'border-gray-300': optIndex !== mistake.question.correctAnswerIndex && optIndex !== mistake.userAnswer
              }">
                {{ getOptionLabel(optIndex) }}
              </div>
              <span class="text-gray-700">
                {{ option }}
                <span v-if="optIndex === mistake.question.correctAnswerIndex" class="ml-2 text-green-600 text-sm font-medium">(正确答案)</span>
                <span v-if="optIndex === mistake.userAnswer" class="ml-2 text-red-600 text-sm font-medium">(您的答案)</span>
              </span>
            </div>
          </div>

          <!-- AI解析 -->
          <div class="ml-8 mt-4 p-4 bg-blue-50 border border-blue-100 rounded-md">
            <div class="flex items-start mb-2">
              <i class="fa fa-lightbulb-o text-yellow-500 mr-2 mt-0.5"></i>
              <h3 class="font-medium text-blue-800">AI解析</h3>
            </div>
            <p class="text-blue-700 text-sm leading-relaxed">
              {{ (mistake.question && mistake.question.explanation) || mistake.explanation || '这道题主要考察了相关知识点的理解和应用...' }}
            </p>
          </div>

          <!-- 再次练习按钮 -->
          <div class="ml-8 mt-4">
            <button 
              @click="practiceAgain(mistake)"
              class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm"
            >
              <i class="fa fa-refresh mr-1"></i>再次练习此题
            </button>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div v-if="totalPages > 1" class="flex justify-center mt-8">
        <div class="inline-flex rounded-md shadow-sm">
          <button
            @click="prevPage"
            class="px-3 py-1 border border-gray-300 rounded-l-md bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            :disabled="currentPage === 1"
          >
            <i class="fa fa-chevron-left text-xs"></i>
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="goToPage(page)"
            class="px-4 py-1 border-t border-b border-gray-300 bg-white text-sm text-center transition-colors"
            :class="{
              'bg-indigo-600 text-white border-indigo-600': currentPage === page,
              'text-gray-700 hover:bg-gray-50': currentPage !== page
            }"
          >
            {{ page }}
          </button>
          <button
            @click="nextPage"
            class="px-3 py-1 border border-gray-300 rounded-r-md bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            :disabled="currentPage === totalPages"
          >
            <i class="fa fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- 空状态提示 -->
    <div v-else class="bg-white rounded-xl shadow-soft p-8 text-center">
      <i class="fa fa-check-circle text-4xl text-green-300 mb-4"></i>
      <h2 class="text-xl font-bold text-gray-800 mb-2">暂无错题</h2>
      <p class="text-gray-600 mb-6">您的错题本是空的，继续保持良好的学习状态！</p>
      <router-link to="/generate" class="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium">
        <i class="fa fa-magic mr-2"></i>生成新习题
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import apiService from '../services/apiService.js'

const router = useRouter()
const route = useRoute()
const allMistakes = ref([])
const knowledgePoints = ref([])
const selectedKnowledgePoint = ref('all')
const currentPage = ref(1)
const itemsPerPage = ref(5)
const loading = ref(false)
const error = ref('')

// 文本清洗：移除前缀 A. / B、 / 1) 等
const stripLeadingLabel = (text = '') => {
  return String(text).replace(/^\s*([A-Za-z]|\d+)\s*[\.、\)]\s*/u, '').trim()
}

// 计算正确答案索引
const computeCorrectIndex = (q, fallbackAnswer) => {
  if (!q) return -1
  if (typeof q.correctAnswerIndex === 'number') return q.correctAnswerIndex
  if (typeof fallbackAnswer === 'number') return fallbackAnswer
  const answerText = (q.correctAnswer || fallbackAnswer || '').toString().trim()
  const letters = ['A','B','C','D','E','F']
  const letterIdx = letters.indexOf(answerText.toUpperCase())
  if (letterIdx !== -1) return letterIdx
  if (Array.isArray(q.options)) {
    const normalized = stripLeadingLabel(answerText)
    const found = q.options.findIndex(o => stripLeadingLabel(o) === normalized)
    if (found !== -1) return found
  }
  return -1
}

// 规范化错题结构
const normalizeMistakes = (list = []) => {
  return list.map(m => {
    const qRaw = m.question || {
      type: m.questionType,
      content: m.questionContent,
      options: m.options || [],
      explanation: m.explanation
    }
    const question = {
      ...qRaw,
      options: Array.isArray(qRaw.options) ? qRaw.options.map(stripLeadingLabel) : [],
    }
    question.correctAnswerIndex = computeCorrectIndex(question, m.correctAnswer)
    return {
      ...m,
      question,
      timestamp: m.timestamp || new Date().toISOString(),
      knowledgePoint: m.knowledgePoint || question.knowledgePoint || '未分类' 
    }
  })
}

// 合并去重（优先保留较新的）
const mergeMistakes = (serverList = [], localList = []) => {
  const map = new Map()
  const push = (m) => {
    const key = m.id || `${m.question?.content || m.questionContent}-${m.timestamp}`
    const existed = map.get(key)
    if (!existed || new Date(m.timestamp) > new Date(existed.timestamp)) {
      map.set(key, m)
    }
  }
  ;[...serverList, ...localList].forEach(push)
  return Array.from(map.values()).sort((a,b)=> new Date(b.timestamp) - new Date(a.timestamp))
}

// 加载错题和知识点
onMounted(() => {
  const kp = route.query.kp
  if (kp && typeof kp === 'string') {
    selectedKnowledgePoint.value = kp
  }
  loadMistakes()
  loadKnowledgePoints()
})

// 加载错题
const loadMistakes = async () => {
  loading.value = true
  error.value = ''
  
  try {
    // 与前端分页解耦：一次性多取一些，避免只拿到第一页
    const params = {
      page: 1,
      limit: 1000
    }
    
    if (selectedKnowledgePoint.value !== 'all') {
      params.knowledgePoint = selectedKnowledgePoint.value
    }
    
    const result = await apiService.mistake.getUserMistakes(params)
    const localRaw = localStorage.getItem('mistakes')
    const localList = localRaw ? normalizeMistakes(JSON.parse(localRaw)) : []

    if (result.success && result.mistakes) {
      const serverList = normalizeMistakes(result.mistakes)
      allMistakes.value = mergeMistakes(serverList, localList)
    } else {
      allMistakes.value = localList
    }
  } catch (err) {
    console.error('加载错题失败:', err)
    loadMistakesFromLocalStorage()
  } finally {
    loading.value = false
  }
}

// 从本地存储加载错题（降级处理）
const loadMistakesFromLocalStorage = () => {
  const savedMistakes = localStorage.getItem('mistakes')
  if (savedMistakes) {
    allMistakes.value = normalizeMistakes(JSON.parse(savedMistakes))
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  } else {
    initSampleMistakes()
  }
}

// 加载知识点
const loadKnowledgePoints = async () => {
  try {
    const result = await apiService.mistake.getKnowledgePoints()
    
    if (result.success && result.knowledgePoints) {
      knowledgePoints.value = result.knowledgePoints
    } else {
      extractKnowledgePointsFromMistakes()
    }
  } catch (err) {
    console.error('加载知识点失败:', err)
    extractKnowledgePointsFromMistakes()
  }
}

// 从错题列表中提取知识点（降级处理）
const extractKnowledgePointsFromMistakes = () => {
  const points = new Set()
  allMistakes.value.forEach(mistake => {
    points.add(mistake.knowledgePoint || mistake.question?.knowledgePoint)
  })
  knowledgePoints.value = Array.from(points)
}

// 过滤后的错题
const filteredMistakes = computed(() => {
  let filtered = [...allMistakes.value]
  
  if (selectedKnowledgePoint.value !== 'all') {
    filtered = filtered.filter(mistake => 
      mistake.knowledgePoint === selectedKnowledgePoint.value ||
      mistake.question?.knowledgePoint === selectedKnowledgePoint.value
    )
  }
  
  return filtered
})

// 总页数
const totalPages = computed(() => {
  return Math.ceil(filteredMistakes.value.length / itemsPerPage.value)
})

// 可见的页码
const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  
  for (let i = Math.max(1, currentPage.value - 2); i <= Math.min(total, currentPage.value + 2); i++) {
    pages.push(i)
  }
  
  return pages
})

// 过滤错题
const filterMistakes = async () => {
  currentPage.value = 1
  await loadMistakes()
  await loadKnowledgePoints()
}

// 上一页
const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    loadMistakes()
  }
}

// 下一页
const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    loadMistakes()
  }
}

// 跳转到指定页
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    loadMistakes()
  }
}

// 删除单个错题
const deleteMistake = async (id) => {
  if (confirm('确定要删除这道错题吗？')) {
    try {
      await apiService.mistake.delete(id)
      await loadMistakes()
      await loadKnowledgePoints()
      alert('错题已成功删除！')
    } catch (err) {
      console.error('删除错题失败:', err)
      deleteMistakeFromLocalStorage(id)
      alert('删除成功（本地）')
    }
  }
}

// 从本地存储删除错题（降级处理）
const deleteMistakeFromLocalStorage = (id) => {
  allMistakes.value = allMistakes.value.filter(mistake => mistake.id !== id)
  localStorage.setItem('mistakes', JSON.stringify(allMistakes.value))
  extractKnowledgePointsFromMistakes()
  if (filteredMistakes.value.length === 0 && currentPage.value > 1) {
    currentPage.value--
  }
}

// 清空错题本
const clearAllMistakes = async () => {
  if (confirm('确定要清空整个错题本吗？此操作不可恢复！')) {
    try {
      await apiService.mistake.clearAll()
      allMistakes.value = []
      knowledgePoints.value = []
      currentPage.value = 1
      localStorage.removeItem('mistakes')
      alert('错题本已成功清空！')
    } catch (err) {
      console.error('清空错题本失败:', err)
      clearMistakesFromLocalStorage()
      alert('错题本已清空（本地）')
    }
  }
}

// 清空本地存储中的错题（降级处理）
const clearMistakesFromLocalStorage = () => {
  allMistakes.value = []
  knowledgePoints.value = []
  localStorage.removeItem('mistakes')
  currentPage.value = 1
}

// 再次练习此题
const practiceAgain = (mistake) => {
  const q = mistake.question || {
    type: mistake.questionType,
    content: mistake.questionContent,
    options: mistake.options,
    explanation: mistake.explanation
  }
  const practiceQuestion = {
    ...q,
    correctAnswerIndex: typeof q.correctAnswerIndex === 'number' ? q.correctAnswerIndex : computeCorrectIndex(q, mistake.correctAnswer)
  }
  
  localStorage.setItem('currentQuestions', JSON.stringify([practiceQuestion]))
  localStorage.setItem('currentKnowledgePoint', mistake.knowledgePoint || mistake.question?.knowledgePoint)
  router.push('/practice')
}

// 格式化日期（容错）
const formatDate = (dateString) => {
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return '刚刚'
  }
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return '今天 '
  } else if (diffDays === 1) {
    return '昨天 '
  } else if (diffDays < 7) {
    return `${diffDays}天前`
  } else {
    return date.toLocaleDateString('zh-CN')
  }
}

// 获取选项标签（A, B, C, D...）
const getOptionLabel = (index) => {
  return String.fromCharCode(65 + index)
}

// 初始化模拟错题数据（为了演示效果）
const initSampleMistakes = () => {
  allMistakes.value = normalizeMistakes([
    {
      id: Date.now() + 1,
      knowledgePoint: '计算机网络三次握手',
      question: {
        type: 'multipleChoice',
        content: 'TCP三次握手的主要目的是什么？',
        options: [
          '建立连接',
          '数据传输',
          '断开连接',
          '流量控制'
        ],
        correctAnswerIndex: 0,
        explanation: 'TCP三次握手的主要目的是建立可靠的连接。在数据传输前，双方需要确认彼此的发送和接收能力，通过三次握手可以防止已失效的连接请求报文段突然到达服务器，引起错误。'
      },
      userAnswer: 2,
      timestamp: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: Date.now() + 2,
      knowledgePoint: 'JavaScript异步编程',
      question: {
        type: 'multipleChoice',
        content: '关于async/await，以下说法正确的是？',
        options: [
          'async函数返回的是一个Promise对象',
          'await只能在同步函数中使用',
          'await不会阻塞代码执行',
          'async/await不能处理Promise rejection'
        ],
        correctAnswerIndex: 0,
        explanation: 'async函数返回的是一个Promise对象。当async函数执行时，如果遇到await就会先返回，等到异步操作完成，再接着执行函数体内后面的语句。'
      },
      userAnswer: 1,
      timestamp: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: Date.now() + 3,
      knowledgePoint: '数据结构 - 二叉树',
      question: {
        type: 'multipleChoice',
        content: '在一棵平衡二叉树中，任意节点的左右子树高度差的绝对值不超过多少？',
        options: [
          '0',
          '1',
          '2',
          '3'
        ],
        correctAnswerIndex: 1,
        explanation: '平衡二叉树的定义是：任意节点的左右子树高度差的绝对值不超过1。这样可以保证树的高度不会过高，从而保证查询、插入、删除等操作的时间复杂度为O(log n)。'
      },
      userAnswer: 2,
      timestamp: new Date(Date.now() - 259200000).toISOString()
    }
  ])
  
  localStorage.setItem('mistakes', JSON.stringify(allMistakes.value))
  extractKnowledgePointsFromMistakes()
}
</script>