const Answer = require('../models/Answer');
const Question = require('../models/Question');

const answerController = {
  // GET /answers
  async getAll(req, res) {
    try {
      const answers = await Answer.findAll({ include: Question });
      res.json({ success: true, data: answers });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error al obtener respuestas' });
    }
  },

  // GET /answers/:id
  async getById(req, res) {
    try {
      const answer = await Answer.findByPk(req.params.id, { include: Question });
      if (!answer) return res.status(404).json({ success: false, message: 'No encontrada' });
      res.json({ success: true, data: answer });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error' });
    }
  },

  // POST /answers
  async create(req, res) {
    try {
      const { text, isCorrect, questionId } = req.body;

      if (!questionId)
        return res.status(400).json({ success: false, message: 'Falta questionId' });

      const q = await Question.findByPk(questionId);
      if (!q)
        return res.status(404).json({ success: false, message: 'La pregunta no existe' });

      const answer = await Answer.create({ text, isCorrect, questionId });
      res.status(201).json({ success: true, data: answer });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error al crear' });
    }
  },

  // PUT /answers/:id
  async update(req, res) {
    try {
      const answer = await Answer.findByPk(req.params.id);
      if (!answer) return res.status(404).json({ success: false, message: 'No encontrada' });

      const { text, isCorrect } = req.body;

      answer.text = text ?? answer.text;
      answer.isCorrect = isCorrect ?? answer.isCorrect;

      await answer.save();

      res.json({ success: true, data: answer });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error' });
    }
  },

  // DELETE /answers/:id
  async remove(req, res) {
    try {
      const answer = await Answer.findByPk(req.params.id);
      if (!answer) return res.status(404).json({ success: false, message: 'No encontrada' });

      await answer.destroy();
      res.json({ success: true, message: 'Respuesta eliminada' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error al eliminar' });
    }
  },
};

module.exports = answerController;
