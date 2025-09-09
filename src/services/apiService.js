// API服务 - 用于与后端服务器通信
import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器 - 添加认证令牌
api.interceptors.request.use(
  config => {
    // 允许通过自定义头控制是否跳过认证头
    const skipAuth = config.headers && (config.headers['X-Skip-Auth'] === true || config.headers['X-Skip-Auth'] === 'true')
    if (!skipAuth) {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } else {
      // 确保不会携带 Authorization
      if (config.headers && config.headers.Authorization) {
        delete config.headers.Authorization
      }
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理错误和令牌刷新
api.interceptors.response.use(
  response => {
    try {
      // 尝试解析响应数据为JSON
      return response.data
    } catch (e) {
      // 如果解析失败（例如返回HTML而非JSON），返回有意义的错误
      return Promise.reject({
        response: response,
        status: response.status,
        message: '响应数据格式错误，无法解析为JSON',
        error: e.message
      })
    }
  },
  error => {
    // 处理错误响应
    if (error.response) {
      const { status, data } = error.response
      if (status === 401) {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        setTimeout(() => {
          alert('您的登录已过期，请重新登录')
          window.location.href = '/login'
        }, 100)
        return Promise.reject({
          status,
          message: '认证失败，请重新登录',
          error: data?.error || null
        })
      }
      return Promise.reject({
        response: error.response,
        status,
        message: data?.message || data?.error || '请求失败',
        error: data?.error || null
      })
    } else if (error.request) {
      return Promise.reject({
        request: error.request,
        status: 503,
        message: '服务器无响应，请稍后重试',
        error: null
      })
    } else {
      return Promise.reject({
        status: 400,
        message: '请求配置错误',
        error: error.message
      })
    }
  }
)

// 用户API
export const userAPI = {
  register: (userData) => api.post('users/register', userData),
  login: (credentials) => {
    return api.post('users/login', credentials).then(response => {
      if (response.success && response.token) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
      }
      return response
    })
  },
  getCurrentUser: () => api.get('users/current'),
  updateUser: (userData) => api.put('users/current', userData),
  changePassword: (passwordData) => api.put('users/change-password', passwordData),
  logout: () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }
}

// 题目API
export const questionAPI = {
  // 生成题目（匿名可用：跳过Authorization）
  generate: (questionParams) => api.post('questions/generate', questionParams, { headers: { 'X-Skip-Auth': true } }),
  getUserGenerated: (params = {}) => api.get('questions/generated', { params }),
  deleteGenerated: (id) => api.delete(`questions/generated/${id}`)
}

// 错题API
export const mistakeAPI = {
  add: (mistakeData) => api.post('mistakes', mistakeData),
  getUserMistakes: (params = {}) => api.get('mistakes', { params }),
  getById: (id) => api.get(`mistakes/${id}`),
  delete: (id) => api.delete(`mistakes/${id}`),
  clearAll: () => api.delete('mistakes'),
  getKnowledgePoints: () => api.get('mistakes/knowledge-points')
}

// 健康检查API
export const healthAPI = {
  check: () => api.get('health')
}

export default { api, user: userAPI, question: questionAPI, mistake: mistakeAPI, health: healthAPI }