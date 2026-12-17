import Usuario from "../models/usuario.model.js";
import { connectDatabase, disconnectDatabase } from "../config/database.js";

async function main() {
  const correo = (process.env.ADMIN_CORREO || "").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "";
  const nombre = process.env.ADMIN_NOMBRE || "Administrador";
  if (!correo || !password) throw new Error("Define ADMIN_CORREO y ADMIN_PASSWORD en .env");
  if (password.length < 6) throw new Error("ADMIN_PASSWORD debe tener al menos 6 caracteres.");

  await connectDatabase();
  const existente = await Usuario.findOne({ correo });
  if (existente) {
    existente.rol = "admin";
    existente.activo = true;
    await existente.save();
    console.log(`Usuario ${correo} promovido a admin.`);
  } else {
    await Usuario.create({
      nombre,
      correo,
      tipoUsuario: "interno",
      rol: "admin",
      password
    });
    console.log(`Admin ${correo} creado.`);
  }
  await disconnectDatabase();
}

main().catch(async (error) => {
  console.error(error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});
