# Build, despliegue y PWA

Ejemplo del capítulo 30, **"Build, despliegue y PWA"**, del libro [Desarrollo de Aplicaciones Avanzadas](https://salesmendesandre.github.io/daa/main/vue/c30_despliegue_pwa.html). Parte del ejemplo `28_socket_io` y lo prepara para producción: build con rutas bajo demanda, despliegue en GitHub Pages con GitHub Actions y conversión en una aplicación web progresiva (PWA) instalable cuyo *app shell* funciona sin conexión.

## Qué repasar antes
- El ejemplo `28_socket_io`, del que parte este.
- Las variables de entorno de Vite (`VITE_API_URL`) del capítulo 24.

## Qué incluye el ejemplo
- `vite.config.js`: `base` configurable con `BASE_PATH` y `vite-plugin-pwa` con el manifiesto, la actualización automática (`registerType: 'autoUpdate'`) y el precaché del *app shell*.
- `src/router/index.js`: rutas con carga diferida (`() => import(...)`) y `createWebHistory(import.meta.env.BASE_URL)`.
- `index.html`: icono, `apple-touch-icon` y `theme-color`.
- `public/`: iconos de la aplicación instalada.
- `.github/workflows/deploy.yml`: compila y publica en GitHub Pages; toma la URL de la API de la variable del repositorio `VITE_API_URL` y copia `index.html` como `404.html`.

## Cómo ejecutar

1. Arranca el backend DocuMind como se explica en `24_consumir_api/README.md`. Para probar el build con `vite preview` (puerto 4173), añade su origen a `CORS_ORIGIN` en el `.env` del backend y reinícialo:

   ```bash
   CORS_ORIGIN=http://localhost:5173,http://localhost:4173
   ```

2. Compila y sirve el build de producción:

   ```bash
   cd 30_despliegue_pwa
   cp .env.example .env
   npm install
   npm run build
   npm run preview      # http://localhost:4173
   ```

   El service worker solo se genera en el build: con `npm run dev` la aplicación funciona igual, pero sin PWA.

3. En las herramientas de desarrollo de Chrome, pestaña *Application*, comprueba el manifiesto, el service worker y la caché. Detén `vite preview` y recarga: la aplicación sigue abriendo.

Para simular GitHub Pages en local: `BASE_PATH=/documind/ npm run build` y `BASE_PATH=/documind/ npm run preview` (en PowerShell, `$env:BASE_PATH="/documind/"` antes de cada comando), y abre `http://localhost:4173/documind/`.

## Desplegar en GitHub Pages

El workflow está pensado para un repositorio cuya raíz sea este proyecto. Sube el proyecto a un repositorio nuevo y, en GitHub:
1. **Settings → Pages → Build and deployment → Source**: «GitHub Actions».
2. **Settings → Secrets and variables → Actions → Variables**: crea `VITE_API_URL` con la URL del backend compartido del curso: `https://documind.salesmendes.com/api`.
3. Haz *push* a `main`. La aplicación queda en `https://<usuario>.github.io/<repositorio>/`.

El backend compartido ya tiene HTTPS y admite cualquier `https://<usuario>.github.io`. Crea tu propio usuario con `POST /api/auth/register` desde `https://documind.salesmendes.com/api/docs`, sin usar datos reales: lo que crees lo verán los demás y la base de datos se puede reiniciar.
