// src/modules/questions/question.routes.js
const express = require('express');
const router = express.Router();
const controller = require('./question.controller');

router.post('/save', controller.create);
router.get('/getAll', controller.getAll);
router.put('/update/:id', controller.update);
router.delete('/delete/:id', controller.remove);

module.exports = router;
