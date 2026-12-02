// MANEJO DE ERRORES CENTRALIZADO
// Express reconoce que es un middleware de errores porque tiene 4 parametros (err, req, res, next).
// Llegan aca: los errores que lanzan los servicios (throw), los errores de Postgres
// y cualquier error inesperado. Se registra en server.js DESPUES del router.

const errorHandler = (err, req, res, next) => {
    // Errores de Postgres (vienen con un "code")
    if (err.code === "23505") { // unique_violation: email repetido
        return res.status(400).json({ msg: "El email ya esta registrado" });
    }
    if (err.code === "23503") { // foreign_key_violation: author_id / post_id que no existe
        return res.status(400).json({ msg: "El author o post relacionado no existe" });
    }

    // Errores nuestros (throw con error.status = 404) o JSON mal escrito en el body (status 400)
    const status = err.status || 500;

    if (status === 500) {
        console.error(err); // solo mostramos en consola los errores inesperados
        return res.status(500).json({ msg: "Error interno del servidor" });
    }
    res.status(status).json({ msg: err.message });
};

// Para cualquier ruta que no exista
const notFound = (req, res) => {
    res.status(404).json({ msg: `Ruta ${req.method} ${req.url} no encontrada` });
};

module.exports = {
    errorHandler,
    notFound
};