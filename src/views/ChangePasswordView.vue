<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-white">
          <h1 class="text-2xl font-bold">修改密码</h1>
          <p class="mt-1">安全地更新您的账户密码</p>
        </div>
        
        <div class="px-6 py-8">
          <form @submit.prevent="handleChangePassword">
            <div class="mb-6">
              <label for="currentPassword" class="block text-sm font-medium text-gray-700 mb-1">当前密码 <span class="text-red-500">*</span></label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i class="fa fa-lock text-gray-400"></i>
                </div>
                <input
                  type="password"
                  id="currentPassword"
                  v-model="form.currentPassword"
                  class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  placeholder="请输入当前密码"
                  required
                />
                <div v-if="errors.currentPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.currentPassword }}
                </div>
              </div>
            </div>
            
            <div class="mb-6">
              <label for="newPassword" class="block text-sm font-medium text-gray-700 mb-1">新密码 <span class="text-red-500">*</span></label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i class="fa fa-key text-gray-400"></i>
                </div>
                <input
                  type="password"
                  id="newPassword"
                  v-model="form.newPassword"
                  class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  placeholder="请设置新密码（至少6个字符，包含字母和数字）"
                  required
                  @input="validateNewPassword"
                />
                <div v-if="errors.newPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.newPassword }}
                </div>
                
                <!-- 密码强度指示器 -->
                <div v-if="form.newPassword.length > 0" class="mt-2">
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
            
            <div class="mb-6">
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">确认新密码 <span class="text-red-500">*</span></label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i class="fa fa-key text-gray-400"></i>
                </div>
                <input
                  type="password"
                  id="confirmPassword"
                  v-model="form.confirmPassword"
                  class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  placeholder="请再次输入新密码"
                  required
                  @input="validateConfirmPassword"
                />
                <div v-if="errors.confirmPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.confirmPassword }}
                </div>
              </div>
            </div>
            
            <div class="mb-6 text-sm text-gray-600 bg-blue-50 p-4 rounded-md">
              <p class="font-medium">密码安全提示：</p>
              <ul class="mt-1 space-y-1">
                <li><i class="fa fa-check-circle text-green-500 mr-1"></i>密码长度至少为6个字符</li>
                <li><i class="fa fa-check-circle text-green-500 mr-1"></i>必须同时包含字母和数字</li>
                <li><i class="fa fa-check-circle text-green-500 mr-1"></i>避免使用与个人信息相关的密码</li>
                <li><i class="fa fa-check-circle text-green-500 mr-1"></i>定期更换密码以提高账户安全性</li>
              </ul>
            </div>
            
            <div>
              <button
                type="submit"
                class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                :disabled="loading || !isFormValid"
              >
                <template v-if="loading">
                  <i class="fa fa-circle-o-notch fa-spin mr-2"></i>更新中...
                </template>
                <template v-else>
                  <i class="fa fa-save mr-2"></i>更新密码
                </template>
              </button>
              
              <router-link
                to="/profile"
                class="block text-center mt-4 text-sm text-gray-600 hover:text-gray-900"
              >
                <i class="fa fa-arrow-left mr-1"></i>返回个人资料
              </router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService.js'

const router = useRouter()
const form = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})
const errors = ref({})
const loading = ref(false)

// 密码正则表达式
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,100}$/

// 计算表单是否有效
const isFormValid = computed(() => {
  return form.value.currentPassword.length > 0 &&
         form.value.newPassword.length >= 6 &&
         passwordRegex.test(form.value.newPassword) &&
         form.value.newPassword === form.value.confirmPassword &&
         !Object.keys(errors.value).length
})

// 密码强度相关计算
const passwordStrength = computed(() => {
  const password = form.value.newPassword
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

// 验证新密码
const validateNewPassword = () => {
  errors.value.newPassword = ''
  errors.value.confirmPassword = ''
  
  if (form.value.newPassword.length < 6) {
    errors.value.newPassword = '新密码长度至少为6个字符'
  } else if (!passwordRegex.test(form.value.newPassword)) {
    errors.value.newPassword = '新密码必须同时包含字母和数字'
  } else if (form.value.newPassword === form.value.currentPassword) {
    errors.value.newPassword = '新密码不能与当前密码相同'
  }
  
  // 如果确认密码已填写，重新验证
  if (form.value.confirmPassword) {
    validateConfirmPassword()
  }
}

// 验证确认密码
const validateConfirmPassword = () => {
  errors.value.confirmPassword = ''
  
  if (form.value.confirmPassword !== form.value.newPassword) {
    errors.value.confirmPassword = '两次输入的密码不一致'
  }
}

// 处理修改密码
const handleChangePassword = async () => {
  // 触发所有字段的验证
  validateNewPassword()
  validateConfirmPassword()
  
  if (!isFormValid.value) {
    return
  }
  
  try {
    loading.value = true
    const result = await authService.changePassword({
      currentPassword: form.value.currentPassword,
      newPassword: form.value.newPassword
    })
    
    if (result.success) {
      alert(result.message)
      // 重置表单
      form.value = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
      // 可以选择自动登出或返回个人资料页
      // 考虑到安全性，这里选择返回个人资料页
      router.push('/profile')
    }
  } catch (error) {
    console.error('修改密码失败:', error)
    // 显示具体的错误信息
    if (error.message.includes('当前密码')) {
      errors.value.currentPassword = error.message
    } else if (error.message.includes('新密码')) {
      errors.value.newPassword = error.message
    } else {
      alert(error.message || '修改密码失败，请稍后重试')
    }
  } finally {
    loading.value = false
  }
}

// 页面加载时检查登录状态
onMounted(() => {
  if (!authService.authState.isLoggedIn) {
    router.push('/login')
    return
  }
})
</script>