// ARCHIVO QUE CENTRALIZA LA LECTURA DE VARIABLES DE ENTORNO

const { loadEnvFile } = require("node:process");

if (process.env.NODE_ENV !== "production") {
    loadEnvFile(".env");
}

const PORT = process.env.PORT || 3000;
const DB_HOST = process.env.DB_HOST;
const DB_PORT = process.env.DB_PORT;
const DB_DATABASE = process.env.DB_DATABASE;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;

const DATABASE_URL = process.env.DATABASE_URL;

module.exports = {
    PORT,
    DB_HOST,
    DB_PORT,
    DB_DATABASE,
    DB_USER,
    DB_PASSWORD,
    DATABASE_URL
};