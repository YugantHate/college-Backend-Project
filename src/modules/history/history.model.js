// src/modules/history/history.model.js
const pool = require('../../config/db');

const HistoryModel = {
  async create(data) {
    const { feeId, paidAmount, mode, paymentDate, admissionNo } = data;

    const [result] = await pool.execute(
      `INSERT INTO payment_history
       (fee_id, paid_amount, mode, payment_date, admission_no)
       VALUES (?, ?, ?, ?, ?)`,
      [feeId, paidAmount, mode, paymentDate, admissionNo]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM payment_history WHERE id = ?',
      [result.insertId]
    );

    return rows[0];
  },


  async findByFeeIdWithFee(feeId) {
    const [rows] = await pool.execute(
      `SELECT
          h.id,
          h.paid_amount,
          h.mode,
          h.payment_date,
          h.admission_no,
          f.student_name,
          f.academic_year,
          f.mobile
       FROM payment_history h
       LEFT JOIN fee_payment f ON h.fee_id = f.id
       WHERE h.fee_id = ?`,
      [feeId]
    );
    return rows;
  },
};

module.exports = HistoryModel;
