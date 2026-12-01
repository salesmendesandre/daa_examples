import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import DocumentosView from '../views/DocumentosView.vue'
import LoginView from '../views/LoginView.vue'
import DocumentoNuevoView from '../views/DocumentoNuevoView.vue'
import SubirPdfView from '../views/SubirPdfView.vue'
import ChatView from '../views/ChatView.vue'

const routes = [
  { path: '/', name: 'documentos', component: DocumentosView },
  { path: '/login', name: 'login', component: LoginView },
  // meta.requiresAuth: solo se puede entrar con la sesión iniciada
  { path: '/nuevo', name: 'documento-nuevo', component: DocumentoNuevoView, meta: { requiresAuth: true } },
  { path: '/subir', name: 'documento-subir', component: SubirPdfView, meta: { requiresAuth: true } },
  { path: '/chat', name: 'chat', component: ChatView, meta: { requiresAuth: true } }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guarda global: se ejecuta antes de cada navegación
router.beforeEach((to) => {
  const auth = useAuthStore()
  // Ruta protegida y sin sesión: en lugar de entrar, se va al login
  if (to.meta.requiresAuth && !auth.haySesion) {
    return { name: 'login' }
  }
})
