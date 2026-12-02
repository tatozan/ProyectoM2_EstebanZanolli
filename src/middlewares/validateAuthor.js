// VALIDA EL BODY DE POST /authors y PUT /authors/:id

const validateAuthor = (req, res, next) => {
    const { name, email, bio } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ msg: "El campo name es obligatorio" });
    }
    if (typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ msg: "El campo email es obligatorio y debe ser un email valido" });
    }
    if (bio !== undefined && bio !== null && typeof bio !== "string") {
        return res.status(400).json({ msg: "El campo bio debe ser texto" });
    }
    next();
};

module.exports = {
    validateAuthor
};
