import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { pinoHttp } from "pino-http";
import swaggerUi from "swagger-ui-express";
import { logger } from "./config/logger.js";
import { allowedOrigins } from "./config/cors.js";
import authRoutes from "./routes/auth.routes.js";
import documentsRoutes from "./routes/documents.routes.js";
import notesRoutes from "./routes/notes.routes.js";
import ragRoutes from "./routes/rag.routes.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";
import openApiSpec from "./docs/openapi.json" with { type: "json" };

export const app = express();

// Detrás de un proxy (nginx), la IP del cliente llega en X-Forwarded-For: sin esto, el límite
// de peticiones contaría a todos los usuarios como si fueran uno solo (la IP del proxy)
if (process.env.TRUST_PROXY) {
  app.set("trust proxy", Number(process.env.TRUST_PROXY));
}

// 1. Cabeceras de seguridad
app.use(helmet());

// 2. CORS: solo los orígenes del frontend (por defecto, el servidor de desarrollo de Vite).
// El JWT viaja en la cabecera Authorization, así que no hacen falta cookies (credentials).
// La lista vive en config/cors.ts porque Socket.IO (src/realtime) usa la misma.
app.use(cors({ origin: allowedOrigins }));

// 3. Logger estructurado
app.use(pinoHttp({ logger }));

// 4. Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  // En un servidor compartido por una clase (todos tras la misma IP) conviene subirlo
  max: Number(process.env.RATE_LIMIT_MAX ?? 200),
  standardHeaders: true,
  legacyHeaders: false
});
app.use("/api/", limiter);

app.use(express.json({ limit: "2mb" }));

// 5. Documentación OpenAPI / Swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

// 6. Endpoint de Salud
app.get("/health", (req, res) => {
  res.json({ status: "ok", app: "DocuMind Master API", version: "1.0.0" });
});

// 7. Rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentsRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/rag", ragRoutes);

// 8. Manejo de 404 y Errores Globales
app.use(notFound);
app.use(errorHandler);
