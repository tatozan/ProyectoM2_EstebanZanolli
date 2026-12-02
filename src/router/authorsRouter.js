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
const { validateId } = require("../middlewares/validateId");
const { validateAuthor } = require("../middlewares/validateAuthor");


const authorsRouter = Router();

authorsRouter.get("/", getAuthorsController);
authorsRouter.get("/:id", validateId, getAuthorByIdController);

authorsRouter.post("/", validateAuthor, createAuthorController);
authorsRouter.put("/:id", validateId, validateAuthor, updateAuthorController);
authorsRouter.delete("/:id", validateId, deleteAuthorController);

module.exports = {
    authorsRouter
};
