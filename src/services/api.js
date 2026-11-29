import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

function extractMessage(error) {
  const data = error.response?.data
  const detail = data?.detail

  if (typeof detail === 'string') {
    return detail
  }

  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => (typeof item === 'string' ? item : item?.msg))
      .filter(Boolean)
    if (messages.length) {
      return messages.join(' ')
    }
  }

  if (typeof data === 'string' && data) {
    return data
  }

  return error.message || 'Unexpected API error'
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = new Error(extractMessage(error))
    normalized.status = error.response?.status || 0
    return Promise.reject(normalized)
  },
)

export default api
