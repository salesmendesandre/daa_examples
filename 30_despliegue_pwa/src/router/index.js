import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import DocumentosView from '../views/DocumentosView.vue'

// La vista inicial se importa al principio; las demás, con () => import(...): Vite las separa
// en archivos propios que solo se descargan la primera vez que se visita la ruta
const routes = [
  { path: '/', name: 'documentos', component: DocumentosView },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  // meta.requiresAuth: solo se puede entrar con la sesión iniciada
  { path: '/nuevo', name: 'documento-nuevo', component: () => import('../views/DocumentoNuevoView.vue'), meta: { requiresAuth: true } },
  { path: '/subir', name: 'documento-subir', component: () => import('../views/SubirPdfView.vue'), meta: { requiresAuth: true } },
  { path: '/chat', name: 'chat', component: () => import('../views/ChatView.vue'), meta: { requiresAuth: true } }
]

export const router = createRouter({
  // BASE_URL es el `base` de vite.config.js: las rutas cuelgan de /<repositorio>/ en GitHub Pages
  history: createWebHistory(import.meta.env.BASE_URL),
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
