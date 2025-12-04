const router = require("express").Router();
const StaffModel = require("./staffRegistration.model");

// 📌 CREATE STAFF
router.post("/create", async (req, res) => {
  try {
    const result = await StaffModel.create(req.body);
    res.status(201).json({ message: "Staff added", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating staff" });
  }
});

// 📌 GET ALL STAFF
router.get("/list", async (req, res) => {
  try {
    const rows = await StaffModel.getAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching staff list" });
  }
});

// 📌 GET STAFF BY ID
router.get("/:id", async (req, res) => {
  try {
    const staff = await StaffModel.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: "Not found" });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

// 📌 UPDATE STAFF
router.put("/update/:id", async (req, res) => {
  try {
    await StaffModel.update(req.params.id, req.body);
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

// 📌 DELETE STAFF
router.delete("/delete/:id", async (req, res) => {
  try {
    await StaffModel.delete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

// 📌 LOGIN — Email + Staff Code
router.post("/login", async (req, res) => {
  try {
    const { email, staffCode } = req.body;
    if (!email || !staffCode)
      return res.status(400).json({ message: "Email & Staff Code required" });

    const staff = await StaffModel.findByEmailAndCode(email, staffCode);
    if (!staff)
      return res.status(401).json({ message: "Invalid Email or Staff Code" });

    res.json({ message: "Login success", staff });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login Error" });
  }
});

module.exports = router;