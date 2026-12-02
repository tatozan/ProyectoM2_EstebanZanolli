// LEE EL ARCHIVO swagger.yaml (documentacion OpenAPI) Y LO CONVIERTE EN OBJETO
// swagger-ui-express necesita un objeto JS, y Node no entiende YAML solo: para eso esta la libreria "yaml".
const fs = require("node:fs");
const path = require("node:path");
const YAML = require("yaml");

const rutaArchivo = path.join(__dirname, "../../swagger.yaml");
const swaggerDocument = YAML.parse(fs.readFileSync(rutaArchivo, "utf8"));

module.exports = {
    swaggerDocument
};
