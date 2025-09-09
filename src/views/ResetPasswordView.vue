<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
      <h1 class="text-2xl font-bold text-gray-800 mb-4">重置密码</h1>
      <p class="text-gray-600 text-sm mb-6">通过用户名 + 安全问题验证后设置新密码。此流程无需登录。</p>

      <div class="space-y-4" v-if="step===1">
        <label class="block text-sm font-medium text-gray-700">用户名</label>
        <input v-model="username" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="请输入用户名" />
        <button @click="fetchQuestion" class="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md" :disabled="loading || !username">
          <span v-if="loading"><i class="fa fa-circle-o-notch fa-spin mr-2"></i>查询中...</span>
          <span v-else>下一步</span>
        </button>
      </div>

      <div v-else-if="step===2" class="space-y-4">
        <div class="text-sm text-gray-700">安全问题：</div>
        <div class="p-3 bg-gray-50 border border-gray-200 rounded-md">{{ question }}</div>
        <label class="block text-sm font-medium text-gray-700">答案</label>
        <input v-model="answer" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="请输入答案" />
        <div class="grid grid-cols-2 gap-3">
          <button @click="step=1" class="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded-md">上一步</button>
          <button @click="verifyAnswer" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md" :disabled="loading || !answer">
            <span v-if="loading"><i class="fa fa-circle-o-notch fa-spin mr-2"></i>验证中...</span>
            <span v-else>下一步</span>
          </button>
        </div>
      </div>

      <div v-else-if="step===3" class="space-y-4">
        <label class="block text-sm font-medium text-gray-700">新密码</label>
        <input type="password" v-model="newPassword" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="至少6位，包含字母和数字" />
        <label class="block text-sm font-medium text-gray-700">确认新密码</label>
        <input type="password" v-model="confirmPassword" class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="再次输入新密码" />
        <button @click="resetPassword" class="w-full bg-indigo-600 hover:bg-indigo-700 text白 py-2 rounded-md" :disabled="loading || !canSubmit">
          <span v-if="loading"><i class="fa fa-circle-o-notch fa-spin mr-2"></i>提交中...</span>
          <span v-else>提交</span>
        </button>
      </div>

      <div v-else class="text-center text-green-700">
        <i class="fa fa-check-circle mr-1"></i>密码已重置成功！现在可以 <router-link to="/login" class="text-indigo-600 hover:text-indigo-700">去登录</router-link>
      </div>

      <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
// 如果后端提供相应端点，可在此引入 apiService.user.getSecurityQuestion / verifySecurityAnswer / resetPassword

const step = ref(1)
const loading = ref(false)
const error = ref('')

const username = ref('')
const question = ref('')
const answer = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const canSubmit = computed(() => newPassword.value.length >= 6 && /[A-Za-z]/.test(newPassword.value) && /\d/.test(newPassword.value) && confirmPassword.value === newPassword.value)

const mockDB = {
  'demo': { question: '你最喜欢的编程语言是？', answer: 'javascript' },
  'student1': { question: '你的出生城市是？', answer: 'beijing' }
}

const fetchQuestion = async () => {
  error.value = ''
  loading.value = true
  try {
    // TODO: 如果有后端接口，请替换为 API 调用
    const rec = mockDB[username.value.toLowerCase()]
    if (!rec) throw new Error('未找到该用户的安全问题，请联系管理员或使用其它方式重置')
    question.value = rec.question
    step.value = 2
  } catch (e) {
    error.value = e.message || '获取安全问题失败'
  } finally {
    loading.value = false
  }
}

const verifyAnswer = async () => {
  error.value = ''
  loading.value = true
  try {
    // TODO: 如果有后端接口，请替换为 API 调用
    const rec = mockDB[username.value.toLowerCase()]
    if (!rec) throw new Error('用户不存在')
    if (answer.value.trim().toLowerCase() !== rec.answer) throw new Error('答案不正确')
    step.value = 3
  } catch (e) {
    error.value = e.message || '验证失败'
  } finally {
    loading.value = false
  }
}

const resetPassword = async () => {
  error.value = ''
  loading.value = true
  try {
    if (!canSubmit.value) throw new Error('请填写符合规则的新密码并确认一致')
    // TODO: 替换为后端 API 调用，传 username + newPassword
    // await apiService.user.resetPasswordBySecurity({ username: username.value, newPassword: newPassword.value })
    step.value = 4
  } catch (e) {
    error.value = e.message || '重置失败'
  } finally {
    loading.value = false
  }
}
</script> 