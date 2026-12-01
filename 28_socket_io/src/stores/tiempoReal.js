import { ref } from 'vue'
import { defineStore } from 'pinia'
import { socket } from '../api/socket'

// El tiempo real de toda la aplicación: el estado de la conexión, quién está conectado
// y los mensajes del chat. Se guardan en un store porque los usan varias vistas a la vez.
export const useTiempoRealStore = defineStore('tiempoReal', () => {
  const conectado = ref(false)
  const usuarios = ref([])
  const mensajes = ref([])

  // Eventos de la conexión, que genera la propia librería
  socket.on('connect', () => {
    conectado.value = true
  })
  socket.on('disconnect', () => {
    conectado.value = false
  })

  // Eventos que envía DocuMind
  socket.on('presence:list', (lista) => {
    usuarios.value = lista
  })
  socket.on('chat:history', (historial) => {
    mensajes.value = historial
  })
  socket.on('chat:message', (mensaje) => {
    mensajes.value.push(mensaje)
  })

  // El token viaja en el handshake (socket.auth); el servidor lo comprueba antes de aceptar
  function conectar(token) {
    socket.auth = { token }
    socket.connect()
  }

  function desconectar() {
    socket.disconnect()
    usuarios.value = []
    mensajes.value = []
  }

  // emitWithAck espera la confirmación del servidor: { ok: true } o { ok: false, error }
  async function enviarMensaje(texto) {
    const respuesta = await socket.timeout(5000).emitWithAck('chat:message', { text: texto })
    if (!respuesta.ok) throw new Error(respuesta.error)
  }

  return { conectado, usuarios, mensajes, conectar, desconectar, enviarMensaje }
})
