# Know-It TP2 – API REST con Node.js, Express y Sequelize

Este proyecto es un Trabajo Práctico Final realizado para la materia **TP2**, donde se implementa una API RESTful utilizando:

* **Node.js**
* **Express**
* **Sequelize ORM**
* **SQLite**
* **Arquitectura MVC**
* **Autenticación JWT**

---

# ⚙️ **PASOS PARA USAR LA API**

### 1️⃣ Clonar el repositorio

```bash
git clone <url-del-repo>
cd know-it-tp2
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

### 3️⃣ Configurar variables de entorno

Crear archivo `.env` con:

```
PORT=3000
DB_STORAGE=./database.sqlite
JWT_SECRET=mi_super_secreto_123
```

El archivo `database.sqlite` se genera automáticamente.

### 4️⃣ Ejecutar el servidor en desarrollo

```bash
npm run dev
```

Si todo está correcto verás:

```
Servidor escuchando en puerto 3000
Conexión a la base de datos OK
Modelos sincronizados
```

### 5️⃣ URL base de la API

```
http://localhost:3000
```

---

# 📁 **Estructura del Proyecto**

```
/src
  /controllers
    answerController.js
    questionController.js
    userController.js
  /models
    Answer.js
    Question.js
    User.js
  /routes
    answerRoutes.js
    questionRoutes.js
    userRoutes.js
  /middlewares
    authMiddleware.js
    errorHandler.js
  /db
    connection.js
app.js
index.js
.env (ignorado en git)
```

---

# 🚀 Funcionalidades

### ✔ CRUD de Questions

### ✔ CRUD de Answers

### ✔ Relación 1–N (Question → Answers)

### ✔ Autenticación con JWT

### ✔ Registro y login de usuarios

### ✔ Rutas protegidas

### ✔ Manejo global de errores

### ✔ Sincronización automática de modelos

### ✔ Arquitectura MVC

---

# 📌 Endpoints

---

## 🧠 **Questions**

| Método | Endpoint       | Descripción                                |
| ------ | -------------- | ------------------------------------------ |
| GET    | /questions     | Lista todas las preguntas                  |
| GET    | /questions/:id | Obtiene una pregunta                       |
| POST   | /questions     | Crea una nueva pregunta *(requiere token)* |
| PUT    | /questions/:id | Actualiza una pregunta *(requiere token)*  |
| DELETE | /questions/:id | Elimina una pregunta *(requiere token)*    |

**Ejemplo POST:**

```json
{
  "text": "¿Capital de Francia?",
  "category": "geografia",
  "difficulty": "easy"
}
```

---

## 📝 **Answers**

| Método | Endpoint     | Descripción                                |
| ------ | ------------ | ------------------------------------------ |
| GET    | /answers     | Lista todas las respuestas                 |
| GET    | /answers/:id | Obtiene una respuesta                      |
| POST   | /answers     | Crea una respuesta *(requiere token)*      |
| PUT    | /answers/:id | Actualiza una respuesta *(requiere token)* |
| DELETE | /answers/:id | Elimina una respuesta *(requiere token)*   |

**Ejemplo POST:**

```json
{
  "text": "4",
  "isCorrect": true,
  "questionId": 1
}
```

---

# 🔐 **Autenticación con JWT**

La API utiliza **JSON Web Tokens** para proteger las rutas sensibles.
Solo los usuarios autenticados pueden crear, editar o eliminar preguntas y respuestas.

---

## 👤 Registro (POST /users/register)

Crea un nuevo usuario.
La contraseña se cifra con **bcryptjs**.

**Body:**

```json
{
  "name": "Ivan",
  "email": "ivan@test.com",
  "password": "123456"
}
```

---

## 🔑 Login (POST /users/login)

Genera un token JWT firmado con `JWT_SECRET`.

**Respuesta:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

---

## 🧭 Enviar token para rutas protegidas

Header requerido:

```
Authorization: Bearer <token>
```

Ejemplo:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🛡 Middleware de autenticación

El archivo `authMiddleware.js`:

* Lee el header Authorization
* Extrae el token
* Lo verifica con JWT
* Adjunta los datos del usuario al request
* Devuelve 401 si el token es inválido

Este middleware protege las rutas de creación/modificación/eliminación.

---

# 🔒 **Rutas protegidas por autenticación**

Solo con usuario logueado:

* POST /questions
* PUT /questions/:id
* DELETE /questions/:id
* POST /answers
* PUT /answers/:id
* DELETE /answers/:id

---

# 🗄 Base de Datos

* Base: **SQLite**
* ORM: **Sequelize**
* Archivo generado automáticamente: `database.sqlite`

Para actualizar tablas durante desarrollo:

```js
sequelize.sync({ alter: true })
```