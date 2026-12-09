// Orígenes permitidos para el frontend (por defecto, el servidor de desarrollo de Vite).
// Los comparten Express (cors) y Socket.IO, para que ambos acepten exactamente los mismos.
// Una entrada con * acepta cualquier subdominio: con https://*.github.io, la API admite
// el frontend publicado en GitHub Pages por cualquier usuario (servidor compartido del curso).
export const allowedOrigins: (string | RegExp)[] = (process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean)
  .map(origin =>
    origin.includes("*")
      ? new RegExp("^" + origin.replace(/\./g, "\\.").replace("*", "[a-z0-9-]+") + "$")
      : origin
  );
