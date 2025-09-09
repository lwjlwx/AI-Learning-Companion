// 数据库初始化脚本 - 用于创建必要的数据库和表结构
import Sequelize from 'sequelize'
import dotenv from 'dotenv'

dotenv.config()

// 数据库配置
const dbConfig = {
  HOST: process.env.DB_HOST || 'localhost',
  USER: process.env.DB_USER || 'root',
  PASSWORD: process.env.DB_PASSWORD || '',
  DB: process.env.DB_NAME || 'ai_tutor_db',
  dialect: 'mysql'
}

// 初始化数据库
async function initDatabase() {
  let sequelize = null
  let db = null
  
  try {
    console.log('开始初始化数据库...')
    
    // 首先连接到MySQL服务器（不指定数据库）
    console.log('正在连接到MySQL服务器...')
    const connection = new Sequelize('', dbConfig.USER, dbConfig.PASSWORD, {
      host: dbConfig.HOST,
      dialect: dbConfig.dialect,
      logging: false
    })
    
    // 尝试创建数据库
    console.log(`检查数据库 ${dbConfig.DB} 是否存在...`)
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbConfig.DB}`)
    console.log(`数据库 ${dbConfig.DB} 检查/创建成功！`)
    
    // 关闭临时连接
    await connection.close()
    
    // 连接到创建好的数据库
    console.log(`正在连接到数据库 ${dbConfig.DB}...`)
    sequelize = new Sequelize(
      dbConfig.DB,
      dbConfig.USER,
      dbConfig.PASSWORD,
      {
        host: dbConfig.HOST,
        dialect: dbConfig.dialect,
        logging: false
      }
    )
    
    // 导入模型
    console.log('正在导入数据模型...')
    const userModel = (await import('./models/user.model.js')).default
    const mistakeModel = (await import('./models/mistake.model.js')).default
    const questionModel = (await import('./models/question.model.js')).default
    
    // 初始化模型
    db = {}
    db.Sequelize = Sequelize
    db.sequelize = sequelize
    db.users = userModel(sequelize, Sequelize)
    db.mistakes = mistakeModel(sequelize, Sequelize)
    db.questions = questionModel(sequelize, Sequelize)
    
    // 同步模型到数据库（不破坏已有数据）
    console.log('正在同步数据库表结构...')
    await db.sequelize.sync({ force: false })

    // 追加保障：为 users 表新增缺失的列（以防旧库没有这几列）
    console.log('检查 users 表新增列...')
    const [cols] = await sequelize.query("SHOW COLUMNS FROM users")
    const colNames = cols.map(c => c.Field)
    const addColumnIfMissing = async (name, typeSql) => {
      if (!colNames.includes(name)) {
        console.log(`添加列 users.${name} ...`)
        await sequelize.query(`ALTER TABLE users ADD COLUMN ${name} ${typeSql}`)
      }
    }
    await addColumnIfMissing('avatarUrl', 'TEXT NULL')
    await addColumnIfMissing('signature', 'TEXT NULL')
    await addColumnIfMissing('dailyTargetQuestions', 'INT NULL DEFAULT 0')
    await addColumnIfMissing('dailyTargetMinutes', 'INT NULL DEFAULT 0')
    
    console.log('数据库表结构创建成功！')
    
    // 检查是否需要创建默认用户
    const userCount = await db.users.count()
    if (userCount === 0) {
      console.log('没有找到用户，创建默认用户...')
      
      // 创建一些测试用户
      const defaultUsers = [
        {
          fullName: '演示用户',
          username: 'demo',
          password: 'demo123',
          email: 'demo@example.com'
        },
        {
          fullName: '张三',
          username: 'student1',
          password: '123456',
          email: 'student1@example.com'
        }
      ]
      
      await db.users.bulkCreate(defaultUsers)
      console.log('默认用户创建成功！')
      console.log('用户名: demo, 密码: demo123')
      console.log('用户名: student1, 密码: 123456')
    } else {
      console.log(`数据库中已有 ${userCount} 个用户，跳过创建默认用户。`)
    }
    
    console.log('数据库初始化完成！')
  } catch (error) {
    console.error('数据库初始化失败:', error)
    console.log('请确保MySQL服务器已启动，并且配置正确。')
    console.log('配置信息：')
    console.log(`- 主机: ${dbConfig.HOST}`)
    console.log(`- 用户名: ${dbConfig.USER}`)
    console.log(`- 密码: ${dbConfig.PASSWORD ? '已设置（为了安全不显示）' : '未设置'}`)
    console.log(`- 数据库: ${dbConfig.DB}`)
    console.log('\n错误提示：')
    console.log('1. 请确保MySQL服务器已经启动')
    console.log('2. 请确保用户具有创建数据库和表的权限')
    console.log('3. 请检查密码是否正确')
  } finally {
    if (sequelize) {
      await sequelize.close()
    }
  }
}

// 执行初始化
if (import.meta.url === import.meta.main) {
  initDatabase()
}