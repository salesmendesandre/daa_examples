<template>
  <h1 class="text-headline-large font-weight-bold mb-4">Chat</h1>

  <v-card class="pa-4 d-flex flex-column ga-4">
    <!-- Presencia: quién está conectado ahora mismo -->
    <div>
      <div class="text-body-medium text-medium-emphasis mb-2">Conectados ({{ tiempoReal.usuarios.length }})</div>
      <div class="d-flex flex-wrap ga-2">
        <v-chip v-for="usuario in tiempoReal.usuarios" :key="usuario.id" size="small" prepend-icon="mdi-account">
          {{ usuario.fullName }}
        </v-chip>
      </div>
    </div>

    <!-- Mensajes: los propios a la derecha y los de los demás a la izquierda -->
    <div class="mensajes d-flex flex-column ga-2">
      <p v-if="tiempoReal.mensajes.length === 0" class="text-medium-emphasis">Todavía no hay mensajes.</p>
      <div
        v-for="mensaje in tiempoReal.mensajes"
        :key="mensaje.id"
        class="burbuja"
        :class="esPropio(mensaje) ? 'propio' : 'ajeno'"
      >
        <div class="text-body-small font-weight-bold">{{ esPropio(mensaje) ? 'Yo' : mensaje.user.fullName }}</div>
        <!-- {{ }} escapa el texto: un mensaje con HTML se muestra como texto, no se ejecuta -->
        <div>{{ mensaje.text }}</div>
      </div>
    </div>

    <!-- Mensaje rechazado por el servidor (vacío, demasiado largo…) o sin confirmación -->
    <v-alert v-if="error" type="warning" variant="tonal">{{ error }}</v-alert>

    <v-form class="d-flex ga-2" @submit.prevent="enviar">
      <v-text-field
        v-model="texto"
        label="Mensaje"
        maxlength="500"
        hide-details
        :disabled="!tiempoReal.conectado"
      />
      <v-btn type="submit" color="primary" :loading="enviando" :disabled="!tiempoReal.conectado">Enviar</v-btn>
    </v-form>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTiempoRealStore } from '../stores/tiempoReal'

const auth = useAuthStore()
const tiempoReal = useTiempoRealStore()

const texto = ref('')
const enviando = ref(false)
const error = ref(null)

function esPropio(mensaje) {
  return mensaje.user.id === auth.usuario?.id
}

async function enviar() {
  enviando.value = true
  error.value = null
  try {
    // No se añade el mensaje a la lista: llega por 'chat:message', igual que los de los demás
    await tiempoReal.enviarMensaje(texto.value)
    texto.value = ''
  } catch (err) {
    error.value = err.message
  } finally {
    enviando.value = false
  }
}
</script>

<style scoped>
.mensajes {
  max-height: 50vh;
  overflow-y: auto;
}
.burbuja {
  max-width: 75%;
  padding: 6px 12px;
  border-radius: 12px;
}
.propio {
  align-self: flex-end;
  background: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
}
.ajeno {
  align-self: flex-start;
  background: rgb(var(--v-theme-on-surface), 0.08);
}
</style>
