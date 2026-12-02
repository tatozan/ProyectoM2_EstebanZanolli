// VALIDA EL BODY DE POST /posts y PUT /posts/:id
const validatePost = (req, res, next) => {
    const { title, content, author_id, published } = req.body;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({ msg: "El campo title es obligatorio" });
    }
    if (typeof content !== "string" || content.trim() === "") {
        return res.status(400).json({ msg: "El campo content es obligatorio" });
    }
    if (!Number.isInteger(Number(author_id)) || Number(author_id) <= 0) {
        return res.status(400).json({ msg: "El campo author_id es obligatorio y debe ser un numero" });
    }
    // published es opcional, pero si viene tiene que ser true o false
    if (published !== undefined && typeof published !== "boolean") {
        return res.status(400).json({ msg: "El campo published debe ser true o false" });
    }
    next();
};

module.exports = {
    validatePost
};
