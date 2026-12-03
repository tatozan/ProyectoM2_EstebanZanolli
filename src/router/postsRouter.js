// RUTAS DE POSTS (todas empiezan con /posts)
const { Router } = require("express");
const { validateId } = require("../middlewares/validateId");
const { validatePost } = require("../middlewares/validatePost");
const {
    getPostsController,
    getPostByIdController,
    getPostsByAuthorController,
    createPostController,
    updatePostController,
    deletePostController
} = require("../controllers/postsController");
const { getCommentsByPostController } = require("../controllers/commentsController");

const postsRouter = Router();

postsRouter.get("/", getPostsController);
postsRouter.get("/author/:authorId", validateId, getPostsByAuthorController);
postsRouter.get("/:id", validateId, getPostByIdController);
postsRouter.get("/:postId/comments",validateId, getCommentsByPostController);
postsRouter.post("/", validatePost, createPostController);
postsRouter.put("/:id", validateId, validatePost, updatePostController);
postsRouter.delete("/:id", validateId,deletePostController);

module.exports = {
    postsRouter
};
