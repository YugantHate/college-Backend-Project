// src/modules/admissions/admission.model.js
const pool = require('../../config/db');

const AdmissionModel = {
  async create(data) {
    const {
      admissionNumber,
      name,
      email,
      mobile,
      address,
      department,
      admissionDate,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO admission_form
       (admission_number, name, email, mobile, address, department, admission_date)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [admissionNumber, name, email, mobile, address, department, admissionDate]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM admission_form WHERE id = ?',
      [result.insertId]
    );
    return rows[0];
  },

  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM admission_form');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM admission_form WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async update(id, data) {
    const {
      admissionNumber,
      name,
      email,
      mobile,
      address,
      department,
      admissionDate,
    } = data;

    const [result] = await pool.execute(
      `UPDATE admission_form SET
        admission_number = ?, name = ?, email = ?, mobile = ?,
        address = ?, department = ?, admission_date = ?
       WHERE id = ?`,
      [
        admissionNumber,
        name,
        email,
        mobile,
        address,
        department,
        admissionDate,
        id,
      ]
    );

    if (result.affectedRows === 0) return null;

    const [rows] = await pool.execute(
      'SELECT * FROM admission_form WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  async remove(id) {
    const [result] = await pool.execute(
      'DELETE FROM admission_form WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
};

module.exports = AdmissionModel;
