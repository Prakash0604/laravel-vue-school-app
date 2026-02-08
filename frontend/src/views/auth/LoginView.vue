<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center">
    <div class="max-w-md w-full">
      <div class="card">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-8">
          Login to Task Manager
        </h2>

        <form @submit.prevent="handleLogin">
          <div class="mb-4">
            <label for="email" class="label">Email Address</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="input"
              placeholder="your@email.com"
              required
            />
          </div>

          <div class="mb-6">
            <label for="password" class="label">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="input"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            :disabled="authStore.loading"
            class="btn-primary w-full mb-4"
          >
            {{ authStore.loading ? 'Logging in...' : 'Login' }}
          </button>

          <div class="text-center">
            <p class="text-sm text-gray-600">
              Don't have an account?
              <RouterLink to="/register" class="text-primary-600 hover:text-primary-700 font-medium">
                Register here
              </RouterLink>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  try {
    await authStore.login(form)
  } catch (error) {
    console.error('Login error:', error)
  }
}
</script>
