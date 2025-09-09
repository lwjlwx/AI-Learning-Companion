import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import GenerateView from '../views/GenerateView.vue'
import PracticeView from '../views/PracticeView.vue'
import MistakesView from '../views/MistakesView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import TestUserService from '../views/TestUserService.vue'
import TestTailwind from '../views/TestTailwind.vue'
import ProfileView from '../views/ProfileView.vue'
import ChangePasswordView from '../views/ChangePasswordView.vue'
import StudyRecordsView from '../views/StudyRecordsView.vue'
import ResetPasswordView from '../views/ResetPasswordView.vue'

// 路由守卫
const requireAuth = (to, from, next) => {
  const user = localStorage.getItem('user')
  if (user) {
    next()
  } else {
    next('/login')
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      beforeEnter: requireAuth
    },
    {
      path: '/test-user-service',
      name: 'testUserService',
      component: TestUserService
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView
    },
    {
      path: '/reset-password',
      name: 'resetPassword',
      component: ResetPasswordView
    },
    {
      path: '/generate',
      name: 'generate',
      component: GenerateView,
      beforeEnter: requireAuth
    },
    {
      path: '/practice',
      name: 'practice',
      component: PracticeView,
      beforeEnter: requireAuth
    },
    {
      path: '/mistakes',
      name: 'mistakes',
      component: MistakesView,
      beforeEnter: requireAuth
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView
    },
    {
      path: '/change-password',
      name: 'changePassword',
      component: ChangePasswordView,
      beforeEnter: requireAuth
    },
    {
      path: '/records',
      name: 'records',
      component: StudyRecordsView,
      beforeEnter: requireAuth
    },
    {
      path: '/test-tailwind',
      name: 'testTailwind',
      component: TestTailwind
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView
    }
  ]
})

export default router