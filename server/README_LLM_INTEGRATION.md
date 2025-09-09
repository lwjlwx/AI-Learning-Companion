# 大模型API集成说明

本文档详细介绍了AI助学伴侣平台中如何配置和使用大模型API来生成个性化习题。

## 功能概述

平台通过集成大模型API（如OpenAI的GPT系列模型），实现了以下功能：

- 根据用户输入的知识点生成高质量的编程习题
- 支持多种题型：选择题、简答题和混合题型
- 可自定义题目数量（1-20道）
- 可选择难度级别：简单、中等、困难
- 自动保存生成的题目到用户历史记录
- 提供智能回退机制，当大模型API不可用时使用模拟数据

## 配置说明

### 环境变量配置

在使用大模型API之前，需要在`.env`文件中配置以下参数：

```env
# 大模型API配置
# 支持OpenAI兼容接口和其他大模型接口
LLM_API_TYPE=openai  # openai, azure, anthropic, zhipuai等
LLM_API_BASE_URL=https://api.openai.com/v1
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-3.5-turbo-16k
# 代理配置（如果需要）
# HTTP_PROXY=http://proxy.example.com:8080
# HTTPS_PROXY=http://proxy.example.com:8080

# 大模型参数配置
LLM_TEMPERATURE=0.7
LLM_MAX_TOKENS=2000
LLM_TOP_P=1.0
LLM_FREQUENCY_PENALTY=0.0
LLM_PRESENCE_PENALTY=0.0

# 大模型回退配置
ENABLE_FALLBACK=true  # 当大模型API不可用时，使用模拟数据
```

### 支持的模型类型

平台支持多种大模型API，通过`LLM_API_TYPE`环境变量指定：

- `openai`: OpenAI官方API（GPT-3.5, GPT-4等）
- `azure`: Azure OpenAI服务
- `anthropic`: Anthropic Claude系列模型
- `zhipuai`: 智谱AI（GLM系列模型）
- 其他OpenAI兼容接口

## 技术实现

### 主要文件说明

1. **llmService.js**
   - 大模型服务主文件，封装了与大模型API的交互逻辑
   - 实现了API客户端创建、提示词生成、响应解析、错误处理和回退机制
   - 提供统一的`generateQuestions`函数接口

2. **question.controller.js**
   - 题目控制器，集成了大模型服务
   - 处理前端请求，调用大模型服务生成题目，并将结果返回给前端

3. **question.routes.js**
   - 题目相关路由配置，将'/questions/generate'端点映射到控制器函数

### 工作流程

1. 前端用户在生成习题页面输入知识点、选择题目类型、数量和难度
2. 前端通过API服务发送请求到后端'/questions/generate'端点
3. 后端控制器调用大模型服务生成题目
4. 大模型服务构建提示词并调用大模型API
5. 大模型返回生成的题目，服务进行解析和验证
6. 如果大模型API调用失败，自动使用回退机制（模拟数据）
7. 生成的题目返回给前端显示，并可选保存到数据库

## 使用方法

### 1. 配置API密钥

首先，在`.env`文件中设置有效的API密钥：

```env
LLM_API_KEY=your_actual_api_key_here
```

### 2. 启动服务器

```bash
# 在server目录下
npm run dev
```

### 3. 访问生成习题页面

打开浏览器，访问前端应用（默认 http://localhost:5174/），然后导航到"生成习题"页面。

### 4. 生成习题

- 输入知识点（例如：JavaScript闭包、TCP三次握手、二叉树遍历等）
- 选择题目类型（混合题型、选择题或简答题）
- 输入题目数量（1-20）
- 选择难度级别（简单、中等或困难）
- 点击"生成习题"按钮

## 测试大模型集成

平台提供了一个专门的测试脚本，用于验证大模型API集成是否正常工作：

```bash
# 在server目录下
node test-llm-integration.js
```

测试脚本会执行以下操作：

1. 验证大模型配置是否完整
2. 使用不同的知识点和参数测试题目生成功能
3. 测试回退机制（模拟API调用失败的情况）
4. 输出详细的测试结果和性能信息

## 常见问题解决

### 1. API密钥无效或过期

- 确保在`.env`文件中设置了有效的API密钥
- 检查API密钥是否有足够的权限和额度
- 联系大模型服务提供商获取帮助

### 2. API调用超时

- 检查网络连接是否正常
- 如使用代理，确保代理配置正确
- 考虑增加请求超时时间（在llmService.js中修改）

### 3. 生成的题目质量不高

- 尝试调整LLM_TEMPERATURE参数（较低的值生成更确定性的结果，较高的值生成更多样化的结果）
- 提供更具体的知识点描述
- 选择合适的难度级别

### 4. 回退到模拟数据

如果看到"使用回退模式生成题目"的日志，说明大模型API调用失败，系统自动回退到模拟数据。请检查：
- API密钥是否正确
- 网络连接是否正常
- 大模型服务是否可用

## 高级配置

### 调整生成参数

可以通过`.env`文件调整以下参数来优化生成结果：

- `LLM_TEMPERATURE`: 控制生成内容的随机性，范围0-2
- `LLM_MAX_TOKENS`: 控制生成内容的最大长度
- `LLM_TOP_P`: 控制生成内容的多样性，范围0-1
- `LLM_FREQUENCY_PENALTY`: 减少重复内容的生成
- `LLM_PRESENCE_PENALTY`: 增加新内容的生成

### 自定义提示词模板

如果需要修改大模型的提示词模板，可以在`llmService.js`文件中修改`generatePrompt`函数。

## 安全注意事项

- 不要将API密钥硬编码在代码中，始终使用环境变量
- 考虑对敏感的API请求进行加密
- 定期轮换API密钥
- 监控API使用情况，防止滥用

## 总结

通过集成大模型API，AI助学伴侣平台能够为用户提供高质量、个性化的习题生成服务。系统设计了完善的错误处理和回退机制，确保即使在大模型API不可用的情况下，平台也能正常运行。通过简单的配置，您就可以启用这一强大功能，为用户带来更好的学习体验。