// src/routes/questionRoutes.js
const express = require('express');
const questionController = require('../controllers/questionController');

const router = express.Router();

router
  .route('/')
  .get(questionController.getAll)
  .post(questionController.create);

router
  .route('/:id')
  .get(questionController.getById)
  .put(questionController.update)
  .delete(questionController.remove);

module.exports = router;
