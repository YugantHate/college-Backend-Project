const pool = require("../../config/db");

const StaffModel = {

  async findByEmailAndCode(email, staffCode) {
    const [rows] = await pool.execute(
      "SELECT * FROM staff WHERE email = ? AND staff_code = ? LIMIT 1",
      [email, staffCode]
    );
    return rows[0] || null;
  },

  async findByStaffCode(staffCode) {
    const [rows] = await pool.execute(
      "SELECT * FROM staff WHERE staff_code = ? LIMIT 1",
      [staffCode]
    );
    return rows[0] || null;
  },

  async findByEmail(email) {
    const [rows] = await pool.execute(
      "SELECT * FROM staff WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  },

  async getAll() {
    const [rows] = await pool.execute("SELECT * FROM staff ORDER BY name ASC");
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.execute("SELECT * FROM staff WHERE id = ?", [id]);
    return rows[0] || null;
  },

  async update(id, payload) {
    const sql = `
      UPDATE staff SET
      name=?, email=?, phone=?, dob=?, join_date=?,
      gender=?, role=?, department=?, address=?, staff_code=?
      WHERE id=?
    `;

    const params = [
      payload.name, payload.email, payload.phone,
      payload.dob, payload.join_date,
      payload.gender, payload.role, payload.department,
      payload.address, payload.staff_code,
      id
    ];

    const [result] = await pool.execute(sql, params);
    return result;
  },

  async create(payload) {
    const sql = `
      INSERT INTO staff
      (name,email,phone,dob,join_date,gender,role,department,address,staff_code)
      VALUES (?,?,?,?,?,?,?,?,?,?)
    `;

    const params = [
      payload.name, payload.email, payload.phone,
      payload.dob, payload.join_date,
      payload.gender, payload.role, payload.department,
      payload.address, payload.staff_code
    ];

    const [result] = await pool.execute(sql, params);
    return result;
  },

  async delete(id) {
    const [result] = await pool.execute("DELETE FROM staff WHERE id = ?", [id]);
    return result;
  }

};

module.exports = StaffModel;
