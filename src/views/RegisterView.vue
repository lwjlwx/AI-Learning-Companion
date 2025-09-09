<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh]">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
          <i class="fa fa-user-plus text-2xl text-indigo-600"></i>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">创建新账号</h1>
        <p class="text-gray-600 mt-2">加入AI助学伴侣，开启高效学习之旅</p>
      </div>
      
      <div class="bg-white rounded-xl shadow-soft p-6">
        <form @submit.prevent="handleRegister">
          <div class="mb-4">
            <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">姓名 <span class="text-red-500">*</span></label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i class="fa fa-user-circle text-gray-400"></i>
              </div>
              <input
                type="text"
                id="fullName"
                v-model="form.fullName"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="请输入您的姓名"
                required
              />
            </div>
          </div>
          
          <div class="mb-4">
            <label for="username" class="block text-sm font-medium text-gray-700 mb-1">用户名 <span class="text-red-500">*</span></label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i class="fa fa-user text-gray-400"></i>
              </div>
              <input
                type="text"
                id="username"
                v-model="form.username"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="请设置用户名（至少3个字符）"
                required
                @blur="validateUsername"
              />
              <div v-if="usernameError" class="text-xs text-red-500 mt-1">
                {{ usernameError }}
              </div>
            </div>
          </div>
          
          <div class="mb-4">
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">邮箱（可选）</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i class="fa fa-envelope text-gray-400"></i>
              </div>
              <input
                type="email"
                id="email"
                v-model="form.email"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="请输入您的邮箱（可选）"
              />
              <div v-if="emailError" class="text-xs text-red-500 mt-1">
                {{ emailError }}
              </div>
            </div>
          </div>
          
          <div class="mb-6">
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">密码 <span class="text-red-500">*</span></label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i class="fa fa-lock text-gray-400"></i>
              </div>
              <input
                type="password"
                id="password"
                v-model="form.password"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="请设置密码（至少6个字符，包含字母和数字）"
                required
                @input="validatePassword"
              />
              <div v-if="passwordError" class="text-xs text-red-500 mt-1">
                {{ passwordError }}
              </div>
              
              <!-- 密码强度指示器 -->
              <div v-if="form.password.length > 0" class="mt-2">
                <div class="flex justify-between text-xs mb-1">
                  <span>密码强度:</span>
                  <span :class="passwordStrengthClass">{{ passwordStrengthText }}</span>
                </div>
                <div class="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div :class="passwordStrengthBarClass" :style="{ width: passwordStrengthWidth }" class="h-full rounded-full transition-all duration-300"></div>
                </div>
              </div>
            </div>
          </div>
          
          <button
            type="submit"
            class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            :disabled="loading || !isFormValid"
          >
            <template v-if="loading">
              <i class="fa fa-circle-o-notch fa-spin mr-2"></i>注册中...
            </template>
            <template v-else>
              <i class="fa fa-user-plus mr-2"></i>注册
            </template>
          </button>
        </form>
        
        <!-- 错误提示 -->
        <div v-if="errorMessage" class="mt-4 p-3 bg-red-50 border border-red-300 text-red-700 rounded-md">
          <i class="fa fa-exclamation-circle mr-2"></i>{{ errorMessage }}
        </div>
        
        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            已有账号？ <router-link to="/login" class="text-indigo-600 hover:text-indigo-700 font-medium">立即登录</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService.js'

const router = useRouter()
const form = ref({
  fullName: '',
  username: '',
  email: '',
  password: ''
})

// 表单验证状态
const usernameError = ref('')
const emailError = ref('')
const passwordError = ref('')
const loading = ref(false)
const errorMessage = ref('')

// 密码正则表达式
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,100}$/
const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/

// 计算表单是否有效
const isFormValid = computed(() => {
  return form.value.fullName.trim() !== '' &&
         form.value.username.length >= 3 &&
         !usernameError.value &&
         form.value.password.length >= 6 &&
         passwordRegex.test(form.value.password) &&
         (!form.value.email || emailRegex.test(form.value.email))
})

// 密码强度相关计算
const passwordStrength = computed(() => {
  const password = form.value.password
  if (!password) return 0
  if (password.length < 6) return 1
  if (password.length < 10) return 2
  if (passwordRegex.test(password) && password.length >= 10) return 3
  return 1
})

const passwordStrengthText = computed(() => {
  switch (passwordStrength.value) {
    case 0: return '未设置'
    case 1: return '弱'
    case 2: return '中'
    case 3: return '强'
    default: return '未设置'
  }
})

const passwordStrengthClass = computed(() => {
  switch (passwordStrength.value) {
    case 0: return 'text-gray-500'
    case 1: return 'text-red-500'
    case 2: return 'text-yellow-500'
    case 3: return 'text-green-500'
    default: return 'text-gray-500'
  }
})

const passwordStrengthBarClass = computed(() => {
  switch (passwordStrength.value) {
    case 0: return 'bg-gray-300'
    case 1: return 'bg-red-500'
    case 2: return 'bg-yellow-500'
    case 3: return 'bg-green-500'
    default: return 'bg-gray-300'
  }
})

const passwordStrengthWidth = computed(() => {
  switch (passwordStrength.value) {
    case 0: return '0%'
    case 1: return '33%'
    case 2: return '66%'
    case 3: return '100%'
    default: return '0%'
  }
})

// 验证用户名
const validateUsername = () => {
  if (form.value.username.length < 3) {
    usernameError.value = '用户名长度至少为3个字符'
  } else {
    usernameError.value = ''
  }
}

// 验证密码
const validatePassword = () => {
  if (form.value.password.length < 6) {
    passwordError.value = '密码长度至少为6个字符'
  } else if (!passwordRegex.test(form.value.password)) {
    passwordError.value = '密码必须同时包含字母和数字'
  } else {
    passwordError.value = ''
  }
}

// 验证邮箱
const validateEmail = () => {
  if (form.value.email && !emailRegex.test(form.value.email)) {
    emailError.value = '请输入有效的邮箱地址'
  } else {
    emailError.value = ''
  }
}

// 处理注册
const handleRegister = async () => {
  // 触发所有字段的验证
  validateUsername()
  validateEmail()
  validatePassword()
  
  if (!isFormValid.value) {
    return
  }
  
  loading.value = true
  errorMessage.value = ''
  
  try {
    // 使用增强的认证服务进行注册
    const result = await authService.register({
      fullName: form.value.fullName,
      username: form.value.username,
      email: form.value.email || undefined,
      password: form.value.password
    })
    
    if (result.success) {
      // 注册成功，提示用户并跳转到登录页面
      alert(result.message + ' 请登录您的账号')
      router.push('/login')
    }
  } catch (error) {
    // 显示错误信息
    usernameError.value = ''
    emailError.value = ''
    passwordError.value = ''
    
    // 根据错误类型显示对应的错误提示
    if (error.message.includes('用户名')) {
      usernameError.value = error.message
    } else if (error.message.includes('邮箱')) {
      emailError.value = error.message
    } else if (error.message.includes('密码')) {
      passwordError.value = error.message
    } else {
      // 显示全局错误
      errorMessage.value = error.message
    }
  } finally {
    loading.value = false
  }
}
</script>