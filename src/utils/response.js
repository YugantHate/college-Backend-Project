// src/utils/response.js
const success = (res, data, message = 'OK', status = 200) => {
  return res.status(status).json({ success: true, message, data });
};

const error = (res, message = 'Something went wrong', status = 500) => {
  return res.status(status).json({ success: false, message });
};

module.exports = { success, error };
