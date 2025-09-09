// 测试大模型API集成功能
import { generateQuestions, validateLLMConfig } from './services/llmService.js'
import dotenv from 'dotenv'

dotenv.config()

// 测试函数
async function testLLMIntegration() {
  console.log('开始测试大模型API集成...\n')
  
  // 1. 验证大模型配置
  console.log('1. 验证大模型配置...')
  const configValidation = validateLLMConfig()
  
  if (!configValidation.isValid) {
    console.warn('⚠️  大模型配置不完整！以下配置项缺失或未设置：')
    configValidation.missingConfigs.forEach(config => {
      console.warn(`   - ${config}`)
    })
    console.warn('\n⚠️  将使用回退模式（模拟数据）生成题目')
    console.warn('💡  提示：请在.env文件中配置正确的大模型API参数以使用真实的大模型\n')
  } else {
    console.log('✅  大模型配置验证通过！')
    console.log('   模型类型:', configValidation.config.type)
    console.log('   模型名称:', configValidation.config.model)
    console.log('   API基础URL:', configValidation.config.baseURL)
    console.log('   回退模式:', configValidation.config.enableFallback ? '启用' : '禁用')
    console.log('\n   注意：为了安全起见，API密钥未显示在日志中\n')
  }
  
  // 2. 测试生成题目（使用简单知识点）
  console.log('2. 测试生成题目...')
  const testCases = [
    {
      knowledgePoint: 'JavaScript闭包',
      count: 2,
      difficulty: 'medium',
      questionType: 'multipleChoice'
    },
    {
      knowledgePoint: 'TCP三次握手',
      count: 2,
      difficulty: 'easy',
      questionType: 'shortAnswer'
    },
    {
      knowledgePoint: '二叉树遍历',
      count: 2,
      difficulty: 'hard',
      questionType: 'mixed'
    }
  ]
  
  try {
    for (const testCase of testCases) {
      console.log(`\n   测试场景: 知识点="${testCase.knowledgePoint}", 数量=${testCase.count}, 难度=${testCase.difficulty}, 题型=${testCase.questionType}`)
      
      const startTime = Date.now()
      const questions = await generateQuestions(
        testCase.knowledgePoint,
        testCase.count,
        testCase.difficulty,
        testCase.questionType
      )
      const endTime = Date.now()
      
      console.log(`   ✅  生成成功！耗时: ${(endTime - startTime).toFixed(2)}ms`)
      console.log(`   生成题目数量: ${questions.length}`)
      
      // 显示第一个题目的内容
      if (questions.length > 0) {
        const firstQuestion = questions[0]
        console.log(`   \n   样例题目:`)
        console.log(`   类型: ${firstQuestion.type}`)
        console.log(`   内容: ${firstQuestion.content.substring(0, 100)}${firstQuestion.content.length > 100 ? '...' : ''}`)
        
        if (firstQuestion.options && firstQuestion.options.length > 0) {
          console.log(`   选项: [${firstQuestion.options.join(', ')}]`)
        }
        
        console.log(`   正确答案: ${firstQuestion.correctAnswer}`)
      }
    }
  } catch (error) {
    console.error('\n❌  生成题目测试失败:', error)
    if (error.response) {
      console.error('   HTTP状态码:', error.response.status)
      console.error('   错误数据:', error.response.data)
    }
  }
  
  // 3. 测试回退机制（如果启用）
  if (configValidation.config.enableFallback) {
    console.log('\n3. 测试回退机制（模拟大模型API调用失败）...')
    
    // 模拟一个不存在的API密钥，触发回退机制
    const originalApiKey = process.env.LLM_API_KEY
    process.env.LLM_API_KEY = 'invalid-api-key'
    
    try {
      const fallbackQuestions = await generateQuestions(
        'Python基础语法',
        3,
        'medium',
        'mixed'
      )
      
      console.log('✅  回退机制工作正常！')
      console.log(`   成功回退到模拟数据，生成了${fallbackQuestions.length}道题目`)
      
      // 恢复原始API密钥
      process.env.LLM_API_KEY = originalApiKey
    } catch (error) {
      console.error('❌  回退机制测试失败:', error)
      // 恢复原始API密钥
      process.env.LLM_API_KEY = originalApiKey
    }
  } else {
    console.log('\n3. 回退机制测试跳过（回退功能已禁用）')
  }
  
  console.log('\n大模型API集成测试完成！')
}

// 运行测试
// 对于ES模块，我们直接调用测试函数
testLLMIntegration().catch(err => {
  console.error('测试执行失败:', err)
  process.exit(1)
})

// 导出测试函数
export { testLLMIntegration }