import { ConexionDB } from "./clases/ConexionDB";

export function runSingleton() {
  console.log("\n=== SINGLETON: ConexionDB de Inventario ===");

  const db1 = ConexionDB.getInstance("localhost", 5432, "inventario_user");
  db1.connect();

  const db2 = ConexionDB.getInstance();
  db2.connect();

  db2.disconnect();
}
