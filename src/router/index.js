import { createRouter, createWebHistory } from 'vue-router'

import {
  dashboardNameForRole,
  loginNameForRole,
  ROLES,
} from '@/constants/roles'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: { name: 'role-select' },
    },
    {
      path: '/setup/admin',
      name: 'setup-admin',
      component: () => import('@/views/AdminSetupView.vue'),
    },
    {
      path: '/select-role',
      name: 'role-select',
      component: () => import('@/views/RoleSelectView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/login/admin',
      name: 'admin-login',
      component: () => import('@/views/AdminLoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/login/student',
      name: 'student-login',
      component: () => import('@/views/StudentLoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/login/faculty',
      name: 'faculty-login',
      component: () => import('@/views/FacultyLoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/admin/dashboard',
      name: 'admin-dashboard',
      component: () => import('@/views/AdminDashboardView.vue'),
      meta: { requiresAuth: true, role: ROLES.ADMINISTRATOR },
    },
    {
      path: '/student/dashboard',
      name: 'student-dashboard',
      component: () => import('@/views/StudentDashboardView.vue'),
      meta: { requiresAuth: true, role: ROLES.STUDENT },
    },
    {
      path: '/faculty/dashboard',
      name: 'faculty-dashboard',
      component: () => import('@/views/FacultyDashboardView.vue'),
      meta: { requiresAuth: true, role: ROLES.FACULTY },
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { publicShell: true },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { publicShell: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'role-select' },
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.setupChecked && !auth.setupError) {
    await auth.checkSetupStatus()
  }

  if (to.name === 'admin-login' && auth.setupRequired === null) {
    await auth.checkSetupStatus({ force: true })
  }

  if (to.name === 'setup-admin') {
    if (auth.setupRequired === true) {
      return true
    }

    if (auth.setupRequired === false) {
      if (!auth.sessionChecked) {
        await auth.fetchMe()
      }
      return auth.user
        ? { name: dashboardNameForRole(auth.user.role) }
        : { name: 'admin-login' }
    }

    return { name: 'role-select' }
  }

  if (to.name === 'admin-login' && auth.setupRequired === true) {
    return { name: 'setup-admin' }
  }

  if (to.meta.requiresAuth) {
    if (!auth.sessionChecked) {
      await auth.fetchMe()
    }
    if (!auth.user) {
      return { name: loginNameForRole(to.meta.role) }
    }
    if (to.meta.role && auth.user.role !== to.meta.role) {
      return { name: dashboardNameForRole(auth.user.role) }
    }
    return true
  }

  if (to.meta.guestOnly) {
    if (!auth.sessionChecked) {
      await auth.fetchMe()
    }
    if (auth.user) {
      return { name: dashboardNameForRole(auth.user.role) }
    }
  }

  return true
})

export default router
