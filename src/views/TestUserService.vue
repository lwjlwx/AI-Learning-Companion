<template>
  <div class="max-w-3xl mx-auto">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-gray-800">MySQL数据库测试</h1>
      <p class="text-gray-600">用于测试后端API与MySQL数据库的连接和功能</p>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">服务器连接状态</h2>
      <div class="p-4 rounded-md" :class="serverStatus.connected ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'">
        <div class="flex items-center">
          <i class="fa" :class="serverStatus.connected ? 'fa-check-circle' : 'fa-exclamation-circle'" style="margin-right: 8px;"></i>
          <span>{{ serverStatus.message }}</span>
        </div>
        <div v-if="serverStatus.error" class="mt-2 text-sm">
          <strong>错误信息:</strong> {{ serverStatus.error }}
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">本地认证状态</h2>
      <div class="space-y-4">
        <div>
          <h3 class="text-sm font-medium text-gray-700 mb-2">用户信息 (user)</h3>
          <pre class="bg-gray-50 p-4 rounded-md text-sm">{{ currentUserInfo }}</pre>
        </div>
        <div>
          <h3 class="text-sm font-medium text-gray-700 mb-2">认证令牌 (token)</h3>
          <div class="bg-gray-50 p-4 rounded-md text-sm break-all max-h-20 overflow-auto">
            {{ tokenInfo }}
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">登录测试</h2>
      <form @submit.prevent="testLogin">
        <div class="mb-4">
          <label for="loginUsername" class="block text-sm font-medium text-gray-700 mb-1">用户名</label>
          <input
            type="text"
            id="loginUsername"
            v-model="loginForm.username"
            class="w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div class="mb-4">
          <label for="loginPassword" class="block text-sm font-medium text-gray-700 mb-1">密码</label>
          <input
            type="password"
            id="loginPassword"
            v-model="loginForm.password"
            class="w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-md" :disabled="testing">
          <template v-if="testing">
            <i class="fa fa-circle-o-notch fa-spin mr-2"></i>登录中...
          </template>
          <template v-else>
            测试登录
          </template>
        </button>
      </form>
      <div v-if="loginResult" class="mt-4 p-3 rounded-md" :class="loginResult.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'">
        <div class="flex items-start">
          <i class="fa" :class="loginResult.success ? 'fa-check-circle' : 'fa-times-circle'" style="margin-right: 8px; margin-top: 2px;"></i>
          <div>
            <p>{{ loginResult.message }}</p>
            <pre v-if="loginResult.data" class="mt-2 text-xs bg-gray-100 p-2 rounded">
{{ JSON.stringify(loginResult.data, null, 2) }}
            </pre>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">注册测试</h2>
      <form @submit.prevent="testRegister">
        <div class="mb-4">
          <label for="regFullName" class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
          <input
            type="text"
            id="regFullName"
            v-model="registerForm.fullName"
            class="w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div class="mb-4">
          <label for="regUsername" class="block text-sm font-medium text-gray-700 mb-1">用户名</label>
          <input
            type="text"
            id="regUsername"
            v-model="registerForm.username"
            class="w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div class="mb-4">
          <label for="regPassword" class="block text-sm font-medium text-gray-700 mb-1">密码</label>
          <input
            type="password"
            id="regPassword"
            v-model="registerForm.password"
            class="w-full p-2 border border-gray-300 rounded-md"
            required
            minlength="6"
          />
        </div>
        <button type="submit" class="px-4 py-2 bg-green-600 text-white rounded-md" :disabled="testing">
          <template v-if="testing">
            <i class="fa fa-circle-o-notch fa-spin mr-2"></i>注册中...
          </template>
          <template v-else>
            测试注册
          </template>
        </button>
      </form>
      <div v-if="registerResult" class="mt-4 p-3 rounded-md" :class="registerResult.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'">
        <div class="flex items-start">
          <i class="fa" :class="registerResult.success ? 'fa-check-circle' : 'fa-times-circle'" style="margin-right: 8px; margin-top: 2px;"></i>
          <div>
            <p>{{ registerResult.message }}</p>
            <pre v-if="registerResult.data" class="mt-2 text-xs bg-gray-100 p-2 rounded">
{{ JSON.stringify(registerResult.data, null, 2) }}
            </pre>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-soft p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">API测试</h2>
      <div class="space-y-4">
        <button @click="testHealthCheck" class="px-4 py-2 bg-blue-600 text-white rounded-md mr-2" :disabled="testing">
          测试健康检查
        </button>
        <button @click="getCurrentUserData" class="px-4 py-2 bg-purple-600 text-white rounded-md" :disabled="testing || !isLoggedIn">
          获取当前用户数据
        </button>
      </div>
      <div v-if="apiTestResult" class="mt-4 p-3 rounded-md" :class="apiTestResult.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'">
        <div class="flex items-start">
          <i class="fa" :class="apiTestResult.success ? 'fa-check-circle' : 'fa-times-circle'" style="margin-right: 8px; margin-top: 2px;"></i>
          <div>
            <p>{{ apiTestResult.message }}</p>
            <pre v-if="apiTestResult.data" class="mt-2 text-xs bg-gray-100 p-2 rounded">
{{ JSON.stringify(apiTestResult.data, null, 2) }}
            </pre>
          </div>
        </div>
      </div>
    </div>

    <div class="flex space-x-4 mb-6">
      <button @click="refreshStatus" class="px-4 py-2 bg-blue-600 text-white rounded-md">
        刷新状态
      </button>
      <button @click="logout" class="px-4 py-2 bg-red-600 text-white rounded-md" :disabled="!isLoggedIn">
        <i class="fa fa-sign-out mr-1"></i>登出
      </button>
    </div>

    <div class="bg-yellow-50 border border-yellow-100 rounded-xl p-6">
      <h3 class="font-medium text-yellow-800 mb-2 flex items-center">
        <i class="fa fa-info-circle mr-2"></i>使用说明
      </h3>
      <p class="text-yellow-700 text-sm">
        这个页面用于测试与MySQL后端的连接和功能。
      </p>
      <ul class="text-yellow-700 text-sm mt-2 list-disc pl-5 space-y-1">
        <li>先点击"刷新状态"检查服务器连接</li>
        <li>可以测试注册新用户</li>
        <li>使用注册的账号登录</li>
        <li>登录后可以测试获取当前用户数据</li>
        <li>所有操作都直接与MySQL数据库交互</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import apiService from '../services/apiService.js'

const serverStatus = ref({
  connected: false,
  message: '尚未检查连接',
  error: null
})
const currentUserInfo = ref('未登录')
const tokenInfo = ref('无')
const loginForm = ref({
  username: '',
  password: ''
})
const registerForm = ref({
  fullName: '',
  username: '',
  password: ''
})
const loginResult = ref(null)
const registerResult = ref(null)
const apiTestResult = ref(null)
const testing = ref(false)

// 计算属性：是否已登录
const isLoggedIn = computed(() => {
  const user = localStorage.getItem('user')
  const token = localStorage.getItem('token')
  return !!user && !!token
})

// 初始化
onMounted(() => {
  refreshStatus()
})

// 刷新状态
const refreshStatus = async () => {
  testing.value = true
  
  try {
    // 检查服务器健康状态
    const healthResult = await apiService.health.check()
    if (healthResult.success) {
      serverStatus.value = {
        connected: true,
        message: '服务器连接成功！',
        error: null
      }
    } else {
      serverStatus.value = {
        connected: false,
        message: '服务器返回非成功状态',
        error: healthResult.message
      }
    }
  } catch (error) {
    serverStatus.value = {
      connected: false,
      message: '无法连接到服务器',
      error: error.message
    }
    console.error('服务器连接错误:', error)
  } finally {
    // 刷新本地认证状态
    refreshAuthStatus()
    testing.value = false
  }
}

// 刷新认证状态
const refreshAuthStatus = () => {
  const user = localStorage.getItem('user')
  const token = localStorage.getItem('token')
  
  currentUserInfo.value = user ? JSON.stringify(JSON.parse(user), null, 2) : '未登录'
  tokenInfo.value = token ? token.substring(0, 50) + (token.length > 50 ? '...' : '') : '无'
}

// 测试登录
const testLogin = async () => {
  testing.value = true
  loginResult.value = null
  
  try {
    const result = await apiService.user.login({
      username: loginForm.value.username,
      password: loginForm.value.password
    })
    
    loginResult.value = {
      success: result.success,
      message: result.message || (result.success ? '登录成功' : '登录失败'),
      data: result.user
    }
  } catch (error) {
    loginResult.value = {
      success: false,
      message: '登录出错：' + error.message,
      data: null
    }
    console.error('登录错误:', error)
  } finally {
    refreshAuthStatus()
    testing.value = false
  }
}

// 测试注册
const testRegister = async () => {
  testing.value = true
  registerResult.value = null
  
  try {
    const result = await apiService.user.register({
      fullName: registerForm.value.fullName,
      username: registerForm.value.username,
      password: registerForm.value.password
    })
    
    registerResult.value = {
      success: result.success,
      message: result.message || (result.success ? '注册成功' : '注册失败'),
      data: result.user
    }
  } catch (error) {
    registerResult.value = {
      success: false,
      message: '注册出错：' + error.message,
      data: null
    }
    console.error('注册错误:', error)
  } finally {
    testing.value = false
  }
}

// 测试健康检查
const testHealthCheck = async () => {
  testing.value = true
  apiTestResult.value = null
  
  try {
    const result = await apiService.health.check()
    apiTestResult.value = {
      success: result.success,
      message: '健康检查' + (result.success ? '成功' : '失败'),
      data: result
    }
  } catch (error) {
    apiTestResult.value = {
      success: false,
      message: '健康检查失败：' + error.message,
      data: null
    }
  } finally {
    testing.value = false
  }
}

// 获取当前用户数据
const getCurrentUserData = async () => {
  testing.value = true
  apiTestResult.value = null
  
  try {
    const result = await apiService.user.getCurrentUser()
    apiTestResult.value = {
      success: result.success,
      message: result.success ? '获取用户数据成功' : '获取用户数据失败',
      data: result.user
    }
  } catch (error) {
    apiTestResult.value = {
      success: false,
      message: '获取用户数据失败：' + error.message,
      data: null
    }
  } finally {
    testing.value = false
  }
}

// 登出
const logout = () => {
  apiService.user.logout()
  refreshAuthStatus()
  alert('已成功登出')
}
</script>