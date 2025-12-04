const Model = require('./testResult.model');

module.exports = {
  submitResult: (data) => Model.create(data),
  getAllResults: () => Model.findAll(),
};
