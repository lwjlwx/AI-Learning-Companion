// 数据库服务 - 提供更可靠的数据持久化存储

class DbService {
  constructor() {
    // 内存中的数据缓存
    this.dataCache = new Map()
    this.initialize()
  }

  // 初始化服务
  initialize() {
    console.log('[DbService] 初始化数据库服务')
    // 从本地存储加载所有数据
    this.loadAllDataFromStorage()
  }

  // 从本地存储加载所有数据
  loadAllDataFromStorage() {
    try {
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        try {
          const value = localStorage.getItem(key)
          if (value) {
            this.dataCache.set(key, JSON.parse(value))
          }
        } catch (error) {
          console.error(`[DbService] 加载键 ${key} 失败:`, error)
        }
      })
      console.log('[DbService] 从本地存储加载数据完成')
    } catch (error) {
      console.error('[DbService] 加载数据出错:', error)
    }
  }

  // 获取数据
  get(key, defaultValue = null) {
    if (this.dataCache.has(key)) {
      return this.dataCache.get(key)
    }

    // 如果缓存中没有，尝试从本地存储直接读取
    try {
      const value = localStorage.getItem(key)
      if (value) {
        const parsedValue = JSON.parse(value)
        this.dataCache.set(key, parsedValue)
        return parsedValue
      }
    } catch (error) {
      console.error(`[DbService] 获取键 ${key} 失败:`, error)
    }

    return defaultValue
  }

  // 设置数据
  set(key, value) {
    try {
      // 先更新内存缓存
      this.dataCache.set(key, value)
      // 再更新本地存储
      localStorage.setItem(key, JSON.stringify(value))
      console.log(`[DbService] 保存键 ${key} 成功`)
      return true
    } catch (error) {
      console.error(`[DbService] 保存键 ${key} 失败:`, error)
      return false
    }
  }

  // 删除数据
  remove(key) {
    try {
      this.dataCache.delete(key)
      localStorage.removeItem(key)
      console.log(`[DbService] 删除键 ${key} 成功`)
      return true
    } catch (error) {
      console.error(`[DbService] 删除键 ${key} 失败:`, error)
      return false
    }
  }

  // 清除所有数据
  clear() {
    try {
      this.dataCache.clear()
      localStorage.clear()
      console.log('[DbService] 清除所有数据成功')
      return true
    } catch (error) {
      console.error('[DbService] 清除数据失败:', error)
      return false
    }
  }

  // 获取所有键
  getAllKeys() {
    return Array.from(this.dataCache.keys())
  }

  // 检查键是否存在
  has(key) {
    return this.dataCache.has(key) || localStorage.getItem(key) !== null
  }
}

// 创建单例实例
export const dbService = new DbService()

export default dbService