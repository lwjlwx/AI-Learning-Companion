# AI助学伴侣系统说明书

## 1. 引言

### 1.1 项目背景

随着人工智能技术的飞速发展，个性化学习已成为教育领域的重要趋势。传统的教学模式难以满足不同学生的学习需求和节奏，而基于大语言模型的智能教育平台能够提供更加个性化、智能化的学习体验。在这样的背景下，AI助学伴侣项目应运而生，旨在开发一款基于大语言模型的个性化课后习题生成与答疑平台，帮助学生更好地掌握知识点，提高学习效率。

### 1.2 项目目标

本项目旨在开发一款集个性化习题生成、答题练习、智能批改、错题管理和学习数据分析于一体的智能教育平台。通过人工智能技术，根据用户输入的知识点和学习需求，自动生成个性化的练习题，并提供智能批改和详细解析功能，帮助学生更高效地学习。

### 1.3 项目范围

该项目面向广大学生群体，提供个性化习题生成、答题、智能批改、错题管理和学习数据分析等功能。系统支持用户注册登录、个人信息管理、习题生成、答题练习、错题复习、学习记录查看等核心功能，并提供良好的用户体验和系统性能。

## 2. 系统需求分析

### 2.1 功能需求

AI助学伴侣系统包含以下核心功能模块：

#### 2.1.1 用户管理模块

- **用户注册**：允许新用户通过输入用户名、密码、姓名和邮箱等信息注册账号。
- **用户登录**：允许已注册用户通过用户名和密码登录系统。
- **用户信息管理**：允许用户查看和修改个人信息，如头像、签名、邮箱等。
- **密码修改**：允许用户修改账户密码。

#### 2.1.2 习题生成模块

- **个性化习题生成**：根据用户输入的知识点、选择的题目类型、题目数量和难度级别，利用大语言模型API生成针对性的练习题。
- **习题预览**：在生成习题后，用户可以预览生成的所有题目。

#### 2.1.3 答题练习模块

- **答题功能**：用户可以对生成的习题进行答题练习，支持选择题和简答题两种类型。
- **实时批改**：用户提交答案后，系统立即对答案进行批改，并给出正确或错误的反馈。
- **智能解析**：对于答错的题目，系统提供详细的解析说明，帮助用户理解知识点。
- **答题进度跟踪**：实时显示用户的答题进度和已用时间。

#### 2.1.4 错题本模块

- **错题自动收录**：用户答错的题目自动收录到错题本中，方便后续复习。
- **错题查看**：用户可以查看错题本中的所有错题，并按知识点进行筛选。
- **错题重做**：用户可以选择错题进行再次练习，巩固知识点。
- **错题删除**：用户可以删除错题本中的单个错题或清空整个错题本。

#### 2.1.5 学习记录模块

- **学习数据统计**：系统统计用户的学习数据，如练习次数、正确率、耗时等。
- **学习进度展示**：通过图表等形式直观展示用户的学习进度和成绩分析。

### 2.2 性能需求

- **系统响应时间**：页面加载时间应小于2秒，API请求响应时间应小于1秒。
- **并发处理能力**：支持至少1000个并发用户同时访问系统。
- **数据存储能力**：能够存储大量用户数据、题目数据和学习记录。
- **系统稳定性**：确保系统7×24小时稳定运行，故障率低。

### 2.3 安全需求

- **用户认证与授权**：采用JWT进行用户身份验证，确保只有授权用户才能访问系统资源。
- **数据安全**：用户密码使用bcrypt进行加密存储，敏感信息（如数据库密码、JWT密钥）存储在环境变量中。
- **防止SQL注入和XSS攻击**：实施严格的输入验证和数据过滤。
- **数据备份与恢复**：定期对数据库进行备份，确保数据可恢复性。

### 2.4 界面需求

- **响应式设计**：适配桌面端、平板和移动端设备。
- **简洁美观**：使用现代化UI设计，提供良好的视觉体验。
- **易用性**：界面操作简单直观，用户易于理解和使用。
- **交互反馈**：提供清晰的操作反馈，如加载动画、成功/失败提示等。

### 2.5 兼容性需求

- **浏览器兼容性**：支持Chrome 90+、Firefox 88+、Safari 14+、Edge 90+等主流浏览器。
- **操作系统兼容性**：支持Windows、macOS、Linux等主流操作系统。
- **移动设备兼容性**：支持iOS和Android操作系统的移动设备。

## 3. 系统架构设计

### 3.1 总体架构

本系统采用前后端分离的架构设计，主要由前端应用、后端服务和数据库三部分组成。

![系统架构图](系统架构图)

### 3.2 前端架构

- **框架**：Vue 3 + Vite + Vue Router
- **样式**：Tailwind CSS + Font Awesome
- **HTTP请求**：Axios
- **状态管理**：Vue组件内部状态管理

前端项目结构如下：

```
src/
├── components/      # 可复用组件
│   └── LoadingSpinner.vue
├── views/           # 页面组件
│   ├── ChangePasswordView.vue
│   ├── GenerateView.vue
│   ├── HomeView.vue
│   ├── LoginView.vue
│   ├── MistakesView.vue
│   ├── NotFoundView.vue
│   ├── PracticeView.vue
│   ├── ProfileView.vue
│   ├── RegisterView.vue
│   ├── ResetPasswordView.vue
│   ├── StudyRecordsView.vue
│   ├── TestTailwind.vue
│   └── TestUserService.vue
├── router/          # 路由配置
│   └── index.js
├── services/        # 服务模块
│   ├── apiService.js
│   ├── authService.js
│   ├── dbService.js
│   ├── userService.js
│   ├── userServiceV2.js
│   └── userStorage.js
├── App.vue          # 根组件
├── main.js          # 应用入口
└── style.css        # 全局样式
```

### 3.3 后端架构

- **运行环境**：Node.js
- **Web框架**：Express
- **ORM**：Sequelize
- **数据库**：MySQL
- **认证**：JWT (JSON Web Token)
- **API设计**：RESTful API

后端项目结构如下：

```
server/
├── src/                  # 源代码目录
│   └── server.js         # 服务器主入口文件
├── config/               # 配置文件
│   ├── auth.middleware.js # 认证中间件
│   └── db.config.js      # 数据库配置
├── models/               # 数据模型
│   ├── index.js          # 数据库连接实例
│   ├── user.model.js     # 用户模型
│   ├── mistake.model.js  # 错题模型
│   └── question.model.js # 题目模型
├── controllers/          # 控制器
│   ├── user.controller.js    # 用户控制器
│   ├── mistake.controller.js # 错题控制器
│   └── question.controller.js # 题目控制器
├── routes/               # 路由
│   ├── index.js          # 主路由
│   ├── user.routes.js    # 用户路由
│   ├── mistake.routes.js # 错题路由
│   └── question.routes.js # 题目路由
├── services/             # 服务层
│   └── llmService.js     # 大语言模型服务
├── .env                  # 环境变量配置
├── package.json          # 项目依赖
└── init-db.js            # 数据库初始化脚本
```

## 4. 系统模块设计

### 4.1 用户管理模块

#### 4.1.1 用户注册流程

1. 前端收集用户注册信息（用户名、密码、姓名、邮箱）。
2. 前端进行基本验证后，发送到后端API。
3. 后端验证用户名是否已存在。
4. 后端使用bcrypt对密码进行加密。
5. 后端将用户信息存储到数据库。
6. 后端返回注册结果。

#### 4.1.2 用户登录流程

1. 前端收集用户登录信息（用户名、密码）。
2. 前端发送到后端API。
3. 后端验证用户名和密码。
4. 验证成功后，后端生成JWT令牌并返回。
5. 前端存储JWT令牌，并跳转到首页。

#### 4.1.3 用户信息管理流程

1. 前端请求用户信息。
2. 后端验证JWT令牌。
3. 后端从数据库获取用户信息。
4. 后端返回用户信息。
5. 前端展示用户信息，并允许用户修改部分信息。
6. 用户提交修改后，前端发送更新请求。
7. 后端验证并更新数据库中的用户信息。
8. 后端返回更新结果。

### 4.2 习题生成模块

#### 4.2.1 习题生成流程

1. 前端收集用户的生成请求（知识点、题目类型、题目数量、难度级别）。
2. 前端发送到后端API。
3. 后端验证请求参数。
4. 后端调用大语言模型API生成题目。
5. 后端处理生成的题目，存储到数据库。
6. 后端返回生成的题目列表。
7. 前端展示生成的题目，并提供练习入口。

### 4.3 答题练习模块

#### 4.3.1 答题流程

1. 前端加载题目列表。
2. 前端显示当前题目。
3. 用户选择答案（选择题）或输入答案（简答题）。
4. 用户提交答案。
5. 前端发送答案到后端进行验证。
6. 后端验证答案，并返回批改结果和解析。
7. 前端显示批改结果和解析。
8. 如果答案错误，前端提示用户是否加入错题本。
9. 用户确认后，前端发送请求将题目加入错题本。
10. 前端更新答题进度，并加载下一题。

### 4.4 错题本模块

#### 4.4.1 错题管理流程

1. 前端请求获取用户的错题列表。
2. 后端验证JWT令牌。
3. 后端从数据库获取用户的错题列表。
4. 后端返回错题列表。
5. 前端展示错题列表，并提供筛选、重做和删除功能。

### 4.5 学习记录模块

#### 4.5.1 学习记录流程

1. 系统在用户完成练习后，自动记录学习数据。
2. 前端请求获取用户的学习记录和统计数据。
3. 后端验证JWT令牌。
4. 后端从数据库获取用户的学习记录和统计数据。
5. 后端返回学习记录和统计数据。
6. 前端使用图表等形式展示学习记录和统计数据。

## 5. 数据库设计

### 5.1 数据库系统概述

本系统采用MySQL作为数据库管理系统，MySQL是一个开源的关系型数据库管理系统，具有高性能、可靠性和易用性等特点。

### 5.2 数据库版本要求

- MySQL：v5.7或更高版本
- 或MariaDB：v10.3或更高版本

### 5.3 数据库字符集和排序规则

- 字符集：UTF-8 (utf8mb4)
- 排序规则：utf8mb4_unicode_ci

### 5.4 数据模型设计

系统包含三个主要实体：用户(User)、题目(Question)和错题(Mistake)。

- **用户-题目**：一对多关系（一个用户可以生成多个题目）
- **用户-错题**：一对多关系（一个用户可以有多个错题）

### 5.5 数据表详细设计

#### 5.5.1 users表

存储用户基本信息。

| 字段名 | 数据类型 | 长度 | 是否为空 | 主键/外键 | 描述 |
|--------|----------|------|----------|-----------|------|
| id | INTEGER | 11 | 否 | 主键 | 用户ID，自增 |
| username | VARCHAR | 50 | 否 | 唯一索引 | 用户名，唯一标识用户 |
| password | VARCHAR | 255 | 否 | 无 | 密码（使用bcrypt加密存储） |
| fullName | VARCHAR | 100 | 否 | 无 | 用户真实姓名 |
| email | VARCHAR | 100 | 是 | 无 | 用户邮箱 |
| role | VARCHAR | 20 | 否 | 无 | 用户角色，默认为'student' |
| avatarUrl | TEXT | 无 | 是 | 无 | 用户头像URL |
| signature | TEXT | 无 | 是 | 无 | 用户个性签名 |
| createdAt | DATETIME | 无 | 否 | 无 | 记录创建时间 |
| updatedAt | DATETIME | 无 | 否 | 无 | 记录更新时间 |

#### 5.5.2 questions表

存储生成的题目信息。

| 字段名 | 数据类型 | 长度 | 是否为空 | 主键/外键 | 描述 |
|--------|----------|------|----------|-----------|------|
| id | INTEGER | 11 | 否 | 主键 | 题目ID，自增 |
| userId | INTEGER | 11 | 是 | 外键(users.id) | 创建该题目的用户ID |
| knowledgePoint | VARCHAR | 255 | 否 | 普通索引 | 题目所属知识点 |
| content | TEXT | 无 | 否 | 无 | 题目内容 |
| type | VARCHAR | 50 | 否 | 普通索引 | 题目类型，取值为'multipleChoice'或'shortAnswer' |
| options | JSON | 无 | 是 | 无 | 选择题选项，JSON格式 |
| correctAnswer | TEXT | 无 | 否 | 无 | 正确答案 |
| explanation | TEXT | 无 | 是 | 无 | 题目解析说明 |
| difficulty | VARCHAR | 20 | 否 | 普通索引 | 难度级别，取值为'easy'、'medium'或'hard' |
| isGenerated | BOOLEAN | 无 | 否 | 无 | 是否为AI生成的题目 |
| createdAt | DATETIME | 无 | 否 | 无 | 记录创建时间 |
| updatedAt | DATETIME | 无 | 否 | 无 | 记录更新时间 |

#### 5.5.3 mistakes表

存储用户的错题信息。

| 字段名 | 数据类型 | 长度 | 是否为空 | 主键/外键 | 描述 |
|--------|----------|------|----------|-----------|------|
| id | INTEGER | 11 | 否 | 主键 | 错题ID，自增 |
| userId | INTEGER | 11 | 否 | 外键(users.id) | 用户ID |
| knowledgePoint | VARCHAR | 255 | 否 | 普通索引 | 题目所属知识点 |
| questionContent | TEXT | 无 | 否 | 无 | 题目内容 |
| questionType | VARCHAR | 50 | 否 | 无 | 题目类型，取值为'multipleChoice'或'shortAnswer' |
| options | JSON | 无 | 是 | 无 | 选择题选项，JSON格式 |
| correctAnswer | TEXT | 无 | 否 | 无 | 正确答案 |
| userAnswer | TEXT | 无 | 是 | 无 | 用户答案 |
| explanation | TEXT | 无 | 是 | 无 | 题目解析说明 |
| createdAt | DATETIME | 无 | 否 | 无 | 记录创建时间 |
| updatedAt | DATETIME | 无 | 否 | 无 | 记录更新时间 |

### 5.6 索引设计

#### 5.6.1 主键索引

- users表：id
- questions表：id
- mistakes表：id

#### 5.6.2 唯一索引

- users表：username

#### 5.6.3 普通索引

- users表：email
- questions表：userId, knowledgePoint, type, difficulty
- mistakes表：userId, knowledgePoint

#### 5.6.4 复合索引

- questions表：userId, createdAt
- mistakes表：userId, createdAt, knowledgePoint

### 5.7 视图和存储过程

系统设计了多个视图和存储过程，用于优化查询性能和简化复杂查询。例如：

- **user_mistakes_view**：用于查看用户的错题信息，包括用户基本信息和错题详情。
- **knowledge_point_statistics_view**：用于统计每个知识点的题目数量和错题数量。
- **sp_generate_questions_report**：用于生成题目统计报告，按知识点、难度和类型统计题目数量。
- **sp_get_user_learning_progress**：用于获取用户的学习进度，包括练习次数、正确率等信息。

## 6. 界面设计

### 6.1 整体架构

系统采用经典的顶部导航栏+侧边菜单+主内容区的布局模式，提供清晰的信息层级和导航结构。

```
+----------------------------------------------------------+
|                      顶部导航栏                           |
+----------------------------------------------------------+
| 侧边菜单  |                     主内容区                  |
|          |                                               |
|          |                                               |
|          |                                               |
|          |                                               |
|          |                                               |
+----------+-----------------------------------------------+
```

### 6.2 响应式布局

- **桌面端**：完整显示顶部导航栏、侧边菜单和主内容区。
- **平板端**：侧边菜单可折叠，主内容区自适应。
- **移动端**：侧边菜单隐藏为抽屉式导航，通过顶部按钮触发显示。

### 6.3 页面设计

#### 6.3.1 首页（Dashboard）

**目的**：展示用户学习进度、推荐内容和快速入口。

**布局**：卡片式布局，顶部为用户信息和学习统计，下方为推荐练习和知识点概览。

**关键组件**：
- 用户信息卡片：显示用户头像、姓名、学习进度等。
- 学习统计图表：展示学习时间、答题正确率等数据。
- 推荐练习区：显示基于用户学习情况的推荐习题。
- 知识点概览：展示用户掌握的知识点和薄弱环节。

#### 6.3.2 生成习题页（GenerateView）

**目的**：允许用户根据知识点、题型、数量和难度生成个性化习题。

**布局**：表单式布局，顶部为标题和说明，中部为生成条件设置表单。

**关键组件**：
- 知识点输入框：支持文本输入和标签选择。
- 题型选择器：支持单选和多选，选项为选择题和简答题。
- 数量选择器：滑块或数字输入框，设置生成题目的数量。
- 难度选择器：下拉菜单或单选按钮组，选项为简单、中等和困难。
- 生成按钮：触发习题生成操作。

#### 6.3.3 答题练习页（PracticeView）

**目的**：提供交互式答题界面，支持选择题和简答题的答题过程。

**布局**：顶部为题目导航和进度条，中部为题目内容和答题区域，底部为操作按钮。

**关键组件**：
- 进度条：显示当前答题进度。
- 题目内容区：显示题目文本、图片等内容。
- 答题区域：
  - 选择题：选项按钮组。
  - 简答题：多行文本输入框。
- 操作按钮：上一题、下一题、提交答案等。
- AI解析区：答题完成后显示AI生成的题目解析。

#### 6.3.4 错题本页（MistakesView）

**目的**：展示用户答错的题目，提供复习和重做功能。

**布局**：左侧为知识点筛选器，右侧为错题列表和详情。

**关键组件**：
- 知识点筛选器：多选或单选组件，按知识点筛选错题。
- 错题列表：表格或卡片列表，显示错题的基本信息。
- 错题详情：显示题目内容、用户答案、正确答案和解析。
- 操作按钮：再次练习、标记为掌握等。

#### 6.3.5 用户设置页（SettingsView）

**目的**：允许用户管理个人信息和系统设置。

**布局**：表单式布局，按类别分组显示设置项。

**关键组件**：
- 个人信息表单：修改用户名、邮箱、头像等。
- 密码修改表单：修改登录密码。
- 学习偏好设置：设置默认的题目难度、题型等。
- 通知设置：设置系统通知偏好。

#### 6.3.6 登录/注册页（AuthView）

**目的**：提供用户登录和注册功能。

**布局**：居中表单布局，包含登录和注册两个标签页。

**关键组件**：
- 登录表单：用户名/邮箱输入框、密码输入框、记住我复选框、登录按钮。
- 注册表单：用户名输入框、邮箱输入框、密码输入框、确认密码输入框、注册按钮。
- 第三方登录按钮：微信、QQ等第三方登录选项。
- 忘记密码链接：提供密码重置功能。

### 6.4 视觉设计

#### 6.4.1 色彩方案

- **主色调**：蓝色 (#165DFF)，代表智慧、信任和专业，符合教育平台的定位。
- **辅助色**：
  - 绿色 (#00B42A)：用于成功状态、进度条等。
  - 红色 (#F53F3F)：用于错误状态、警告等。
  - 黄色 (#FF7D00)：用于警告提示、标记等。
- **中性色**：
  - 白色 (#FFFFFF)：背景色。
  - 浅灰 (#F2F3F5)：次要背景色、分隔线等。
  - 中灰 (#C9CDD4)：边框、禁用状态等。
  - 深灰 (#4E5969)：次要文本。
  - 黑色 (#1D2129)：主要文本。

#### 6.4.2 字体方案

- **主要字体**：Inter，无衬线字体，现代感强，易读性高。
- **标题字号**：18-24px，字重600-700。
- **正文字号**：14-16px，字重400。
- **辅助文字**：12-13px，字重400。

## 7. 系统实现

### 7.1 前端实现

前端采用Vue 3框架开发，使用Composition API进行组件逻辑编写。以下是几个核心功能的实现示例：

#### 7.1.1 生成习题功能实现

```javascript
// 生成习题表单组件核心代码示例
const knowledgePoint = ref('');
const questionType = ref('multipleChoice');
const questionCount = ref(10);
const difficulty = ref('medium');
const isGenerating = ref(false);

function generateQuestions() {
  isGenerating.value = true;
  axios.post('/api/questions/generate', {
    knowledgePoint: knowledgePoint.value,
    type: questionType.value,
    count: questionCount.value,
    difficulty: difficulty.value
  }).then(response => {
    // 处理生成结果
    router.push({ name: 'practice', params: { questionsId: response.data.id } });
  }).catch(error => {
    // 处理错误
    console.error('生成习题失败:', error);
  }).finally(() => {
    isGenerating.value = false;
  });
}
```

#### 7.1.2 答题练习功能实现

```javascript
// 练习页面核心代码示例
const currentQuestionIndex = ref(0);
const userAnswers = ref([]);
const questions = ref([]);
const isSubmitting = ref(false);
const showResults = ref(false);
const results = ref({});

function submitAnswer() {
  if (isSubmitting.value) return;
  
  isSubmitting.value = true;
  
  axios.post('/api/questions/submit', {
    questionId: questions.value[currentQuestionIndex.value].id,
    answer: userAnswers.value[currentQuestionIndex.value]
  }).then(response => {
    // 处理提交结果
    if (currentQuestionIndex.value < questions.value.length - 1) {
      currentQuestionIndex.value++;
    } else {
      // 所有题目已完成，显示结果
      showResults.value = true;
      loadResults();
    }
  }).catch(error => {
    console.error('提交答案失败:', error);
  }).finally(() => {
    isSubmitting.value = false;
  });
}
```

#### 7.1.3 错题本功能实现

```javascript
// 错题本页面核心代码示例
const selectedKnowledgePoint = ref('all');
const mistakes = ref([]);
const filteredMistakes = computed(() => {
  if (selectedKnowledgePoint.value === 'all') {
    return mistakes.value;
  }
  return mistakes.value.filter(mistake => mistake.knowledgePoint === selectedKnowledgePoint.value);
});

function loadMistakes() {
  axios.get('/api/mistakes').then(response => {
    mistakes.value = response.data;
  }).catch(error => {
    console.error('加载错题失败:', error);
  });
}

function practiceAgain(mistakeId) {
  router.push({ name: 'practice', params: { mistakeId } });
}

function markAsMastered(mistakeId) {
  axios.post('/api/mistakes/mastered', { id: mistakeId }).then(() => {
    loadMistakes(); // 重新加载错题列表
  }).catch(error => {
    console.error('标记为掌握失败:', error);
  });
}
```

### 7.2 后端实现

后端采用Node.js和Express框架开发，使用Sequelize ORM框架与MySQL数据库交互。以下是几个核心功能的实现示例：

#### 7.2.1 用户认证实现

后端使用JWT进行用户认证，通过中间件验证用户身份：

```javascript
// auth.middleware.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userData = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: '认证失败'
    });
  }
};
```

#### 7.2.2 大语言模型集成实现

后端通过服务层封装大语言模型API的调用：

```javascript
// llmService.js
const axios = require('axios');

class LLMSerivce {
  constructor() {
    this.apiKey = process.env.LLM_API_KEY;
    this.apiBaseUrl = process.env.LLM_API_BASE_URL;
  }
  
  async generateQuestions(knowledgePoint, type, count, difficulty) {
    try {
      const prompt = this.generatePrompt(knowledgePoint, type, count, difficulty);
      const response = await axios.post(
        `${this.apiBaseUrl}/chat/completions`,
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 2000
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
          }
        }
      );
      return this.parseQuestions(response.data.choices[0].message.content);
    } catch (error) {
      console.error('生成题目失败:', error);
      throw error;
    }
  }
  
  generatePrompt(knowledgePoint, type, count, difficulty) {
    // 生成提示文本
  }
  
  parseQuestions(content) {
    // 解析生成的题目
  }
}

module.exports = new LLMSerivce();
```

## 8. 用户使用指南

### 8.1 系统概述

AI助学伴侣是一款基于大语言模型的个性化课后习题生成与答疑平台，旨在帮助学生更高效地学习和掌握知识点。系统通过人工智能技术，根据用户输入的知识点和学习需求，自动生成个性化的练习题，并提供智能批改和详细解析功能。

### 8.2 系统运行环境

- **操作系统**：Windows 10/11、macOS、Linux等主流操作系统。
- **浏览器**：Google Chrome 90+、Mozilla Firefox 88+、Apple Safari 14+、Microsoft Edge 90+。
- **网络环境**：稳定的互联网连接，带宽不低于1Mbps。
- **分辨率**：推荐使用1024x768及以上分辨率的显示器。

### 8.3 安装与配置

AI助学伴侣是一款Web应用，无需安装客户端软件，只需通过浏览器访问系统网址即可使用。在浏览器地址栏中输入系统网址：`http://localhost:5173/`（开发环境）或正式部署的网址。

### 8.4 用户注册与登录

#### 8.4.1 用户注册

1. 打开浏览器，输入系统网址。
2. 进入系统首页，点击右上角的"注册"按钮。
3. 在注册页面，填写以下信息：
   - 用户名：设置一个唯一的用户名。
   - 密码：设置登录密码，密码长度至少为6位。
   - 确认密码：再次输入相同的密码。
   - 真实姓名：填写用户的真实姓名。
   - 邮箱（可选）：填写有效的邮箱地址，用于密码找回等功能。
4. 点击"注册"按钮，完成注册。
5. 注册成功后，系统会自动跳转到登录页面。

#### 8.4.2 用户登录

1. 在系统首页或注册成功后自动跳转的登录页面，输入用户名和密码。
2. 勾选"记住我"复选框（可选），下次访问系统时无需再次输入密码。
3. 点击"登录"按钮，进入系统首页。

### 8.5 系统主界面介绍

#### 8.5.1 顶部导航栏

顶部导航栏位于页面顶部，包含系统Logo和名称、全局搜索框、通知图标和用户头像及下拉菜单。

#### 8.5.2 侧边菜单

侧边菜单位于页面左侧，提供主要功能模块的导航，包括首页、生成习题、我的练习、错题本、学习分析、资源中心和系统设置等。

#### 8.5.3 主内容区

主内容区是系统的核心区域，根据用户选择的功能模块显示相应的内容。主内容区包含页面标题、面包屑导航和具体的功能模块内容。

### 8.6 习题生成功能

1. 登录系统后，点击侧边菜单中的"生成习题"选项，进入习题生成页面。
2. 在习题生成页面，设置以下参数：
   - 知识点：在知识点输入框中输入需要练习的知识点或章节名称。
   - 题目类型：从下拉菜单中选择题目类型，可选择"选择题"或"简答题"。
   - 题目数量：通过滑块或数字输入框设置需要生成的题目数量，范围为1-50题。
   - 题目难度：从下拉菜单中选择题目难度，可选择"简单"、"中等"或"困难"。
3. 设置完所有参数后，点击"生成习题"按钮。
4. 系统开始生成习题，显示加载状态。
5. 生成完成后，系统会自动跳转到答题练习页面，显示生成的习题。

### 8.7 答题练习功能

#### 8.7.1 选择题答题

1. 在答题练习页面，查看题目内容和选项。
2. 点击选择你认为正确的选项，选中的选项会有高亮显示。
3. 点击"下一题"按钮，系统会自动保存你的答案并加载下一题。
4. 如果当前是最后一题，点击"提交答案"按钮提交所有答案。

#### 8.7.2 简答题答题

1. 在答题练习页面，查看题目内容。
2. 在答题区域的文本框中输入你的答案。
3. 点击"下一题"按钮，系统会自动保存你的答案并加载下一题。
4. 如果当前是最后一题，点击"提交答案"按钮提交所有答案。

#### 8.7.3 查看练习结果

1. 提交所有答案后，系统会显示练习结果页面。
2. 练习结果页面会显示总题目数和答对题目数、正确率、每道题的答题情况（正确/错误）以及AI生成的题目解析。
3. 用户可以点击每道题查看详细的解析和知识点讲解。

### 8.8 错题本功能

1. 登录系统后，点击侧边菜单中的"错题本"选项，进入错题本页面。
2. 在错题本页面，用户可以查看所有答错的题目列表，列表中显示题目所属知识点、题目类型、答错时间等信息。
3. 在错题本页面左侧，点击知识点筛选器，选择一个或多个知识点，系统会只显示选中知识点的错题。
4. 在错题列表中，点击任意一道错题，系统会显示该错题的详细信息，包括题目内容、用户的答案、正确答案和题目解析。
5. 在错题详情页面，点击"再次练习"按钮，系统会跳转到答题练习页面，只包含该道错题，用户可以重新回答该题。
6. 在错题列表或错题详情页面，点击"标记为掌握"按钮，系统会将该错题从错题本中移除，认为用户已经掌握了该知识点。

## 9. 总结与展望

### 9.1 项目总结

AI助学伴侣项目成功实现了基于大语言模型的个性化课后习题生成与答疑平台，提供了用户管理、习题生成、答题练习、智能批改、错题管理和学习数据分析等核心功能。系统采用前后端分离的架构设计，前端使用Vue 3和Tailwind CSS构建美观易用的用户界面，后端使用Node.js和Express提供高效的API服务，数据库使用MySQL存储用户数据和题目信息。

### 9.2 项目亮点

1. **个性化学习体验**：系统能够根据用户输入的知识点和学习需求，自动生成个性化的练习题，提供定制化的学习体验。
2. **智能化批改与解析**：利用大语言模型技术，系统能够对用户提交的答案进行智能批改，并提供详细的解析和知识点讲解。
3. **高效的错题管理**：自动收录用户答错的题目，并提供筛选、重做和标记为掌握等功能，帮助用户有针对性地复习和巩固知识点。
4. **数据驱动的学习分析**：系统统计用户的学习数据，通过图表等形式直观展示用户的学习进度和成绩分析，帮助用户了解自己的学习情况。
5. **良好的用户体验**：采用现代化的UI设计和响应式布局，提供简洁美观、易用的用户界面，支持不同设备的访问。

### 9.3 未来展望

1. **功能扩展**：未来可以考虑添加更多功能，如教师端管理功能、班级管理功能、学习社区功能等，丰富系统的应用场景。
2. **模型优化**：持续优化大语言模型的调用和处理逻辑，提高题目生成的质量和效率，提供更加准确和个性化的题目解析。
3. **数据安全**：进一步加强系统的数据安全措施，如数据加密传输、定期安全审计等，确保用户数据的安全性和隐私性。
4. **性能优化**：优化系统的性能，提高系统的响应速度和并发处理能力，支持更多用户同时访问系统。
5. **多语言支持**：实现系统的国际化支持，提供多语言切换功能，满足不同地区用户的需求。

AI助学伴侣项目的成功实施，为智能教育领域提供了一个有益的探索和实践。通过不断的优化和完善，相信该系统将能够帮助更多学生提高学习效率，实现个性化学习目标。