# AI助学伴侣 - 基于大模型的个性化课后习题生成与答疑平台

## 项目简介

AI助学伴侣是一个利用大语言模型API为学生提供个性化课后习题生成与智能答疑的平台。用户输入教材章节或知识点，系统自动生成针对性的练习题，并可对用户提交的答案进行批改和详细解析。

## 核心功能

1. **用户登录/注册** - 提供安全的用户认证系统
2. **个性化习题生成** - 根据输入的知识点动态生成选择题和简答题
3. **答题与智能批改** - 实时反馈答案正误并提供详细解析
4. **错题本功能** - 自动收录错题，方便复习巩固
5. **学习数据统计** - 展示学习进度和成绩分析

## 技术栈

### 前端
- **框架**：Vue 3 + Vite + Vue Router
- **样式**：Tailwind CSS + Font Awesome
- **构建工具**：Vite
- **HTTP请求**：Axios

### 后端（MySQL版本）
- **运行环境**：Node.js
- **Web框架**：Express
- **ORM**：Sequelize
- **数据库**：MySQL
- **认证**：JWT (JSON Web Token)

## 项目结构

```
├── server/              # 后端服务目录
│   ├── src/             # 后端源代码
│   ├── config/          # 后端配置
│   ├── models/          # 数据库模型
│   ├── controllers/     # 控制器
│   ├── routes/          # API路由
│   └── README.md        # 后端说明文档
├── src/                 # 前端源代码目录
│   ├── components/      # 可复用组件
│   ├── views/           # 页面组件
│   ├── router/          # 路由配置
│   ├── services/        # 服务模块
│   ├── App.vue          # 根组件
│   ├── main.js          # 应用入口
│   └── style.css        # 全局样式
├── .gitignore           # Git忽略文件
├── package.json         # 前端项目依赖配置
├── vite.config.js       # Vite配置
└── index.html           # HTML入口文件
```

## 快速开始

### 前提条件

- Node.js (v14.0.0或更高版本)
- MySQL数据库 (v5.7或更高版本)
- npm或yarn

### 安装前端依赖

```bash
npm install
```

### 配置和运行MySQL后端

请参考后端目录中的详细说明：<mcfile name="README.md" path="d:\web03\server\README.md"></mcfile>

简要步骤：

1. 进入后端目录：
```bash
cd server
```

2. 安装后端依赖：
```bash
npm install
```

3. 配置环境变量（编辑`.env`文件）：
```bash
# 数据库配置
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=ai_tutor_db

# 其他配置...
```

4. 初始化数据库：
```bash
node --experimental-modules init-db.js
```

5. 启动后端服务：
```bash
npm run dev
```

### 运行前端开发服务器

在项目根目录下运行：

```bash
npm run dev
```

前端将在 http://localhost:5173 启动
后端API将在 http://localhost:3000/api/v1 启动

### 构建生产版本

```bash
# 构建前端
npm run build

# 构建后的文件将位于 `dist` 目录中
```

## 使用说明

1. **注册/登录** - 首先创建一个账号或使用测试账号登录：
   - 用户名: demo, 密码: demo123
   - 用户名: student1, 密码: 123456

2. **生成习题** - 在"生成习题"页面输入知识点，选择题目类型和难度

3. **开始练习** - 生成习题后，点击"开始练习"按钮进行答题

4. **查看解析** - 提交答案后，系统会自动批改并提供详细解析

5. **复习错题** - 在"错题本"页面查看和复习之前答错的题目

6. **测试MySQL连接** - 访问 http://localhost:5173/test-user-service 页面可以测试数据库连接和功能

## 功能特点

- **完全的MySQL数据库支持**：用户数据、错题记录等全部存储在MySQL数据库中
- **前后端分离架构**：前端Vue 3 + 后端Node.js + Express
- **安全认证**：使用JWT进行用户身份验证
- **完整的API接口**：包含用户、题目、错题等完整的API功能
- **降级处理**：当后端服务不可用时，自动降级到本地存储模式
- **响应式设计**：适配桌面端和移动端
- **现代化UI**：使用Tailwind CSS实现简洁美观的界面

## 注意事项

- 确保MySQL服务器已启动并正确配置
- 默认后端服务端口为3000，请确保该端口未被占用
- 数据库初始化脚本会创建必要的表结构并添加测试用户
- 如需连接真实的大模型API，需要在后端代码中进行配置

## License

MIT