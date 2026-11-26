<template>
  <h1 class="text-headline-large font-weight-bold mb-4">Nuevo documento</h1>

  <v-card class="pa-4">
    <v-form @submit.prevent="crear">
      <v-text-field v-model="documento.title" label="Título" />
      <v-textarea v-model="documento.content" label="Contenido" rows="6" />

      <!-- 400 si algún campo no es válido; 401 si el token falta o ha caducado -->
      <MensajeError v-if="error" :error="error" class="mb-4" />

      <v-btn type="submit" color="primary">Crear documento</v-btn>
    </v-form>
  </v-card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { crearDocumento } from '../api/documents'
import { normalizarError } from '../api/errores'
import MensajeError from '../components/MensajeError.vue'

const router = useRouter()

const documento = reactive({ title: '', content: '' })
const error = ref(null)

async function crear() {
  error.value = null
  try {
    // POST /documents: el interceptor añade el token, la vista no tiene que hacer nada
    await crearDocumento(documento)
    router.push({ name: 'documentos' })
  } catch (err) {
    error.value = normalizarError(err)
  }
}
</script>
