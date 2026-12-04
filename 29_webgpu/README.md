# IA en el navegador con WebGPU

Ejemplo del capítulo 29, **"IA en el navegador con WebGPU"**, del libro [Desarrollo de Aplicaciones Avanzadas](https://salesmendesandre.github.io/daa/main/vue/c29_webgpu.html). Es una aplicación Vite + Vue 3 + Vuetify **sin backend** que carga dos modelos con Transformers.js y les hace preguntas, todo dentro del navegador: SmolLM2 360M, de texto, y SmolVLM 256M, que responde sobre una imagen.

## Qué repasar antes
- Vuetify (capítulo 22) y `async`/`await`.

## Requisitos del navegador
- Con WebGPU (Chrome o Edge 113+, Safari 26, Firefox 141+ en Windows), los modelos se ejecutan en la GPU. Sin WebGPU, se ejecutan en la CPU con WebAssembly, más despacio.
- **Contexto seguro**: abre la aplicación desde `http://localhost` o HTTPS. Desde la IP de la red local (`http://192.168...`), `navigator.gpu` no existe.
- La primera carga de cada modelo descarga unos 270 MB, que se guardan en la caché del navegador.

## Qué incluye el ejemplo
- `src/ia/webgpu.js`: `elegirDevice()` devuelve `'webgpu'` si hay una GPU utilizable y `'wasm'` si no.
- `src/ia/texto.worker.js`: Web Worker que carga SmolLM2 con `pipeline('text-generation')` y responde a preguntas de texto.
- `src/ia/imagen.worker.js`: Web Worker que carga SmolVLM (procesador y modelo) y responde a preguntas sobre una imagen.
- `src/components/PreguntaTexto.vue` y `src/components/PreguntaImagen.vue`: botón de carga con barra de progreso, pregunta en inglés y respuesta.
- `src/App.vue`: indica si los modelos se ejecutan en la GPU o en la CPU y muestra los dos componentes.

## Cómo ejecutar
```bash
npm install
npm run dev
```

Abre `http://localhost:5173` (o el puerto que indique Vite), pulsa «Cargar el modelo» en la tarjeta que quieras probar y después «Preguntar».
