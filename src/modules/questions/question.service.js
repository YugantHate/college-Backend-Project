// src/modules/questions/question.service.js
const QuestionModel = require('./question.model');

module.exports = {
  createQuestion: (data) => QuestionModel.create(data),
  getAllQuestions: () => QuestionModel.findAll(),
  updateQuestion: (id, data) => QuestionModel.update(id, data),
  deleteQuestion: (id) => QuestionModel.remove(id),
};
