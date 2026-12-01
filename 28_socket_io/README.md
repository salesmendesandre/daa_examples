# Tiempo real con Socket.IO en Vue

Ejemplo del capítulo 28, **"Tiempo real con Socket.IO en Vue"**, del libro [Desarrollo de Aplicaciones Avanzadas](https://salesmendesandre.github.io/daa/main/vue/c28_socket_io.html). Parte de `27_subida_archivos` y se conecta por Socket.IO al backend DocuMind para recibir los cambios de documentos en directo y chatear con los demás usuarios conectados.

## Qué repasar antes
- El ejemplo `27_subida_archivos` (sesión con Pinia, guarda de rutas y servicios de la API).
- Del bloque de APIs: Socket.IO en el chat de clase (capítulo 10).

## Qué incluye el ejemplo
- `src/api/socket.js`: el único socket de la aplicación, creado con `autoConnect: false`.
- `src/stores/tiempoReal.js`: store con el estado de la conexión, los usuarios conectados y los mensajes; `conectar(token)`, `desconectar()` y `enviarMensaje(texto)` con confirmación (`emitWithAck`).
- `src/main.js`: conecta al iniciar sesión y desconecta al cerrarla, observando el token.
- `App.vue`: indicador «En línea» / «Sin conexión» y botón «Chat».
- `src/views/DocumentosView.vue`: escucha `documents:created`, `documents:updated` y `documents:deleted`, recarga la tabla y avisa con un `v-snackbar` de los cambios de otros usuarios.
- `src/views/ChatView.vue` y la ruta `/chat`: usuarios conectados, mensajes propios y ajenos, y envío de mensajes.

## Cómo ejecutar

1. Arranca el backend DocuMind como se explica en `24_consumir_api/README.md`.

2. En otra terminal, arranca este frontend:

   ```bash
   cd 28_socket_io
   cp .env.example .env
   npm install
   npm run dev
   ```

Abre `http://localhost:5173` en una ventana normal y en otra de incógnito (las pestañas de un mismo navegador comparten la sesión). Entra con dos usuarios de demostración distintos (**solo para desarrollo local**), por ejemplo `ana@documind.test` / `Ana12345!` y `luis@documind.test` / `Luis12345!`.

Para probarlo: crea un documento con uno de los dos y observa cómo se recarga el listado del otro, y abre el chat en las dos ventanas para enviar mensajes.
