// SERVICIOS DE POSTS
const { pool } = require("../config/dbConnect");
const { getAuthorByIdService } = require("./authorsService");

const getPostsService = async () => {
    const consulta = await pool.query("SELECT * FROM posts ORDER BY id");
    return consulta.rows;
};

const getPostByIdService = async (id) => {
    const consulta = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);

    if (consulta.rows.length === 0) {
        const error = new Error("Post no encontrado");
        error.status = 404;
        throw error;
    }
    return consulta.rows[0];
};

// GET /posts/author/:authorId -> posts con detalle de su author
const getPostsByAuthorService = async (authorId) => {
    // Reutilizamos el servicio de authors: si el author no existe, lanza el 404
    const author = await getAuthorByIdService(authorId);

    const consulta = await pool.query(
        "SELECT * FROM posts WHERE author_id = $1 ORDER BY id",
        [authorId]
    );
    return { author, posts: consulta.rows };
};

const createPostService = async ({ title, content, author_id, published }) => {
    // Si author_id no existe en authors, Postgres tira error 23503 (FK) y lo maneja el errorHandler
    const consulta = await pool.query(
        "INSERT INTO posts (title, content, author_id, published) VALUES ($1, $2, $3, $4) RETURNING *",
        [title, content, author_id, published ?? false]
    );
    return consulta.rows[0];
};

const updatePostService = async (id, { title, content, author_id, published }) => {
    const consulta = await pool.query(
        "UPDATE posts SET title = $1, content = $2, author_id = $3, published = $4 WHERE id = $5 RETURNING *",
        [title, content, author_id, published ?? false, id]
    );

    if (consulta.rowCount === 0) {
        const error = new Error("Post no encontrado");
        error.status = 404;
        throw error;
    }
    return consulta.rows[0];
};

const deletePostService = async (id) => {
    const consulta = await pool.query("DELETE FROM posts WHERE id = $1", [id]);

    if (consulta.rowCount === 0) {
        const error = new Error("Post no encontrado");
        error.status = 404;
        throw error;
    }
};

module.exports = {
    getPostsService,
    getPostByIdService,
    getPostsByAuthorService,
    createPostService,
    updatePostService,
    deletePostService
};