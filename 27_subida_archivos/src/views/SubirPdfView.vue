<template>
  <h1 class="text-headline-large font-weight-bold mb-4">Subir un PDF</h1>

  <v-card class="pa-4">
    <v-form ref="formulario" @submit.prevent="subir">
      <!-- Zona de arrastrar y soltar; con «Elegir archivo» se abre el diálogo del sistema -->
      <v-file-upload
        v-model="archivo"
        accept="application/pdf"
        title="Arrastra aquí un PDF"
        divider-text="o"
        browse-text="Elegir archivo"
        show-size
        :rules="[reglaPdf]"
        :disabled="subiendo"
        class="mb-4"
      />
      <v-text-field v-model="titulo" label="Título (opcional)" :disabled="subiendo" />

      <!-- Progreso del envío: al 100 % el archivo ya ha llegado, pero el servidor aún lo procesa -->
      <div v-if="subiendo" class="mb-4">
        <v-progress-linear :model-value="progreso" color="primary" height="8" rounded />
        <span v-if="progreso < 100" class="text-body-small">Enviando… {{ progreso }} %</span>
        <span v-else class="text-body-small">Archivo enviado. El servidor está extrayendo el texto…</span>
      </div>

      <!-- 201: el documento ya existe en la API -->
      <v-alert v-if="resultado" type="success" variant="tonal" class="mb-4">
        Se ha creado «{{ resultado.document.title }}». Páginas del PDF: {{ resultado.numPages }}.
      </v-alert>

      <!-- 400 (PDF dañado o sin texto), 401, 413 (más de 10 MB), 415 (no es PDF)… -->
      <MensajeError v-if="error" :error="error" class="mb-4" />

      <v-btn type="submit" color="primary" prepend-icon="mdi-cloud-upload" :loading="subiendo">Subir</v-btn>
    </v-form>
  </v-card>
</template>

<script setup>
import { ref, useTemplateRef } from 'vue'
import { subirPdf } from '../api/documents'
import { normalizarError } from '../api/errores'
import MensajeError from '../components/MensajeError.vue'

const archivo = ref(null)
const titulo = ref('')

const progreso = ref(0)
const subiendo = ref(false)
const resultado = ref(null)
const error = ref(null)

// Las mismas reglas que DocuMind (src/config/multer.ts): un PDF de 10 MB como máximo.
// Avisan antes de subir nada, pero no son seguridad: el servidor vuelve a comprobarlo todo
function reglaPdf(valor) {
  if (!valor) return 'Elige un PDF'
  if (valor.type !== 'application/pdf') return 'Solo se admiten archivos PDF'
  if (valor.size > 10 * 1024 * 1024) return 'El PDF no puede superar los 10 MB'
  return true
}

// subirPdf la llama varias veces durante el envío con el porcentaje (de 0 a 100)
function actualizarProgreso(porcentaje) {
  progreso.value = porcentaje
}

const formulario = useTemplateRef('formulario')

async function subir() {
  const { valid } = await formulario.value.validate()
  if (!valid) return

  progreso.value = 0
  subiendo.value = true
  resultado.value = null
  error.value = null
  try {
    resultado.value = await subirPdf(archivo.value, titulo.value.trim(), actualizarProgreso)
  } catch (err) {
    error.value = normalizarError(err)
  } finally {
    subiendo.value = false
  }
}
</script>
