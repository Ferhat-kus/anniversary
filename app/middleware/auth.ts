export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return

  const authStore = useAuthStore()
  authStore.checkAuth()

  if (!authStore.isAuthenticated && to.path !== '/') {
    return navigateTo('/')
  }
})
