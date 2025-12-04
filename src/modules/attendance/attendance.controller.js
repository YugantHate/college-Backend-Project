const AttendanceModel = require("./attendance.model");
const StaffModel = require("../staffRegistration/staffRegistration.model");

const SHIFT_START = "09:30";

function classifyStatus(now) {
  const [h, m] = SHIFT_START.split(":").map(Number);
  const shiftTime = new Date(now);
  shiftTime.setHours(h, m, 0, 0);
  return now <= shiftTime ? "Present" : "Late";
}

exports.scanAttendance = async (req, res) => {
  try {
    const { staffCode } = req.body;
    const staff = await StaffModel.findByStaffCode(staffCode);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    const now = new Date();
    const date = now.toISOString().slice(0, 10);

    // Check if already scanned today
    const already = await AttendanceModel.findByDateStaff(date, staff.id);

    if (already) {
      return res.status(400).json({
        message: "already scanned today",
        staff,
        time: already.time,
        status: already.status,
      });
    }

    const time = now.toTimeString().slice(0, 8);
    const status = classifyStatus(now);

    await AttendanceModel.markAttendance(
      staff.id,
      staff.name,
      date,
      time,
      status
    );

    res.json({ staff, time, status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Scan failed" });
  }
};

exports.getTodayAttendance = async (_, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const list = await AttendanceModel.getToday(today);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Error loading" });
  }
};
exports.getMonthlySheet = async (req, res) => {
  try {
    const year = Number(req.query.year);
    const month = Number(req.query.month);

    const { staffRows, attRows, lastDay } =
      await AttendanceModel.getMonthly(year, month);

    const sheet = staffRows.map((s) => ({
      staffId: s.id,
      name: s.name,
      days: {},
      present: 0,
      late: 0,
      absent: 0,
    }));

    const map = new Map(sheet.map((r) => [r.staffId, r]));

    for (let r of attRows) {
      const rec = map.get(r.staff_id);
      if (!rec) continue;

      const day = new Date(r.date).getDate();
      rec.days[day] = r.status === "Present" ? "P" : "L";

      if (r.status === "Present") rec.present++;
      if (r.status === "Late") rec.late++;
    }

    for (let rec of sheet) {
      for (let d = 1; d <= lastDay; d++) {
        if (!rec.days[d]) {
          const recordDate = new Date(year, month - 1, d);

          if (recordDate.getDay() === 0) {
            rec.days[d] = "O"; // Sunday off
          } else if (recordDate > new Date()) {
            rec.days[d] = "-"; // Future
          } else {
            rec.days[d] = "A"; // Absent
            rec.absent++;
          }
        }
      }
    }

    res.json(sheet);
  } catch (err) {
    console.error("Monthly sheet error:", err);
    res.status(500).json({ message: "Monthly report error" });
  }
};
