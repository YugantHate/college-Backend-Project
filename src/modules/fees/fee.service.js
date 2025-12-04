// src/modules/fees/fee.service.js
const Model = require('./fee.model');

module.exports = {
  saveFee: (data) => Model.create(data),
  getAllFees: () => Model.findAll(),
  updatePaidFee: (id, data) => Model.updatePaid(id, data.paidFee, data.mode),
};
