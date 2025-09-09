# 获取大模型API密钥指南

本文档详细介绍了如何获取各种大模型提供商的API密钥，以便在AI助学伴侣平台中使用智能习题生成功能。

## 支持的大模型提供商

我们的平台支持以下主流大模型提供商：

- [OpenAI](#openai)
- [Azure OpenAI](#azure-openai)
- [Anthropic](#anthropic)
- [智谱AI (GLM)](#智谱ai-glm)

## OpenAI

OpenAI提供了GPT-3.5和GPT-4等强大的语言模型，是目前使用最广泛的大模型提供商之一。

### 获取API密钥步骤

1. **创建OpenAI账号**
   - 访问 [OpenAI官网](https://platform.openai.com/signup)
   - 点击"Sign up"按钮
   - 使用电子邮件、Google、Microsoft或Apple账号注册
   - 完成验证步骤

2. **登录OpenAI平台**
   - 访问 [OpenAI API平台](https://platform.openai.com/)
   - 使用您的账号登录

3. **生成API密钥**
   - 在左侧导航栏中，点击"API keys"
   - 点击"Create new secret key"按钮
   - 为您的密钥输入一个描述性名称
   - 点击"Create secret key"
   - 复制生成的密钥并妥善保存（它只会显示一次）

4. **配置计费信息**
   - OpenAI API需要设置计费信息才能使用
   - 在左侧导航栏中，点击"Billing"
   - 点击"Payment methods"并添加您的支付方式
   - 可以设置使用限额以控制费用

### 价格模型

OpenAI采用基于令牌（token）的计量方式，不同模型的价格不同：

- GPT-3.5-turbo: $0.0015 - $0.002 per 1K tokens
- GPT-4: $0.03 - $0.06 per 1K tokens
- GPT-4 Turbo: $0.01 - $0.03 per 1K tokens

详细价格请参考[OpenAI官方价格页面](https://openai.com/pricing)

### 注意事项

- 新注册用户通常会获得一定额度的免费 credits（约$5-$18）
- 免费额度有效期通常为3个月
- 确保保护好您的API密钥，不要在公开场合分享

## Azure OpenAI

Azure OpenAI是微软Azure云平台提供的OpenAI模型服务，适合企业用户和需要更稳定服务的场景。

### 获取API密钥步骤

1. **创建Azure账号**
   - 访问 [Azure官网](https://azure.microsoft.com/en-us/free/)
   - 点击"Start free"按钮
   - 完成注册过程并添加支付方式

2. **创建Azure OpenAI资源**
   - 登录 [Azure门户](https://portal.azure.com/)
   - 在搜索栏中搜索"Azure OpenAI"
   - 点击"Create" > "Azure OpenAI"
   - 填写必要的信息（订阅、资源组、区域等）
   - 点击"Review + create" > "Create"
   - 等待资源部署完成

3. **获取API密钥和端点**
   - 部署完成后，点击"Go to resource"
   - 在左侧导航栏中，点击"Keys and Endpoint"
   - 复制"Key 1"或"Key 2"以及"Endpoint" URL

4. **部署模型**
   - 在左侧导航栏中，点击"Model deployments"
   - 点击"Create deployment"
   - 选择您需要的模型（如gpt-35-turbo）
   - 为部署提供一个名称
   - 点击"Create"

### 价格模型

Azure OpenAI的价格根据模型类型、区域和使用量而定：

- GPT-3.5-turbo: $0.002 - $0.004 per 1K tokens
- GPT-4: $0.03 - $0.12 per 1K tokens

详细价格请参考[Azure OpenAI价格页面](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/)

### 注意事项

- Azure OpenAI需要申请访问权限，不是所有用户都能立即使用
- 提供企业级的安全性、合规性和支持
- 支持私有网络和VNET集成

## Anthropic

Anthropic开发了Claude系列模型，以其长上下文窗口和安全性特性而闻名。

### 获取API密钥步骤

1. **申请访问Anthropic API**
   - 访问 [Anthropic官网](https://www.anthropic.com/)
   - 点击"Get Started"或"API"
   - 填写申请表单，说明您的使用场景
   - 等待Anthropic团队的审批（可能需要几天时间）

2. **登录Anthropic控制台**
   - 收到批准通知后，访问 [Anthropic控制台](https://console.anthropic.com/)
   - 使用您的账号登录

3. **生成API密钥**
   - 在控制台中，导航到"API Keys"部分
   - 点击"Create Key"按钮
   - 为您的密钥输入一个描述性名称
   - 复制生成的密钥并妥善保存

4. **配置计费信息**
   - 在控制台中，导航到"Billing"部分
   - 添加您的支付方式
   - 可以设置使用限额

### 价格模型

Anthropic的价格模型基于令牌数量：

- Claude 3 Sonnet: $3 - $15 per 1M tokens
- Claude 3 Opus: $15 - $75 per 1M tokens

详细价格请参考[Anthropic官方价格页面](https://www.anthropic.com/pricing)

### 注意事项

- Anthropic API需要申请，不是所有申请都会被批准
- Claude模型以长上下文窗口著称（最长可达200K tokens）
- 在某些司法管辖区可能无法使用

## 智谱AI (GLM)

智谱AI是中国的人工智能公司，开发了GLM系列大模型，适合中文场景的应用。

### 获取API密钥步骤

1. **注册智谱AI账号**
   - 访问 [智谱AI开放平台](https://open.bigmodel.cn/)
   - 点击"立即注册"按钮
   - 完成注册过程并验证身份

2. **登录智谱AI平台**
   - 使用您的账号登录平台

3. **获取API密钥**
   - 在左侧导航栏中，点击"API密钥管理"
   - 点击"创建新密钥"按钮
   - 为您的密钥输入一个描述性名称
   - 点击"确定"
   - 复制生成的API密钥并妥善保存

4. **充值账户**
   - 智谱AI API需要账户有余额才能使用
   - 在顶部导航栏中，点击"充值"
   - 选择充值金额并完成支付

### 价格模型

智谱AI的价格根据模型类型和使用量而定：

- ChatGLM-3: ¥0.001 - ¥0.006 per 1K tokens
- GLM-4: ¥0.002 - ¥0.01 per 1K tokens

详细价格请参考[智谱AI官方价格页面](https://open.bigmodel.cn/pricing)

### 注意事项

- 智谱AI模型在中文理解和生成方面表现优异
- 支持国内访问，无需VPN
- 对国内用户更加友好的使用条款

## 在平台中配置API密钥

获取API密钥后，您需要在AI助学伴侣平台的`.env`文件中进行配置：

1. 打开`d:\web03\server\.env`文件
2. 根据您选择的提供商，修改以下配置：

```env
# 设置大模型类型
LLM_API_TYPE=openai  # 可选值: openai, azure, anthropic, zhipuai

# 设置API基础URL（根据提供商调整）
LLM_API_BASE_URL=https://api.openai.com/v1  # OpenAI默认URL
# LLM_API_BASE_URL=https://<your-endpoint>.openai.azure.com  # Azure URL
# LLM_API_BASE_URL=https://api.anthropic.com/v1  # Anthropic URL
# LLM_API_BASE_URL=https://open.bigmodel.cn/api/paas  # 智谱AI URL

# 设置您获取的API密钥
LLM_API_KEY=your_actual_api_key_here

# 设置模型名称（根据提供商调整）
LLM_MODEL=gpt-3.5-turbo-16k  # OpenAI模型
# LLM_MODEL=gpt-35-turbo  # Azure模型（部署名称）
# LLM_MODEL=claude-3-sonnet-20240229  # Anthropic模型
# LLM_MODEL=glm-4  # 智谱AI模型
```

## 测试API连接

配置完成后，您可以使用我们提供的测试脚本来验证API连接是否正常：

```bash
# 在server目录下
node test-llm-integration.js
```

该脚本会：
1. 验证您的配置是否完整
2. 尝试调用大模型API生成题目
3. 显示测试结果和性能信息

## 常见问题解决

### API密钥无效

- 确保您复制的API密钥没有额外的空格或换行符
- 检查API密钥是否已过期
- 确认您的账户有足够的余额或信用额度

### 访问受限

- 某些地区可能无法直接访问特定的大模型服务
- 尝试配置代理（在.env文件中设置HTTP_PROXY和HTTPS_PROXY）
- 考虑使用支持您所在地区的大模型提供商

### 调用频率限制

- 每个提供商都有API调用频率限制
- 如果遇到速率限制错误，可以减少调用频率或联系提供商增加配额
- 平台已实现错误重试和回退机制，确保服务稳定性

## 总结

获取大模型API密钥是启用AI助学伴侣平台智能习题生成功能的关键步骤。本指南提供了详细的步骤说明，帮助您从不同的大模型提供商获取API密钥。请根据您的需求、预算和地区选择合适的提供商，并确保妥善保管您的API密钥，避免泄露。