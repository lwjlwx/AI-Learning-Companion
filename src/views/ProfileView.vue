<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-white">
          <h1 class="text-2xl font-bold">个人资料</h1>
          <p class="mt-1">管理您的个人信息和账号设置</p>
        </div>
        
        <div class="px-6 py-8">
          <div v-if="!isLoggedIn" class="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-700">
            您当前未登录。可以先浏览个人资料入口的示例布局，登录后即可编辑并保存。
            <router-link class="ml-2 text-indigo-600 hover:text-indigo-700" to="/login">去登录</router-link>
          </div>
          
          <!-- 用户头像和基本信息 -->
          <div class="flex flex-col md:flex-row md:items-center mb-8">
            <div class="flex-shrink-0 mb-4 md:mb-0 md:mr-8">
              <label class="block w-24 h-24 rounded-full bg-indigo-100 overflow-hidden cursor-pointer group relative">
                <img v-if="form.avatarPreview" :src="form.avatarPreview" alt="avatar" class="w-full h-full object-cover" />
                <div v-else class="w-full h-full flex items-center justify-center">
                  <i class="fa fa-user text-4xl text-indigo-600"></i>
                </div>
                <input type="file" accept="image/*" class="hidden" @change="onAvatarSelect" :disabled="!isLoggedIn" />
                <span class="absolute bottom-0 left-0 right-0 text-center text-xs bg-black bg-opacity-40 text-white py-1 opacity-0 group-hover:opacity-100 transition">上传头像</span>
              </label>
            </div>
            
            <div class="flex-1">
              <h2 class="text-xl font-bold text-gray-900">{{ user?.fullName || '访客' }}</h2>
              <p class="text-gray-600 mt-1">{{ user?.username || '未登录' }}</p>
              <p class="text-gray-500 mt-1">注册时间: {{ formatDate(user?.createdAt) }}</p>
            </div>
          </div>
          
          <!-- 个人信息表单 -->
          <form @submit.prevent="handleUpdateProfile">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">姓名 <span class="text-red-500">*</span></label>
                <input
                  type="text"
                  id="fullName"
                  v-model="form.fullName"
                  :disabled="!isLoggedIn"
                  class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  placeholder="请输入您的姓名"
                  required
                />
                <div v-if="errors.fullName" class="text-xs text-red-500 mt-1">
                  {{ errors.fullName }}
                </div>
              </div>
              
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">邮箱（可选）</label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  :disabled="!isLoggedIn"
                  class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  placeholder="请输入您的邮箱"
                />
                <div v-if="errors.email" class="text-xs text-red-500 mt-1">
                  {{ errors.email }}
                </div>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">个性签名</label>
                <textarea v-model="form.signature" :disabled="!isLoggedIn" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors min-h-[90px]" placeholder="写点什么介绍自己吧..."></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">学习目标（每日）</label>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <span class="text-xs text-gray-500">题目数</span>
                    <input type="number" min="0" v-model.number="form.dailyTargetQuestions" :disabled="!isLoggedIn" class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="例如 20" />
                  </div>
                  <div>
                    <span class="text-xs text-gray-500">时长（分钟）</span>
                    <input type="number" min="0" v-model.number="form.dailyTargetMinutes" :disabled="!isLoggedIn" class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="例如 30" />
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6">
              <button
                type="submit"
                class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-60"
                :disabled="loading || !isLoggedIn"
              >
                <template v-if="loading">
                  <i class="fa fa-circle-o-notch fa-spin mr-2"></i>保存中...
                </template>
                <template v-else>
                  <i class="fa fa-save mr-2"></i>保存更改
                </template>
              </button>
              
              <router-link
                to="/change-password"
                class="ml-4 text-sm text-indigo-600 hover:text-indigo-700"
                v-if="isLoggedIn"
              >
                <i class="fa fa-key mr-1"></i>修改密码
              </router-link>
            </div>
          </form>
        </div>
      </div>
      
      <!-- 数据概览卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div class="bg-white shadow-md rounded-lg p-5">
          <div class="text-sm text-gray-500">累计练习题数</div>
          <div class="text-3xl font-bold text-gray-800 mt-2">{{ stats.completed }}</div>
        </div>
        <div class="bg-white shadow-md rounded-lg p-5">
          <div class="text-sm text-gray-500">平均正确率</div>
          <div class="text-3xl font-bold text-gray-800 mt-2">{{ computedAccuracy }}%</div>
        </div>
        <div class="bg-white shadow-md rounded-lg p-5">
          <div class="text-sm text-gray-500">连续打卡天数</div>
          <div class="text-3xl font-bold text-gray-800 mt-2">{{ streakDays }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService.js'
import { getJSON, KEYS } from '../services/userStorage.js'

const router = useRouter()
const isLoggedIn = computed(() => authService.authState.isLoggedIn || !!localStorage.getItem('user'))
const form = ref({
  fullName: '',
  email: '',
  signature: '',
  dailyTargetQuestions: 0,
  dailyTargetMinutes: 0,
  avatarFile: null,
  avatarPreview: ''
})
const user = ref(null)
const errors = ref({})
const loading = ref(false)
const showSecurityInfo = ref(false)

// 概览数据
const stats = ref({ completed: 0, correct: 0 })

const getUserKey = () => {
  try {
    const u = authService.authState.user || JSON.parse(localStorage.getItem('user') || 'null')
    return (u && (u.id || u.username)) ? String(u.id || u.username) : 'guest'
  } catch { return 'guest' }
}
const nsKey = (suffix) => `${getUserKey()}:${suffix}`

const computedAccuracy = computed(() => {
  const t = Number(stats.value.completed || 0)
  const c = Number(stats.value.correct || 0)
  return t === 0 ? 0 : Math.round((c / t) * 100)
})
const streakDays = computed(() => {
  // 按命名空间 recentStudyHistory 的 timestamp 统计连续天数
  const history = JSON.parse(localStorage.getItem(nsKey('recentStudyHistory')) || '[]')
  if (!history.length) return 0
  const dayset = new Set(history.map(r => new Date(r.timestamp).toDateString()))
  let days = 0
  for (let i = 0; ; i++) {
    const d = new Date(); d.setDate(d.getDate() - i)
    if (dayset.has(d.toDateString())) days++
    else break
  }
  return days
})

// 头像选择
const onAvatarSelect = (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  form.value.avatarFile = file
  compressImageToBase64(file, 512, 512, 0.85, 512 * 1024).then((base64) => {
    form.value.avatarPreview = base64
  }).catch(() => {
    const reader = new FileReader()
    reader.onload = () => { form.value.avatarPreview = reader.result }
    reader.readAsDataURL(file)
  })
}

// 压缩图片为base64（限制尺寸与大小）
const compressImageToBase64 = (file, maxW, maxH, quality = 0.9, maxBytes = 512 * 1024) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()
    reader.onload = () => {
      img.onload = () => {
        let { width, height } = img
        const ratio = Math.min(maxW / width, maxH / height, 1)
        width = Math.floor(width * ratio)
        height = Math.floor(height * ratio)
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        let q = quality
        let dataUrl = canvas.toDataURL('image/jpeg', q)
        // 如果仍然过大，逐步降低质量
        while (dataUrl.length * 0.75 > maxBytes && q > 0.4) {
          q -= 0.1
          dataUrl = canvas.toDataURL('image/jpeg', q)
        }
        resolve(dataUrl)
      }
      img.onerror = reject
      img.src = reader.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return '未知'
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', { year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit' })
}

// 验证表单
const validateForm = () => {
  errors.value = {}
  let isValid = true
  if (!form.value.fullName.trim()) { errors.value.fullName = '请输入姓名'; isValid = false }
  if (form.value.email && !/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(form.value.email)) { errors.value.email = '请输入有效的邮箱地址'; isValid = false }
  return isValid
}

// 加载用户信息
const loadUserInfo = async () => {
  try {
    loading.value = true
    const userInfo = await authService.getCurrentUser()
    user.value = userInfo
    form.value.fullName = userInfo.fullName || ''
    form.value.email = userInfo.email || ''
    form.value.signature = userInfo.signature || ''
    form.value.dailyTargetQuestions = userInfo.dailyTargetQuestions || 0
    form.value.dailyTargetMinutes = userInfo.dailyTargetMinutes || 0
    form.value.avatarPreview = userInfo.avatarUrl || ''

    // 概览数据从命名空间读取
    const s = JSON.parse(localStorage.getItem(nsKey('globalStudyStats')) || '{"completed":0,"correct":0}')
    stats.value.completed = Number(s.completed || 0)
    stats.value.correct = Number(s.correct || 0)
  } catch (error) {
    console.error('加载用户信息失败:', error)
    alert('加载用户信息失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 处理更新个人资料
const handleUpdateProfile = async () => {
  if (!validateForm()) return
  try {
    loading.value = true
    // 头像：演示环境直接把 base64 存用户对象（生产应上传到后端/CDN）
    const payload = {
      fullName: form.value.fullName,
      email: form.value.email || undefined,
      signature: form.value.signature || '',
      dailyTargetQuestions: form.value.dailyTargetQuestions || 0,
      dailyTargetMinutes: form.value.dailyTargetMinutes || 0,
      avatarUrl: form.value.avatarPreview || ''
    }
    const result = await authService.updateUserProfile(payload)
    if (result.success) {
      alert(result.message)
      await loadUserInfo()
    }
  } catch (error) {
    console.error('更新个人资料失败:', error)
    if (error.message.includes('姓名')) errors.value.fullName = error.message
    else if (error.message.includes('邮箱')) errors.value.email = error.message
    else alert(error.message || '更新个人资料失败，请稍后重试')
  } finally { loading.value = false }
}

// 页面加载
onMounted(() => {
  if (isLoggedIn.value) {
    loadUserInfo()
  }
  const onVis = () => {
    if (document.visibilityState === 'visible') {
      // 页面可见时刷新概览与连续天数
      const s = JSON.parse(localStorage.getItem(nsKey('globalStudyStats')) || '{"completed":0,"correct":0}')
      stats.value.completed = Number(s.completed || 0)
      stats.value.correct = Number(s.correct || 0)
    }
  }
  document.addEventListener('visibilitychange', onVis)
})
</script>