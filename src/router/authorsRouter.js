// RUTAS DE AUTHORS (todas empiezan con /authors, ver router/index.js)
// Orden de los callbacks: validadores primero -> controlador al final.
const { Router } = require("express");
const { getAuthorsController, getAuthorByIdController } = require("../controllers/authorsController");

const authorsRouter = Router();

authorsRouter.get("/", getAuthorsController);
authorsRouter.get("/:id", getAuthorByIdController);

module.exports = {
    authorsRouter
};
