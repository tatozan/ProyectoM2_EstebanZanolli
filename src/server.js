// CREAR Y CONFIGURAR EL SERVIDOR

const express = require("express");

const { router } = require("./router");
const { requestLogger } = require("./middlewares/requestLogger");
const { errorHandler, notFound } = require("./middlewares/errorHandler");

const app = express();
// 1- Middlewares globales
app.use(express.json());
app.use(requestLogger);
// 2- Rutas
app.use(router);
// 3- Al final: ruta no encontrada y manejo de errores centralizado (el orden importa)
app.use(notFound);
app.use(errorHandler);
module.exports = {
    app
};