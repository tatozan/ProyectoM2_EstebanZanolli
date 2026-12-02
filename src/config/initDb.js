// CREA LAS TABLAS (SI NO EXISTEN) Y CARGA DATOS DE EJEMPLO (SI LA TABLA ESTA VACIA)

const { pool } = require("./dbConnect");

const initializateDb = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS authors (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(150) UNIQUE NOT NULL,
            bio TEXT,
            created_at TIMESTAMPTZ DEFAULT NOW()
        )
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS posts (
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            content TEXT NOT NULL,
            author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
            published BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMPTZ DEFAULT NOW()
        )
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS comments (
            id SERIAL PRIMARY KEY,
            content TEXT NOT NULL,
            post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
            author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
            created_at TIMESTAMPTZ DEFAULT NOW()
        )
    `);

    // Indices basicos sobre las claves foraneas (aceleran los WHERE author_id = ... / post_id = ...)
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id)`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id)`);

    const consulta = await pool.query("SELECT COUNT(*) FROM authors");
    const cantidad = Number(consulta.rows[0].count);

    if (cantidad === 0) {
        // Vacia las tablas y reinicia los id a 1, asi los author_id / post_id del seed coinciden.
        await pool.query("TRUNCATE authors, posts, comments RESTART IDENTITY CASCADE");

        await pool.query(`
            INSERT INTO authors (name, email, bio) VALUES
            ('Ana García', 'ana@example.com', 'Desarrolladora full-stack apasionada por Node.js'),
            ('Carlos Ruiz', 'carlos@example.com', 'Escritor técnico especializado en bases de datos'),
            ('María López', 'maria@example.com', 'Ingeniera de software con foco en APIs REST')
        `);

        await pool.query(`
            INSERT INTO posts (title, content, author_id, published) VALUES
            ('Introducción a Node.js', 'Node.js es un runtime de JavaScript...', 1, true),
            ('PostgreSQL vs MySQL', 'Ambas bases de datos tienen ventajas...', 2, true),
            ('APIs RESTful', 'REST es un estilo arquitectónico...', 1, true),
            ('Manejo de errores en Express', 'El manejo apropiado de errores...', 3, false),
            ('Async/Await explicado', 'Las promesas simplifican el código asíncrono...', 1, false)
        `);

        await pool.query(`
            INSERT INTO comments (content, post_id, author_id) VALUES
            ('Muy buena introducción, gracias!', 1, 2),
            ('Me ayudó a elegir base de datos.', 2, 3),
            ('Faltaría un ejemplo con Express.', 3, 2)
        `);
        
        console.log("Seed cargado en la base de datos");
    }
};

module.exports = {
    initializateDb
};
