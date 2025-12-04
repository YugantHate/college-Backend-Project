// const pool = require('./db');

// async function createTables() {
//   try {
//     // ========== ADMISSION FORM ==========
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS admission_form (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         admission_number VARCHAR(50),
//         name VARCHAR(100),
//         email VARCHAR(100),
//         mobile VARCHAR(50),
//         address TEXT,
//         department VARCHAR(100),
//         admission_date DATETIME
//       )
//     `);

//     // ========== FEE PAYMENT ==========
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS fee_payment (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         student_admission_no VARCHAR(50),
//         student_name VARCHAR(100),
//         student_email VARCHAR(100),
//         total_fee DECIMAL(10,2),
//         paid_fee DECIMAL(10,2),
//         balance_fee DECIMAL(10,2),
//         mode VARCHAR(50),
//         academic_year VARCHAR(50),
//         mobile VARCHAR(50),
//         address TEXT,
//         department VARCHAR(50)
//       )
//     `);

//     // ========== PAYMENT HISTORY ==========
    // await pool.execute(`
    //   CREATE TABLE IF NOT EXISTS payment_history (
    //     id INT AUTO_INCREMENT PRIMARY KEY,
    //     fee_id INT,
    //     paid_amount DECIMAL(10,2),
    //     mode VARCHAR(50),
    //     payment_date DATETIME,
    //     admission_no VARCHAR(50),
    //     mobile VARCHAR(50),
    //     FOREIGN KEY (fee_id) REFERENCES fee_payment(id) ON DELETE CASCADE
    //   )
    // `);

//     // ========== AMPLITUDE QUESTIONS ==========
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS amplitude_question (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         question TEXT,
//         correct_answer VARCHAR(200),
//         marks INT
//       )
//     `);

//     // ========== AMPLITUDE QUESTION OPTIONS ==========
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS amplitude_question_options (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         question_id INT,
//         option_text VARCHAR(200),
//         FOREIGN KEY (question_id) REFERENCES amplitude_question(id) ON DELETE CASCADE
//       )
//     `);

//     // ========== CONTACT FORM ==========
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS contact_form (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         name VARCHAR(100),
//         email VARCHAR(100),
//         mobile VARCHAR(50),
//         subject VARCHAR(200),
//         message TEXT,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//       )
//     `);

//     console.log("✅ All tables verified/created successfully!");

//   } catch (err) {
//     console.error("❌ Error creating tables:", err);
//   }
// }

// module.exports = createTables;




// CREATE TABLE IF NOT EXISTS staff (
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   name VARCHAR(255),
//   email VARCHAR(255),
//   phone VARCHAR(50),
//   dob DATE,
//   join_date DATE,
//   gender VARCHAR(20),
//   role VARCHAR(100),
//   department VARCHAR(100),
//   staff_code VARCHAR(100) UNIQUE
// );

// CREATE TABLE IF NOT EXISTS attendance (
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   staff_id INT,
//   date DATE,
//   time TIME,
//   status VARCHAR(20),
//   FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
//   UNIQUE KEY uniq_staff_date (staff_id, date)
// );