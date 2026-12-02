// CONEXION CENTRALIZADA A LA BASE DE DATOS

const { Pool } = require("pg");
const { DB_HOST, DB_PORT, DB_DATABASE, DB_USER, DB_PASSWORD, DATABASE_URL } = require("./envs");

const pool = new Pool(DATABASE_URL ? { connectionString: DATABASE_URL } : {
    host: DB_HOST,
    port: DB_PORT,
    database: DB_DATABASE,
    user: DB_USER,
    password: DB_PASSWORD,
    max: 10,
    idleTimeoutMillis: 20000,
    connectionTimeoutMillis: 2000
});

module.exports = {
    pool
};
