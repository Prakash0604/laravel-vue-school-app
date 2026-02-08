import { defineStore } from 'pinia'
import authService from '@/services/authService'
import router from '@/router'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    currentUser: (state) => state.user
  },

  actions: {
    async register(userData) {
      this.loading = true
      this.error = null
      
      try {
        const data = await authService.register(userData)
        this.token = data.access_token
        this.user = data.user
        
        localStorage.setItem('token', data.access_token)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        toast.success('Registration successful!')
        router.push({ name: 'tasks' })
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async login(credentials) {
      this.loading = true
      this.error = null
      
      try {
        const data = await authService.login(credentials)
        this.token = data.access_token
        this.user = data.user
        
        localStorage.setItem('token', data.access_token)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        toast.success('Login successful!')
        
        const redirect = router.currentRoute.value.query.redirect || '/tasks'
        router.push(redirect)
      } catch (error) {
        this.error = error.response?.data?.error || 'Login failed'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        await authService.logout()
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        toast.info('Logged out successfully')
        router.push({ name: 'login' })
      }
    },

    async fetchUser() {
      try {
        const data = await authService.me()
        this.user = data
        localStorage.setItem('user', JSON.stringify(data))
      } catch (error) {
        console.error('Fetch user error:', error)
        this.logout()
      }
    }
  }
})
