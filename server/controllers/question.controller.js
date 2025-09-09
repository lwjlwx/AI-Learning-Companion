// 题目控制器
import db from '../models/index.js'
import { generateQuestions as generateLLMQuestions } from '../services/llmService.js'

const Question = db.questions

// 生成题目（调用大模型API，支持回退到模拟数据）
export const generateQuestions = async (req, res) => {
  try {
    const { knowledgePoint, questionType, questionCount, difficulty } = req.body
    
    // 验证输入
    if (!knowledgePoint) {
      return res.status(400).json({ success: false, message: '请输入知识点' })
    }
    
    const count = parseInt(questionCount) || 5
    if (count < 1 || count > 20) {
      return res.status(400).json({ success: false, message: '题目数量应在1-20之间' })
    }
    
    // 调用大模型服务生成题目
    let questions = await generateLLMQuestions(knowledgePoint, count, difficulty, questionType)
    
    // 如果用户已登录，可以选择保存生成的题目
    if (req.user && req.body.saveToDatabase !== false) {
      // 保存题目到数据库
      const savedQuestions = await Promise.all(
        questions.map(q => Question.create({
          userId: req.user.id,
          knowledgePoint,
          content: q.content,
          type: q.type,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          difficulty,
          isGenerated: true
        }))
      )
      
      // 返回保存后的题目
      res.status(200).json({
        success: true,
        message: '题目生成成功！',
        questions: savedQuestions
      })
    } else {
      // 不保存到数据库，直接返回
      res.status(200).json({
        success: true,
        message: '题目生成成功！',
        questions
      })
    }
  } catch (error) {
    console.error('生成题目失败:', error)
    res.status(500).json({ success: false, message: '生成题目失败，请稍后重试', error: error.message })
  }
}

// 获取历史生成的题目
export const getUserGeneratedQuestions = async (req, res) => {
  try {
    const userId = req.user.id
    const { knowledgePoint, page = 1, limit = 10 } = req.query
    
    const offset = (page - 1) * limit
    const where = { userId, isGenerated: true }
    
    // 按知识点过滤
    if (knowledgePoint) {
      where.knowledgePoint = knowledgePoint
    }
    
    // 查询题目列表
    const { count, rows } = await Question.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    })
    
    res.status(200).json({
      success: true,
      questions: rows,
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit)
    })
  } catch (error) {
    console.error('获取题目列表失败:', error)
    res.status(500).json({ success: false, message: '获取题目列表失败，请稍后重试', error: error.message })
  }
}

// 删除生成的题目
export const deleteGeneratedQuestion = async (req, res) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    
    // 查询题目
    const question = await Question.findOne({
      where: { id, userId, isGenerated: true }
    })
    
    if (!question) {
      return res.status(404).json({ success: false, message: '题目不存在或无权访问' })
    }
    
    // 删除题目
    await question.destroy()
    
    res.status(200).json({
      success: true,
      message: '题目删除成功！'
    })
  } catch (error) {
    console.error('删除题目失败:', error)
    res.status(500).json({ success: false, message: '删除题目失败，请稍后重试', error: error.message })
  }
}

// 导出模拟生成计算机网络三次握手相关题目函数供llmService使用
export const generateHandshakeQuestions = (count, difficulty, questionType) => {
  const allQuestions = [
    {
      type: 'multipleChoice',
      content: 'TCP三次握手的主要目的是什么？',
      options: [
        '建立连接',
        '数据传输',
        '断开连接',
        '流量控制'
      ],
      correctAnswer: 'A',
      explanation: 'TCP三次握手的主要目的是建立可靠的连接。在数据传输前，双方需要确认彼此的发送和接收能力，通过三次握手可以防止已失效的连接请求报文段突然到达服务器，引起错误。'
    },
    {
      type: 'multipleChoice',
      content: '在TCP三次握手中，客户端发送的第一个报文段的标志位是什么？',
      options: [
        'SYN=1, ACK=0',
        'SYN=0, ACK=1',
        'SYN=1, ACK=1',
        'FIN=1'
      ],
      correctAnswer: 'A',
      explanation: '在TCP三次握手中，客户端发送的第一个报文段（SYN报文段）的标志位是SYN=1, ACK=0，表示请求建立连接。'
    },
    {
      type: 'shortAnswer',
      content: '请简述TCP三次握手的过程及其必要性。',
      correctAnswer: 'TCP三次握手过程：1. 客户端发送SYN=1的报文段，seq=x；2. 服务器回复SYN=1, ACK=1的报文段，seq=y, ack=x+1；3. 客户端回复ACK=1的报文段，seq=x+1, ack=y+1。三次握手的必要性在于防止已失效的连接请求报文段突然到达服务器，引起错误。',
      explanation: '三次握手确保了双方都了解对方的发送和接收能力，是TCP可靠传输的基础。'
    },
    {
      type: 'multipleChoice',
      content: '以下关于TCP三次握手的描述，错误的是？',
      options: [
        '确保双方都了解对方的发送和接收能力',
        '防止半连接状态',
        '可以完全避免网络拥塞',
        '建立可靠的连接基础'
      ],
      correctAnswer: 'C',
      explanation: 'TCP三次握手不能完全避免网络拥塞，它主要解决的是连接建立的可靠性问题。网络拥塞需要通过其他机制（如流量控制、拥塞控制）来解决。'
    },
    {
      type: 'shortAnswer',
      content: '如果TCP三次握手中的第三次握手丢失，会发生什么？',
      correctAnswer: '如果第三次握手丢失，服务器会认为连接尚未建立，并重传第二次握手的报文段。客户端收到重传的报文段后，会重新发送第三次握手。如果多次重传后仍未收到第三次握手，服务器会最终放弃该连接。',
      explanation: 'TCP协议设计了超时重传机制来处理这种情况，确保连接的可靠建立。'
    }
  ]
  
  return filterQuestionsByType(allQuestions, count, questionType)
}

// 导出模拟生成JavaScript异步编程相关题目函数供llmService使用
export const generateJavaScriptQuestions = (count, difficulty, questionType) => {
  const allQuestions = [
    {
      type: 'multipleChoice',
      content: 'JavaScript中，以下哪种方式不是处理异步操作的方法？',
      options: [
        '回调函数',
        'Promise',
        'async/await',
        'synchronized关键字'
      ],
      correctAnswer: 'D',
      explanation: 'JavaScript是单线程语言，没有synchronized关键字。synchronized是Java等多线程语言中用于线程同步的关键字。'
    },
    {
      type: 'shortAnswer',
      content: '请简述Promise的三种状态及其转换关系。',
      correctAnswer: 'Promise有三种状态：pending（进行中）、fulfilled（已成功）和rejected（已失败）。转换关系：1. Promise对象创建时默认为pending状态；2. 可以从pending转换为fulfilled；3. 可以从pending转换为rejected；4. 一旦状态发生改变，就会永久保持该状态，不会再发生变化。',
      explanation: 'Promise的状态机制是其能够有效处理异步操作的关键。'
    },
    {
      type: 'multipleChoice',
      content: '关于async/await，以下说法正确的是？',
      options: [
        'async函数返回的是一个Promise对象',
        'await只能在同步函数中使用',
        'await不会阻塞代码执行',
        'async/await不能处理Promise rejection'
      ],
      correctAnswer: 'A',
      explanation: 'async函数返回的是一个Promise对象，这是async/await语法糖的基础特性。'
    },
    {
      type: 'shortAnswer',
      content: '请解释JavaScript中的事件循环机制。',
      correctAnswer: 'JavaScript是单线程的，通过事件循环机制实现异步操作。事件循环的基本流程：1. 执行同步代码，这属于宏任务；2. 执行所有微任务；3. 渲染UI；4. 开始下一轮事件循环，执行下一个宏任务（如setTimeout回调）。常见的宏任务有setTimeout、setInterval、DOM事件等，微任务有Promise.then、MutationObserver等。',
      explanation: '理解事件循环机制对于掌握JavaScript异步编程至关重要。'
    },
    {
      type: 'multipleChoice',
      content: '以下代码的执行结果是什么？\nconsole.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);',
      options: [
        '1 2 3 4',
        '1 4 3 2',
        '1 4 2 3',
        '1 3 4 2'
      ],
      correctAnswer: 'B',
      explanation: 'JavaScript会先执行所有同步代码，然后执行所有微任务，最后执行宏任务。所以顺序是：1（同步）、4（同步）、3（微任务）、2（宏任务）。'
    }
  ]
  
  return filterQuestionsByType(allQuestions, count, questionType)
}

// 导出模拟生成数据结构二叉树相关题目函数供llmService使用
export const generateBinaryTreeQuestions = (count, difficulty, questionType) => {
  const allQuestions = [
    {
      type: 'multipleChoice',
      content: '以下哪种遍历方式会先访问根节点，然后左子树，最后右子树？',
      options: [
        '前序遍历',
        '中序遍历',
        '后序遍历',
        '层次遍历'
      ],
      correctAnswer: 'A',
      explanation: '前序遍历的顺序是：根节点 -> 左子树 -> 右子树。'
    },
    {
      type: 'shortAnswer',
      content: '请简述二叉搜索树的定义和特点。',
      correctAnswer: '二叉搜索树（Binary Search Tree）是一种特殊的二叉树，其中每个节点的值大于其左子树中所有节点的值，小于其右子树中所有节点的值。特点：1. 左子树上所有节点的值均小于根节点的值；2. 右子树上所有节点的值均大于根节点的值；3. 左右子树也分别为二叉搜索树；4. 对二叉搜索树进行中序遍历，可以得到一个有序的序列。',
      explanation: '二叉搜索树是一种常用的数据结构，支持快速的查找、插入和删除操作。'
    },
    {
      type: 'multipleChoice',
      content: '在一棵平衡二叉树中，任意节点的左右子树高度差的绝对值不超过多少？',
      options: [
        '0',
        '1',
        '2',
        '3'
      ],
      correctAnswer: 'B',
      explanation: '平衡二叉树的定义是：任意节点的左右子树高度差的绝对值不超过1。'
    },
    {
      type: 'shortAnswer',
      content: '请解释什么是完全二叉树，并说明其与满二叉树的区别。',
      correctAnswer: '完全二叉树是指除了最后一层外，其他层的节点数都达到最大，并且最后一层的节点都集中在左侧。满二叉树是指所有层的节点数都达到最大。区别：满二叉树一定是完全二叉树，但完全二叉树不一定是满二叉树。完全二叉树的最后一层可以不满，但必须从左到右连续排列；而满二叉树的所有层都必须是满的。',
      explanation: '完全二叉树在数据结构和算法中有重要应用，如二叉堆。'
    },
    {
      type: 'multipleChoice',
      content: '一棵有n个节点的完全二叉树，其深度为多少？',
      options: [
        'log2(n)',
        'log2(n) + 1',
        'floor(log2(n)) + 1',
        'ceil(log2(n))'
      ],
      correctAnswer: 'C',
      explanation: '完全二叉树的深度计算公式为：floor(log2(n)) + 1，其中n是节点数。'
    }
  ]
  
  return filterQuestionsByType(allQuestions, count, questionType)
}

// 导出模拟生成通用题目函数供llmService使用
export const generateGeneralQuestions = (knowledgePoint, count, difficulty, questionType) => {
  const allQuestions = [
    {
      type: 'multipleChoice',
      content: `${knowledgePoint}的基本概念是什么？`,
      options: [
        '选项A',
        '选项B',
        '选项C',
        '选项D'
      ],
      correctAnswer: 'A',
      explanation: `这道题考察了${knowledgePoint}的基本概念。`
    },
    {
      type: 'shortAnswer',
      content: `请详细解释${knowledgePoint}的原理和应用场景。`,
      correctAnswer: `这是一个关于${knowledgePoint}的简答题。在实际应用中，${knowledgePoint}主要用于解决...等问题。其核心原理是...`,
      explanation: `本题要求考生深入理解${knowledgePoint}的原理和实际应用。`
    },
    {
      type: 'multipleChoice',
      content: `以下关于${knowledgePoint}的描述，正确的是？`,
      options: [
        '描述A',
        '描述B',
        '描述C',
        '描述D'
      ],
      correctAnswer: 'B',
      explanation: `本题测试了对${knowledgePoint}相关描述的判断能力。`
    },
    {
      type: 'shortAnswer',
      content: `请举例说明${knowledgePoint}在实际项目中的应用。`,
      correctAnswer: `在实际项目中，${knowledgePoint}的应用非常广泛。例如，在...场景下，可以使用${knowledgePoint}来...`,
      explanation: `本题考察了考生将${knowledgePoint}知识应用到实际场景的能力。`
    },
    {
      type: 'multipleChoice',
      content: `学习${knowledgePoint}时，以下哪个方面最为重要？`,
      options: [
        '理论基础',
        '实践经验',
        '相关工具使用',
        '以上都重要'
      ],
      correctAnswer: 'D',
      explanation: `学习${knowledgePoint}需要理论与实践相结合，同时掌握相关工具的使用。`
    }
  ]
  
  return filterQuestionsByType(allQuestions, count, questionType)
}

// 根据题目类型过滤题目
const filterQuestionsByType = (questions, count, questionType) => {
  let filtered = [...questions]
  
  // 根据类型过滤
  if (questionType && questionType !== 'mixed') {
    filtered = filtered.filter(q => q.type === questionType)
  }
  
  // 随机排序并取指定数量
  filtered.sort(() => Math.random() - 0.5)
  return filtered.slice(0, count)
}