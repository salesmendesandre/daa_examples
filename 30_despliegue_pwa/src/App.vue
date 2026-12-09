<template>
  <v-app>
    <v-app-bar density="comfortable">
      <div class="layout d-flex align-center ga-2 px-3">
        <v-icon icon="mdi-book-open-variant" color="primary" size="large" />
        <span class="font-weight-bold text-title-large me-4">DocuMind</span>
        <v-btn :to="{ name: 'documentos' }" variant="text" exact>Documentos</v-btn>

        <v-spacer />

        <!-- Con sesión: crear y subir documentos, el nombre del usuario y «Salir» -->
        <template v-if="auth.haySesion">
          <v-btn :to="{ name: 'documento-nuevo' }" color="primary" prepend-icon="mdi-plus">Nuevo documento</v-btn>
          <v-btn :to="{ name: 'documento-subir' }" variant="outlined" prepend-icon="mdi-cloud-upload">Subir PDF</v-btn>
          <v-btn :to="{ name: 'chat' }" variant="text" prepend-icon="mdi-chat">Chat</v-btn>
          <!-- Estado de la conexión en tiempo real -->
          <v-chip :color="tiempoReal.conectado ? 'success' : 'grey'" size="small" variant="flat">
            {{ tiempoReal.conectado ? 'En línea' : 'Sin conexión' }}
          </v-chip>
          <span class="text-medium-emphasis">{{ auth.usuario.fullName }}</span>
          <v-btn variant="text" prepend-icon="mdi-logout" @click="salir">Salir</v-btn>
        </template>

        <!-- Sin sesión: solo «Entrar» -->
        <v-btn v-else :to="{ name: 'login' }" color="primary" prepend-icon="mdi-login">Entrar</v-btn>
      </div>
    </v-app-bar>

    <v-main>
      <div class="layout pa-3 pa-md-4">
        <RouterView />
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'
import { useTiempoRealStore } from './stores/tiempoReal'

const auth = useAuthStore()
const tiempoReal = useTiempoRealStore()
const router = useRouter()

function salir() {
  auth.logout()
  router.push({ name: 'documentos' })
}
</script>

<style scoped>
.layout {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
}
</style>
