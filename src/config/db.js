import {
  connectDatabase,
  disconnectDatabase,
  estadoConexion,
  baseDatosConectada
} from "./database.js";

/**
 * Alias de compatibilidad de config/database.js.
 * No abre una segunda conexión: solo reutiliza la configuración central.
 */
export { connectDatabase, disconnectDatabase, estadoConexion, baseDatosConectada };
export default connectDatabase;
