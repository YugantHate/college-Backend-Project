// src/modules/questions/question.controller.js
const service = require('./question.service');
const { success, error } = require('../../utils/response');

module.exports = {
  async create(req, res, next) {
    try {
      const saved = await service.createQuestion(req.body);
      return success(res, saved, 'Question created', 201);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const list = await service.getAllQuestions();
      return success(res, list);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const updated = await service.updateQuestion(req.params.id, req.body);
      if (!updated) return error(res, 'Question not found', 404);
      return success(res, updated, 'Question updated');
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const ok = await service.deleteQuestion(req.params.id);
      if (!ok) return error(res, 'Question not found', 404);
      return res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
