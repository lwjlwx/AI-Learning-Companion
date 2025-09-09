// 主路由文件
import express from 'express'
import userRoutes from './user.routes.js'
import mistakeRoutes from './mistake.routes.js'
import questionRoutes from './question.routes.js'

const router = express.Router()

// 挂载用户路由
router.use('/users', userRoutes)

// 挂载错题路由
router.use('/mistakes', mistakeRoutes)

// 挂载题目路由
router.use('/questions', questionRoutes)

// 健康检查端点
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: '服务器运行正常',
    timestamp: new Date().toISOString()
  })
})

// 404 路由处理
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: '请求的API端点不存在'
  })
})

export default router