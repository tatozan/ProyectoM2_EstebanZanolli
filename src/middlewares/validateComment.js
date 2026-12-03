// VALIDA EL BODY DE POST /comments (EXTRA CREDIT)
const validateComment = (req, res, next) => {
    const { content, post_id, author_id } = req.body;

    if (typeof content !== "string" || content.trim() === "") {
        return res.status(400).json({ msg: "El campo content es obligatorio" });
    }
    if (!Number.isInteger(Number(post_id)) || Number(post_id) <= 0) {
        return res.status(400).json({ msg: "El campo post_id es obligatorio y debe ser un numero" });
    }
    if (!Number.isInteger(Number(author_id)) || Number(author_id) <= 0) {
        return res.status(400).json({ msg: "El campo author_id es obligatorio y debe ser un numero" });
    }
    next();
};

module.exports = {
    validateComment
};
