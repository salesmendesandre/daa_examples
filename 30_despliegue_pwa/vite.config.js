import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Ruta desde la que se sirve la aplicación: '/' en local y '/<repositorio>/' en GitHub Pages
  // (la variable BASE_PATH la fija el workflow de despliegue)
  base: process.env.BASE_PATH || '/',

  plugins: [
    vue(),
    vuetify({ autoImport: true }),
    VitePWA({
      // Cuando se publica una versión nueva, el service worker se actualiza solo
      registerType: 'autoUpdate',
      // El manifiesto: nombre, colores e iconos de la aplicación instalada
      manifest: {
        name: 'DocuMind',
        short_name: 'DocuMind',
        description: 'Gestor documental del curso DAA',
        lang: 'es',
        theme_color: '#15803d',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // Archivos que se guardan al instalar el service worker (el "app shell"),
        // incluida la fuente de iconos de @mdi/font (.woff2)
        globPatterns: ['**/*.{js,css,html,woff2}'],
        // Cualquier ruta (/nuevo, /chat…) se responde con index.html y la resuelve vue-router
        navigateFallback: 'index.html'
      }
    })
  ]
})
