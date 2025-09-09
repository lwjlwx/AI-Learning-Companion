// 错题路由
import express from 'express'
import { 
  addMistake, 
  getUserMistakes, 
  getMistakeById, 
  deleteMistake, 
  clearAllMistakes, 
  getKnowledgePoints 
} from '../controllers/mistake.controller.js'
import { authMiddleware } from '../config/auth.middleware.js'

const router = express.Router()

// 添加错题（需要登录）
router.post('/', authMiddleware, addMistake)

// 获取用户的错题列表（需要登录）
router.get('/', authMiddleware, getUserMistakes)

// 先声明具体路径，避免被动态参数拦截
router.get('/knowledge-points', authMiddleware, getKnowledgePoints)

// 获取单个错题详情（需要登录）
router.get('/:id', authMiddleware, getMistakeById)

// 删除单个错题（需要登录）
router.delete('/:id', authMiddleware, deleteMistake)

// 清空用户错题本（需要登录）
router.delete('/', authMiddleware, clearAllMistakes)

export default router