// src/cron/dailyReport.js

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const pool = require("../config/db");
require("pdfkit-table");

async function fetchTable(sql) {
  const [rows] = await pool.execute(sql);
  return rows;
}

async function runDailyReport() {
  try {
    console.log("⏳ Generating daily report...");

    const reportsDir = path.join(__dirname, "..", "..", "reports");
    if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });

    const filePath = path.join(
      reportsDir,
      `daily-report-${new Date().toISOString().slice(0, 10)}.pdf`
    );

    const doc = new PDFDocument({
      margin: 30,
      size: "A4",
      layout: "landscape"
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    doc.fontSize(22).text("Daily College Report", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Generated On: ${new Date().toLocaleString()}`);
    doc.moveDown();

    /* ============================================================
       1️⃣ FEE PAYMENT TABLE
    ============================================================ */
    const feePayment = await fetchTable(`
      SELECT student_admission_no, student_name, mobile,
             total_fee, paid_fee, balance_fee, mode, academic_year
      FROM fee_payment ORDER BY id
    `);

    await doc.table(
      {
        title: "Fee Payment Records",
        headers: [
          "Adm No", "Name", "Mobile", "Total Fee", "Paid Fee", "Balance",
          "Mode", "Year"
        ],
        rows: feePayment.map(r => [
          r.student_admission_no,
          r.student_name,
          r.mobile,
          r.total_fee,
          r.paid_fee,
          r.balance_fee,
          r.mode,
          r.academic_year
        ])
      },
      { width: 760 }   // 👈 IMPORTANT FIX
    );

    doc.moveDown(2);

    /* ============================================================
       2️⃣ PAYMENT HISTORY
    ============================================================ */
    const history = await fetchTable(`
      SELECT h.admission_no, f.student_name, h.paid_amount,
             h.mode, h.payment_date
      FROM payment_history h
      LEFT JOIN fee_payment f ON h.fee_id = f.id
      ORDER BY h.id
    `);

    await doc.table(
      {
        title: "Payment History",
        headers: ["Adm No", "Name", "Amount", "Mode", "Date-Time"],
        rows: history.map(r => [
          r.admission_no,
          r.student_name,
          r.paid_amount,
          r.mode,
          r.payment_date ? new Date(r.payment_date).toLocaleString() : ""
        ])
      },
      { width: 760 }
    );

    doc.moveDown(2);

    /* ============================================================
       3️⃣ ADMISSION FORM TABLE
    ============================================================ */
    const admissions = await fetchTable(`
      SELECT admission_number, name, email, mobile, department, address, admission_date
      FROM admission_form ORDER BY id
    `);

    await doc.table(
      {
        title: "Admission Records",
        headers: ["Adm No", "Name", "Email", "Mobile", "Dept", "Address", "Date"],
        rows: admissions.map(r => [
          r.admission_number,
          r.name,
          r.email,
          r.mobile,
          r.department,
          r.address,
          r.admission_date ? new Date(r.admission_date).toLocaleDateString() : ""
        ])
      },
      { width: 760 }
    );

    doc.end();

    stream.on("finish", () => {
      console.log("📄 PDF Saved:", filePath);
    });

  } catch (err) {
    console.error("❌ Error (Daily Report):", err);
  }
}

module.exports = runDailyReport;
