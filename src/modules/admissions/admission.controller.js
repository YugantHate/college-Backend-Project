// src/modules/admissions/admission.controller.js
const AdmissionService = require('./admission.service');
const { success, error } = require('../../utils/response');

const AdmissionController = {

  async create(req, res, next) {
    try {
      const admission = await AdmissionService.createAdmission(req.body);
      return success(res, admission, 'Admission created', 201);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const list = await AdmissionService.getAllAdmissions();

      const mapped = list.map(item => ({
        id: item.id,
        admissionNumber: item.admission_number,
        name: item.name,
        email: item.email,
        mobile: item.mobile,
        address: item.address,
        department: item.department,
        admissionDate: item.admission_date,
      }));

      return success(res, mapped);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const item = await AdmissionService.getAdmissionById(req.params.id);

      if (!item) return error(res, "Admission not found", 404);

      const mapped = {
        id: item.id,
        admissionNumber: item.admission_number,
        name: item.name,
        email: item.email,
        mobile: item.mobile,
        address: item.address,
        department: item.department,
        admissionDate: item.admission_date,
      };

      return success(res, mapped);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const updated = await AdmissionService.updateAdmission(
        req.params.id,
        req.body
      );

      if (!updated) return error(res, 'Admission not found', 404);

      return success(res, updated, 'Admission updated');
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const ok = await AdmissionService.deleteAdmission(req.params.id);

      if (!ok) return error(res, 'Admission not found', 404);

      return res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};

module.exports = AdmissionController;
