const db = require("../../config/db");

class AttendanceModel {
  static async findByDateStaff(date, staffId) {
    const [rows] = await db.query(
      "SELECT * FROM attendance WHERE date = ? AND staff_id = ? LIMIT 1",
      [date, staffId]
    );
    return rows[0];
  }

  static async markAttendance(staffId, name, date, time, status) {
    await db.query(
      "INSERT INTO attendance (staff_id, name, date, time, status) VALUES (?, ?, ?, ?, ?)",
      [staffId, name, date, time, status]
    );
  }

  static async getToday(date) {
    const [rows] = await db.query(
      "SELECT * FROM attendance WHERE date = ? ORDER BY time ASC",
      [date]
    );
    return rows;
  }

  static async getMonthly(year, month) {
    const start = `${year}-${String(month).padStart(2, "0")}-01`;
    const end = `${year}-${String(month).padStart(2, "0")}-31`;

    const [staffRows] = await db.query(
      "SELECT id, name FROM staff ORDER BY name"
    );

    const [attRows] = await db.query(
      "SELECT staff_id, date, status FROM attendance WHERE date BETWEEN ? AND ?",
      [start, end]
    );

    const lastDay = new Date(year, month, 0).getDate();

    return { staffRows, attRows, lastDay };
  }
}

module.exports = AttendanceModel;
