import api from './api'

export default {
  async register(data) {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  async login(credentials) {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  async logout() {
    const response = await api.post('/auth/logout')
    return response.data
  },

  async me() {
    const response = await api.get('/auth/me')
    return response.data
  },

  async refresh() {
    const response = await api.post('/auth/refresh')
    return response.data
  }
}
