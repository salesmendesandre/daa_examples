<template>
  <v-app>
    <v-app-bar density="comfortable">
      <div class="layout d-flex align-center ga-2 px-3">
        <v-icon icon="mdi-robot-outline" color="primary" size="large" />
        <span class="font-weight-bold text-title-large">IA en el navegador</span>
      </div>
    </v-app-bar>

    <v-main>
      <div class="layout pa-3 pa-md-4 d-flex flex-column ga-4">
        <!-- Hasta saber si hay WebGPU no se muestran los modelos -->
        <template v-if="device">
          <v-alert :type="device === 'webgpu' ? 'success' : 'warning'" variant="tonal">
            Los modelos se ejecutarán en
            <strong>{{ device === 'webgpu' ? 'la GPU (WebGPU)' : 'la CPU (WebAssembly)' }}</strong>.
          </v-alert>
          <PreguntaTexto :device="device" />
          <PreguntaImagen :device="device" />
        </template>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { elegirDevice } from './ia/webgpu'
import PreguntaTexto from './components/PreguntaTexto.vue'
import PreguntaImagen from './components/PreguntaImagen.vue'

// 'webgpu' o 'wasm'; null mientras se comprueba
const device = ref(null)

onMounted(async () => {
  device.value = await elegirDevice()
})
</script>

<style scoped>
.layout {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}
</style>
