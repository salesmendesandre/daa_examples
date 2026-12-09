# Desarrollo de Aplicaciones Avanzadas (DAA) — Código de Ejemplos Prácticos

Repositorio oficial de ejemplos prácticos y proyectos de código de la asignatura **Desarrollo de Aplicaciones Avanzadas (DAA)** (Grado en Ingeniería Informática, Universidad de Salamanca).

Este repositorio acompaña al libro interactivo de la asignatura:
📖 **Libro de la asignatura:** [https://salesmendesandre.github.io/daa/main/](https://salesmendesandre.github.io/daa/main/)

> Este repositorio se va ampliando **semana a semana**, según avanza el curso: solo contiene el código de los capítulos ya impartidos en clase.

---

## 📑 Estructura del Repositorio

El código está organizado de forma modular, con un proyecto independiente por cada capítulo temático:

| Carpeta | Capítulo | Tecnologías Principales |
| :--- | :--- | :--- |
| [`00_fundamentos_javascript/`](./00_fundamentos_javascript/) | Fundamentos de JavaScript | ES6+, Métodos funcionales, `async`/`await`, Closures, Memory Store |
| [`01_fundamentos_express_ts/`](./01_fundamentos_express_ts/) | 1. Fundamentos de APIs y Express 5 | Express 5, TypeScript, Tipado estricto, TSX, CRUD en memoria |
| [`02_diseno_rest_arquitectura/`](./02_diseno_rest_arquitectura/) | 2. Diseño REST y Arquitectura en Capas | Routers, Controllers, Services, In-Memory Repository, Separación de responsabilidades |
| [`03_persistencia_mongodb_mongoose/`](./03_persistencia_mongodb_mongoose/) | 3. Persistencia con MongoDB y Mongoose | MongoDB, Mongoose, Esquemas tipados, Conexión a base de datos, CRUD persistente |
| [`04_validacion_zod_errores/`](./04_validacion_zod_errores/) | 4. Validación con Zod y Manejo de Errores | Zod schemas, Inferencia de tipos (`z.infer`), Middlewares de validación, `AppError`, Manejador global Express 5 |
| [`05_documentacion_openapi_swagger/`](./05_documentacion_openapi_swagger/) | 5. Documentación con OpenAPI / Swagger | Swagger UI Express, OpenAPI 3.0 JSON specification, Documentación interactiva `/api/docs` |
| [`06_seguridad_observabilidad/`](./06_seguridad_observabilidad/) | 6. Seguridad y Observabilidad | Helmet (cabeceras HTTP seguras), CORS, Rate Limiting (`express-rate-limit`), Logger estructurado (Pino) |
| [`07_autenticacion_jwt_roles/`](./07_autenticacion_jwt_roles/) | 7. Autenticación JWT y Roles (RBAC) | Hash de contraseñas (`bcrypt`), Firma y verificación de tokens JWT, Middleware de autenticación Bearer, Control de acceso por roles (`user` / `admin`) |
| [`08_ingesta_archivos_multer_pdf/`](./08_ingesta_archivos_multer_pdf/) | 8. Ingesta de Archivos (Multer y PDF) | Peticiones `multipart/form-data`, Multer (`memoryStorage`), Validación de MIME type con `fileFilter`, Extracción de texto de PDFs (`pdf-parse`) |
| [`09_paginacion_filtros_ordenacion/`](./09_paginacion_filtros_ordenacion/) | 9. Paginación, Filtros y Ordenación | Paginación offset con `Promise.all`, Metadatos de paginación, Whitelist de ordenación, Filtrado por tag y búsqueda |
| [`10_testing_vitest_supertest/`](./10_testing_vitest_supertest/) | 10. Testing de APIs con Vitest y Supertest | Vitest, Supertest, Tests unitarios y de integración HTTP, `app` exportada sin `.listen()`, Almacenamiento en memoria |
| [`11_busqueda_tradicional_semantica/`](./11_busqueda_tradicional_semantica/) | 11. Búsqueda Tradicional vs. Semántica | Búsqueda léxica (índices `$text` en MongoDB), Concepto de Embeddings vectoriales, Similitud Coseno, Búsqueda semántica aproximada |
| [`12_rag_conceptual_puente_frontend/`](./12_rag_conceptual_puente_frontend/) | 12. Arquitectura RAG y Puente Frontend | Pipeline de RAG (Retrieval-Augmented Generation), Ensamblado de prompts con contexto inyectado, Tipos TypeScript compartidos, Cliente HTTP `authenticatedFetch` para Vue 3 |
| [`13_introduccion_vue/`](./13_introduccion_vue/) | 13. Introducción a Vue.js | Vite, Single File Components, `<script setup>`, primer componente |
| [`14_configuracion_componentes/`](./14_configuracion_componentes/) | 14. Configuración y Componentes | Registro de componentes, props, eventos, `v-model` y `defineModel`, herencia de atributos |
| [`15_plantillas_directivas/`](./15_plantillas_directivas/) | 15. Plantillas y Directivas | Interpolación, `v-if`/`v-for`, eventos, slots |
| [`16_options_composition_api/`](./16_options_composition_api/) | 16. Options API vs Composition API | Comparativa de estilos, `ref`/`reactive`, `setup` |
| [`17_ciclo_vida_reactividad/`](./17_ciclo_vida_reactividad/) | 17. Ciclo de Vida y Reactividad | Hooks de ciclo de vida, `computed`, `watch`, listas filtradas |
| [`18_formularios_eventos/`](./18_formularios_eventos/) | 18. Formularios y Eventos | `v-model` en formularios, validación básica, eventos |
| [`19_composables/`](./19_composables/) | 19. Composables | Composables propios (`useContador` y `useRaton` con limpieza en `onUnmounted`) |
| [`20_vue_router/`](./20_vue_router/) | 20. Vue Router | `01`: rutas y `<router-view>`; `02`: rutas con parámetros; `03`: rutas anidadas |
| [`21_pinia/`](./21_pinia/) | 21. Pinia | `01`: *store* de un carrito compartido por dos componentes; `02`: el carrito guardado en `localStorage` |
| [`22_vuetify/`](./22_vuetify/) | 22. Vuetify | Vuetify 4 con `createVuetify`, iconos de Material Design Icons, importación automática con `vite-plugin-vuetify` y `v-snackbar` |
| [`23_vuetify_forms/`](./23_vuetify_forms/) | 23. Formularios con Vuetify y Zod | `<v-form>` y `<v-text-field>` con `rules`, esquema de Zod 4 y `z.coerce.number()` |
| [`24_consumir_api/`](./24_consumir_api/) | 24. Consumir la API REST desde Vue | axios, variables de entorno `VITE_`, `normalizarError` y notas (listar, crear y borrar) en dos vistas de HTML sencillo con Vue Router, sin Vuetify |
| [`25_tabla_paginada/`](./25_tabla_paginada/) | 25. Listados paginados | Documentos en `v-data-table-server`: paginación y orden en el servidor con `v-model` de la tabla y `watch` para repetir la petición |
| [`26_autenticacion_jwt/`](./26_autenticacion_jwt/) | 26. Autenticación JWT en Vue | Login contra DocuMind, store de sesión con Pinia, interceptor de axios que añade el token, guarda de Vue Router y creación de documentos |
| [`27_subida_archivos/`](./27_subida_archivos/) | 27. Subida de archivos desde Vue | `FormData`, progreso con `onUploadProgress`, `<v-file-upload>` y regla de tipo y tamaño |
| [`28_socket_io/`](./28_socket_io/) | 28. Tiempo real con Socket.IO en Vue | `socket.io-client`, una conexión ligada a la sesión, listado en directo con aviso y chat con presencia |
| [`29_webgpu/`](./29_webgpu/) | 29. IA en el navegador con WebGPU | Detección de WebGPU con alternativa en CPU, carga de SmolLM2 (texto) y SmolVLM (imagen) con Transformers.js en Web Workers y preguntas a cada modelo |
| [`30_despliegue_pwa/`](./30_despliegue_pwa/) | 30. Build, despliegue y PWA | `vite build`, rutas bajo demanda, GitHub Pages con Actions y `vite-plugin-pwa` (manifiesto, precaché del *app shell*, uso sin conexión) contra el backend compartido del curso |
| [`backend_documind/`](./backend_documind/) | **Proyecto Final Integrador (DocuMind)** | API REST completa del curso y backend del bloque de Vue: Auth JWT + Roles, MongoDB/Mongoose, subida de PDFs, búsqueda léxica y semántica, RAG con *streaming*, Socket.IO, Zod, OpenAPI/Swagger, Pino y tests con Vitest. Su [`README`](./backend_documind/README.md) explica cómo arrancarlo |
| [`plantilla_vuetify/`](./plantilla_vuetify/) | Plantilla (sin capítulo) | Proyecto base con Vuetify 4 y Vue Router 5: menú arriba con dos rutas, menú lateral en móvil con `useDisplay()` y vistas que se reorganizan con `v-row` y `v-col` |

---

## 🚀 Requisitos Previos e Instalación

### Requisitos
- **Node.js**: Versión 20.19 o superior (recomendado 22.12+ o 24.x; Vite 8, usado en el bloque de Vue, lo exige).
- **npm**: Versión 10.x o superior.

### Instalación de dependencias

El repositorio utiliza **npm workspaces**, lo que permite instalar todas las dependencias de todos los capítulos con un solo comando en la raíz:

```bash
# Desde la raíz de daa_examples/
npm install
```

O bien, puedes entrar directamente a cualquier capítulo y trabajar de manera independiente:

```bash
cd 01_fundamentos_express_ts
npm install
npm run dev
```

### Ejemplos de Vue (carpetas `13` en adelante)

Los capítulos del bloque II son proyectos Vite independientes: **no forman parte de los workspaces de npm**, así que el `npm install` de la raíz no los instala. Los capítulos `14`, `15`, `17` y `18` contienen además un proyecto por subcarpeta. Entra en el que quieras probar:

```bash
cd 14_configuracion_componentes/02_props
npm install
npm run dev
```

Vite abrirá el ejemplo en `http://localhost:5173`. Cada carpeta incluye su propio `README.md` con lo que conviene repasar.

---

## 🛠️ Comandos Globales

Desde la raíz de `daa_examples/`:

- **Verificar tipado TypeScript en todos los proyectos:**
  ```bash
  npm run typecheck
  ```
- **Ejecutar todos los tests:**
  ```bash
  npm run test
  ```
- **Compilar todos los proyectos a JavaScript (`dist/`):**
  ```bash
  npm run build
  ```

---

## 👥 Autores y Docencia

- **André Filipe Sales Mendes** (<andremendes@usal.es> / [GitHub](https://github.com/salesmendesandre)) — Universidad de Salamanca
- **Miguel Puch Paíno** (<mpuchpaino@usal.es> / [GitHub](https://github.com/MiguelPuch)) — Universidad de Salamanca
