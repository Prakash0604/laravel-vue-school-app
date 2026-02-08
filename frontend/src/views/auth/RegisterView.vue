<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center">
    <div class="max-w-md w-full">
      <div class="card">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-8">
          Create an Account
        </h2>

        <form @submit.prevent="handleRegister">
          <div class="mb-4">
            <label for="name" class="label">Full Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              class="input"
              placeholder="John Doe"
              required
            />
          </div>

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

          <div class="mb-4">
            <label for="password" class="label">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="input"
              placeholder="••••••••"
              required
              minlength="6"
            />
          </div>

          <div class="mb-6">
            <label for="password_confirmation" class="label">Confirm Password</label>
            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              class="input"
              placeholder="••••••••"
              required
              minlength="6"
            />
          </div>

          <button
            type="submit"
            :disabled="authStore.loading"
            class="btn-primary w-full mb-4"
          >
            {{ authStore.loading ? 'Creating Account...' : 'Register' }}
          </button>

          <div class="text-center">
            <p class="text-sm text-gray-600">
              Already have an account?
              <RouterLink to="/login" class="text-primary-600 hover:text-primary-700 font-medium">
                Login here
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
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const handleRegister = async () => {
  if (form.password !== form.password_confirmation) {
    alert('Passwords do not match!')
    return
  }

  try {
    await authStore.register(form)
  } catch (error) {
    console.error('Registration error:', error)
  }
}
</script>
