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

    <LoadingSpinner v-if="loading" />

    <div v-else class="card">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Edit Task</h2>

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
          />
        </div>

        <div class="flex space-x-4">
          <button
            type="submit"
            :disabled="taskStore.loading"
            class="btn-primary flex-1"
          >
            {{ taskStore.loading ? 'Updating...' : 'Update Task' }}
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
import { ref, reactive, onMounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useTaskStore } from '@/stores/task'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const router = useRouter()
const route = useRoute()
const taskStore = useTaskStore()

const loading = ref(true)

const form = reactive({
  title: '',
  description: '',
  status: '',
  priority: '',
  due_date: ''
})

const loadTask = async () => {
  try {
    const task = await taskStore.fetchTaskById(route.params.id)
    form.title = task.title
    form.description = task.description || ''
    form.status = task.status
    form.priority = task.priority
    form.due_date = task.due_date || ''
  } catch (error) {
    console.error('Load task error:', error)
    router.push({ name: 'tasks' })
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  try {
    await taskStore.updateTask(route.params.id, form)
    router.push({ name: 'tasks' })
  } catch (error) {
    console.error('Update task error:', error)
  }
}

onMounted(() => {
  loadTask()
})
</script>
