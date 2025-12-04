const express = require("express");
const router = express.Router();
const controller = require("./testResult.controller");

router.post("/result", controller.submit);
router.get("/results", controller.getAll);

module.exports = router;
