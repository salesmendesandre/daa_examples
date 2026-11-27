import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import { vuetify } from './plugins/vuetify'
import { router } from './router'

// Pinia antes que el router: la guarda del router usa el store de la sesión
createApp(App).use(vuetify).use(createPinia()).use(router).mount('#app')
