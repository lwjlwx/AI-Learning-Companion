// 错题控制器
import db from '../models/index.js'

const Mistake = db.mistakes
const User = db.users

// 添加错题
export const addMistake = async (req, res) => {
  try {
    const userId = req.user.id
    const { knowledgePoint, questionContent, questionType, options, correctAnswer, userAnswer, explanation } = req.body
    
    // 验证输入
    if (!knowledgePoint || !questionContent || !questionType || !correctAnswer) {
      return res.status(400).json({ success: false, message: '请填写所有必填字段' })
    }
    
    // 创建错题记录
    const newMistake = await Mistake.create({
      userId,
      knowledgePoint,
      questionContent,
      questionType,
      options,
      correctAnswer,
      userAnswer,
      explanation
    })
    
    res.status(201).json({
      success: true,
      message: '错题添加成功！',
      mistake: newMistake
    })
  } catch (error) {
    console.error('添加错题失败:', error)
    res.status(500).json({ success: false, message: '添加错题失败，请稍后重试', error: error.message })
  }
}

// 获取用户的错题列表
export const getUserMistakes = async (req, res) => {
  try {
    const userId = req.user.id
    const { knowledgePoint, page = 1, limit = 10 } = req.query
    
    const offset = (page - 1) * limit
    const where = { userId }
    
    // 按知识点过滤
    if (knowledgePoint) {
      where.knowledgePoint = knowledgePoint
    }
    
    // 查询错题列表
    const { count, rows } = await Mistake.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    })
    
    res.status(200).json({
      success: true,
      mistakes: rows,
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit)
    })
  } catch (error) {
    console.error('获取错题列表失败:', error)
    res.status(500).json({ success: false, message: '获取错题列表失败，请稍后重试', error: error.message })
  }
}

// 获取单个错题详情
export const getMistakeById = async (req, res) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    
    // 查询错题
    const mistake = await Mistake.findOne({
      where: { id, userId }
    })
    
    if (!mistake) {
      return res.status(404).json({ success: false, message: '错题不存在或无权访问' })
    }
    
    res.status(200).json({
      success: true,
      mistake
    })
  } catch (error) {
    console.error('获取错题详情失败:', error)
    res.status(500).json({ success: false, message: '获取错题详情失败，请稍后重试', error: error.message })
  }
}

// 删除单个错题
export const deleteMistake = async (req, res) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    
    // 查询错题
    const mistake = await Mistake.findOne({
      where: { id, userId }
    })
    
    if (!mistake) {
      return res.status(404).json({ success: false, message: '错题不存在或无权访问' })
    }
    
    // 删除错题
    await mistake.destroy()
    
    res.status(200).json({
      success: true,
      message: '错题删除成功！'
    })
  } catch (error) {
    console.error('删除错题失败:', error)
    res.status(500).json({ success: false, message: '删除错题失败，请稍后重试', error: error.message })
  }
}

// 清空用户错题本
export const clearAllMistakes = async (req, res) => {
  try {
    const userId = req.user.id
    
    // 删除用户的所有错题
    await Mistake.destroy({
      where: { userId }
    })
    
    res.status(200).json({
      success: true,
      message: '错题本已清空！'
    })
  } catch (error) {
    console.error('清空错题本失败:', error)
    res.status(500).json({ success: false, message: '清空错题本失败，请稍后重试', error: error.message })
  }
}

// 获取用户的知识点列表
export const getKnowledgePoints = async (req, res) => {
  try {
    const userId = req.user.id
    
    // 查询所有知识点
    const knowledgePoints = await Mistake.findAll({
      where: { userId },
      attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('knowledgePoint')), 'knowledgePoint']],
      order: [[db.Sequelize.col('knowledgePoint'), 'ASC']]
    })
    
    // 格式化返回结果
    const points = knowledgePoints.map(item => item.knowledgePoint)
    
    res.status(200).json({
      success: true,
      knowledgePoints: points
    })
  } catch (error) {
    console.error('获取知识点列表失败:', error)
    res.status(500).json({ success: false, message: '获取知识点列表失败，请稍后重试', error: error.message })
  }
}