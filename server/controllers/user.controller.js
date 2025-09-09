// 用户控制器
import db from '../models/index.js'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()
const User = db.users

// 生成JWT令牌
const generateToken = (user) => {
  return jwt.sign({
    id: user.id,
    username: user.username,
    role: user.role
  }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  })
}

// 注册新用户
export const registerUser = async (req, res) => {
  try {
    const { fullName, username, password, email } = req.body
    
    // 验证输入
    if (!fullName || !username || !password) {
      return res.status(400).json({ success: false, message: '请填写所有必填字段' })
    }
    
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: '密码长度至少为6位' })
    }
    
    // 检查用户名是否已存在
    const existingUser = await User.findOne({ where: { username } })
    if (existingUser) {
      return res.status(400).json({ success: false, message: '用户名已存在，请选择其他用户名' })
    }
    
    // 创建新用户
    const newUser = await User.create({
      fullName,
      username,
      password,
      email
    })
    
    // 生成令牌
    const token = generateToken(newUser)
    
    res.status(201).json({
      success: true,
      message: '注册成功！',
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt
      },
      token
    })
  } catch (error) {
    console.error('注册用户失败:', error)
    res.status(500).json({ success: false, message: '注册失败，请稍后重试', error: error.message })
  }
}

// 用户登录
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body
    
    // 验证输入
    if (!username || !password) {
      return res.status(400).json({ success: false, message: '请填写用户名和密码' })
    }
    
    // 查找用户
    const user = await User.findOne({ where: { username } })
    if (!user) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' })
    }
    
    // 验证密码
    const isPasswordValid = await user.validPassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' })
    }
    
    // 生成令牌
    const token = generateToken(user)
    
    res.status(200).json({
      success: true,
      message: '登录成功！',
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        avatarUrl: user.avatarUrl,
        signature: user.signature,
        dailyTargetQuestions: user.dailyTargetQuestions,
        dailyTargetMinutes: user.dailyTargetMinutes
      },
      token
    })
  } catch (error) {
    console.error('用户登录失败:', error)
    res.status(500).json({ success: false, message: '登录失败，请稍后重试', error: error.message })
  }
}

// 获取当前用户信息
export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id
    
    // 查找用户
    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ success: false, message: '用户不存在' })
    }
    
    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        avatarUrl: user.avatarUrl,
        signature: user.signature,
        dailyTargetQuestions: user.dailyTargetQuestions,
        dailyTargetMinutes: user.dailyTargetMinutes
      }
    })
  } catch (error) {
    console.error('获取用户信息失败:', error)
    res.status(500).json({ success: false, message: '获取用户信息失败，请稍后重试', error: error.message })
  }
}

// 更新用户信息
export const updateUser = async (req, res) => {
  try {
    const userId = req.user.id
    const { fullName, email, avatarUrl, signature, dailyTargetQuestions, dailyTargetMinutes } = req.body
    
    // 查找用户
    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ success: false, message: '用户不存在' })
    }
    
    // 规范化与容错：空串邮箱设为NULL，数值字段转整数
    const normalizedEmail = (email === '' || email === undefined || email === null) ? null : email
    const normalizedDailyQuestions = dailyTargetQuestions === '' || dailyTargetQuestions === undefined || dailyTargetQuestions === null
      ? user.dailyTargetQuestions
      : parseInt(dailyTargetQuestions, 10)
    const normalizedDailyMinutes = dailyTargetMinutes === '' || dailyTargetMinutes === undefined || dailyTargetMinutes === null
      ? user.dailyTargetMinutes
      : parseInt(dailyTargetMinutes, 10)
    
    // 更新用户信息
    await user.update({
      fullName: fullName ?? user.fullName,
      email: normalizedEmail,
      avatarUrl: avatarUrl ?? user.avatarUrl,
      signature: signature ?? user.signature,
      dailyTargetQuestions: Number.isNaN(normalizedDailyQuestions) ? user.dailyTargetQuestions : normalizedDailyQuestions,
      dailyTargetMinutes: Number.isNaN(normalizedDailyMinutes) ? user.dailyTargetMinutes : normalizedDailyMinutes
    })
    
    res.status(200).json({
      success: true,
      message: '用户信息更新成功！',
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        avatarUrl: user.avatarUrl,
        signature: user.signature,
        dailyTargetQuestions: user.dailyTargetQuestions,
        dailyTargetMinutes: user.dailyTargetMinutes
      }
    })
  } catch (error) {
    console.error('更新用户信息失败:', error)
    res.status(500).json({ success: false, message: '更新用户信息失败，请稍后重试', error: error.message })
  }
}

// 更改密码
export const changePassword = async (req, res) => {
  try {
    const userId = req.user.id
    const { currentPassword, newPassword } = req.body
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: '请填写当前密码和新密码' })
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: '新密码长度至少为6位' })
    }
    
    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ success: false, message: '用户不存在' })
    }
    
    const isPasswordValid = await user.validPassword(currentPassword)
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: '当前密码错误' })
    }
    
    await user.update({ password: newPassword })
    res.status(200).json({ success: true, message: '密码更新成功！' })
  } catch (error) {
    console.error('更改密码失败:', error)
    res.status(500).json({ success: false, message: '更改密码失败，请稍后重试', error: error.message })
  }
}