// TESTS DE COMMENTS (EXTRA CREDIT)
const request = require("supertest");
const { app } = require("../src/server");
const { pool } = require("../src/config/dbConnect");
const { initializateDb } = require("../src/config/initDb");

let authorId;
let postId;
let commentId;

beforeAll(async () => {
    await initializateDb();
    const author = await pool.query(
        "INSERT INTO authors (name, email) VALUES ($1, $2) RETURNING id",
        ["Autor Comments Test", `comments_${Date.now()}@example.com`]
    );
    authorId = author.rows[0].id;

    const post = await pool.query(
        "INSERT INTO posts (title, content, author_id) VALUES ($1, $2, $3) RETURNING id",
        ["Post para comentar", "Contenido", authorId]
    );
    postId = post.rows[0].id;
});

afterAll(async () => {
    await pool.query("DELETE FROM authors WHERE id = $1", [authorId]);
    await pool.end();
});

describe("Comments", () => {
    it("POST /comments crea un comment y responde 201", async () => {
        const res = await request(app)
            .post("/comments")
            .send({ content: "Buen post!", post_id: postId, author_id: authorId });

        expect(res.status).toBe(201);
        commentId = res.body.data.id;
    });

    it("POST /comments sin content responde 400", async () => {
        const res = await request(app)
            .post("/comments")
            .send({ post_id: postId, author_id: authorId });

        expect(res.status).toBe(400);
    });

    it("GET /posts/:postId/comments lista los comments con el nombre del author", async () => {
        const res = await request(app).get(`/posts/${postId}/comments`);

        expect(res.status).toBe(200);
        expect(res.body.data.length).toBe(1);
        expect(res.body.data[0].author_name).toBe("Autor Comments Test");
    });

    it("GET /posts/999999/comments (post inexistente) responde 404", async () => {
        const res = await request(app).get("/posts/999999/comments");

        expect(res.status).toBe(404);
    });

    it("al borrar el post se borran sus comments (ON DELETE CASCADE)", async () => {
        await request(app).delete(`/posts/${postId}`);

        const consulta = await pool.query("SELECT * FROM comments WHERE id = $1", [commentId]);
        expect(consulta.rows.length).toBe(0);
    });
});
