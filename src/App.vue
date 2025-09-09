<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- 导航栏 -->
    <header class="sticky top-0 z-50 bg-white shadow-sm transition-all duration-300">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <i class="fa fa-graduation-cap text-indigo-600 text-2xl"></i>
          <h1 class="text-xl font-bold text-gray-800">AI助学伴侣</h1>
        </div>
        <nav v-if="showNav" class="flex items-center space-x-6">
          <router-link to="/" class="text-gray-600 hover:text-indigo-600 transition-colors">首页</router-link>
          <router-link to="/generate" class="text-gray-600 hover:text-indigo-600 transition-colors">生成习题</router-link>
          <router-link to="/practice" class="text-gray-600 hover:text-indigo-600 transition-colors">开始练习</router-link>
          <router-link to="/mistakes" class="text-gray-600 hover:text-indigo-600 transition-colors">错题本</router-link>
          <div class="relative">
            <button @click="userMenuOpen = !userMenuOpen" class="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors">
              <img v-if="authState.user?.avatarUrl" :src="authState.user.avatarUrl" alt="avatar" class="w-8 h-8 rounded-full object-cover" />
              <div v-else class="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <i class="fa fa-user"></i>
              </div>
              <span class="hidden md:inline max-w-[140px] truncate">{{ authState.user?.username || '用户' }}</span>
              <i class="fa fa-chevron-down text-xs ml-1"></i>
            </button>
            <div v-show="userMenuOpen" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
              <router-link to="/profile" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="userMenuOpen=false">个人资料</router-link>
              <router-link to="/change-password" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="userMenuOpen=false">修改密码</router-link>
              <router-link to="/records" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="userMenuOpen=false">学习记录</router-link>
              <button @click="handleLogout" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">退出登录</button>
            </div>
          </div>
        </nav>
        <nav v-else class="flex items-center space-x-4">
          <router-link to="/login" class="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">登录</router-link>
          <router-link to="/register" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">注册</router-link>
        </nav>
      </div>
    </header>

    <!-- 认证错误提示 -->
    <div v-if="authState.error" class="bg-red-50 border-l-4 border-red-500 text-red-700 p-4">
      <div class="flex">
        <div class="flex-shrink-0">
          <i class="fa fa-exclamation-circle"></i>
        </div>
        <div class="ml-3">
          <p>{{ authState.error }}</p>
          <button @click="clearAuthError" class="mt-1 text-sm text-red-500 hover:text-red-700">
            关闭
          </button>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <main class="flex-grow container mx-auto px-4 py-8">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="bg-gray-800 text-white py-8">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <div class="flex items-center space-x-2">
              <i class="fa fa-graduation-cap text-2xl"></i>
              <h2 class="text-xl font-bold">AI助学伴侣</h2>
            </div>
            <p class="mt-2 text-gray-400">让学习更高效，让进步更明显</p>
          </div>
          <div class="text-gray-400 text-sm">
            &copy; {{ new Date().getFullYear() }} AI助学伴侣 - 基于大模型的个性化课后习题生成与答疑平台
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, watch, ref, onBeforeUnmount, computed } from 'vue'
import { useRouter } from 'vue-router'
import authService from './services/authService.js'

const router = useRouter()
const userMenuOpen = ref(false)
const { authState, initAuthState, logout } = authService

const showNav = computed(() => authState.isLoggedIn || !!localStorage.getItem('user'))

onMounted(() => {
  initAuthState()
  document.addEventListener('click', onDocClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
})

const onDocClick = (e) => {
  const target = e.target
  if (userMenuOpen.value) {
    const wrapper = document.querySelector('header .relative')
    if (wrapper && !wrapper.contains(target)) {
      userMenuOpen.value = false
    }
  }
}

watch(() => authState.isLoggedIn, (newIsLoggedIn, oldIsLoggedIn) => {
  if (!newIsLoggedIn && oldIsLoggedIn !== undefined) {
    const requiresAuth = ['/', '/generate', '/practice', '/mistakes', '/profile', '/change-password'].includes(router.currentRoute.value.path)
    if (requiresAuth) {
      router.push('/login')
    }
  }
})

const handleLogout = async () => {
  try {
    await logout()
    userMenuOpen.value = false
    router.push('/login')
  } catch (error) {
    console.error('登出失败:', error)
  }
}

const clearAuthError = () => {
  authState.error = null
}
</script>