// src/modules/history/history.routes.js
const express = require('express');
const router = express.Router();
const controller = require('./history.controller');

router.post('/save', controller.save);
router.get('/get/:feeId', controller.getByFee);

module.exports = router;
