<template>
  <div class="max-w-3xl mx-auto">
    <!-- 如果没有题目，显示提示 -->
    <div v-if="!questions || questions.length === 0" class="bg-white rounded-xl shadow-soft p-8 text-center">
      <i class="fa fa-book-open text-4xl text-gray-300 mb-4"></i>
      <h2 class="text-xl font-bold text-gray-800 mb-2">还没有可练习的题目</h2>
      <p class="text-gray-600 mb-6">请先前往生成习题页面创建个性化练习题</p>
      <router-link to="/generate" class="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium">
        <i class="fa fa-magic mr-2"></i>生成习题
      </router-link>
    </div>

    <!-- 练习界面 -->
    <div v-else>
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-1">开始练习</h1>
        <p class="text-gray-600">知识点：{{ currentKnowledgePoint }}</p>
      </div>

      <!-- 进度条 -->
      <div class="bg-white rounded-xl shadow-soft p-4 mb-6">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-gray-700">进度：{{ currentQuestionIndex + 1 }}/{{ questions.length }}</span>
          <span class="text-sm font-medium text-gray-700">已用时：{{ elapsedTime }}秒</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="bg-indigo-600 h-2.5 rounded-full" :style="{ width: progressPercentage + '%' }"></div>
        </div>
      </div>

      <!-- 题目内容 -->
      <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
        <div class="flex items-start mb-4">
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 text-sm font-medium mr-3 mt-0.5">
            {{ currentQuestionIndex + 1 }}
          </span>
          <h2 class="text-lg font-semibold text-gray-800">{{ currentQuestion.content }}</h2>
        </div>

        <!-- 选择题选项 -->
        <div v-if="currentQuestion.type === 'multipleChoice'" class="ml-11 space-y-3">
          <div 
            v-for="(option, optIndex) in currentQuestion.options" 
            :key="optIndex"
            @click="selectOption(optIndex)"
            class="flex items-center p-3 border rounded-md cursor-pointer transition-colors"
            :class="{
              'border-indigo-600 bg-indigo-50': selectedOption === optIndex,
              'border-gray-300 hover:border-indigo-300 hover:bg-indigo-50': selectedOption !== optIndex
            }"
          >
            <div class="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center mr-3" :class="{
              'border-indigo-600 bg-indigo-600 text-white': selectedOption === optIndex,
              'border-gray-300': selectedOption !== optIndex
            }">
              {{ getOptionLabel(optIndex) }}
            </div>
            <span class="text-gray-700">{{ displayOption(option, optIndex) }}</span>
          </div>
        </div>

        <!-- 简答题输入框 -->
        <div v-else-if="currentQuestion.type === 'shortAnswer'" class="ml-11">
          <textarea
            v-model="shortAnswer"
            class="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors min-h-[150px]"
            placeholder="请在此输入您的答案..."
          ></textarea>
          <div class="mt-3 flex items-center gap-3">
            <button
              @click="checkShortAnswer"
              class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
            >提交本题</button>
            <span class="text-sm text-gray-500">请尽量详细地回答问题，以便AI给出更精准的批改和解析</span>
          </div>
          <div v-if="shortAnswerChecked" class="mt-3">
            <div v-if="shortAnswerCorrect" class="p-3 bg-green-50 border border-green-100 rounded-md text-green-700 text-sm">
              回答正确！
            </div>
            <div v-else class="p-3 bg-red-50 border border-red-100 rounded-md text-red-700 text-sm">
              {{ shortAnswerScore > 0.2 ? '回答不完全正确。' : '回答不正确。' }}<span v-if="currentQuestion.correctAnswer">参考答案：{{ currentQuestion.correctAnswer }}</span>
            </div>
          </div>
        </div>

        <!-- 答题错误提示（如果有） -->
        <div v-if="showError && currentQuestion.type === 'multipleChoice'" class="ml-11 mt-4 p-3 bg-red-50 border border-red-100 rounded-md">
          <div class="flex items-start">
            <i class="fa fa-times-circle text-red-500 mr-2 mt-0.5"></i>
            <p class="text-red-700 text-sm">
              答案错误！正确答案是：{{ getOptionLabel(correctIndex(currentQuestion)) }}<span v-if="correctIndex(currentQuestion) !== -1 && currentQuestion.options && currentQuestion.options.length">. {{ displayOption(currentQuestion.options[correctIndex(currentQuestion)], correctIndex(currentQuestion)) }}</span>
            </p>
          </div>
        </div>

        <!-- AI解析（如果有） -->
        <div v-if="showExplanation" class="ml-11 mt-4 p-4 bg-green-50 border border-green-100 rounded-md">
          <div class="flex items-start mb-2">
            <i class="fa fa-lightbulb-o text-yellow-500 mr-2 mt-0.5"></i>
            <h3 class="font-medium text-green-800">AI解析</h3>
          </div>
          <p class="text-green-700 text-sm leading-relaxed">
            {{ currentQuestion.explanation || '这道题主要考察了相关知识点的理解和应用...' }}
          </p>
        </div>
      </div>

      <!-- 导航按钮 -->
      <div class="flex justify-between mb-6">
        <button 
          @click="prevQuestion" 
          class="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          :disabled="currentQuestionIndex === 0"
        >
          <i class="fa fa-chevron-left mr-1"></i>上一题
        </button>
        
        <div class="flex gap-3">
          <button 
            v-if="currentQuestionIndex < questions.length - 1"
            @click="nextQuestion" 
            class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            下一题<i class="fa fa-chevron-right ml-1"></i>
          </button>
          <button 
            v-else
            @click="submitAll"
            class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            <i class="fa fa-check mr-1"></i>提交所有答案
          </button>
        </div>
      </div>

      <!-- 题目导航器 -->
      <div class="bg-white rounded-xl shadow-soft p-4">
        <h3 class="text-sm font-medium text-gray-700 mb-3">题目导航</h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="(question, index) in questions"
            :key="index"
            @click="goToQuestion(index)"
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors"
            :class="{
              'bg-indigo-600 text-white': currentQuestionIndex === index,
              'bg-green-100 text-green-800': userAnswers[index] && !showError,
              'bg-red-100 text-red-800': showError && currentQuestionIndex === index,
              'bg-gray-100 text-gray-700 hover:bg-gray-200': !userAnswers[index]
            }"
          >
            {{ index + 1 }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import apiService from '../services/apiService.js'
import { getJSON, setJSON, KEYS } from '../services/userStorage.js'
import authService from '../services/authService.js'

// 获取当前用户命名空间键
const getUserKey = () => {
  const user = authService.authState.user || JSON.parse(localStorage.getItem('user') || 'null')
  return (user && (user.id || user.username)) ? String(user.id || user.username) : 'guest'
}
const nsKey = (suffix) => `${getUserKey()}:${suffix}`

// 迁移旧数据到当前用户（仅在无数据且存在旧数据时）
const migrateIfNeeded = () => {
  const nsStats = localStorage.getItem(nsKey('globalStudyStats'))
  const nsHist = localStorage.getItem(nsKey('recentStudyHistory'))
  if (!nsStats) {
    const old = localStorage.getItem('globalStudyStats')
    if (old) localStorage.setItem(nsKey('globalStudyStats'), old)
  }
  if (!nsHist) {
    const old = localStorage.getItem('recentStudyHistory')
    if (old) localStorage.setItem(nsKey('recentStudyHistory'), old)
  }
}

const router = useRouter()
const questions = ref([])
const currentKnowledgePoint = ref('')
const currentQuestionIndex = ref(0)
const selectedOption = ref(null)
const shortAnswer = ref('')
const userAnswers = ref([])
const showExplanation = ref(false)
const showError = ref(false)
const startTime = ref(Date.now())
const elapsedTime = ref(0)
let timerInterval = null
const shortAnswerChecked = ref(false)
const shortAnswerCorrect = ref(false)
const shortAnswerScore = ref(0)
// 为本次练习生成唯一会话ID，用于“单次记录”
const sessionId = ref(`${Date.now()}-${Math.random().toString(36).slice(2,8)}`)

// 去除选项自带的前缀（A. / B、 / C) 等）
const stripLeadingLabel = (text = '', idx) => {
  const t = String(text)
  // 常见前缀：A.  A、  A)  1.  1) 等
  return t.replace(/^\s*([A-Za-z]|\d+)\s*[\.、\)]\s*/u, '').trim()
}

// 将字母/文本答案转换为索引
const correctIndex = (q) => {
  if (!q) return -1
  if (typeof q.correctAnswerIndex === 'number') return q.correctAnswerIndex
  if (typeof q.correctAnswer === 'string') {
    const letter = q.correctAnswer.trim().toUpperCase()
    const letters = ['A','B','C','D','E','F']
    const byLetter = letters.indexOf(letter)
    if (byLetter !== -1) return byLetter
    if (Array.isArray(q.options)) {
      const normalizedAnswer = stripLeadingLabel(q.correctAnswer)
      const byText = q.options.findIndex((o) => stripLeadingLabel(o).toString().trim() === normalizedAnswer)
      if (byText !== -1) return byText
    }
  }
  return -1
}

// 规范化题目：补齐 correctAnswerIndex，并清洗选项文案
const normalizeQuestions = (list) => {
  return (list || []).map(q => ({
    ...q,
    options: Array.isArray(q.options) ? q.options.map((o, i) => stripLeadingLabel(o, i)) : q.options,
    correctAnswerIndex: typeof q.correctAnswerIndex === 'number' ? q.correctAnswerIndex : correctIndex(q)
  }))
}

// 从本地存储获取题目
onMounted(() => {
  const savedQuestions = localStorage.getItem('currentQuestions')
  const savedKnowledgePoint = localStorage.getItem('currentKnowledgePoint')
  
  if (savedQuestions && savedKnowledgePoint) {
    questions.value = normalizeQuestions(JSON.parse(savedQuestions))
    currentKnowledgePoint.value = savedKnowledgePoint
    // 初始化用户答案数组
    userAnswers.value = new Array(questions.value.length).fill(null)
    // 启动计时器
    startTimer()
  } else {
    // 如果本地没有题目，初始化一些示例题目（为了演示效果）
    initSampleQuestions()
  }
  migrateIfNeeded()
})

// 统计当前练习结果并写入最近学习记录
const savePracticeSummary = () => {
  if (!questions.value?.length) return

  // 是否有作答：选择题选择过或简答题输入过
  const answeredCount = userAnswers.value.reduce((acc, ans, idx) => {
    const q = questions.value[idx]
    if (!q) return acc
    if (q.type === 'multipleChoice') return acc + (typeof ans === 'number' ? 1 : 0)
    if (q.type === 'shortAnswer') return acc + ((ans && String(ans).trim().length > 0) ? 1 : 0)
    return acc
  }, 0)
  if (answeredCount === 0) return

  // 总题数=本次练习的所有题目（包含未作答）
  const total = questions.value.length

  // 统计正确题数（选择题按索引，简答题按归一化文本）
  const correct = userAnswers.value.reduce((acc, ans, idx) => {
    const q = questions.value[idx]
    if (!q) return acc
    if (q.type === 'multipleChoice') {
      const idxCorrect = typeof q.correctAnswerIndex === 'number' ? q.correctAnswerIndex : -1
      return acc + ((typeof ans === 'number' && ans === idxCorrect) ? 1 : 0)
    }
    if (q.type === 'shortAnswer') {
      const userRaw = (ans || '').toString()
      const correctRaw = Array.isArray(q.correctAnswer) ? q.correctAnswer : q.correctAnswer
      const score = computeShortAnswerScore(userRaw, correctRaw)
      const ok = score >= 0.6
      return acc + (ok ? 1 : 0)
    }
    return acc
  }, 0)
  const accuracy = Math.round((correct / total) * 100)

  const key = nsKey('recentStudyHistory')
  const history = JSON.parse(localStorage.getItem(key) || '[]')
  const now = new Date().toISOString()
  // 以会话ID为准，单次记录；如果已存在则更新，否则新增
  const existingIdx = history.findIndex(h => h.sessionId === sessionId.value)
  const entry = { knowledgePoint: currentKnowledgePoint.value, total, accuracy, timestamp: now, sessionId: sessionId.value }
  if (existingIdx !== -1) {
    history[existingIdx] = entry
  } else {
    history.unshift(entry)
  }
  localStorage.setItem(key, JSON.stringify(history.slice(0, 10)))
}

// 清理计时器
onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
  // 组件卸载时记录一次
  savePracticeSummary()
})

// 启动计时器
const startTimer = () => {
  timerInterval = setInterval(() => {
    elapsedTime.value = Math.floor((Date.now() - startTime.value) / 1000)
  }, 1000)
}

// 获取当前题目
const currentQuestion = computed(() => {
  return questions.value[currentQuestionIndex.value] || {}
})

// 获取进度百分比
const progressPercentage = computed(() => {
  return ((currentQuestionIndex.value + 1) / questions.length) * 100
})

// 获取选项标签（A, B, C, D...）
const getOptionLabel = (index) => {
  if (typeof index !== 'number' || Number.isNaN(index) || index < 0) return '?'
  return String.fromCharCode(65 + index)
}

// 渲染时展示去前缀后的选项文本
const displayOption = (option, idx) => stripLeadingLabel(option, idx)

// 归一化简答题文本进行对比
const normalizeText = (t) => {
  return (t || '')
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[，。；、,.!！?？\s]/g, '')
}

// 分词（简易版）：按非中文/字母数字切分，同时保留常见学科关键词
const tokenize = (t) => {
  const s = (t || '').toString().toLowerCase().replace(/[\n\r]/g, ' ')
  // 用中文字符或字母数字序列作为token
  const tokens = s.match(/[\p{Script=Han}A-Za-z0-9]{1,}/gu) || []
  return tokens
}

const STOPWORDS = new Set(['的','了','和','与','及','并','而','或','被','把','在','对','为','是','就','也','都','及其','以及','其','通过','进行','一种','一个','主要','用于','由于','因此','使得'])

const filterStopwords = (arr) => arr.filter(w => !STOPWORDS.has(w))

const jaccard = (a, b) => {
  const sa = new Set(a), sb = new Set(b)
  let inter = 0
  for (const w of sa) if (sb.has(w)) inter++
  const union = sa.size + sb.size - inter
  return union === 0 ? 0 : inter / union
}

const cosine = (a, b) => {
  const freq = (arr) => arr.reduce((m,w) => (m[w]=(m[w]||0)+1, m), {})
  const fa = freq(a), fb = freq(b)
  let dot = 0, na = 0, nb = 0
  const keys = new Set([...Object.keys(fa), ...Object.keys(fb)])
  for (const k of keys) {
    const va = fa[k] || 0
    const vb = fb[k] || 0
    dot += va * vb
    na += va * va
    nb += vb * vb
  }
  return na && nb ? dot / Math.sqrt(na * nb) : 0
}

// 关键字覆盖率：给定正确答案关键词集合，用户命中比例
const keywordCoverage = (userTokens, goldTokens) => {
  const gset = new Set(goldTokens)
  let hit = 0
  for (const t of new Set(userTokens)) if (gset.has(t)) hit++
  return gset.size ? hit / gset.size : 0
}

const computeShortAnswerScore = (userRaw, correctRaw) => {
  // 同时支持数组形式的多个正确答案，取最高分
  const goldList = Array.isArray(correctRaw) ? correctRaw : [correctRaw]
  const userTokens = filterStopwords(tokenize(userRaw))
  let best = 0
  for (const gold of goldList) {
    const goldTokens = filterStopwords(tokenize(gold))
    const s1 = jaccard(userTokens, goldTokens)
    const s2 = cosine(userTokens, goldTokens)
    const s3 = keywordCoverage(userTokens, goldTokens)
    const score = 0.4 * s1 + 0.4 * s2 + 0.2 * s3
    if (score > best) best = score
  }
  return best
}

// 检查简答题
const checkShortAnswer = () => {
  if (currentQuestion.value.type !== 'shortAnswer') return
  const user = (shortAnswer.value || '').toString()
  const correctRaw = Array.isArray(currentQuestion.value.correctAnswer)
    ? currentQuestion.value.correctAnswer
    : currentQuestion.value.correctAnswer

  // 没有提供标准答案时，只展示解析，不作对错判定
  if (!correctRaw || (Array.isArray(correctRaw) && correctRaw.length === 0)) {
    shortAnswerChecked.value = true
    shortAnswerCorrect.value = false
    showExplanation.value = true
    // 记录错题（参考型）
    addToMistakes()
    return
  }

  // 计算相似度分数
  const score = computeShortAnswerScore(user, correctRaw)
  shortAnswerScore.value = score
  const isOk = score >= 0.6 // 阈值可视需要微调
  const firstCheck = !shortAnswerChecked.value
  shortAnswerChecked.value = true
  shortAnswerCorrect.value = isOk
  showExplanation.value = true

  // 首次判题时统计
  if (firstCheck) {
    try {
      const key = nsKey('globalStudyStats')
      const stats = JSON.parse(localStorage.getItem(key) || '{"completed":0,"correct":0,"wrong":0}')
      stats.completed = Number(stats.completed || 0) + 1
      if (isOk) stats.correct = Number(stats.correct || 0) + 1
      else stats.wrong = Number(stats.wrong || 0) + 1
      localStorage.setItem(key, JSON.stringify(stats))
    } catch (e) {}
  }

  if (!isOk) {
    addToMistakes()
  }
  // 实时写入阶段性汇总
  try { savePracticeSummary() } catch (_) {}
}

// 选择选项 → 实时进度
const selectOption = (optIndex) => {
  if (currentQuestion.value.type === 'multipleChoice') {
    selectedOption.value = optIndex
    userAnswers.value[currentQuestionIndex.value] = optIndex

    try {
      const key = nsKey('globalStudyStats')
      const stats = JSON.parse(localStorage.getItem(key) || '{"completed":0,"correct":0,"wrong":0}')
      stats.completed = Number(stats.completed || 0) + 1
      const idx = correctIndex(currentQuestion.value)
      if (optIndex === idx) stats.correct = Number(stats.correct || 0) + 1
      else stats.wrong = Number(stats.wrong || 0) + 1
      localStorage.setItem(key, JSON.stringify(stats))
    } catch (e) {}

    setTimeout(() => { checkAnswer() }, 500)
    // 实时写入阶段性汇总，便于首页/记录页正确率刷新
    try { savePracticeSummary() } catch (_) {}
  }
}

// 检查答案
const checkAnswer = () => {
  if (currentQuestion.value.type === 'multipleChoice') {
    const idx = correctIndex(currentQuestion.value)
    const isCorrect = selectedOption.value === idx
    showError.value = !isCorrect
    showExplanation.value = true
    
    if (!isCorrect) {
      addToMistakes()
    }
  }
}

// 添加到错题本
const addToMistakes = async () => {
  try {
    const mistakeData = {
      knowledgePoint: currentKnowledgePoint.value,
      questionContent: currentQuestion.value.content,
      questionType: currentQuestion.value.type,
      options: currentQuestion.value.options,
      correctAnswer: currentQuestion.value.correctAnswer || correctIndex(currentQuestion.value),
      userAnswer: currentQuestion.value.type === 'multipleChoice' ? selectedOption.value : shortAnswer.value,
      explanation: currentQuestion.value.explanation
    }
    await apiService.mistake.add(mistakeData)
    console.log('错题添加成功')
  } catch (error) {
    console.error('添加错题失败:', error)
    saveMistakeToLocalStorage()
  }
}

// 保存错题到本地存储（降级处理）
const saveMistakeToLocalStorage = () => {
  const mistake = {
    id: Date.now(),
    knowledgePoint: currentKnowledgePoint.value,
    question: currentQuestion.value,
    userAnswer: currentQuestion.value.type === 'multipleChoice' ? selectedOption.value : shortAnswer.value,
    timestamp: new Date().toISOString()
  }
  const key = nsKey('recentStudyHistory')
  const mistakes = JSON.parse(localStorage.getItem(key) || '[]')
  mistakes.push(mistake)
  localStorage.setItem(key, JSON.stringify(mistakes))
}

// 上一题
const prevQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    saveCurrentAnswer()
    resetState()
    currentQuestionIndex.value--
    loadQuestionAnswer()
  }
}

// 下一题
const nextQuestion = () => {
  if (currentQuestionIndex.value < questions.value.length - 1) {
    saveCurrentAnswer()
    resetState()
    currentQuestionIndex.value++
    loadQuestionAnswer()
  }
}

// 跳转到指定题目
const goToQuestion = (index) => {
  if (index !== currentQuestionIndex.value) {
    saveCurrentAnswer()
    resetState()
    currentQuestionIndex.value = index
    loadQuestionAnswer()
  }
}

// 保存当前答案
const saveCurrentAnswer = () => {
  if (currentQuestion.value.type === 'multipleChoice') {
    userAnswers.value[currentQuestionIndex.value] = selectedOption.value
  } else if (currentQuestion.value.type === 'shortAnswer') {
    userAnswers.value[currentQuestionIndex.value] = shortAnswer.value
  }
}

// 加载题目答案
const loadQuestionAnswer = () => {
  const answer = userAnswers.value[currentQuestionIndex.value]
  if (currentQuestion.value.type === 'multipleChoice') {
    selectedOption.value = answer
  } else if (currentQuestion.value.type === 'shortAnswer') {
    shortAnswer.value = answer || ''
  }
}

// 重置状态
const resetState = () => {
  showExplanation.value = false
  showError.value = false
  shortAnswerChecked.value = false
  shortAnswerCorrect.value = false
}

// 提交所有答案
const submitAll = async () => {
  try {
    saveCurrentAnswer()
    // 若当前为简答题且未检查，顺带检查一次
    if (currentQuestion.value.type === 'shortAnswer' && !shortAnswerChecked.value) {
      checkShortAnswer()
    }
    // 记录历史
    savePracticeSummary()
    alert('练习完成！您的答案已提交。')
    router.push('/')
  } catch (error) {
    console.error('提交答案失败:', error)
    alert('提交答案失败，请稍后重试')
  }
}

// 初始化示例题目数据（为了演示效果）
const initSampleQuestions = () => {
  questions.value = normalizeQuestions([
    {
      type: 'multipleChoice',
      content: 'TCP三次握手的主要目的是什么？',
      options: [
        'A. 建立连接',
        'B. 数据传输',
        'C. 断开连接',
        'D. 流量控制'
      ],
      correctAnswerIndex: 0,
      explanation: 'TCP三次握手的主要目的是建立可靠的连接。在数据传输前，双方需要确认彼此的发送和接收能力，通过三次握手可以防止已失效的连接请求报文段突然到达服务器，引起错误。'
    },
    {
      type: 'shortAnswer',
      content: '请简述TCP三次握手的过程及其必要性。',
      correctAnswer: 'TCP三次握手过程：1. 客户端发送SYN=1的报文段，seq=x；2. 服务器回复SYN=1, ACK=1的报文段，seq=y, ack=x+1；3. 客户端回复ACK=1的报文段，seq=x+1, ack=y+1。三次握手的必要性在于防止已失效的连接请求报文段突然到达服务器，引起错误。',
      explanation: 'TCP三次握手过程：1. 客户端发送SYN=1的报文段，seq=x；2. 服务器回复SYN=1, ACK=1的报文段，seq=y, ack=x+1；3. 客户端回复ACK=1的报文段，seq=x+1, ack=y+1。三次握手的必要性在于防止已失效的连接请求报文段突然到达服务器，引起错误。'
    },
    {
      type: 'multipleChoice',
      content: '在TCP三次握手中，客户端发送的第一个报文段的标志位是什么？',
      options: [
        'A. SYN=1, ACK=0',
        'B. SYN=0, ACK=1',
        'C. SYN=1, ACK=1',
        'D. FIN=1'
      ],
      correctAnswerIndex: 0,
      explanation: '在TCP三次握手中，客户端发送的第一个报文段（SYN报文段）的标志位是SYN=1, ACK=0，表示请求建立连接。'
    }
  ])
  currentKnowledgePoint.value = '计算机网络三次握手'
  userAnswers.value = new Array(questions.value.length).fill(null)
  startTimer()
}
</script>