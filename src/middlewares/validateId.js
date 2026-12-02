// VALIDA LOS PARAMS DE LA URL (:id, :authorId, :postId)
// Tienen que ser numeros enteros positivos. Si no, cortamos con 400 antes de llegar a la BD.
const validateId = (req, res, next) => {
    // Object.values(req.params) -> ej: { id: "5" } => ["5"]
    for (const valor of Object.values(req.params)) {
        const numero = Number(valor);
        if (!Number.isInteger(numero) || numero <= 0) {
            return res.status(400).json({ msg: `El id '${valor}' no es valido` });
        }
    }
    next();
};

module.exports = {
    validateId
};
