// ROUTER PRINCIPAL: reparte cada grupo de rutas a su router

const { Router } = require("express");
const { authorsRouter } = require("./authorsRouter"); 
const { postsRouter } = require("./postsRouter");

const router = Router();

router.use("/authors", authorsRouter);  
router.use("/posts", postsRouter);

module.exports = {
    router
};