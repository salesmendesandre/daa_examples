import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { iniciarSesion } from '../api/auth'

// La sesión: el token y el usuario. También se guardan en localStorage
// para que la sesión siga abierta al recargar la página.
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  const usuario = ref(JSON.parse(localStorage.getItem('usuario')))

  // Hay sesión si están guardados el token y el usuario
  const haySesion = computed(() => token.value !== null && usuario.value !== null)

  // POST /auth/login: si las credenciales son correctas, se guarda la sesión
  async function login(credenciales) {
    const respuesta = await iniciarSesion(credenciales)
    token.value = respuesta.token
    usuario.value = respuesta.user
    localStorage.setItem('token', respuesta.token)
    localStorage.setItem('usuario', JSON.stringify(respuesta.user))
  }

  function logout() {
    token.value = null
    usuario.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  }

  return { token, usuario, haySesion, login, logout }
})
