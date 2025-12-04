// src/server.js

const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const PORT = process.env.PORT || 8088;

app.listen(PORT, () => {
  console.log(`🚀 College backend running on port ${PORT}`);
});

// CRON JOB
const cron = require("node-cron");
const runDailyReport = require("./cron/dailyReport");

// Runs every day at 9:00 PM
cron.schedule("27 21 * * *", () => {
  console.log("⏳ Running daily cron...");
  runDailyReport();
});
