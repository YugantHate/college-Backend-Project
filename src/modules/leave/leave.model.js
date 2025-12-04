const db = require("../../config/db");

class LeaveModel {
  static async applyLeave(staffId, leaveDateStart, leaveDateEnd, leaveType, reason, totalDays) {
    await db.query(
      `INSERT INTO staff_leave 
      (staff_id, leave_date_start, leave_date_end, leave_type, reason, total_days, status)
      VALUES (?, ?, ?, ?, ?, ?, 'PENDING')`,
      [staffId, leaveDateStart, leaveDateEnd, leaveType, reason, totalDays]
    );
  }

static async getAllLeaves() {
  const [rows] = await db.query(`
    SELECT 
      L.*, 
      S.name, 
      S.staff_code, 
      S.phone, 
      S.email
    FROM staff_leave L
    JOIN staff S ON S.id = L.staff_id
    ORDER BY L.id DESC
  `);
  return rows;
}


  static async updateStatus(id, status) {
    await db.query(
      "UPDATE staff_leave SET status=? WHERE id=?",
      [status, id]
    );
  }
}

module.exports = LeaveModel;
