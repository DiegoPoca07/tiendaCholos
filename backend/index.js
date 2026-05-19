import app from "./app.js";
import "./database.js";
import dotenv from "dotenv";
 
dotenv.config();
 
import { config } from "./src/config.js";
 
// Manejador global para promesas rechazadas no capturadas
process.on("unhandledRejection", (reason, promise) => {
  console.error("Promesa rechazada no manejada en:", promise);
  console.error("Razón:", reason);
});
 
async function main() {
  app.listen(config.server.port);
  console.log("Server on port " + config.server.port);
}
 
main();
 