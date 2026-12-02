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
const { validateId } = require("../middlewares/validateId");
const { validatePost } = require("../middlewares/validatePost");

const postsRouter = Router();

postsRouter.get("/", getPostsController);
postsRouter.get("/author/:authorId", validateId, getPostsByAuthorController);
postsRouter.get("/:id", validateId, getPostByIdController);
postsRouter.post("/", validatePost, createPostController);
postsRouter.put("/:id", validateId, validatePost, updatePostController);
postsRouter.delete("/:id", validateId,deletePostController);

module.exports = {
    postsRouter
};
