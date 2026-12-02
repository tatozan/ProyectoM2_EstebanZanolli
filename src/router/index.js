// ROUTER PRINCIPAL: reparte cada grupo de rutas a su router

const { Router } = require("express");
const { authorsRouter } = require("./authorsRouter"); 

const router = Router();
router.use("/authors", authorsRouter);  

module.exports = {
    router
};