// src/controllers/questionController.js
const Question = require('../models/Question');

const questionController = {
  // GET /questions
  async getAll(req, res) {
    try {
      const questions = await Question.findAll();
      res.status(200).json({
        success: true,
        data: questions,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener preguntas',
      });
    }
  },

  // GET /questions/:id
  async getById(req, res) {
    try {
      const { id } = req.params;
      const question = await Question.findByPk(id);

      if (!question) {
        return res.status(404).json({
          success: false,
          message: 'Pregunta no encontrada',
        });
      }

      res.status(200).json({
        success: true,
        data: question,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener la pregunta',
      });
    }
  },

  // POST /questions
  async create(req, res) {
    try {
      const { text, category, difficulty } = req.body;

      if (!text) {
        return res.status(400).json({
          success: false,
          message: 'El campo "text" es obligatorio',
        });
      }

      const newQuestion = await Question.create({
        text,
        category,
        difficulty,
      });

      res.status(201).json({
        success: true,
        data: newQuestion,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Error al crear la pregunta',
      });
    }
  },

  // PUT /questions/:id
  async update(req, res) {
    try {
      const { id } = req.params;
      const { text, category, difficulty } = req.body;

      const question = await Question.findByPk(id);

      if (!question) {
        return res.status(404).json({
          success: false,
          message: 'Pregunta no encontrada',
        });
      }

      question.text = text ?? question.text;
      question.category = category ?? question.category;
      question.difficulty = difficulty ?? question.difficulty;

      await question.save();

      res.status(200).json({
        success: true,
        data: question,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Error al actualizar la pregunta',
      });
    }
  },

  // DELETE /questions/:id
  async remove(req, res) {
    try {
      const { id } = req.params;
      const question = await Question.findByPk(id);

      if (!question) {
        return res.status(404).json({
          success: false,
          message: 'Pregunta no encontrada',
        });
      }

      await question.destroy();

      res.status(200).json({
        success: true,
        message: 'Pregunta eliminada correctamente',
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Error al eliminar la pregunta',
      });
    }
  },
};

module.exports = questionController;
