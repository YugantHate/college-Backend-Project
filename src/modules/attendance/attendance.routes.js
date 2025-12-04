const express = require("express");
const router = express.Router();

const {
  scanAttendance,
  getTodayAttendance,
  getMonthlySheet
} = require("./attendance.controller");

router.post("/scan", scanAttendance);
router.get("/today", getTodayAttendance);
router.get("/monthly", getMonthlySheet); // 📌 Added

module.exports = router;
