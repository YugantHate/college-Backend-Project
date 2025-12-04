const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ====================== ROUTES =======================

// Admission Form
app.use("/api/admissionForm", require("./modules/admissions/admission.routes"));

// Fees
app.use("/api/fees", require("./modules/fees/fee.routes"));

// History
app.use("/api/history", require("./modules/history/history.routes"));

// Contacts
app.use("/api/contacts", require("./modules/contacts/contact.routes"));

// Questions
app.use("/api/questions", require("./modules/questions/question.routes"));

// Test Results
// app.use("/api/test-results", require("./modules/testResults/testResult.routes"));
const testResultRoutes = require("./modules/testResults/testResult.routes");
app.use("/api/test", testResultRoutes);

// ====== STAFF ======
app.use("/api/staff", require("./modules/staffRegistration/staffRegistration.routes"));

// ====== ATTENDANCE ======
app.use("/api/attendance", require("./modules/attendance/attendance.routes"));


app.use("/api/leave",require("./modules/leave/leave.routes"));


// =====================================================

module.exports = app;
