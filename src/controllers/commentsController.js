// CONTROLADORES DEL MODULO COMMENTS
const {
    getCommentsService,
    getCommentsByPostService,
    createCommentService
} = require("../services/commentsService");

const getCommentsController = async (req, res) => {
    const comments = await getCommentsService();
    res.status(200).json({
        msg: "Comentarios encontrados",
        data: comments
    });
};

const getCommentsByPostController = async (req, res) => {
    const { postId } = req.params;
    const comments = await getCommentsByPostService(postId);
    res.status(200).json({
        msg: "Comentarios del post encontrados",
        data: comments
    });
};

const createCommentController = async (req, res) => {
    const comment = await createCommentService(req.body);
    res.status(201).json({
        msg: "Comentario creado con exito",
        data: comment
    });
};

module.exports = {
    getCommentsController,
    getCommentsByPostController,
    createCommentController
};
