// CREAR Y CONFIGURAR EL SERVIDOR

const express = require("express");

const { router } = require("./router");
const { requestLogger } = require("./middlewares/requestLogger");
const { errorHandler, notFound } = require("./middlewares/errorHandler");
const swaggerUi = require("swagger-ui-express");
const { swaggerDocument } = require("./config/swagger");

const app = express();
// 1- Middlewares globales
app.use(express.json());
app.use(requestLogger);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// 2- Rutas
app.get("/", (req, res) => res.redirect("/api-docs")); // la raiz lleva a la documentacion
app.use(router);
// 3- Al final: ruta no encontrada y manejo de errores centralizado (el orden importa)
app.use(notFound);
app.use(errorHandler);

module.exports = {
    app
};