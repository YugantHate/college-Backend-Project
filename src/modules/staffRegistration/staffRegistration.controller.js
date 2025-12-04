const StaffModel = require("./staffRegistration.model");

exports.registerStaff = async (req, res) => {
  try {
    const result = await StaffModel.create(req.body); // ✔ FIXED
    res.status(201).json({ message: "Staff added", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving staff" });
  }
};


exports.getAllStaff = async (req, res) => {
  try {
    const staff = await StaffModel.getAll();
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

exports.updateStaff = async (req, res) => {
  try {
    const result = await StaffModel.update(req.params.id, req.body);
    res.json({ message: "Staff updated" });
  } catch (err) {
    res.status(500).json({ message: "Error updating" });
  }
};

exports.deleteStaff = async (req, res) => {
  try {
    await StaffModel.delete(req.params.id);
    res.json({ message: "Staff deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting" });
  }
};



exports.staffLogin = async (req, res) => {
  try {
    const { email, staffCode } = req.body;

    if (!email || !staffCode) {
      return res.status(400).json({ message: "Email & Staff Code required" });
    }

    const staff = await StaffModel.findByEmailAndCode(email, staffCode);
    if (!staff) {
      return res.status(401).json({ message: "Invalid Email or Staff Code" });
    }

    res.json({
      message: "Login Successful",
      staff: {
        id: staff.id,
        name: staff.name,
        email: staff.email,
        staff_code: staff.staff_code,
      },
    });
  } catch (err) {
    console.error("staffLogin error:", err);
    res.status(500).json({ message: "Login failed" });
  }
};