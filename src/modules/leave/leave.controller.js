const LeaveModel = require("./leave.model");
const { sendLeaveStatusMessage } = require("../whatsapp/whatsapp.service");
const { sendLeaveStatusMail } = require("../services/email.service");

exports.applyLeave = async (req, res) => {
  try {
    const { staffId, leaveDateStart, leaveDateEnd, leaveType, reason, totalDays } = req.body;

    await LeaveModel.applyLeave(
      staffId,
      leaveDateStart,
      leaveDateEnd,
      leaveType,
      reason,
      totalDays
    );

    res.json({ message: "Leave Applied Successfully" });

  } catch (err) {
    console.error("applyLeave error:", err);
    res.status(500).json({ message: "Failed to apply leave" });
  }
};

exports.getAllLeaves = async (_, res) => {
  try {
    const rows = await LeaveModel.getAllLeaves();
    res.json(rows);
  } catch (err) {
    console.error("getAllLeaves error:", err);
    res.status(500).json({ message: "Database Error" });
  }
};

// exports.updateLeaveStatus = async (req, res) => {
//   try {
//     const { id, status } = req.body;
//     await LeaveModel.updateStatus(id, status);
//     res.json({ message: "Status Updated" });
//   } catch (err) {
//     console.error("updateLeaveStatus error:", err);
//     res.status(500).json({ message: "Update Failed" });
//   }
// };


exports.updateLeaveStatus = async (req, res) => {
  try {
    const { id, status, name, email } = req.body;

    await LeaveModel.updateStatus(id, status);

    try {
      if (email) {
        await sendLeaveStatusMail(email, name, status);
      } else {
        console.log("⚠ Email missing. Not Sent!");
      }
    } catch (err) {
      console.error("Email Send Error:", err);
    }

    res.json({ message: "Status Updated" });

  } catch (err) {
    console.error("Update Leave Status Error:", err);
    res.status(500).json({ message: "Update Failed", error: err.message });
  }
};
