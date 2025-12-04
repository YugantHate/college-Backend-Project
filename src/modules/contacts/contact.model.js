// src/modules/contacts/contact.model.js
const pool = require('../../config/db');

const ContactModel = {
  async create(data) {
    const { name, number, email, address } = data;

    const [result] = await pool.execute(
      `INSERT INTO contact_form (name, number, email, address)
       VALUES (?, ?, ?, ?)`,
      [name, number, email, address]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM contact_form WHERE id = ?',
      [result.insertId]
    );
    return rows[0];
  },

  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM contact_form');
    return rows;
  },
};

module.exports = ContactModel;
