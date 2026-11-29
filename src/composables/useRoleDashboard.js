import { onMounted, ref } from 'vue'

import api from '@/services/api'

export function useRoleDashboard(path) {
  const profile = ref(null)
  const counts = ref(null)
  const loading = ref(true)
  const error = ref('')
  const errorStatus = ref(0)

  async function load() {
    loading.value = true
    error.value = ''
    errorStatus.value = 0

    try {
      const { data } = await api.get(path)
      profile.value = data.user
      counts.value = data.counts || null
    } catch (requestError) {
      error.value =
        requestError.message || 'Unable to load your dashboard right now.'
      errorStatus.value = requestError.status || 0
    } finally {
      loading.value = false
    }
  }

  onMounted(load)

  return { profile, counts, loading, error, errorStatus, reload: load }
}
