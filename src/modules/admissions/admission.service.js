// src/modules/admissions/admission.service.js
const AdmissionModel = require('./admission.model');

const AdmissionService = {
  createAdmission: (data) => AdmissionModel.create(data),
  getAllAdmissions: () => AdmissionModel.findAll(),
  getAdmissionById: (id) => AdmissionModel.findById(id),
  updateAdmission: (id, data) => AdmissionModel.update(id, data),
  deleteAdmission: (id) => AdmissionModel.remove(id),
};

module.exports = AdmissionService;
