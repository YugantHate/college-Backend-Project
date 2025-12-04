// src/modules/admissions/admission.routes.js
const express = require('express');
const router = express.Router();
const controller = require('./admission.controller');

// FINAL CORRECT ROUTES
router.post('/save', controller.create);
router.get('/getAll', controller.getAll);
router.get('/getById/:id', controller.getById);
router.put('/update/:id', controller.update);
router.delete('/delete/:id', controller.remove);

module.exports = router;
