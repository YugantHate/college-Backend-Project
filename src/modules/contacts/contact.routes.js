// src/modules/contacts/contact.routes.js
const express = require('express');
const router = express.Router();
const controller = require('./contact.controller');

router.post('/save', controller.save);
router.get('/getAll', controller.getAll);

module.exports = router;
