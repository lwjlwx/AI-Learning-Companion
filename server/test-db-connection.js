// 简单的数据库连接测试脚本
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

// 数据库配置
const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ai_tutor_db'
}

// 测试连接
async function testConnection() {
  console.log('开始测试MySQL连接...')
  console.log('配置信息:')
  console.log(`- 主机: ${config.host}`)
  console.log(`- 用户名: ${config.user}`)
  console.log(`- 密码: ${config.password ? '已设置（为了安全不显示）' : '未设置'}`)
  console.log(`- 数据库: ${config.database}`)
  
  try {
    // 首先尝试不指定数据库连接
    console.log('\n尝试连接到MySQL服务器（不指定数据库）...')
    const connection = await mysql.createConnection({
      host: config.host,
      user: config.user,
      password: config.password
    })
    console.log('✓ 成功连接到MySQL服务器！')
    
    // 检查数据库是否存在
    console.log(`\n检查数据库 ${config.database} 是否存在...`)
    const [rows] = await connection.query(
      `SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?`,
      [config.database]
    )
    
    if (rows.length === 0) {
      console.log(`数据库 ${config.database} 不存在，尝试创建...`)
      await connection.query(`CREATE DATABASE ${config.database}`)
      console.log(`✓ 数据库 ${config.database} 创建成功！`)
    } else {
      console.log(`✓ 数据库 ${config.database} 已存在！`)
    }
    
    // 关闭连接
    await connection.end()
    
    // 尝试连接到指定数据库
    console.log(`\n尝试连接到数据库 ${config.database}...`)
    const dbConnection = await mysql.createConnection(config)
    console.log(`✓ 成功连接到数据库 ${config.database}！`)
    
    // 尝试创建一个测试表
    console.log('\n尝试创建测试表...')
    await dbConnection.query(`
      CREATE TABLE IF NOT EXISTS test_connection (
        id INT AUTO_INCREMENT PRIMARY KEY,
        message VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('✓ 测试表创建成功！')
    
    // 插入测试数据
    console.log('\n插入测试数据...')
    await dbConnection.query(
      'INSERT INTO test_connection (message) VALUES (?)',
      ['数据库连接测试成功！']
    )
    console.log('✓ 测试数据插入成功！')
    
    // 查询测试数据
    console.log('\n查询测试数据...')
    const [testRows] = await dbConnection.query('SELECT * FROM test_connection')
    console.log('✓ 查询结果:', testRows)
    
    // 删除测试表
    console.log('\n删除测试表...')
    await dbConnection.query('DROP TABLE IF EXISTS test_connection')
    console.log('✓ 测试表删除成功！')
    
    // 关闭连接
    await dbConnection.end()
    
    console.log('\n🎉 数据库连接测试完全成功！')
    console.log('您的MySQL配置正确，可以继续启动项目。')
    
  } catch (error) {
    console.error('\n❌ 数据库连接测试失败:', error.message)
    console.log('\n错误详情:', error)
    console.log('\n请检查以下几点:')
    console.log('1. MySQL服务器是否已启动')
    console.log('2. 用户名和密码是否正确')
    console.log('3. 用户是否有足够的权限')
    console.log('4. 防火墙是否阻止了连接')
  }
}

testConnection()