import { apiClient } from './client'

/** POST /auth/login → { token, user: { id, email, fullName, role } } */
export async function iniciarSesion(credenciales) {
  const { data } = await apiClient.post('/auth/login', credenciales)
  return data
}
