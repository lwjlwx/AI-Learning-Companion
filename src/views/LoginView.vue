<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh]">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
          <i class="fa fa-graduation-cap text-2xl text-indigo-600"></i>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">欢迎使用 AI助学伴侣</h1>
        <p class="text-gray-600 mt-2">登录后开始个性化学习之旅</p>
      </div>
      
      <div class="bg-white rounded-xl shadow-soft p-6">
        <form @submit.prevent="handleLogin">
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
                placeholder="请输入用户名"
                required
                @blur="validateUsername"
              />
              <div v-if="usernameError" class="text-xs text-red-500 mt-1">
                {{ usernameError }}
              </div>
            </div>
          </div>
          
          <div class="mb-6">
            <div class="flex items-center justify-between mb-1">
              <label for="password" class="block text-sm font-medium text-gray-700">密码 <span class="text-red-500">*</span></label>
              <router-link to="/reset-password" class="text-sm text-indigo-600 hover:text-indigo-700">忘记密码？</router-link>
            </div>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i class="fa fa-lock text-gray-400"></i>
              </div>
              <input
                type="password"
                id="password"
                v-model="form.password"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="请输入密码（至少6个字符）"
                required
                @input="validatePassword"
              />
              <div v-if="passwordError" class="text-xs text-red-500 mt-1">
                {{ passwordError }}
              </div>
            </div>
          </div>
          
          <!-- 记住我选项 -->
          <div class="flex items-center mb-6">
            <input
              id="remember-me"
              type="checkbox"
              v-model="rememberMe"
              class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label for="remember-me" class="ml-2 block text-sm text-gray-700">
              记住我
            </label>
          </div>
          
          <button
            type="submit"
            class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            :disabled="loading || !isFormValid"
          >
            <template v-if="loading">
              <i class="fa fa-circle-o-notch fa-spin mr-2"></i>登录中...
            </template>
            <template v-else>
              <i class="fa fa-sign-in mr-2"></i>登录
            </template>
          </button>
        </form>
        
        <!-- 错误提示 -->
        <div v-if="errorMessage" class="mt-4 p-3 bg-red-50 border border-red-300 text-red-700 rounded-md">
          <i class="fa fa-exclamation-circle mr-2"></i>{{ errorMessage }}
        </div>
        
        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            还没有账号？ <router-link to="/register" class="text-indigo-600 hover:text-indigo-700 font-medium">立即注册</router-link>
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
  username: '',
  password: ''
})

// 表单验证状态
const usernameError = ref('')
const passwordError = ref('')
const loading = ref(false)
const errorMessage = ref('')
const rememberMe = ref(false)

// 密码正则表达式
const passwordRegex = /^.{6,}$/

// 计算表单是否有效
const isFormValid = computed(() => {
  return form.value.username.length >= 3 &&
         !usernameError.value &&
         form.value.password.length >= 6 &&
         !passwordError.value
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
  } else {
    passwordError.value = ''
  }
}

// 处理登录
const handleLogin = async () => {
  // 触发所有字段的验证
  validateUsername()
  validatePassword()
  
  if (!isFormValid.value) {
    return
  }
  
  loading.value = true
  errorMessage.value = ''
  
  try {
    // 使用增强的认证服务进行登录
    const result = await authService.login({
      username: form.value.username,
      password: form.value.password
    })
    
    if (result.success) {
      // 如果勾选了记住我，可以实现持久化登录（可选）
      if (rememberMe.value) {
        // 可以设置一个标志在localStorage中
        localStorage.setItem('remembered', 'true')
      }
      
      // 登录成功，跳转到首页
      router.push('/')
    }
  } catch (error) {
    // 显示错误信息
    errorMessage.value = error.message || '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>