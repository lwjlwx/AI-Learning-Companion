// JWT认证中间件
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

// 认证中间件
export const authMiddleware = (req, res, next) => {
  try {
    // 从请求头中获取token
    const token = req.headers.authorization?.split(' ')[1]
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '未提供认证令牌，请先登录'
      })
    }
    
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    // 将解码后的用户信息添加到请求对象中
    req.user = decoded
    
    // 继续处理请求
    next()
  } catch (error) {
    // 处理token验证错误
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '认证令牌已过期，请重新登录'
      })
    } else if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: '无效的认证令牌，请重新登录'
      })
    } else {
      console.error('认证失败:', error)
      return res.status(401).json({
        success: false,
        message: '认证失败，请重新登录'
      })
    }
  }
}

// 可选认证中间件（用于某些接口可以匿名访问，也可以登录访问）
export const optionalAuthMiddleware = (req, res, next) => {
  try {
    // 从请求头中获取token
    const token = req.headers.authorization?.split(' ')[1]
    
    if (token) {
      // 验证token
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      // 将解码后的用户信息添加到请求对象中
      req.user = decoded
    }
    
    // 继续处理请求，无论是否有token
    next()
  } catch (error) {
    // 忽略token验证错误，继续处理请求
    console.warn('可选认证失败，但继续处理请求:', error.message)
    next()
  }
}

// 角色验证中间件
export const roleMiddleware = (roles) => {
  return (req, res, next) => {
    try {
      // 检查用户是否存在
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: '未登录，无权访问'
        })
      }
      
      // 检查用户角色是否在允许的角色列表中
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: '权限不足，无法访问'
        })
      }
      
      // 继续处理请求
      next()
    } catch (error) {
      console.error('角色验证失败:', error)
      return res.status(500).json({
        success: false,
        message: '服务器内部错误'
      })
    }
  }
}