import { ref } from 'vue'
import { defineStore } from 'pinia'

import api from '@/services/api'

export const useHealthStore = defineStore('health', () => {
  const status = ref('idle')
  const message = ref('')
  const environment = ref('')

  async function check() {
    status.value = 'loading'
    message.value = ''
    try {
      const { data } = await api.get('/health')
      status.value = data.status === 'ok' ? 'online' : 'offline'
      environment.value = data.environment || ''
    } catch (error) {
      status.value = 'offline'
      message.value = error.message
    }
  }

  return { status, message, environment, check }
})
