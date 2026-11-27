<template>
  <v-card class="mx-auto pa-4" max-width="400">
    <v-card-title>Iniciar sesión</v-card-title>

    <v-form @submit.prevent="entrar">
      <v-text-field v-model="credenciales.email" label="Correo electrónico" type="email" autocomplete="username" />
      <v-text-field v-model="credenciales.password" label="Contraseña" type="password" autocomplete="current-password" />

      <!-- Credenciales incorrectas: 401 de la API -->
      <MensajeError v-if="error" :error="error" class="mb-4" />

      <v-btn type="submit" color="primary" block>Entrar</v-btn>
    </v-form>

    <p class="mt-4 mb-0 text-medium-emphasis">Prueba: <code>ana@documind.test</code> / <code>Ana12345!</code></p>
  </v-card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { normalizarError } from '../api/errores'
import MensajeError from '../components/MensajeError.vue'

const auth = useAuthStore()
const router = useRouter()

const credenciales = reactive({ email: '', password: '' })
const error = ref(null)

async function entrar() {
  error.value = null
  try {
    await auth.login(credenciales)
    router.push({ name: 'documentos' })
  } catch (err) {
    error.value = normalizarError(err)
  }
}
</script>
