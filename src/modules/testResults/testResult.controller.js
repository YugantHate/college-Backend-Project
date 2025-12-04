const service = require('./testResult.service');
const { success } = require('../../utils/response');

module.exports = {
  async submit(req, res, next) {
    try {
      const saved = await service.submitResult(req.body);
      return success(res, saved, "Result submitted");
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const list = await service.getAllResults();
      return success(res, list, "Results loaded");
    } catch (err) {
      next(err);
    }
  },
};
