// MIDDLEWARE GLOBAL: muestra en consola cada peticion que llega (metodo + url)
const requestLogger = (req, res, next) => {
    if (process.env.NODE_ENV !== "test") {
        console.log(`${req.method} ${req.url}`);
    }
    next();
};

module.exports = {
    requestLogger
};
