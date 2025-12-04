// src/config/db.js
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// 🔹 Function to create DB if it doesn't exist
const createDatabaseIfNotExists = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || ''
    });

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`
    );

    console.log(`✔ Database '${process.env.DB_NAME}' is ready.`);

    await connection.end();
  } catch (error) {
    console.error("❌ Error creating database:", error);
  }
};

// Call the DB creation function
createDatabaseIfNotExists();

// 🔹 Now create pool for future queries
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONN_LIMIT) || 20,
  queueLimit: 0,
});

module.exports = pool;
