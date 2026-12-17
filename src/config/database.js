import mongoose from "mongoose";
import { env } from "./environment.js";

const opcionesConexion = {
  dbName: env.mongoDb,
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  maxPoolSize: 10
};

let eventosRegistrados = false;

function registrarEventos() {
  if (eventosRegistrados) return;
  eventosRegistrados = true;

  mongoose.connection.on("connected", () => {
    console.log(
      `MongoDB conectado | host: ${mongoose.connection.host} | base: ${mongoose.connection.name}`
    );
  });

  mongoose.connection.on("error", (error) => {
    console.error("Error de conexión con MongoDB:", error.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB desconectado.");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("MongoDB reconectado.");
  });
}

/** Estado de la conexión de Mongoose (1 = conectado). */
export function estadoConexion() {
  return mongoose.connection.readyState;
}

/** true cuando la conexión está lista para usarse. */
export function baseDatosConectada() {
  return mongoose.connection.readyState === 1;
}

export async function connectDatabase() {
  registrarEventos();

  // Reutiliza la conexión si ya está abierta.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Si hay una conexión en curso, espera a que termine en lugar de abrir otra.
  if (mongoose.connection.readyState === 2) {
    await mongoose.connection.asPromise();
    return mongoose.connection;
  }

  try {
    await mongoose.connect(env.mongoUri, opcionesConexion);
    return mongoose.connection;
  } catch (error) {
    const detalle = error?.message || String(error);
    throw new Error(
      `No se pudo conectar a MongoDB (base: ${env.mongoDb}). ` +
        "Verifica la URI, el usuario/clave y la lista de IP permitidas en Atlas. " +
        `Detalle: ${detalle}`
    );
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
