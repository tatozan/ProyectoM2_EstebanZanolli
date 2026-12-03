// RUTAS DE COMMENTS (EXTRA CREDIT, todas empiezan con /comments)
const { Router } = require("express");
const { validateComment } = require("../middlewares/validateComment");
const {
    getCommentsController,
    createCommentController
} = require("../controllers/commentsController");

const commentsRouter = Router();

commentsRouter.get("/", getCommentsController);
commentsRouter.post("/", validateComment, createCommentController);

module.exports = {
    commentsRouter
};
