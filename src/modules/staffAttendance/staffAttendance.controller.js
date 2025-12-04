// backend/modules/attendance/attendance.controller.js
const AttendanceModel = require("./attendance.model");
const StaffModel = require("../staffRegistration/staffRegistration.model");

const SHIFT_START = "09:30"; // 9:30 AM
const LATE_AFTER_MINUTES = 5; // after 09:35 considered Late

function classifyStatus(now) {
  const [h, m] = SHIFT_START.split(":").map(Number);
  const shiftDate = new Date(now);
  shiftDate.setHours(h, m, 0, 0);

  const lateLimit = new Date(shiftDate.getTime() + LATE_AFTER_MINUTES * 60000);
  return now <= lateLimit ? "Present" : "Late";
}

// POST /api/attendance/scan  { staffCode }
exports.scanAttendance = async (req, res) => {
  try {
    const { staffCode } = req.body;
    if (!staffCode) {
      return res.status(400).json({ message: "staffCode required" });
    }

    const staff = await StaffModel.findByStaffCode(staffCode);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    const now = new Date();
    const date = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const time = now.toTimeString().slice(0, 8); // HH:MM:SS
    const status = classifyStatus(now);

    await AttendanceModel.markAttendance(staff.id, date, time, status);

    res.json({
      message: "Attendance marked",
      staff: { id: staff.id, name: staff.name },
      date,
      time,
      status,
    });
  } catch (err) {
    console.error("scanAttendance error:", err);
    res.status(500).json({ message: "Error marking attendance" });
  }
};

// GET /api/attendance/today
exports.getTodayAttendance = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const rows = await AttendanceModel.getToday(today);
    res.json(rows);
  } catch (err) {
    console.error("getTodayAttendance error:", err);
    res.status(500).json({ message: "Error fetching today attendance" });
  }
};

// GET /api/attendance/monthly?year=2025&month=11
exports.getMonthlySheet = async (req, res) => {
  try {
    const year = Number(req.query.year);
    const month = Number(req.query.month);

    if (!year || !month) {
      return res.status(400).json({ message: "year and month required" });
    }

    const { staffRows, attRows } = await AttendanceModel.getMonthly(
      year,
      month
    );

    const sheet = staffRows.map((s) => ({
      staffId: s.id,
      name: s.name,
      days: {}, // { '1': 'P', '2': 'L', ... }
      present: 0,
      late: 0,
      absent: 0,
    }));

    const byStaff = new Map(sheet.map((r) => [r.staffId, r]));

    attRows.forEach((row) => {
      const d = new Date(row.date);
      const day = String(d.getDate());
      const rec = byStaff.get(row.staff_id);
      if (!rec) return;

      rec.days[day] = row.status === "Present" ? "P" : "L";

      if (row.status === "Present") rec.present += 1;
      else if (row.status === "Late") rec.late += 1;
    });

    res.json(sheet);
  } catch (err) {
    console.error("getMonthlySheet error:", err);
    res.status(500).json({ message: "Error fetching monthly sheet" });
  }
};
