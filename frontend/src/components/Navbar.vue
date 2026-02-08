<template>
  <nav class="bg-white shadow-lg">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center space-x-8">
          <RouterLink to="/tasks" class="text-2xl font-bold text-primary-600">
            Task Manager
          </RouterLink>
          
          <div class="hidden md:flex space-x-4">
            <RouterLink 
              to="/tasks" 
              class="nav-link"
              active-class="text-primary-600 border-b-2 border-primary-600"
            >
              Tasks
            </RouterLink>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <span class="text-gray-700 hidden md:inline">
            {{ user?.name }}
          </span>
          <button 
            @click="handleLogout" 
            class="btn-outline text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.currentUser)

const handleLogout = () => {
  authStore.logout()
}
</script>

<style scoped>
.nav-link {
  @apply text-gray-600 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors duration-200;
}
</style>
