const pool = require("../../config/db");

const StaffModel = {
  async create(data) {
    const sql = `
      INSERT INTO staff 
      (name, email, phone, dob, join_date, gender, role, department, staff_code, address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      data.name,
      data.email,
      data.phone,
      data.dob || null,
      data.joinDate || null,
      data.gender,
      data.role,
      data.department,
      data.staffCode,
      data.address,
    ];
    const [result] = await pool.execute(sql, params);
    return result;
  },

  async getAll() {
    const [rows] = await pool.execute("SELECT * FROM staff ORDER BY name ASC");
    return rows;
  },

  async findByStaffCode(staffCode) {
    const [rows] = await pool.execute(
      "SELECT * FROM staff WHERE staff_code = ?",
      [staffCode]
    );
    return rows[0] || null;
  },

  async update(id, data) {
    const sql = `
      UPDATE staff SET
        name = ?, email = ?, phone = ?, dob = ?, join_date = ?, gender = ?,
        role = ?, department = ?, staff_code = ?, address = ?
      WHERE id = ?
    `;
    const params = [
      data.name,
      data.email,
      data.phone,
      data.dob || null,
      data.joinDate || null,
      data.gender,
      data.role,
      data.department,
      data.staffCode,
      data.address,
      id,
    ];
    const [result] = await pool.execute(sql, params);
    return result;
  },

  async delete(id) {
    const [result] = await pool.execute("DELETE FROM staff WHERE id = ?", [id]);
    return result;
  },
};

module.exports = StaffModel;
