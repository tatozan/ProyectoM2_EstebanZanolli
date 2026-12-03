// RUTAS DE COMMENTS (EXTRA CREDIT, todas empiezan con /comments)
const { Router } = require("express");
const {
    getCommentsController,
    createCommentController
} = require("../controllers/commentsController");

const commentsRouter = Router();

commentsRouter.get("/", getCommentsController);
commentsRouter.post("/", createCommentController);

module.exports = {
    commentsRouter
};
