// src/modules/fees/fee.routes.js
const express = require('express');
const router = express.Router();
const controller = require('./fee.controller');

router.post('/save', controller.save);
router.get('/getall', controller.getAll);
router.put('/update/:id', controller.updatePaid);

module.exports = router;
