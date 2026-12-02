// TESTS DE POSTS
const request = require("supertest");
const { app } = require("../src/server");
const { pool } = require("../src/config/dbConnect");
const { initializateDb } = require("../src/config/initDb");

let authorId;
let postId;

beforeAll(async () => {
    await initializateDb();
    // Creamos un author propio para estos tests (directo en la BD)
    const consulta = await pool.query(
        "INSERT INTO authors (name, email) VALUES ($1, $2) RETURNING id",
        ["Autor Posts Test", `posts_${Date.now()}@example.com`]
    );
    authorId = consulta.rows[0].id;
});

afterAll(async () => {
    // Al borrar el author, sus posts se borran solos (ON DELETE CASCADE)
    await pool.query("DELETE FROM authors WHERE id = $1", [authorId]);
    await pool.end();
});

describe("Posts", () => {
    it("POST /posts crea un post y responde 201", async () => {
        const res = await request(app)
            .post("/posts")
            .send({ title: "Post de test", content: "Contenido", author_id: authorId });

        expect(res.status).toBe(201);
        expect(res.body.data.author_id).toBe(authorId);
        expect(res.body.data.published).toBe(false); // valor por defecto
        postId = res.body.data.id;
    });

    it("POST /posts sin title responde 400", async () => {
        const res = await request(app)
            .post("/posts")
            .send({ content: "Contenido", author_id: authorId });

        expect(res.status).toBe(400);
    });

    it("POST /posts con un author_id que no existe responde 400", async () => {
        const res = await request(app)
            .post("/posts")
            .send({ title: "Titulo", content: "Contenido", author_id: 999999 });

        expect(res.status).toBe(400);
    });

    it("GET /posts/:id devuelve el post", async () => {
        const res = await request(app).get(`/posts/${postId}`);

        expect(res.status).toBe(200);
        expect(res.body.data.title).toBe("Post de test");
    });

    it("GET /posts/author/:authorId devuelve el author y sus posts", async () => {
        const res = await request(app).get(`/posts/author/${authorId}`);

        expect(res.status).toBe(200);
        expect(res.body.data.author.id).toBe(authorId);
        expect(res.body.data.posts.length).toBe(1);
    });

    it("PUT /posts/:id actualiza el post", async () => {
        const res = await request(app)
            .put(`/posts/${postId}`)
            .send({ title: "Titulo editado", content: "Contenido", author_id: authorId, published: true });

        expect(res.status).toBe(200);
        expect(res.body.data.title).toBe("Titulo editado");
        expect(res.body.data.published).toBe(true);
    });

    it("DELETE /posts/:id elimina el post y responde 204", async () => {
        const res = await request(app).delete(`/posts/${postId}`);

        expect(res.status).toBe(204);
    });

    it("DELETE /posts/999999 (no existe) responde 404", async () => {
        const res = await request(app).delete("/posts/999999");

        expect(res.status).toBe(404);
    });
});
