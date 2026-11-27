# Subida de archivos desde Vue

Ejemplo del capítulo 27, **"Subida de archivos desde Vue"**, del libro [Desarrollo de Aplicaciones Avanzadas](https://salesmendesandre.github.io/daa/main/vue/c27_subida_archivos.html). Parte de `26_autenticacion_jwt` y añade una vista para subir un PDF a DocuMind, que extrae su texto y lo guarda como documento.

## Qué repasar antes
- El ejemplo `26_autenticacion_jwt` (sesión, interceptor con el token y guarda de rutas).
- Los formularios con Vuetify y sus reglas (capítulo 23).
- Del bloque de APIs: ingesta de archivos con Multer (capítulo 8).

## Qué incluye el ejemplo
- `src/api/documents.js`: `subirPdf` envía el archivo y el título con `FormData` (`POST /documents/upload-pdf`) e informa del progreso con `onUploadProgress`.
- `src/views/SubirPdfView.vue`: zona de arrastrar y soltar con `<v-file-upload>`, regla de tipo y tamaño, barra de progreso, resultado y errores.
- `src/router/index.js`: nueva ruta `/subir`, protegida con `requiresAuth`.
- `App.vue`: botón «Subir PDF» en la barra cuando hay sesión.

## Cómo ejecutar

1. Arranca el backend DocuMind como se explica en `24_consumir_api/README.md`.

2. En otra terminal, arranca este frontend:

   ```bash
   cd 27_subida_archivos
   cp .env.example .env
   npm install
   npm run dev
   ```

Abre `http://localhost:5173`, entra con un usuario de demostración (**solo para desarrollo local**), por ejemplo `ana@documind.test` / `Ana12345!`, y pulsa «Subir PDF». Hace falta un PDF con texto (no una imagen escaneada); sirve cualquier documento exportado desde un procesador de textos.

Para ver avanzar la barra de progreso, elige en *Network* una limitación de red (*Slow 4G* o *3G*) y sube un PDF de varios MB.
