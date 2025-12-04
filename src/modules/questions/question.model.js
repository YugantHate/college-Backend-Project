// src/modules/questions/question.model.js
const pool = require('../../config/db');

const QuestionModel = {
  async create(data) {
    const { question, options = [], correctAnswer, marks } = data;

    const [result] = await pool.execute(
      `INSERT INTO amplitude_question
       (question, options_json, correct_answer, marks)
       VALUES (?, ?, ?, ?)`,
      [question, JSON.stringify(options), correctAnswer, marks]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM amplitude_question WHERE id = ?',
      [result.insertId]
    );
    const row = rows[0];
    row.options = JSON.parse(row.options_json || '[]');
    return row;
  },

  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM amplitude_question');
    return rows.map((r) => ({
      ...r,
      options: JSON.parse(r.options_json || '[]'),
    }));
  },

  async update(id, data) {
    const { question, options = [], correctAnswer, marks } = data;
    const [result] = await pool.execute(
      `UPDATE amplitude_question
       SET question = ?, options_json = ?, correct_answer = ?, marks = ?
       WHERE id = ?`,
      [question, JSON.stringify(options), correctAnswer, marks, id]
    );
    if (result.affectedRows === 0) return null;

    const [rows] = await pool.execute(
      'SELECT * FROM amplitude_question WHERE id = ?',
      [id]
    );
    const row = rows[0];
    row.options = JSON.parse(row.options_json || '[]');
    return row;
  },

  async remove(id) {
    const [result] = await pool.execute(
      'DELETE FROM amplitude_question WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
};

module.exports = QuestionModel;
