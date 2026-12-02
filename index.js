// PUNTO DE ENTRADA: conecta la BD, la inicializa y levanta el servidor
const { pool } = require("./src/config/dbConnect.js");
const { PORT } = require("./src/config/envs.js");
const { initializateDb } = require("./src/config/initDb.js");
const { app } = require("./src/server.js");

const startServer = async () => {
    await pool.query("SELECT 1");
    console.log("Conexion BD exitosa");
    await initializateDb();

    app.listen(PORT, () => {
        console.log(`Server listen on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
});
