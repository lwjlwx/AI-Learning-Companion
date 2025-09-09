// 认证服务 - 提供增强的用户认证和会话管理功能
import { ref, onMounted } from 'vue'
import apiService from './apiService.js'

// 定义认证状态
const authState = ref({
  isLoggedIn: false,
  user: null,
  token: null,
  loading: false,
  error: null
})

// 初始化认证状态
const initAuthState = () => {
  try {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    
    if (user) {
      const parsed = JSON.parse(user)
      authState.value.user = parsed
      authState.value.isLoggedIn = true
      if (token) authState.value.token = token
      // 初始化 activeUserKey
      const key = parsed.id || parsed.username
      if (key) localStorage.setItem('activeUserKey', String(key))
    } else if (token) {
      authState.value.token = token
    }
  } catch (error) {
    console.error('初始化认证状态失败:', error)
    logout()
  }
}

// 用户登录
const login = async (credentials) => {
  authState.value.loading = true
  authState.value.error = null
  
  try {
    if (!credentials.username || credentials.username.length < 3) {
      throw new Error('用户名长度至少为3个字符')
    }
    if (!credentials.password || credentials.password.length < 6) {
      throw new Error('密码长度至少为6个字符')
    }
    
    const response = await apiService.user.login(credentials)
    
    if (response.success) {
      // 清空旧的通用缓存
      localStorage.removeItem('globalStudyStats')
      localStorage.removeItem('recentStudyHistory')

      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user))
        const key = response.user.id || response.user.username
        if (key) localStorage.setItem('activeUserKey', String(key))
        authState.value.user = response.user
        authState.value.isLoggedIn = true
      }
      if (response.token) {
        localStorage.setItem('token', response.token)
        authState.value.token = response.token
      }
      
      return { success: true, message: response.message }
    } else {
      throw new Error(response.message || '登录失败')
    }
  } catch (error) {
    let errorMessage = '登录失败，请稍后重试'
    if (error.response) {
      errorMessage = error.response.data?.message || error.response.data?.error || errorMessage
    } else if (error.message) {
      errorMessage = error.message
    }
    authState.value.error = errorMessage
    throw new Error(errorMessage)
  } finally {
    authState.value.loading = false
  }
}

// 用户注册
const register = async (userData) => {
  authState.value.loading = true
  authState.value.error = null
  
  try {
    // 客户端验证
    if (!userData.fullName || userData.fullName.trim() === '') {
      throw new Error('请输入姓名')
    }
    
    if (!userData.username || userData.username.length < 3) {
      throw new Error('用户名长度至少为3个字符')
    }
    
    if (!userData.password || userData.password.length < 6) {
      throw new Error('密码长度至少为6个字符')
    }
    
    // 验证密码格式（至少包含字母和数字）
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,100}$/
    if (!passwordRegex.test(userData.password)) {
      throw new Error('密码必须同时包含字母和数字')
    }
    
    // 如果有邮箱，验证邮箱格式
    if (userData.email) {
      const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/
      if (!emailRegex.test(userData.email)) {
        throw new Error('请输入有效的邮箱地址')
      }
    }
    
    // 调用API服务进行注册
    const response = await apiService.user.register(userData)
    
    if (response.success) {
      return { success: true, message: response.message }
    } else {
      throw new Error(response.message || '注册失败')
    }
  } catch (error) {
    // 处理错误信息
    let errorMessage = '注册失败，请稍后重试'
    if (error.response) {
      errorMessage = error.response.data?.message || error.response.data?.error || errorMessage
    } else if (error.message) {
      errorMessage = error.message
    }
    
    authState.value.error = errorMessage
    throw new Error(errorMessage)
  } finally {
    authState.value.loading = false
  }
}

// 用户登出
const logout = async () => {
  try {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('activeUserKey')
    localStorage.removeItem('globalStudyStats')
    localStorage.removeItem('recentStudyHistory')
    
    authState.value.isLoggedIn = false
    authState.value.user = null
    authState.value.token = null
    authState.value.error = null
    
    // 安全调用后端登出（如果提供了该函数）
    if (apiService?.user && typeof apiService.user.logout === 'function') {
      try {
        await apiService.user.logout()
      } catch (_) {
        // 忽略后端登出失败
      }
    }
  } catch (error) {
    console.error('登出失败:', error)
  }
}

// 获取当前用户信息
const getCurrentUser = async () => {
  try {
    if (!authState.value.isLoggedIn) {
      throw new Error('用户未登录')
    }
    
    const response = await apiService.user.getCurrentUser()
    
    if (response.success && response.user) {
      // 更新本地用户信息
      authState.value.user = response.user
      localStorage.setItem('user', JSON.stringify(response.user))
      const key = response.user.id || response.user.username
      if (key) localStorage.setItem('activeUserKey', String(key))
      return response.user
    } else {
      throw new Error('获取用户信息失败')
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    throw error
  }
}

// 更新用户信息
const updateUserProfile = async (userData) => {
  try {
    if (!authState.value.isLoggedIn) {
      throw new Error('用户未登录')
    }
    
    const response = await apiService.user.updateUser(userData)
    
    if (response.success && response.user) {
      // 更新本地用户信息
      authState.value.user = response.user
      localStorage.setItem('user', JSON.stringify(response.user))
      return { success: true, message: response.message }
    } else {
      throw new Error(response.message || '更新用户信息失败')
    }
  } catch (error) {
    let errorMessage = '更新用户信息失败，请稍后重试'
    if (error.response) {
      errorMessage = error.response.data?.message || error.response.data?.error || errorMessage
    } else if (error.message) {
      errorMessage = error.message
    }
    
    throw new Error(errorMessage)
  }
}

// 更改密码
const changePassword = async (passwordData) => {
  try {
    if (!authState.value.isLoggedIn) {
      throw new Error('用户未登录')
    }
    
    // 客户端验证
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      throw new Error('请填写当前密码和新密码')
    }
    
    if (passwordData.newPassword.length < 6) {
      throw new Error('新密码长度至少为6个字符')
    }
    
    // 验证新密码格式
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,100}$/
    if (!passwordRegex.test(passwordData.newPassword)) {
      throw new Error('新密码必须同时包含字母和数字')
    }
    
    const response = await apiService.user.changePassword(passwordData)
    
    if (response.success) {
      return { success: true, message: response.message }
    } else {
      throw new Error(response.message || '更改密码失败')
    }
  } catch (error) {
    let errorMessage = '更改密码失败，请稍后重试'
    if (error.response) {
      errorMessage = error.response.data?.message || error.response.data?.error || errorMessage
    } else if (error.message) {
      errorMessage = error.message
    }
    
    throw new Error(errorMessage)
  }
}

// 检查令牌是否过期
const checkTokenExpiration = () => {
  try {
    if (!authState.value.token) {
      return false
    }
    
    // 解码令牌（不验证签名，仅用于检查过期时间）
    const tokenParts = authState.value.token.split('.')
    if (tokenParts.length !== 3) {
      return true // 令牌格式无效，视为已过期
    }
    
    const payload = JSON.parse(atob(tokenParts[1]))
    const currentTime = Math.floor(Date.now() / 1000)
    
    // 检查令牌是否即将过期（5分钟内）
    return payload.exp && payload.exp - currentTime < 300
  } catch (error) {
    console.error('检查令牌过期状态失败:', error)
    return true
  }
}

// 刷新令牌（如果实现了刷新令牌机制）
const refreshToken = async () => {
  try {
    // 注意：此功能需要后端支持刷新令牌机制
    // const response = await apiService.user.refreshToken()
    // 实现略
  } catch (error) {
    console.error('刷新令牌失败:', error)
    // 刷新失败，强制登出
    logout()
  }
}

// 导出认证服务
export default {
  authState,
  initAuthState,
  login,
  register,
  logout,
  getCurrentUser,
  updateUserProfile,
  changePassword,
  checkTokenExpiration,
  refreshToken
}