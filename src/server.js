// CREAR Y CONFIGURAR EL SERVIDOR

const express = require("express");

const { router } = require("./router");
const { requestLogger } = require("./middlewares/requestLogger");

const app = express();
// 1- Middlewares globales
app.use(express.json());
app.use(requestLogger);
// 2- Rutas
app.use(router);

module.exports = {
    app
};