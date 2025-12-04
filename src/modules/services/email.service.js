const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yuganthate@gmail.com",  // Same email
    pass: "hoxl jsjo aqyp qexm", // App Password only
  },
});

async function sendLeaveStatusMail(email, name, status) {
  if (!email) {
    console.log("⚠ No email found!");
    return;
  }

  const subject = `Leave Status Update - ${status}`;
  const message = `
Hello ${name},

Your leave request status has been updated to: ${status}.

Regards,
HR Team
`;

  try {
    await transporter.sendMail({
      from: "yuganthate@gmail.com", // Must match auth.user
      to: email,
      subject,
      text: message,
    });

    console.log("📩 Email Sent Successfully:", email);
  } catch (error) {
    console.error("🚨 Email Send Error:", error);
  }
}

module.exports = { sendLeaveStatusMail };
