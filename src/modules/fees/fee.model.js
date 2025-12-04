// src/modules/fees/fee.model.js
const pool = require('../../config/db');

const FeeModel = {
  async create(data) {
    const {
      studentAdmissionNo,
      studentName,
      studentEmail,
      totalFee,
      paidFee,
      balanceFee,
      mode,
      academicYear,
      mobile,
      address,
      department,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO fee_payment
       (student_admission_no, student_name, student_email, total_fee, paid_fee,
        balance_fee, mode, academic_year, mobile, address, department)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        studentAdmissionNo,
        studentName,
        studentEmail,
        totalFee,
        paidFee,
        balanceFee,
        mode,
        academicYear,
        mobile,
        address,
        department,
      ]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM fee_payment WHERE id = ?',
      [result.insertId]
    );
    return rows[0];
  },

  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM fee_payment');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM fee_payment WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async updatePaid(id, paidFee, mode) {
    const fee = await this.findById(id);
    if (!fee) return null;

    const currentPaid = fee.paid_fee || 0;
    const add = paidFee || 0;
    const newPaid = currentPaid + add;
    const newBalance = (fee.total_fee || 0) - newPaid;

    const finalMode = mode || fee.mode;

    await pool.execute(
      `UPDATE fee_payment
       SET paid_fee = ?, balance_fee = ?, mode = ?
       WHERE id = ?`,
      [newPaid, newBalance, finalMode, id]
    );

    return this.findById(id);
  },
};

module.exports = FeeModel;
