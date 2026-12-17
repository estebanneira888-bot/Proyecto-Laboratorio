import app from "./app.js";
import { env } from "./config/environment.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";

async function iniciarServidor() {
  try {
    await connectDatabase();
    const servidor = app.listen(env.port, () => {
      console.log(`Servidor funcionando en http://localhost:${env.port}`);
    });

    servidor.on("error", (error) => {
      console.error("Error del servidor HTTP:", error.message);
    });

    let cerrando = false;
    const cierre = async (senal) => {
      if (cerrando) return;
      cerrando = true;
      console.log(`\n${senal} recibido. Cerrando servidor...`);

      const forzarCierre = setTimeout(() => process.exit(0), 5000);
      forzarCierre.unref();

      servidor.close(async () => {
        try {
          await disconnectDatabase();
        } finally {
          clearTimeout(forzarCierre);
          process.exit(0);
        }
      });
    };

    process.on("SIGINT", () => cierre("SIGINT"));
    process.on("SIGTERM", () => cierre("SIGTERM"));
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  }
}

process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", error);
});

iniciarServidor();
