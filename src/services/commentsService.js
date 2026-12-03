// SERVICIOS DE COMMENTS (EXTRA CREDIT)
const { pool } = require("../config/dbConnect");
const { getPostByIdService } = require("./postsService");

const getCommentsService = async () => {
    const consulta = await pool.query("SELECT * FROM comments ORDER BY id");
    return consulta.rows;
};

// GET /posts/:postId/comments -> comentarios de un post, con el nombre de quien comento
const getCommentsByPostService = async (postId) => {
    await getPostByIdService(postId);

    // JOIN: une cada comment con su author para traer el nombre
    const consulta = await pool.query(
        `SELECT comments.*, authors.name AS author_name
         FROM comments
         JOIN authors ON authors.id = comments.author_id
         WHERE comments.post_id = $1
         ORDER BY comments.id`,
        [postId]
    );
    return consulta.rows;
};

const createCommentService = async ({ content, post_id, author_id }) => {
    const consulta = await pool.query(
        "INSERT INTO comments (content, post_id, author_id) VALUES ($1, $2, $3) RETURNING *",
        [content, post_id, author_id]
    );
    return consulta.rows[0];
};

module.exports = {
    getCommentsService,
    getCommentsByPostService,
    createCommentService
};
