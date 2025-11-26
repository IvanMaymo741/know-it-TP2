const express = require('express');
const answerController = require('../controllers/answerController');

const router = express.Router();

router.route('/')
  .get(answerController.getAll)
  .post(answerController.create);

router.route('/:id')
  .get(answerController.getById)
  .put(answerController.update)
  .delete(answerController.remove);

module.exports = router;
