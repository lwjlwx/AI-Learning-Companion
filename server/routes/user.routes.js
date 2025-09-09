// 用户路由
import express from 'express'
import { registerUser, loginUser, getCurrentUser, updateUser, changePassword } from '../controllers/user.controller.js'
import { authMiddleware } from '../config/auth.middleware.js'

const router = express.Router()

// 用户注册
router.post('/register', registerUser)

// 用户登录
router.post('/login', loginUser)

// 获取当前用户信息（需要登录）
router.get('/current', authMiddleware, getCurrentUser)

// 更新用户信息（需要登录）
router.put('/current', authMiddleware, updateUser)

// 更改密码（需要登录）
router.put('/change-password', authMiddleware, changePassword)

export default router