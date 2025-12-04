const express = require("express");
const router = express.Router();
const LeaveController = require("./leave.controller");

router.post("/apply", LeaveController.applyLeave);
router.get("/all", LeaveController.getAllLeaves);
router.post("/status", LeaveController.updateLeaveStatus);

module.exports = router;
