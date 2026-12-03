import { defineStore } from 'pinia'
import { ref } from 'vue'

const CORRECT_PIN = '231125'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const attempts = ref(0)
  const maxAttempts = 3

  const verifyPin = (pin: string) => {
    if (attempts.value >= maxAttempts) return false
    if (pin === CORRECT_PIN) {
      isAuthenticated.value = true
      if (import.meta.client) localStorage.setItem('anniversary_auth', 'true')
      return true
    }
    attempts.value++
    return false
  }

  const checkAuth = () => {
    if (!import.meta.client) return
    isAuthenticated.value = localStorage.getItem('anniversary_auth') === 'true'
  }

  const logout = () => {
    isAuthenticated.value = false
    if (import.meta.client) localStorage.removeItem('anniversary_auth')
    attempts.value = 0
  }

  return { isAuthenticated, attempts, maxAttempts, verifyPin, checkAuth, logout }
})
