import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const setupRequired = ref(null)
  const setupChecked = ref(false)
  const setupError = ref('')
  const sessionChecked = ref(false)
  const booting = ref(true)

  const isAuthenticated = computed(() => Boolean(user.value))

  async function checkSetupStatus({ force = false } = {}) {
    if (setupChecked.value && !force) {
      return setupRequired.value
    }

    setupError.value = ''
    try {
      const { data } = await api.get('/auth/setup-status')
      setupRequired.value = Boolean(data.setup_required)
      setupChecked.value = true
      return setupRequired.value
    } catch (error) {
      setupRequired.value = null
      setupChecked.value = false
      setupError.value =
        error.status === 0
          ? 'The server is unreachable. Check that the backend is running, then try again.'
          : 'Unable to verify the system setup status. Please try again.'
      return null
    } finally {
      booting.value = false
    }
  }

  async function fetchMe() {
    if (sessionChecked.value) {
      return user.value
    }

    try {
      const { data } = await api.get('/auth/me')
      user.value = data.user
      sessionChecked.value = true
    } catch (error) {
      user.value = null
      if (error.status === 401) {
        sessionChecked.value = true
      }
    }

    return user.value
  }

  async function login(credentials) {
    const { data } = await api.post('/auth/login', credentials)
    user.value = data.user
    sessionChecked.value = true
    return data.user
  }

  async function createInitialAdmin(payload) {
    const { data } = await api.post('/auth/initial-admin-setup', payload)
    setupRequired.value = false
    setupChecked.value = true
    setupError.value = ''
    sessionChecked.value = true
    user.value = data.user
    return data
  }

  async function logout() {
    try {
      await api.post('/auth/logout')
    } finally {
      user.value = null
      sessionChecked.value = true
    }
  }

  function markSetupComplete() {
    setupRequired.value = false
    setupChecked.value = true
    setupError.value = ''
  }

  return {
    user,
    setupRequired,
    setupChecked,
    setupError,
    sessionChecked,
    booting,
    isAuthenticated,
    checkSetupStatus,
    fetchMe,
    login,
    createInitialAdmin,
    logout,
    markSetupComplete,
  }
})
