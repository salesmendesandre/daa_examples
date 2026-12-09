import { createApp, watch } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import { vuetify } from './plugins/vuetify'
import { router } from './router'
import { useAuthStore } from './stores/auth'
import { useTiempoRealStore } from './stores/tiempoReal'

// Pinia antes que el router: la guarda del router usa el store de la sesión
const app = createApp(App).use(vuetify).use(createPinia()).use(router)

// La conexión en tiempo real sigue a la sesión: con token se conecta y sin token se desconecta.
// immediate: true → también al arrancar, si la sesión estaba guardada en localStorage
const auth = useAuthStore()
const tiempoReal = useTiempoRealStore()
watch(
  () => auth.token,
  (token) => {
    if (token) {
      tiempoReal.conectar(token)
    } else {
      tiempoReal.desconectar()
    }
  },
  { immediate: true }
)

app.mount('#app')
