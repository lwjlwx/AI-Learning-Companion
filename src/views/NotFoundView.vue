<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
    <div class="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
      <i class="fa fa-exclamation-triangle text-4xl text-yellow-500"></i>
    </div>
    <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">404</h1>
    <h2 class="text-xl md:text-2xl font-semibold text-gray-700 mb-4">页面不存在</h2>
    <p class="text-gray-600 mb-8 max-w-md">
      抱歉，您访问的页面不存在或已被移除。请检查您输入的网址是否正确，或者返回首页继续浏览。
    </p>
    <router-link to="/" class="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium">
      <i class="fa fa-home mr-2"></i>返回首页
    </router-link>
  </div>
</template>

<script setup>
// 简单的404页面组件，无需额外的脚本逻辑
</script>