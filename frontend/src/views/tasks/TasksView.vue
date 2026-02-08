<template>
  <div>
    <!-- Header with Statistics -->
    <div class="mb-8">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 class="text-3xl font-bold text-gray-900 mb-4 md:mb-0">My Tasks</h1>
        <RouterLink to="/tasks/create" class="btn-primary">
          <span class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Create Task
          </span>
        </RouterLink>
      </div>

      <!-- Statistics Cards -->
      <div v-if="statistics" class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div class="card text-center">
          <div class="text-2xl font-bold text-gray-900">{{ statistics.total }}</div>
          <div class="text-sm text-gray-600">Total Tasks</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-yellow-600">{{ statistics.pending }}</div>
          <div class="text-sm text-gray-600">Pending</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-blue-600">{{ statistics.in_progress }}</div>
          <div class="text-sm text-gray-600">In Progress</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-green-600">{{ statistics.completed }}</div>
          <div class="text-sm text-gray-600">Completed</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-red-600">{{ statistics.high_priority }}</div>
          <div class="text-sm text-gray-600">High Priority</div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="label">Search</label>
            <input
              v-model="searchQuery"
              type="text"
              class="input"
              placeholder="Search tasks..."
              @input="handleSearch"
            />
          </div>
          <div>
            <label class="label">Status</label>
            <select v-model="filters.status" @change="applyFilters" class="input">
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label class="label">Priority</label>
            <select v-model="filters.priority" @change="applyFilters" class="input">
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="resetFilters" class="btn-outline w-full">
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="taskStore.loading" />

    <!-- Tasks Grid -->
    <div v-else-if="tasks.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="card text-center py-12">
      <svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
      <p class="text-gray-600 mb-4">Get started by creating your first task!</p>
      <RouterLink to="/tasks/create" class="btn-primary">
        Create Task
      </RouterLink>
    </div>

    <!-- Pagination -->
    <div v-if="pagination.last_page > 1" class="flex justify-center space-x-2">
      <button
        v-for="page in pagination.last_page"
        :key="page"
        @click="changePage(page)"
        :class="[
          'px-4 py-2 rounded-lg font-medium transition-colors duration-200',
          page === pagination.current_page
            ? 'bg-primary-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-100'
        ]"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/task'
import TaskCard from '@/components/TaskCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const router = useRouter()
const taskStore = useTaskStore()

const searchQuery = ref('')
const filters = ref({
  status: '',
  priority: ''
})

const tasks = computed(() => taskStore.getTasks)
const pagination = computed(() => taskStore.pagination)
const statistics = computed(() => taskStore.statistics)

let searchTimeout = null

const handleSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    applyFilters()
  }, 500)
}

const applyFilters = () => {
  taskStore.setFilters({
    search: searchQuery.value,
    ...filters.value
  })
}

const resetFilters = () => {
  searchQuery.value = ''
  filters.value = {
    status: '',
    priority: ''
  }
  taskStore.resetFilters()
}

const handleEdit = (task) => {
  router.push({ name: 'task-edit', params: { id: task.id } })
}

const handleDelete = async (taskId) => {
  if (confirm('Are you sure you want to delete this task?')) {
    await taskStore.deleteTask(taskId)
  }
}

const changePage = (page) => {
  taskStore.fetchTasks(page)
}

onMounted(() => {
  taskStore.fetchTasks()
  taskStore.fetchStatistics()
})
</script>
