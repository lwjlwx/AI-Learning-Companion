// 大模型服务 - 处理与各种大语言模型API的交互
import axios from 'axios'
import dotenv from 'dotenv'
import { generateHandshakeQuestions, generateJavaScriptQuestions, generateBinaryTreeQuestions, generateGeneralQuestions } from '../controllers/question.controller.js'

dotenv.config()

// 创建大模型API客户端
const createLLMClient = () => {
  const llmConfig = {
    type: process.env.LLM_API_TYPE || 'openai',
    baseURL: process.env.LLM_API_BASE_URL || 'https://api.openai.com/v1',
    apiKey: process.env.LLM_API_KEY || 'your_api_key_here',
    model: process.env.LLM_MODEL || 'gpt-3.5-turbo-16k',
    temperature: parseFloat(process.env.LLM_TEMPERATURE) || 0.7,
    maxTokens: parseInt(process.env.LLM_MAX_TOKENS) || 2000,
    topP: parseFloat(process.env.LLM_TOP_P) || 1.0,
    frequencyPenalty: parseFloat(process.env.LLM_FREQUENCY_PENALTY) || 0.0,
    presencePenalty: parseFloat(process.env.LLM_PRESENCE_PENALTY) || 0.0,
    enableFallback: process.env.ENABLE_FALLBACK !== 'false'
  }
  
  // 创建axios实例
  const client = axios.create({
    baseURL: llmConfig.baseURL,
    timeout: 60000, // 60秒超时
    headers: {
      'Content-Type': 'application/json'
    }
  })
  
  // 添加拦截器 - 设置认证信息
  client.interceptors.request.use(config => {
    switch (llmConfig.type) {
      case 'openai':
      case 'anthropic':
      case 'zhipuai':
        config.headers.Authorization = `Bearer ${llmConfig.apiKey}`
        break
      case 'azure':
        config.headers['api-key'] = llmConfig.apiKey
        break
      default:
        config.headers.Authorization = `Bearer ${llmConfig.apiKey}`
    }
    return config
  })
  
  return { client, config: llmConfig }
}

// 生成大模型提示词
const generatePrompt = (knowledgePoint, count, difficulty, questionType = 'mixed') => {
  const difficultyMap = {
    easy: '简单',
    medium: '中等难度',
    hard: '困难'
  }
  
  const typeMap = {
    multipleChoice: '单选题',
    shortAnswer: '简答题',
    mixed: '混合题型（单选题和简答题）'
  }
  
  const prompt = `你是一位专业的教育领域AI助手，请根据以下要求生成编程相关的习题：

1. 知识点：${knowledgePoint}
2. 题目数量：${count}道
3. 难度级别：${difficultyMap[difficulty] || '中等难度'}
4. 题型：${typeMap[questionType] || '混合题型'}

请按照以下JSON格式输出题目，不要输出任何JSON之外的内容：
{
  "questions": [
    {
      "type": "multipleChoice", // 题型：multipleChoice（单选题）或 shortAnswer（简答题）
      "content": "题目内容",
      "options": ["选项A", "选项B", "选项C", "选项D"], // 单选题需要提供选项
      "correctAnswer": "A", // 单选题答案（A/B/C/D），简答题答案为完整文本
      "explanation": "答案解析"
    }
  ]
}`
  
  return prompt
}

// 新增：从大模型文本中提取JSON（去除```json围栏与多余内容）
function parseJSONFromLLM(text) {
  // 安全防御：空输入
  if (!text || typeof text !== 'string') {
    throw new Error('LLM返回内容为空或不是字符串')
  }

  // 1) 去除常见代码围栏 ```json ... ``` 或 ``` ... ```
  const stripped = text
    .replace(/^\s*```json\s*/i, '')
    .replace(/^\s*```\s*/i, '')
    .replace(/\s*```\s*$/i, '')

  // 2) 尝试直接解析
  try {
    return JSON.parse(stripped)
  } catch (_) {
    // 3) 回退：提取首个大括号对象
    const start = stripped.indexOf('{')
    const end = stripped.lastIndexOf('}')
    if (start !== -1 && end !== -1 && end > start) {
      const candidate = stripped.slice(start, end + 1)
      return JSON.parse(candidate)
    }
    // 4) 失败则抛出详细错误
    throw new Error('无法从LLM响应中解析JSON')
  }
}

// 调用大模型API生成题目
const callLLMAPI = async (prompt) => {
  const { client, config } = createLLMClient()
  
  try {
    let response
    
    switch (config.type) {
      case 'openai':
      case 'azure':
        response = await client.post('/chat/completions', {
          model: config.model,
          messages: [
            {
              role: 'system',
              content: '你是一位专业的教育领域AI助手，擅长生成高质量的编程习题。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: config.temperature,
          max_tokens: config.maxTokens,
          top_p: config.topP,
          frequency_penalty: config.frequencyPenalty,
          presence_penalty: config.presencePenalty,
          response_format: {
            type: "json_object"
          }
        })
        break
      
      case 'anthropic':
        response = await client.post('/messages', {
          model: config.model,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: config.maxTokens,
          temperature: config.temperature,
          top_p: config.topP
        })
        break
      
      case 'zhipuai':
        response = await client.post('/chat/completions', {
          model: config.model,
          messages: [
            {
              role: 'system',
              content: '你是一位专业的教育领域AI助手，擅长生成高质量的编程习题。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: config.temperature,
          max_tokens: config.maxTokens
        })
        break
      
      default:
        // 默认使用OpenAI兼容接口
        response = await client.post('/chat/completions', {
          model: config.model,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: config.temperature,
          max_tokens: config.maxTokens
        })
    }
    
    // 解析响应
    let result
    switch (config.type) {
      case 'openai':
      case 'azure': {
        const content = response.data?.choices?.[0]?.message?.content || ''
        result = parseJSONFromLLM(content)
        break
      }
      case 'anthropic': {
        const text = response.data?.content?.[0]?.text || ''
        result = parseJSONFromLLM(text)
        break
      }
      case 'zhipuai': {
        const content = response.data?.choices?.[0]?.message?.content || ''
        result = parseJSONFromLLM(content)
        break
      }
      default: {
        const content = response.data?.choices?.[0]?.message?.content || ''
        result = parseJSONFromLLM(content)
      }
    }
    
    return result
  } catch (error) {
    console.error('大模型API调用失败:', error)
    throw error
  }
}

// 清理和验证大模型生成的题目
const sanitizeQuestions = (questions, count, difficulty, knowledgePoint) => {
  if (!questions || !Array.isArray(questions)) {
    return []
  }
  
  return questions.slice(0, count).map((q, index) => ({
    id: index + 1,
    type: q.type || 'multipleChoice',
    content: q.content || '题目内容缺失',
    options: q.options || [],
    correctAnswer: q.correctAnswer || 'A',
    explanation: q.explanation || '暂无解析',
    difficulty,
    knowledgePoint
  }))
}

// 获取模拟数据（作为回退）
const getFallbackQuestions = (knowledgePoint, count, difficulty, questionType) => {
  console.log('使用回退模式生成题目')
  
  if (knowledgePoint.includes('三次握手')) {
    return generateHandshakeQuestions(count, difficulty, questionType)
  } else if (knowledgePoint.includes('JavaScript') || knowledgePoint.includes('异步')) {
    return generateJavaScriptQuestions(count, difficulty, questionType)
  } else if (knowledgePoint.includes('二叉树')) {
    return generateBinaryTreeQuestions(count, difficulty, questionType)
  } else {
    return generateGeneralQuestions(knowledgePoint, count, difficulty, questionType)
  }
}

// 主函数：生成题目
const generateQuestions = async (knowledgePoint, count = 5, difficulty = 'medium', questionType = 'mixed') => {
  const { config } = createLLMClient()
  
  try {
    // 生成提示词
    const prompt = generatePrompt(knowledgePoint, count, difficulty, questionType)
    
    // 调用大模型API
    const result = await callLLMAPI(prompt)
    
    // 清理和验证生成的题目
    const sanitizedQuestions = sanitizeQuestions(result.questions, count, difficulty, knowledgePoint)
    
    // 如果生成的题目数量不足，使用模拟数据补充
    if (sanitizedQuestions.length < count && config.enableFallback) {
      const remainingCount = count - sanitizedQuestions.length
      const fallbackQuestions = getFallbackQuestions(knowledgePoint, remainingCount, difficulty, questionType)
      sanitizedQuestions.push(...fallbackQuestions.slice(0, remainingCount))
    }
    
    return sanitizedQuestions
  } catch (error) {
    console.error('大模型生成题目失败，尝试使用回退模式:', error.message)
    
    // 如果启用了回退机制，返回模拟数据
    if (config.enableFallback) {
      return getFallbackQuestions(knowledgePoint, count, difficulty, questionType)
    }
    
    // 否则抛出错误
    throw error
  }
}

// 验证大模型配置
const validateLLMConfig = () => {
  const { config } = createLLMClient()
  
  const missingConfigs = []
  
  if (!config.apiKey || config.apiKey === 'your_api_key_here') {
    missingConfigs.push('LLM_API_KEY')
  }
  
  if (!config.baseURL || config.baseURL === 'https://api.openai.com/v1' && config.apiKey === 'your_api_key_here') {
    missingConfigs.push('LLM_API_BASE_URL')
  }
  
  return {
    isValid: missingConfigs.length === 0,
    missingConfigs,
    config
  }
}

// 导出服务
const llmService = {
  generateQuestions,
  validateLLMConfig,
  createLLMClient,
  generatePrompt
}

export default llmService

export { generateQuestions, validateLLMConfig, createLLMClient, generatePrompt }