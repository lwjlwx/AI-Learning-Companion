<template>
  <div class="max-w-3xl mx-auto">
    <div class="text-center mb-8">
      <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-2">生成个性化习题</h1>
      <p class="text-gray-600">输入知识点或教材章节，AI将为您生成针对性的练习题</p>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <form @submit.prevent="generateQuestions">
        <div class="mb-4">
          <label for="knowledgePoint" class="block text-sm font-medium text-gray-700 mb-1">知识点或章节</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i class="fa fa-book text-gray-400"></i>
            </div>
            <input
              type="text"
              id="knowledgePoint"
              v-model="form.knowledgePoint"
              class="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              placeholder="例如：计算机网络三次握手、JavaScript异步编程、数据结构二叉树"
              required
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label for="questionType" class="block text-sm font-medium text-gray-700 mb-1">题目类型</label>
            <select
              id="questionType"
              v-model="form.questionType"
              class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
            >
              <option value="mixed">混合题型</option>
              <option value="multipleChoice">选择题</option>
              <option value="shortAnswer">简答题</option>
            </select>
          </div>
          <div>
            <label for="questionCount" class="block text-sm font-medium text-gray-700 mb-1">题目数量</label>
            <input
              type="number"
              id="questionCount"
              v-model="form.questionCount"
              min="1"
              max="20"
              class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              required
            />
          </div>
        </div>

        <div class="mb-6">
          <label for="difficulty" class="block text-sm font-medium text-gray-700 mb-2">难度级别</label>
          <div class="flex items-center space-x-6">
            <label class="inline-flex items-center">
              <input type="radio" name="difficulty" value="easy" v-model="form.difficulty" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"/>
              <span class="ml-2 text-gray-700">简单</span>
            </label>
            <label class="inline-flex items-center">
              <input type="radio" name="difficulty" value="medium" v-model="form.difficulty" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"/>
              <span class="ml-2 text-gray-700">中等</span>
            </label>
            <label class="inline-flex items-center">
              <input type="radio" name="difficulty" value="hard" v-model="form.difficulty" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"/>
              <span class="ml-2 text-gray-700">困难</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          :disabled="loading"
        >
          <template v-if="loading">
            <i class="fa fa-circle-o-notch fa-spin mr-2"></i>AI生成中...
          </template>
          <template v-else>
            <i class="fa fa-magic mr-2"></i>生成习题
          </template>
        </button>
      </form>
    </div>

    <!-- 生成结果预览 -->
    <div v-if="questions.length > 0" class="bg-white rounded-xl shadow-soft p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-gray-800">生成的习题 ({{ questions.length }}题)</h2>
        <button @click="startPractice" class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
          <i class="fa fa-play-circle mr-1"></i>开始练习
        </button>
      </div>

      <div class="space-y-6">
        <div v-for="(question, index) in questions" :key="index" class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
          <div class="flex items-start mb-3">
            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-sm font-medium mr-2 mt-1">
              {{ index + 1 }}
            </span>
            <p class="text-gray-800">{{ question.content }}</p>
          </div>
          
          <!-- 选择题选项 -->
          <div v-if="question.type === 'multipleChoice'" class="ml-8 space-y-2">
            <div v-for="(option, optIndex) in question.options" :key="optIndex" class="flex items-center">
              <span class="inline-block w-6 h-6 rounded-full border border-gray-300 text-center text-xs line-height-6 mr-2">{{ getOptionLabel(optIndex) }}</span>
              <span class="text-gray-700">{{ option }}</span>
            </div>
          </div>
          
          <!-- 简答题提示 -->
          <div v-else-if="question.type === 'shortAnswer'" class="ml-8">
            <div class="bg-gray-50 border border-gray-100 rounded-md p-3">
              <p class="text-gray-600 text-sm italic">
                <i class="fa fa-lightbulb-o text-yellow-500 mr-1"></i>
                这是一道简答题，请在练习时详细作答。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 text-center">
        <button @click="startPractice" class="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium">
          <i class="fa fa-play-circle mr-2"></i>开始练习
        </button>
      </div>
    </div>

    <!-- 生成失败提示 -->
    <div v-if="error" class="bg-red-50 border border-red-100 rounded-xl p-6">
      <div class="flex items-start">
        <i class="fa fa-exclamation-circle text-red-500 text-xl mt-1 mr-3"></i>
        <div>
          <h3 class="font-medium text-red-800 mb-1">生成失败</h3>
          <p class="text-red-600 text-sm">{{ error }}</p>
          <button @click="resetState" class="mt-3 px-4 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors">
            重试
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import apiService from '../services/apiService.js'

const router = useRouter()
const form = ref({
  knowledgePoint: '',
  questionType: 'mixed',
  questionCount: 5,
  difficulty: 'medium'
})
const loading = ref(false)
const questions = ref([])
const error = ref('')

// 获取选项标签（A, B, C, D...）
const getOptionLabel = (index) => {
  return String.fromCharCode(65 + index)
}

// 生成习题
const generateQuestions = async () => {
  loading.value = true
  questions.value = []
  error.value = ''

  try {
    // 使用API服务生成题目
    const result = await apiService.question.generate({
      knowledgePoint: form.value.knowledgePoint,
      questionType: form.value.questionType,
      questionCount: form.value.questionCount,
      difficulty: form.value.difficulty
    })

    if (result.success && result.questions) {
      // 保存到本地存储，供练习页面使用
      localStorage.setItem('currentQuestions', JSON.stringify(result.questions))
      localStorage.setItem('currentKnowledgePoint', form.value.knowledgePoint)
      
      // 更新题目列表
      questions.value = result.questions
    } else {
      error.value = result.message || '生成习题失败'
    }
  } catch (err) {
    error.value = err.message || '生成习题时出现错误，请稍后重试'
  } finally {
    loading.value = false
  }
}

// 开始练习
const startPractice = () => {
  router.push('/practice')
}

// 重置状态
const resetState = () => {
  questions.value = []
  error.value = ''
}
</script>