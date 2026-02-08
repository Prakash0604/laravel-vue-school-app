import { defineStore } from 'pinia'
import taskService from '@/services/taskService'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    currentTask: null,
    statistics: null,
    loading: false,
    error: null,
    pagination: {
      current_page: 1,
      per_page: 10,
      total: 0,
      last_page: 1
    },
    filters: {
      search: '',
      status: '',
      priority: '',
      sort_by: 'created_at',
      sort_order: 'desc'
    }
  }),

  getters: {
    getTasks: (state) => state.tasks,
    getTaskById: (state) => (id) => state.tasks.find(task => task.id === id),
    isLoading: (state) => state.loading
  },

  actions: {
    async fetchTasks(page = 1) {
      this.loading = true
      this.error = null
      
      try {
        const params = {
          page,
          per_page: this.pagination.per_page,
          ...this.filters
        }
        
        const response = await taskService.getAll(params)
        this.tasks = response.data
        this.pagination = {
          current_page: response.meta.current_page,
          per_page: response.meta.per_page,
          total: response.meta.total,
          last_page: response.meta.last_page
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch tasks'
        toast.error(this.error)
      } finally {
        this.loading = false
      }
    },

    async fetchTaskById(id) {
      this.loading = true
      this.error = null
      
      try {
        const response = await taskService.getById(id)
        this.currentTask = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch task'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async createTask(taskData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await taskService.create(taskData)
        toast.success(response.message || 'Task created successfully!')
        await this.fetchTasks()
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create task'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateTask(id, taskData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await taskService.update(id, taskData)
        toast.success(response.message || 'Task updated successfully!')
        await this.fetchTasks(this.pagination.current_page)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update task'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteTask(id) {
      this.loading = true
      this.error = null
      
      try {
        const response = await taskService.delete(id)
        toast.success(response.message || 'Task deleted successfully!')
        await this.fetchTasks(this.pagination.current_page)
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete task'
        toast.error(this.error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchStatistics() {
      try {
        this.statistics = await taskService.getStatistics()
      } catch (error) {
        console.error('Failed to fetch statistics:', error)
      }
    },

    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
      this.fetchTasks(1)
    },

    resetFilters() {
      this.filters = {
        search: '',
        status: '',
        priority: '',
        sort_by: 'created_at',
        sort_order: 'desc'
      }
      this.fetchTasks(1)
    }
  }
})
