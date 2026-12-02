// CONTROLADORES DEL MODULO AUTHORS
// 3 responsabilidades principales:
/*  1- Recibir la informacion necesaria para procesar la solicitud: req.body, req.params, req.query
    2- Llamar al servicio encargado de conectarse a la BD (el controlador no hace la conexion a la base de datos)
    3- Responder al cliente

    No hay try/catch: Express 5 atrapa solo los errores de las funciones async
    y se los pasa al middleware errorHandler (manejo de errores centralizado).
*/
const { getAuthorsService, getAuthorByIdService } = require("../services/authorsService");

const getAuthorsController = async (req, res) => {
    const authors = await getAuthorsService();
    res.status(200).json({
        msg: "Autores encontrados",
        data: authors
    });
};

const getAuthorByIdController = async (req, res) => {
    const { id } = req.params;
    const author = await getAuthorByIdService(id);
    res.status(200).json({
        msg: "Autor encontrado",
        data: author
    });
};

module.exports = {
    getAuthorsController,
    getAuthorByIdController,
};
