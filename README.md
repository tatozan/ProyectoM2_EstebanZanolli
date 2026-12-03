<img src="docs/banner.png" alt="MiniBlog API" width="100%">

API REST que gestiona **authors**, **posts** y **comments** de un blog. Expone endpoints CRUD que responden en JSON y guarda los datos en PostgreSQL con integridad referencial: si se borra un author, se borran en cascada sus posts y comments.

- **URL pública (Railway):** https://proyectom2estebanzanolli-production.up.railway.app
- **Documentación Swagger:** https://proyectom2estebanzanolli-production.up.railway.app/api-docs

---

## Estructura

![Estructura del proyecto](docs/estructura.png)

<details>
<summary>📁 Ver árbol en texto</summary>

```
ProyectoM2_EstebanZanolli/
├── index.js                 # Entrada: conecta la BD, ejecuta initDb y levanta el servidor
├── database.sql             # Script SQL de setup + seed (para ejecutar a mano)
├── swagger.yaml             # Documentación OpenAPI 3
├── vitest.config.mjs        # Configuración de tests
├── .env.example
├── docs/                    # Imágenes del README (estructura y DER)
├── src/
│   ├── server.js            # Crea la app de Express (middlewares, rutas, errores)
│   ├── config/              # envs, conexión (Pool), initDb (tablas + seed), swagger
│   ├── router/              # index + authorsRouter, postsRouter, commentsRouter
│   ├── middlewares/         # requestLogger, validadores, errorHandler
│   ├── controllers/         # Reciben req, llaman al servicio, responden
│   └── services/            # Consultas SQL a PostgreSQL
└── tests/                   # authors, posts, comments (supertest)
```

</details>

<br>

### Flujo de una petición

![Flujo de una petición](docs/flujo.png)

Cliente → middlewares globales → router → validadores → controller → service → PostgreSQL. El controller responde con `{ msg, data }`. Si el service lanza un error (o Postgres rechaza la consulta), Express 5 lo manda al `errorHandler`, que responde `{ msg }` con el status adecuado. Los validadores cortan antes, con un `400`.

## Modelo de datos

| Tabla | Columnas | Relaciones |
|---|---|---|
| `authors` | id (PK), name (NOT NULL), email (UNIQUE, NOT NULL), bio, created_at | 1:N con posts y comments |
| `posts` | id (PK), title (NOT NULL), content (NOT NULL), author_id (FK), published (default false), created_at | `author_id → authors.id` ON DELETE CASCADE |
| `comments` | id (PK), content (NOT NULL), post_id (FK), author_id (FK), created_at | `post_id → posts.id` y `author_id → authors.id`, ambos ON DELETE CASCADE |

Hay índices sobre `posts.author_id` y `comments.post_id`.

![Diagrama entidad-relación](docs/der.png)

## Endpoints

| Método | Ruta | Descripción | Éxito |
|---|---|---|---|
| GET | `/authors` | Listar authors | 200 |
| GET | `/authors/:id` | Detalle de un author | 200 |
| POST | `/authors` | Crear author `{ name, email, bio? }` | 201 |
| PUT | `/authors/:id` | Actualizar author | 200 |
| DELETE | `/authors/:id` | Eliminar author (y en cascada sus posts y comments) | 204 |
| GET | `/posts` | Listar posts | 200 |
| GET | `/posts/:id` | Detalle de un post | 200 |
| GET | `/posts/author/:authorId` | Author y sus posts | 200 |
| POST | `/posts` | Crear post `{ title, content, author_id, published? }` | 201 |
| PUT | `/posts/:id` | Actualizar post | 200 |
| DELETE | `/posts/:id` | Eliminar post (y en cascada sus comments) | 204 |
| GET | `/comments` | Listar comments | 200 |
| POST | `/comments` | Crear comment `{ content, post_id, author_id }` | 201 |
| GET | `/posts/:postId/comments` | Comments de un post, con el nombre del author | 200 |

### Errores

Todos los errores responden con el formato `{ "msg": "..." }`.

| Código | Cuándo |
|---|---|
| `400` | Datos inválidos o faltantes en el body |
| `400` | Id de la URL no numérico o no positivo |
| `400` | Email ya registrado |
| `400` | `author_id` o `post_id` inexistente |
| `404` | Recurso inexistente (author, post) |
| `404` | Ruta inexistente |
| `500` | Error inesperado del servidor |

---

## Ejecutar en local

**Requisitos:** Node.js 20.12 o superior y PostgreSQL.

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear la base de datos vacía (una sola vez), desde psql o pgAdmin:
   ```sql
   CREATE DATABASE miniblog;
   ```
3. Crear el archivo `.env` copiando `.env.example` y completando los datos:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=miniblog
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña
   ```
   > El nombre de la base es libre: lo que uses en `CREATE DATABASE` tiene que coincidir con `DB_DATABASE`. `DB_USER` tiene que ser un usuario que exista en tu Postgres (por defecto, `postgres`).
4. Levantar el servidor:
   ```bash
   npm run dev     # con recarga automática (node --watch)
   npm start       # modo normal
   ```
   Al iniciar, `src/config/initDb.js` crea las tablas si no existen y carga el seed si la tabla `authors` está vacía. Si preferís hacerlo a mano, ejecutá `database.sql`:
   ```bash
   psql -U postgres -d miniblog -f database.sql
   ```

## Tests

```bash
npm test
```

Hay 23 tests en 3 archivos (`tests/`). Cubren el CRUD de authors y posts, comments, y casos de error: 400 por validación, email duplicado o FK inexistente, 404 por recurso inexistente, y el borrado en cascada.

Los tests corren contra la **base local** configurada en `.env`. Crean sus propios datos y los eliminan al terminar. Postgres tiene que estar encendido.

## Documentación OpenAPI

- Archivo: [`swagger.yaml`](swagger.yaml)
- Swagger UI: con el servidor levantado, abrir `http://localhost:3000/api-docs` (o `/api-docs` en la URL de Railway).

---

## Deploy en Railway

1. Subir el repositorio a GitHub (sin `.env`, que está en `.gitignore`).
2. En Railway: **New Project → Deploy from GitHub repo** y elegir el repositorio.
3. En el mismo proyecto: **+ New → Database → PostgreSQL**.
4. En el servicio de la app, pestaña **Variables**, agregar:
   | Variable | Valor |
   |---|---|
   | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (referencia a la base de Railway) |
   | `NODE_ENV` | `production` (evita que la app busque un `.env`) |

   `PORT` no hace falta: Railway la asigna sola.
5. Railway ejecuta `npm install` y `npm start`. Al arrancar, `initDb.js` crea las tablas y carga el seed en la base de Railway.
6. En **Settings → Networking → Generate Domain** se obtiene la URL pública.

**URLs:**
- **Internal URL** (`postgres.railway.internal`): es la que usa `DATABASE_URL`. Solo funciona entre servicios dentro de Railway.
- **Public URL** de la base (`DATABASE_PUBLIC_URL`): sirve para conectarse desde tu PC (pgAdmin, psql).
- **Public URL de la API:** el dominio generado en el paso 6.

Cada `git push` a la rama conectada vuelve a desplegar la app automáticamente.

### Deploy funcionando

**Railway:** servicios Online, deploy Active y logs de arranque (conexión a la BD, seed y servidor escuchando).

![Deploy en Railway](docs/railway-deploy.png)

**Swagger UI en producción:** `GET /posts` ejecutado contra la URL pública, respuesta 200.

![Swagger UI en Railway](docs/swaggerui-api-docs.png)

---

## Registro del uso de IA

### Herramientas utilizadas
- **Claude (Claude Code en VS Code):** Asistencia en la generación de código bajo la arquitectura de referencia del curso, armado del script SQL, redacción de especificaciones OpenAPI (Swagger) y creación de tests automatizados.
- **Gemini:** Consultas sobre JavaScript y Express, configuración de PostgreSQL en pgAdmin, depuración de errores y organización del `README.md`.

### Cómo se utilizaron en el desarrollo
- **Arquitectura en capas y API RESTful:** Se tomó como referencia la estructura de paquetes vista en clase (`config`, `router`, `controllers`, `services`, `middlewares`) para solicitar asistencia en la implementación de las entidades `authors`, `posts` y `comments`. Se hicieron consultas sobre diseño API RESTful, nombrado de variables y rutas, uso de consultas SQL parametrizadas y la convención `camelCase` en JS / `snake_case` en PostgreSQL.
- **Base de datos y archivo SQL:** Se utilizó apoyo para estructurar el script `database.sql` con la creación de tablas, claves foráneas, restricciones e inserción de datos iniciales (seed).
- **Documentación OpenAPI (Swagger):** Se utilizó para generar la especificación en formato YAML de todos los endpoints, esquemas y códigos de estado HTTP, integrándola con `swagger-ui-express`.
- **Testing automatizado (Vitest + Supertest):** Se utilizó para estructurar la suite de pruebas de integración de `authors`, `posts` y `comments`, configurando la ejecución secuencial (`fileParallelism: false`) sobre la base de datos local para evitar conflictos de concurrencia.
- **Comprensión técnica y depuración:** Se realizaron consultas para resolver errores de configuración en PostgreSQL y comprender el flujo de propagación de errores hacia el `errorHandler` en Express 5.
- **Documentación (`README.md`):** Se utilizó orientación para organizar las secciones, los diagramas y los pasos de instalación y despliegue en Railway.

### Ejemplos de prompts utilizados
1. **Arquitectura y estándares RESTful:**  
   > *"Tomando como referencia la estructura en capas de config, router, controllers, services y middlewares, generá la estructura base del controlador y servicio para la entidad comments respetando los principios de una API RESTful y usando consultas parametrizadas con pg."*
2. **Armado del script SQL:**  
   > *"Ayudame a estructurar el archivo database.sql para PostgreSQL con las tablas authors, posts y comments, sus claves foráneas, borrado en cascada y datos de prueba iniciales."*
3. **Testing de las tres entidades:**  
   > *"Generá los tests de integración con Vitest y Supertest para los endpoints CRUD de authors, posts y comments, validando respuestas exitosas y errores 400/404 contra la base de datos local."*
4. **Documentación Swagger:**  
   > *"Redactá la especificación OpenAPI en YAML para los endpoints de authors, posts y comments con sus esquemas y respuestas HTTP."*
5. **Flujo de errores en Express y PostgreSQL:**  
   > *"Explicame cómo sube un error de PostgreSQL (como 23505 o 23503) hasta el middleware global errorHandler en Express 5 y cómo corregir la configuración de conexión local."*

### Impacto en el desarrollo
La IA aceleró la escritura de estructuras repetitivas (esquemas YAML de Swagger y casos de prueba) y facilitó mantener la coherencia en el flujo entre rutas, controladores, servicios y middlewares bajo estándares RESTful. Todo el código fue revisado, adaptado y verificado manualmente mediante Postman, Swagger UI y `npm test`.


