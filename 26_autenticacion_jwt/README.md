# Autenticación JWT en Vue

Ejemplo del capítulo 26, **"Autenticación JWT en Vue"**, del libro [Desarrollo de Aplicaciones Avanzadas](https://salesmendesandre.github.io/daa/main/vue/c26_autenticacion_jwt.html). Parte de `25_tabla_paginada` y añade el inicio de sesión contra DocuMind y la creación de documentos, que exige el token.

## Qué repasar antes
- Los ejemplos `24_consumir_api` (cliente axios, servicios, `normalizarError`) y `25_tabla_paginada` (tabla paginada).
- Vue Router (capítulo 20) y Pinia (capítulo 21).
- Del bloque de APIs: autenticación con JWT (capítulo 7).

## Qué incluye el ejemplo
- `src/api/auth.js`: `iniciarSesion` (`POST /auth/login`).
- `src/stores/auth.js`: store de Pinia con el token y el usuario, guardados también en `localStorage`; acciones `login` y `logout`.
- `src/api/client.js`: un interceptor de petición añade `Authorization: Bearer <token>` a todas las peticiones.
- `src/router/index.js`: tres rutas (`/`, `/login` y `/nuevo`) y una guarda que manda al login si se entra en `/nuevo` sin sesión.
- `LoginView.vue`: formulario de inicio de sesión; muestra el 401 si las credenciales son incorrectas.
- `DocumentoNuevoView.vue`: formulario para crear un documento (`POST /documents`), que solo funciona con el token.
- `App.vue`: la barra cambia según haya sesión («Nuevo documento», el nombre y «Salir») o no («Entrar»).

## Cómo ejecutar

1. Arranca el backend DocuMind como se explica en `24_consumir_api/README.md`.

2. En otra terminal, arranca este frontend:

   ```bash
   cd 26_autenticacion_jwt
   cp .env.example .env
   npm install
   npm run dev
   ```

Abre `http://localhost:5173` y entra con un usuario de demostración (**solo para desarrollo local**): `ana@documind.test` / `Ana12345!`, `luis@documind.test` / `Luis12345!` o `admin@documind.test` / `Admin1234!`. En la pestaña *Network* se ve la cabecera `Authorization` de cada petición, y en *Application → Local Storage*, las claves `token` y `usuario`.
