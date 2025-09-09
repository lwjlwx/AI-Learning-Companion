// Sequelize数据库连接实例
import Sequelize from 'sequelize'
import { dbConfig } from '../config/db.config.js'
import userModel from './user.model.js'
import mistakeModel from './mistake.model.js'
import questionModel from './question.model.js'

// 创建数据库连接实例
const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle
    },
    logging: false // 设置为true可在控制台查看SQL日志
  }
)

// 测试数据库连接
const testConnection = async () => {
  try {
    await sequelize.authenticate()
    console.log('数据库连接成功！')
  } catch (error) {
    console.error('数据库连接失败:', error)
  }
}

testConnection()

// 数据库对象，用于存储所有模型
const db = {}
db.Sequelize = Sequelize
db.sequelize = sequelize

// 初始化模型
db.users = userModel(sequelize, Sequelize)
db.mistakes = mistakeModel(sequelize, Sequelize)
db.questions = questionModel(sequelize, Sequelize)

export default db