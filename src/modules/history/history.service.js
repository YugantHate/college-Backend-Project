// src/modules/history/history.service.js
const Model = require('./history.model');

module.exports = {
  saveHistory: (data) => Model.create(data),
  getHistoryByFeeId: (feeId) => Model.findByFeeIdWithFee(feeId),
};
