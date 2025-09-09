// 用户服务 - 提供统一的用户数据管理

// 添加调试日志函数
const log = (message, data = null) => {
  console.log('[UserService]', message)
  if (data) {
    console.log('[UserService] Data:', data)
  }
}

// 从本地存储加载用户数据
const loadUsers = () => {
  log('Loading users from localStorage')
  const savedUsers = localStorage.getItem('users')
  if (savedUsers) {
    try {
      const users = JSON.parse(savedUsers)
      log('Loaded users successfully', users)
      return users
    } catch (error) {
      log('Error parsing users data', error)
    }
  }
  
  // 如果没有保存的用户数据或解析错误，返回默认用户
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
  
  // 保存默认用户到本地存储
  log('No users found, saving default users')
  localStorage.setItem('users', JSON.stringify(defaultUsers))
  return defaultUsers
}

// 保存用户数据到本地存储
const saveUsers = (users) => {
  log('Saving users to localStorage', users)
  localStorage.setItem('users', JSON.stringify(users))
}

// 用户登录
const login = (username, password) => {
  log('Attempting login with username:', username)
  const users = loadUsers()
  
  // 打印正在比较的用户名和密码，注意：实际项目中不应打印密码
  log('Comparing with stored users')
  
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
    localStorage.setItem('user', JSON.stringify(sessionUser))
    return { success: true, user: sessionUser }
  }
  
  log('Login failed for user:', username)
  // 查找是否有匹配的用户名但密码错误
  const userWithSameUsername = users.find(u => u.username === username)
  if (userWithSameUsername) {
    log('Username exists but password is incorrect')
  } else {
    log('Username does not exist in the system')
  }
  
  return { success: false, message: '用户名或密码错误' }
}

// 用户注册
const register = (fullName, username, password) => {
  log('Attempting registration with username:', username)
  const users = loadUsers()
  
  // 检查用户名是否已存在
  const existingUser = users.find(u => u.username === username)
  if (existingUser) {
    log('Registration failed: username already exists')
    return { success: false, message: '用户名已存在，请选择其他用户名' }
  }
  
  // 创建新用户
  const newUser = {
    id: Date.now(),
    username: username,
    password: password,
    fullName: fullName
  }
  
  // 添加到用户列表并保存
  users.push(newUser)
  saveUsers(users)
  
  // 验证保存是否成功
  const savedUsers = localStorage.getItem('users')
  if (savedUsers) {
    const parsedUsers = JSON.parse(savedUsers)
    const foundNewUser = parsedUsers.find(u => u.username === username)
    if (foundNewUser) {
      log('Registration successful, user saved correctly:', username)
    } else {
      log('Warning: User was not saved correctly')
    }
  }
  
  return { success: true, message: '注册成功！' }
}

// 检查用户是否已登录
const checkLogin = () => {
  const user = localStorage.getItem('user')
  if (user) {
    return JSON.parse(user)
  }
  return null
}

// 用户登出
const logout = () => {
  localStorage.removeItem('user')
}

export default {
  login,
  register,
  checkLogin,
  logout,
  loadUsers
}