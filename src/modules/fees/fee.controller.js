// src/modules/fees/fee.controller.js
const service = require('./fee.service');
const { success, error } = require('../../utils/response');

module.exports = {
  async save(req, res, next) {
    try {
      const saved = await service.saveFee(req.body);
      return success(res, saved, 'Fee saved', 201);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const list = await service.getAllFees();
      return success(res, list);
    } catch (err) {
      next(err);
    }
  },

  async updatePaid(req, res, next) {
    try {
      const updated = await service.updatePaidFee(req.params.id, req.body);
      if (!updated) return error(res, 'Fee not found', 404);
      return success(res, updated, 'Fee updated');
    } catch (err) {
      next(err);
    }
  },
};
