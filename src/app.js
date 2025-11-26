// src/app.js
const express = require('express');
const questionRoutes = require('./routes/questionRoutes');
const answerRoutes = require('./routes/answerRoutes');
const userRoutes = require('./routes/userRoutes');
const { sequelize } = require('./db/connection');

const app = express();
const auth = require('./middlewares/authMiddleware');

// Middlewares
app.use(express.json());

// Rutas
app.use('/questions', auth, questionRoutes);
app.use('/answers', auth, answerRoutes);
app.use('/users', userRoutes);

// Probar conexión a la base y sincronizar modelos
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos OK');

    await sequelize.sync();
    console.log('Modelos sincronizados');
  } catch (error) {
    console.error('Error al conectar/sincronizar la base:', error);
  }
})();

module.exports = app;
