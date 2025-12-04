// backend/modules/staffRegistration/staff.routes.js
const router = require("express").Router();
const StaffModel = require("./staffRegistration.model");

router.get("/list", async (req, res) => {
  try {
    const rows = await StaffModel.getAll();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching staff list" });
  }
});

// optional create/update/delete endpoints as you need

module.exports = router;
