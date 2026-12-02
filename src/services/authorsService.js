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

module.exports = {
    getAuthorsService,
    getAuthorByIdService,
};
