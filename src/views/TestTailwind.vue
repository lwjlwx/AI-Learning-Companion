<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-center text-gray-800 mb-8">
        Tailwind CSS 样式测试页面
      </h1>
      
      <!-- 测试卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <!-- 卡片1 -->
        <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div class="flex items-center mb-4">
            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <i class="fa fa-info text-blue-500"></i>
            </div>
            <h2 class="text-xl font-semibold text-gray-800">信息卡片</h2>
          </div>
          <p class="text-gray-600">这是一个带有图标、标题和描述的信息卡片，使用了圆角、阴影和过渡效果。</p>
        </div>
        
        <!-- 卡片2 -->
        <div class="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white hover:shadow-xl transition-shadow">
          <div class="flex items-center mb-4">
            <div class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
              <i class="fa fa-star text-white"></i>
            </div>
            <h2 class="text-xl font-semibold">渐变卡片</h2>
          </div>
          <p>这是一个带有渐变背景的卡片，使用了半透明背景的图标容器。</p>
        </div>
      </div>
      
      <!-- 测试按钮 -->
      <div class="mb-12">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">按钮样式测试</h2>
        <div class="flex flex-wrap gap-4">
          <button class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
            主要按钮
          </button>
          <button class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            成功按钮
          </button>
          <button class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
            危险按钮
          </button>
          <button class="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors">
            普通按钮
          </button>
          <button class="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
            边框按钮
          </button>
          <button class="px-6 py-3 bg-indigo-600 text-white rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1">
            大圆角按钮
          </button>
        </div>
      </div>
      
      <!-- 测试表单元素 -->
      <div class="mb-12 bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">表单元素测试</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">文本输入框</label>
            <input type="text" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="请输入内容">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">密码输入框</label>
            <input type="password" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="请输入密码">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">选择框</label>
            <select class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
              <option>选项 1</option>
              <option>选项 2</option>
              <option>选项 3</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">多行文本框</label>
            <textarea rows="4" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="请输入多行内容"></textarea>
          </div>
          <div class="flex items-center space-x-2">
            <input type="checkbox" id="checkbox" class="rounded text-indigo-600 focus:ring-indigo-500">
            <label for="checkbox" class="text-gray-700">复选框</label>
          </div>
          <div class="flex items-center space-x-2">
            <input type="radio" id="radio1" name="radio" class="text-indigo-600 focus:ring-indigo-500">
            <label for="radio1" class="text-gray-700">单选按钮 1</label>
          </div>
          <div class="flex items-center space-x-2">
            <input type="radio" id="radio2" name="radio" class="text-indigo-600 focus:ring-indigo-500">
            <label for="radio2" class="text-gray-700">单选按钮 2</label>
          </div>
        </div>
      </div>
      
      <!-- 测试表格 -->
      <div class="mb-12">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">表格样式测试</h2>
        <div class="overflow-x-auto">
          <table class="min-w-full bg-white rounded-lg overflow-hidden shadow">
            <thead class="bg-gray-100 text-gray-700">
              <tr>
                <th class="py-3 px-4 text-left">ID</th>
                <th class="py-3 px-4 text-left">名称</th>
                <th class="py-3 px-4 text-left">状态</th>
                <th class="py-3 px-4 text-left">操作</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="py-3 px-4">1</td>
                <td class="py-3 px-4">张三</td>
                <td class="py-3 px-4"><span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">活跃</span></td>
                <td class="py-3 px-4">
                  <button class="text-indigo-600 hover:text-indigo-800 mr-2">编辑</button>
                  <button class="text-red-600 hover:text-red-800">删除</button>
                </td>
              </tr>
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="py-3 px-4">2</td>
                <td class="py-3 px-4">李四</td>
                <td class="py-3 px-4"><span class="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">待审核</span></td>
                <td class="py-3 px-4">
                  <button class="text-indigo-600 hover:text-indigo-800 mr-2">编辑</button>
                  <button class="text-red-600 hover:text-red-800">删除</button>
                </td>
              </tr>
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="py-3 px-4">3</td>
                <td class="py-3 px-4">王五</td>
                <td class="py-3 px-4"><span class="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">禁用</span></td>
                <td class="py-3 px-4">
                  <button class="text-indigo-600 hover:text-indigo-800 mr-2">编辑</button>
                  <button class="text-red-600 hover:text-red-800">删除</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- 测试徽章和标签 -->
      <div class="mb-12">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">徽章和标签测试</h2>
        <div class="flex flex-wrap gap-2">
          <span class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">蓝色徽章</span>
          <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">绿色徽章</span>
          <span class="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">红色徽章</span>
          <span class="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">黄色徽章</span>
          <span class="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">紫色徽章</span>
          <span class="px-2 py-1 text-xs font-medium bg-pink-100 text-pink-800 rounded-full">粉色徽章</span>
          <span class="px-3 py-1 text-sm font-medium bg-gray-200 text-gray-800 rounded">灰色标签</span>
          <span class="px-3 py-1 text-sm font-medium bg-indigo-600 text-white rounded-full">靛蓝标签</span>
        </div>
      </div>
      
      <!-- 测试进度条 -->
      <div class="mb-12">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">进度条测试</h2>
        <div class="space-y-4">
          <div>
            <div class="flex justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">基础进度条</span>
              <span class="text-sm font-medium text-gray-700">75%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-indigo-600 h-2.5 rounded-full" style="width: 75%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">不同颜色进度条</span>
              <span class="text-sm font-medium text-gray-700">50%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-green-500 h-2.5 rounded-full" style="width: 50%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">较细进度条</span>
              <span class="text-sm font-medium text-gray-700">25%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-1">
              <div class="bg-red-500 h-1 rounded-full" style="width: 25%"></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 测试提示框 -->
      <div class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">提示框测试</h2>
        <div class="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md">
          <div class="flex">
            <div class="flex-shrink-0">
              <i class="fa fa-info-circle text-blue-500"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm">这是一个信息提示框，用于显示一般信息。</p>
            </div>
          </div>
        </div>
        <div class="bg-green-50 border-l-4 border-green-500 text-green-700 p-4 rounded-md">
          <div class="flex">
            <div class="flex-shrink-0">
              <i class="fa fa-check-circle text-green-500"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm">这是一个成功提示框，用于显示操作成功的信息。</p>
            </div>
          </div>
        </div>
        <div class="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md">
          <div class="flex">
            <div class="flex-shrink-0">
              <i class="fa fa-exclamation-triangle text-yellow-500"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm">这是一个警告提示框，用于显示需要注意的信息。</p>
            </div>
          </div>
        </div>
        <div class="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
          <div class="flex">
            <div class="flex-shrink-0">
              <i class="fa fa-times-circle text-red-500"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm">这是一个错误提示框，用于显示错误信息。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 简单的测试页面，用于验证Tailwind CSS样式是否正常工作
</script>