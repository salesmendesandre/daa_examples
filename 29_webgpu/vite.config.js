import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true })
  ],
  // El worker se genera como módulo ES, igual que el resto de la aplicación
  worker: {
    format: 'es'
  },
  // Transformers.js trae su propio runtime de ONNX: que Vite no lo preempaquete en desarrollo
  optimizeDeps: {
    exclude: ['@huggingface/transformers']
  }
})
