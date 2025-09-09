# AI助学伴侣平台 - 后端服务

这是AI助学伴侣平台的后端服务，使用Node.js、Express和MySQL数据库构建。

## 技术栈

- **运行环境**：Node.js
- **Web框架**：Express
- **ORM**：Sequelize
- **数据库**：MySQL
- **认证**：JWT (JSON Web Token)
- **API文档**：待实现

## 项目结构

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
├── .env                  # 环境变量配置
├── package.json          # 项目依赖
├── init-db.js            # 数据库初始化脚本
└── README.md             # 项目说明文档
```

## 快速开始

### 前提条件

- Node.js (v14.0.0或更高版本)
- MySQL数据库 (v5.7或更高版本)
- npm或yarn

### 配置步骤

1. **安装依赖**

```bash
cd server
npm install
```

2. **配置环境变量**

编辑 `.env` 文件，根据您的MySQL配置修改以下内容：

```env
# 数据库配置
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=ai_tutor_db

# JWT配置
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# 服务器配置
PORT=3000
HOST=localhost

# API配置
API_PREFIX=/api/v1
```

3. **初始化数据库**

确保MySQL服务器已启动，然后运行数据库初始化脚本：

```bash
node --experimental-modules init-db.js
```

这个脚本会：
- 创建必要的表结构
- 添加两个测试用户：
  - 用户名: demo, 密码: demo123
  - 用户名: student1, 密码: 123456

### 运行服务

```bash
# 开发模式（使用nodemon自动重启）
npm run dev

# 生产模式
npm start
```

服务器启动后，您可以通过以下地址访问API：
- 基础URL: http://localhost:3000/api/v1
- 健康检查: http://localhost:3000/api/v1/health

## API端点

### 用户相关
- `POST /api/v1/users/register` - 用户注册
- `POST /api/v1/users/login` - 用户登录
- `GET /api/v1/users/current` - 获取当前用户信息（需要登录）
- `PUT /api/v1/users/current` - 更新用户信息（需要登录）
- `PUT /api/v1/users/change-password` - 更改密码（需要登录）

### 题目相关
- `POST /api/v1/questions/generate` - 生成题目（可以匿名访问）
- `GET /api/v1/questions/generated` - 获取用户生成的题目列表（需要登录）
- `DELETE /api/v1/questions/generated/:id` - 删除生成的题目（需要登录）

### 错题相关
- `POST /api/v1/mistakes` - 添加错题（需要登录）
- `GET /api/v1/mistakes` - 获取用户的错题列表（需要登录）
- `GET /api/v1/mistakes/:id` - 获取单个错题详情（需要登录）
- `DELETE /api/v1/mistakes/:id` - 删除单个错题（需要登录）
- `DELETE /api/v1/mistakes` - 清空用户错题本（需要登录）
- `GET /api/v1/mistakes/knowledge-points` - 获取用户的知识点列表（需要登录）

## 数据库表结构

### users表
- `id` - 主键
- `username` - 用户名（唯一）
- `password` - 密码（加密存储）
- `fullName` - 姓名
- `email` - 邮箱
- `role` - 角色（默认为'student'）
- `createdAt` - 创建时间
- `updatedAt` - 更新时间

### mistakes表
- `id` - 主键
- `userId` - 用户ID（外键）
- `knowledgePoint` - 知识点
- `questionContent` - 题目内容
- `questionType` - 题目类型（multipleChoice或shortAnswer）
- `options` - 选项（JSON格式）
- `correctAnswer` - 正确答案
- `userAnswer` - 用户答案
- `explanation` - 解析说明
- `createdAt` - 创建时间
- `updatedAt` - 更新时间

### questions表
- `id` - 主键
- `userId` - 用户ID（外键，可为空）
- `knowledgePoint` - 知识点
- `content` - 题目内容
- `type` - 题目类型（multipleChoice或shortAnswer）
- `options` - 选项（JSON格式）
- `correctAnswer` - 正确答案
- `explanation` - 解析说明
- `difficulty` - 难度级别（easy、medium或hard）
- `isGenerated` - 是否为AI生成（布尔值）
- `createdAt` - 创建时间
- `updatedAt` - 更新时间

## 安全注意事项
- 密码使用bcrypt进行加密存储
- 使用JWT进行身份验证
- 敏感信息（如数据库密码、JWT密钥）存储在环境变量中

## 开发说明
- 所有代码使用ES模块（import/export）
- 错误处理采用try/catch结构
- 所有API响应采用统一格式：{ success: boolean, message?: string, data?: any }

## 部署建议
- 在生产环境中使用HTTPS
- 定期备份数据库
- 使用PM2等进程管理器来管理Node.js应用