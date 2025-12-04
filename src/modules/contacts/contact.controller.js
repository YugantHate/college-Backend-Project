// src/modules/contacts/contact.controller.js
const service = require('./contact.service');
const { success } = require('../../utils/response');

module.exports = {
  async save(req, res, next) {
    try {
      const saved = await service.saveContact(req.body);
      return success(res, saved, 'Contact saved', 201);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const list = await service.getAllContacts();
      return success(res, list);
    } catch (err) {
      next(err);
    }
  },
};
