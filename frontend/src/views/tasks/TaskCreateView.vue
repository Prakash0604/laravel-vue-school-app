<template>
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <RouterLink to="/tasks" class="text-primary-600 hover:text-primary-700 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Tasks
      </RouterLink>
    </div>

    <div class="card">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Create New Task</h2>

      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label for="title" class="label">
            Title <span class="text-red-500">*</span>
          </label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            class="input"
            placeholder="Enter task title"
            required
          />
        </div>

        <div class="mb-4">
          <label for="description" class="label">Description</label>
          <textarea
            id="description"
            v-model="form.description"
            rows="4"
            class="input"
            placeholder="Enter task description"
          ></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label for="status" class="label">
              Status <span class="text-red-500">*</span>
            </label>
            <select id="status" v-model="form.status" class="input" required>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label for="priority" class="label">
              Priority <span class="text-red-500">*</span>
            </label>
            <select id="priority" v-model="form.priority" class="input" required>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div class="mb-6">
          <label for="due_date" class="label">Due Date</label>
          <input
            id="due_date"
            v-model="form.due_date"
            type="date"
            class="input"
            :min="minDate"
          />
        </div>

        <div class="flex space-x-4">
          <button
            type="submit"
            :disabled="taskStore.loading"
            class="btn-primary flex-1"
          >
            {{ taskStore.loading ? 'Creating...' : 'Create Task' }}
          </button>
          <RouterLink to="/tasks" class="btn-outline flex-1 text-center">
            Cancel
          </RouterLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/task'

const router = useRouter()
const taskStore = useTaskStore()

const form = reactive({
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  due_date: ''
})

const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const handleSubmit = async () => {
  try {
    await taskStore.createTask(form)
    router.push({ name: 'tasks' })
  } catch (error) {
    console.error('Create task error:', error)
  }
}
</script>
