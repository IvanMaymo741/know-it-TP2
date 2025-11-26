// src/models/Answer.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');
const Question = require('./Question');

const Answer = sequelize.define('Answer', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isCorrect: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  }
}, {
  tableName: 'answers',
  timestamps: true,
});

Answer.belongsTo(Question, {
  foreignKey: 'questionId',
  onDelete: 'CASCADE',
});

Question.hasMany(Answer, {
  foreignKey: 'questionId',
  as: 'answers',
});

module.exports = Answer;
