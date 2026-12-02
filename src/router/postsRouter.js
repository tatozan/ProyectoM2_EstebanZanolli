// RUTAS DE POSTS (todas empiezan con /posts)
const { Router } = require("express");

const {
    getPostsController,
    getPostByIdController,
    getPostsByAuthorController,
    createPostController,
    updatePostController,
    deletePostController
} = require("../controllers/postsController");

const postsRouter = Router();

postsRouter.get("/", getPostsController);
postsRouter.get("/author/:authorId", getPostsByAuthorController);
postsRouter.get("/:id", getPostByIdController);
postsRouter.post("/", createPostController);
postsRouter.put("/:id",updatePostController);
postsRouter.delete("/:id", deletePostController);

module.exports = {
    postsRouter
};
