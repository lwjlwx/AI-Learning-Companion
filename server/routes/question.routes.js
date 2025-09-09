// 题目路由
import express from 'express'
import { generateQuestions, getUserGeneratedQuestions, deleteGeneratedQuestion } from '../controllers/question.controller.js'
import { authMiddleware, optionalAuthMiddleware } from '../config/auth.middleware.js'

const router = express.Router()

// 生成题目（可以匿名访问）
router.post('/generate', optionalAuthMiddleware, generateQuestions)

// 获取用户生成的题目列表（需要登录）
router.get('/generated', authMiddleware, getUserGeneratedQuestions)

// 删除生成的题目（需要登录）
router.delete('/generated/:id', authMiddleware, deleteGeneratedQuestion)

export default router