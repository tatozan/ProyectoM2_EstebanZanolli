// SERVICIOS DE AUTHORS
// Funciones:
// 1- Conectarse con la base de datos (siempre con consultas parametrizadas $1, $2... para evitar SQL injection)
// 2- Retornar la informacion al controlador
// 3- Si el recurso no existe, lanzar un error con status 404 (lo atrapa el errorHandler)

const { pool } = require("../config/dbConnect");

const getAuthorsService = async () => {
    const consulta = await pool.query("SELECT * FROM authors ORDER BY id");
    return consulta.rows;
};

const getAuthorByIdService = async (id) => {
    const consulta = await pool.query("SELECT * FROM authors WHERE id = $1", [id]);

    if (consulta.rows.length === 0) {
        const error = new Error("Autor no encontrado");
        error.status = 404;
        throw error;
    }
    return consulta.rows[0];
};

const createAuthorService = async ({ name, email, bio }) => {
    // RETURNING * devuelve la fila recien creada (con su id y created_at)
    const consulta = await pool.query(
        "INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING *",
        [name, email, bio]
    );
    return consulta.rows[0];
};

const updateAuthorService = async (id, { name, email, bio }) => {
    const consulta = await pool.query(
        "UPDATE authors SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING *",
        [name, email, bio, id]
    );

    if (consulta.rowCount === 0) {
        const error = new Error("Autor no encontrado");
        error.status = 404;
        throw error;
    }
    return consulta.rows[0];
};

const deleteAuthorService = async (id) => {
    const consulta = await pool.query("DELETE FROM authors WHERE id = $1", [id]);

    if (consulta.rowCount === 0) {
        const error = new Error("Autor no encontrado");
        error.status = 404;
        throw error;
    }
};

module.exports = {
    getAuthorsService,
    getAuthorByIdService,
    createAuthorService,
    updateAuthorService,
    deleteAuthorService
};
