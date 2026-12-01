import { io } from 'socket.io-client'

// Socket.IO escucha en el mismo servidor que la API, pero en la raíz (/socket.io), no bajo /api:
// de la URL de la API (http://localhost:3013/api) solo se usa el origen (http://localhost:3013)
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3013/api'
const origen = new URL(apiUrl).origin

// Una única conexión para toda la aplicación. autoConnect: false → no se abre
// hasta llamar a socket.connect(), cuando ya hay sesión y se conoce el token
export const socket = io(origen, { autoConnect: false })
