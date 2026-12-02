// TESTS DE AUTHORS
// supertest le hace peticiones HTTP a "app" (como Postman, pero automatico) sin levantar el servidor.
// Usan la BD LOCAL del .env. Cada test crea sus propios datos y los borra al final.
const request = require("supertest");
const { app } = require("../src/server");
const { pool } = require("../src/config/dbConnect");
const { initializateDb } = require("../src/config/initDb");

// Email distinto en cada corrida, para no chocar con el UNIQUE
const email = `test_${Date.now()}@example.com`;
let authorId; // lo guardamos al crear, para usarlo en los demas tests

beforeAll(async () => {
    await initializateDb(); // asegura que existan las tablas
});

afterAll(async () => {
    await pool.query("DELETE FROM authors WHERE email = $1", [email]); // limpieza por si algo fallo
    await pool.end(); // cierra las conexiones para que el proceso termine
});

describe("Authors", () => {
    it("GET /authors responde 200 con un array", async () => {
        const res = await request(app).get("/authors");

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body.data)).toBe(true);
    });

    it("POST /authors crea un author y responde 201", async () => {
        const res = await request(app).post("/authors")
        .send({ name: "Autor Test", email, bio: "Creado por un test" });

        expect(res.status).toBe(201);
        expect(res.body.data.id).toBeDefined();
        expect(res.body.data.email).toBe(email);
        authorId = res.body.data.id;
    });

    it("GET /authors/:id devuelve el author creado", async () => {
        const res = await request(app).get(`/authors/${authorId}`);

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe("Autor Test");
    });

    it("POST /authors sin name responde 400", async () => {
        const res = await request(app).post("/authors").send({ email: "sin_nombre@example.com" });

        expect(res.status).toBe(400);
    });

    it("POST /authors con email repetido responde 400", async () => {
        const res = await request(app).post("/authors").send({ name: "Otro", email });

        expect(res.status).toBe(400);
        expect(res.body.msg).toBe("El email ya esta registrado");
    });

    it("GET /authors/abc (id invalido) responde 400", async () => {
        const res = await request(app).get("/authors/abc");

        expect(res.status).toBe(400);
    });

    it("GET /authors/999999 (no existe) responde 404", async () => {
        const res = await request(app).get("/authors/999999");

        expect(res.status).toBe(404);
    });

    it("PUT /authors/:id actualiza el author", async () => {
        const res = await request(app)
            .put(`/authors/${authorId}`)
            .send({ name: "Autor Editado", email, bio: "Bio nueva" });

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe("Autor Editado");
    });

    it("DELETE /authors/:id elimina el author y responde 204", async () => {
        const res = await request(app).delete(`/authors/${authorId}`);

        expect(res.status).toBe(204);
    });

    it("DELETE /authors/:id de un author inexistente responde 404", async () => {
        const res = await request(app).delete(`/authors/${authorId}`); // ya fue borrado

        expect(res.status).toBe(404);
    });
});
