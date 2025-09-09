// 新版用户服务 - 使用增强的数据库服务
import { dbService } from './dbService.js'

// 添加调试日志函数
const log = (message, data = null) => {
  console.log('[UserServiceV2]', message)
  if (data) {
    console.log('[UserServiceV2] Data:', data)
  }
}

// 从数据库加载用户数据
const loadUsers = () => {
  log('Loading users from database')
  
  // 尝试从数据库服务获取用户数据
  let users = dbService.get('users', null)
  
  if (!users || !Array.isArray(users)) {
    // 如果没有用户数据或数据格式不正确，返回默认用户
    log('No valid users found, initializing with default users')
    const defaultUsers = [
      {
        id: 1,
        username: 'student1',
        password: '123456',
        fullName: '张三'
      },
      {
        id: 2,
        username: 'demo',
        password: 'demo123',
        fullName: '演示用户'
      }
    ]
    
    // 保存默认用户到数据库
    dbService.set('users', defaultUsers)
    log('Default users initialized and saved')
    return defaultUsers
  }
  
  log('Loaded users successfully', users)
  return users
}

// 保存用户数据到数据库
const saveUsers = (users) => {
  log('Saving users to database', users)
  const result = dbService.set('users', users)
  if (result) {
    log('Users saved successfully')
  } else {
    log('Failed to save users')
  }
  return result
}

// 用户登录
const login = (username, password) => {
  log('Attempting login with username:', username)
  
  // 从数据库加载用户列表
  const users = loadUsers()
  
  // 查找匹配的用户
  const user = users.find(u => u.username === username && u.password === password)
  
  if (user) {
    log('Login successful for user:', username)
    
    // 登录成功，保存用户会话信息
    const sessionUser = {
      isLoggedIn: true,
      username: user.fullName || user.username,
      userId: user.id,
      loginUsername: user.username // 保存登录用的用户名，用于后续操作
    }
    
    // 保存会话信息
    const sessionSaved = dbService.set('user', sessionUser)
    if (sessionSaved) {
      log('User session saved successfully')
    } else {
      log('Failed to save user session')
    }
    
    return { success: true, user: sessionUser }
  }
  
  log('Login failed for user:', username)
  
  // 检查是用户名不存在还是密码错误
  const userWithSameUsername = users.find(u => u.username === username)
  if (userWithSameUsername) {
    log('Username exists but password is incorrect')
    return { success: false, message: '密码错误，请重新输入' }
  } else {
    log('Username does not exist in the system')
    return { success: false, message: '用户名不存在，请先注册' }
  }
}

// 用户注册
const register = (fullName, username, password) => {
  log('Attempting registration with username:', username)
  
  // 验证输入
  if (!username || !password || !fullName) {
    log('Registration failed: Missing required fields')
    return { success: false, message: '请填写所有必填字段' }
  }
  
  if (password.length < 6) {
    log('Registration failed: Password too short')
    return { success: false, message: '密码长度至少为6位' }
  }
  
  // 从数据库加载用户列表
  const users = loadUsers()
  
  // 检查用户名是否已存在
  const existingUser = users.find(u => u.username === username)
  if (existingUser) {
    log('Registration failed: Username already exists')
    return { success: false, message: '用户名已存在，请选择其他用户名' }
  }
  
  // 创建新用户
  const newUser = {
    id: Date.now(),
    username: username,
    password: password,
    fullName: fullName
  }
  
  // 添加到用户列表
  users.push(newUser)
  
  // 保存到数据库
  const saveResult = saveUsers(users)
  
  if (saveResult) {
    // 验证保存是否成功
    const savedUsers = dbService.get('users', [])
    const foundNewUser = savedUsers.find(u => u.username === username)
    
    if (foundNewUser) {
      log('Registration successful, user saved correctly:', username)
      return { success: true, message: '注册成功！', user: newUser }
    } else {
      log('Warning: User was not saved correctly after registration')
      return { success: false, message: '注册失败，请稍后重试' }
    }
  } else {
    log('Registration failed: Could not save user data')
    return { success: false, message: '注册失败，请稍后重试' }
  }
}

// 检查用户是否已登录
const checkLogin = () => {
  log('Checking login status')
  const user = dbService.get('user', null)
  if (user && user.isLoggedIn) {
    log('User is logged in', user)
    return user
  }
  log('No active user session found')
  return null
}

// 用户登出
const logout = () => {
  log('User logging out')
  const result = dbService.remove('user')
  if (result) {
    log('User session cleared successfully')
  } else {
    log('Failed to clear user session')
  }
  return result
}

// 获取所有用户（仅用于调试）
const getAllUsers = () => {
  return loadUsers()
}

// 清除所有用户数据（仅用于调试）
const clearAllUserData = () => {
  log('Clearing all user data')
  dbService.remove('users')
  dbService.remove('user')
  log('All user data cleared')
}

export default {
  login,
  register,
  checkLogin,
  logout,
  getAllUsers,
  clearAllUserData,
  loadUsers
}