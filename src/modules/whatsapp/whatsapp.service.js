function sendLeaveStatusMessage(phone, name, status) {
  if (!phone) {
    console.log("⚠ No phone number found!");
    return;
  }

  console.log(`📩 Sending WhatsApp: ${status} → ${phone}`);

  // TODO: Add your actual WhatsApp API integration here
  sendLeaveStatusMessage(phone, name, status);

}

module.exports = { sendLeaveStatusMessage };
