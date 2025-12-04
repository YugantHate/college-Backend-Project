// src/modules/history/history.controller.js
const service = require('./history.service');
const { success } = require('../../utils/response');

module.exports = {
  async save(req, res, next) {
    try {
      const saved = await service.saveHistory(req.body);
      return success(res, saved, 'History saved', 201);
    } catch (err) {
      next(err);
    }
  },

  async getByFee(req, res, next) {
    try {
      const list = await service.getHistoryByFeeId(req.params.feeId);
      return success(res, list);
    } catch (err) {
      next(err);
    }
  },
};
