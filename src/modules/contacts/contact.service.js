// src/modules/contacts/contact.service.js
const Model = require('./contact.model');

module.exports = {
  saveContact: (data) => Model.create(data),
  getAllContacts: () => Model.findAll(),
};
