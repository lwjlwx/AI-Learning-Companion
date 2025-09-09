// 服务器主入口文件
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import db from '../models/index.js'
import router from '../routes/index.js'

// 加载环境变量
dotenv.config()

// 创建Express应用
const app = express()

// 设置端口
const PORT = process.env.PORT || 3000

// 配置中间件
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// 设置API前缀
const API_PREFIX = process.env.API_PREFIX || '/api/v1'
app.use(API_PREFIX, router)

// 根路由
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '欢迎使用AI助学伴侣平台API',
    version: '1.0.0',
    apiDocs: `${req.protocol}://${req.get('host')}${API_PREFIX}/docs`
  })
})

// 404 处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: '请求的资源不存在'
  })
})

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || '服务器内部错误',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  })
})

// 同步数据库模型并启动服务器
db.sequelize.sync({ force: false }) // 设置为true会删除现有表并重新创建
  .then(() => {
    console.log('数据库模型同步成功')
    // 启动服务器
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`)
      console.log(`API 端点: http://localhost:${PORT}${API_PREFIX}`)
    })
  })
  .catch(err => {
    console.error('数据库同步失败:', err)
    process.exit(1)
  })

// 处理进程终止信号
process.on('SIGINT', async () => {
  console.log('服务器正在关闭...')
  await db.sequelize.close()
  console.log('数据库连接已关闭')
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('服务器正在关闭...')
  await db.sequelize.close()
  console.log('数据库连接已关闭')
  process.exit(0)
})