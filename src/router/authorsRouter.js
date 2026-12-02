// RUTAS DE AUTHORS (todas empiezan con /authors, ver router/index.js)
// Orden de los callbacks: validadores primero -> controlador al final.
const { Router } = require("express");
const { 
    getAuthorsController, 
    getAuthorByIdController,
    createAuthorController,
    updateAuthorController,
    deleteAuthorController
} = require("../controllers/authorsController");

const authorsRouter = Router();

authorsRouter.get("/", getAuthorsController);
authorsRouter.get("/:id", getAuthorByIdController);

authorsRouter.post("/", createAuthorController);
authorsRouter.put("/:id", updateAuthorController);
authorsRouter.delete("/:id", deleteAuthorController);

module.exports = {
    authorsRouter
};
