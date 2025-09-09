// 简单的“按用户命名空间”的本地存储工具
// 使用当前登录用户（localStorage.user）的 username 作为 key 前缀

export const getCurrentUsername = () => {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null')
    return u && u.username ? String(u.username) : 'guest'
  } catch (e) {
    return 'guest'
  }
}

export const nsKey = (baseKey) => `${baseKey}__${getCurrentUsername()}`

export const getJSON = (key, fallback) => {
  try {
    const v = localStorage.getItem(nsKey(key))
    return v ? JSON.parse(v) : (fallback ?? null)
  } catch (e) { return fallback ?? null }
}

export const setJSON = (key, value) => {
  localStorage.setItem(nsKey(key), JSON.stringify(value))
}

export const remove = (key) => {
  localStorage.removeItem(nsKey(key))
}

// 常用键名
export const KEYS = {
  GLOBAL_STATS: 'globalStudyStats',
  HISTORY: 'recentStudyHistory',
  MISTAKES: 'mistakes'
} 