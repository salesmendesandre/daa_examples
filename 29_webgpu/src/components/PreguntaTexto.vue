<template>
  <v-card title="Modelo de texto: SmolLM2 360M">
    <v-card-text class="d-flex flex-column ga-3">
      <!-- 1. Cargar el modelo: se descarga la primera vez y después sale de la caché del navegador -->
      <v-btn color="primary" prepend-icon="mdi-download" :loading="cargando" :disabled="cargado" @click="cargar">
        Cargar el modelo
      </v-btn>
      <div v-if="cargando">
        <div class="text-body-small">{{ archivo }}</div>
        <v-progress-linear :model-value="porcentaje" height="8" rounded color="primary" />
      </div>
      <v-alert v-if="cargado" type="success" variant="tonal">
        Modelo cargado en {{ segundosCarga.toFixed(1) }} s.
      </v-alert>

      <!-- 2. Preguntar, en inglés: el idioma con el que se entrenó el modelo -->
      <v-text-field v-model="pregunta" label="Pregunta (en inglés)" />
      <v-btn color="primary" prepend-icon="mdi-send" :loading="pensando" :disabled="!cargado || !pregunta" @click="preguntar">
        Preguntar
      </v-btn>
      <v-alert v-if="respuesta" type="info" variant="tonal">
        {{ respuesta.texto }}
        <div class="text-body-small mt-2">Respuesta en {{ respuesta.segundos.toFixed(1) }} s.</div>
      </v-alert>

      <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

// 'webgpu' o 'wasm': lo decide App.vue al comprobar si hay WebGPU
const props = defineProps({ device: { type: String, required: true } })

const cargando = ref(false)
const cargado = ref(false)
const archivo = ref('')
const porcentaje = ref(0)
const segundosCarga = ref(0)

const pregunta = ref('What is a GPU? Answer in one sentence.')
const pensando = ref(false)
const respuesta = ref(null)
const error = ref(null)

// El modelo se ejecuta en un Web Worker para que la página no se bloquee mientras piensa
const worker = new Worker(new URL('../ia/texto.worker.js', import.meta.url), { type: 'module' })

// Respuestas del worker
worker.onmessage = ({ data }) => {
  if (data.tipo === 'progreso') {
    archivo.value = data.archivo
    porcentaje.value = data.porcentaje
  } else if (data.tipo === 'cargado') {
    cargando.value = false
    cargado.value = true
    segundosCarga.value = data.segundos
  } else if (data.tipo === 'respuesta') {
    pensando.value = false
    respuesta.value = data
  } else if (data.tipo === 'error') {
    cargando.value = false
    pensando.value = false
    error.value = data.mensaje
  }
}

function cargar() {
  cargando.value = true
  error.value = null
  worker.postMessage({ tipo: 'cargar', device: props.device })
}

function preguntar() {
  pensando.value = true
  respuesta.value = null
  error.value = null
  worker.postMessage({ tipo: 'preguntar', pregunta: pregunta.value })
}
</script>
