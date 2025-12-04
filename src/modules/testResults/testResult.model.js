const pool = require('../../config/db');

const TestResultModel = {
  async create(data) {
    const {
      admissionNo,
      studentName,
      email,
      phone,
      warnings,
      marks,
      totalQuestions,
    } = data;

    const submittedAt = new Date();

    const [result] = await pool.execute(
      `INSERT INTO amplitude_testresults
      (admission_no, student_name, email, phone, warnings, marks, total_questions, submitted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        admissionNo,
        studentName,
        email,
        phone,
        warnings,
        marks,
        totalQuestions,
        submittedAt,
      ]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM amplitude_testresults WHERE id = ?',
      [result.insertId]
    );

    return rows[0];
  },

  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM amplitude_testresults');
    return rows;
  },
};

module.exports = TestResultModel;
