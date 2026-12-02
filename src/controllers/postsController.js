// CONTROLADORES DEL MODULO POSTS
const {
    getPostsService,
    getPostByIdService,
    getPostsByAuthorService,
    createPostService,
    updatePostService,
    deletePostService
} = require("../services/postsService");

const getPostsController = async (req, res) => {
    const posts = await getPostsService();

    res.status(200).json({
        msg: "Posts encontrados",
        data: posts
    });
};

const getPostByIdController = async (req, res) => {
    const { id } = req.params;
    const post = await getPostByIdService(id);

    res.status(200).json({
        msg: "Post encontrado",
        data: post
    });
};

const getPostsByAuthorController = async (req, res) => {
    const { authorId } = req.params;
    const resultado = await getPostsByAuthorService(authorId); // { author, posts }

    res.status(200).json({
        msg: "Posts del autor encontrados",
        data: resultado
    });
};

const createPostController = async (req, res) => {
    const post = await createPostService(req.body);

    res.status(201).json({
        msg: "Post creado con exito",
        data: post
    });
};

const updatePostController = async (req, res) => {
    const { id } = req.params;
    const post = await updatePostService(id, req.body);
    
    res.status(200).json({
        msg: "Post actualizado con exito",
        data: post
    });
};

const deletePostController = async (req, res) => {
    const { id } = req.params;
    await deletePostService(id);
    res.status(204).send();
};

module.exports = {
    getPostsController,
    getPostByIdController,
    getPostsByAuthorController,
    createPostController,
    updatePostController,
    deletePostController
};
