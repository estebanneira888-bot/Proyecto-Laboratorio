import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Carga siempre Backend/.env, sin importar desde qué carpeta se ejecute el comando.
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const mongoUri = (process.env.MONGODB_URI || "").trim();
const mongoDb = (process.env.MONGODB_DB || "LABFICAT").trim();

export const env = {
  port: Number(process.env.PORT) || 3000,
  mongoUri,
  mongoDb,
  jwtSecret: (process.env.JWT_SECRET || "").trim(),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  clientUrl: process.env.CLIENT_URL || "*",
  uploadDir: process.env.UPLOAD_DIR || "uploads",
  precioPorPrueba: Number(process.env.PRECIO_POR_PRUEBA) || 15000,
  moneda: process.env.MONEDA || "COP",
  resetTokenMinutos: Number(process.env.RESET_TOKEN_MINUTOS) || 30,
  rateLimitVentanaMinutos: Number(process.env.RATE_LIMIT_VENTANA_MINUTOS) || 15,
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 1000,
  rateLimitAuthMax: Number(process.env.RATE_LIMIT_AUTH_MAX) || 50
};

if (!env.mongoUri) {
  throw new Error("Falta configurar MONGODB_URI en el archivo .env");
}

if (!/^mongodb(\+srv)?:\/\//i.test(env.mongoUri)) {
  throw new Error("MONGODB_URI no es válida: debe iniciar con mongodb:// o mongodb+srv://");
}

if (!env.mongoDb) {
  throw new Error("Falta configurar MONGODB_DB en el archivo .env");
}

if (!env.jwtSecret) {
  throw new Error("Falta configurar JWT_SECRET en el archivo .env");
}
