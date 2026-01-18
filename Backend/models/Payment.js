const pool = require("./db");

const Payment = {
  getAll: async () => {
    const [rows] = await pool.query(`
      SELECT p.*, sr.PlateNumber, c.Model, c.DriverPhone
      FROM Payment p
      JOIN ServiceRecord sr ON p.RecordNumber = sr.RecordNumber
      JOIN Car c ON sr.PlateNumber = c.PlateNumber
      ORDER BY p.PaymentDate DESC
    `);
    return rows;
  },

  getById: async (paymentNumber) => {
    const [rows] = await pool.query(`
      SELECT p.*, sr.PlateNumber, c.Model, c.DriverPhone
      FROM Payment p
      JOIN ServiceRecord sr ON p.RecordNumber = sr.RecordNumber
      JOIN Car c ON sr.PlateNumber = c.PlateNumber
      WHERE p.PaymentNumber = ?
    `, [paymentNumber]);
    return rows[0];
  },

  create: async (recordNumber, amountPaid, paymentDate, receiverName = "") => {
    const [result] = await pool.query(
      "INSERT INTO Payment (RecordNumber, AmountPaid, PaymentDate, ReceiverName) VALUES (?, ?, ?, ?)",
      [recordNumber, amountPaid, paymentDate, receiverName]
    );
    return result;
  },

  update: async (paymentNumber, recordNumber, amountPaid, paymentDate, receiverName) => {
    const [result] = await pool.query(
      "UPDATE Payment SET RecordNumber = ?, AmountPaid = ?, PaymentDate = ?, ReceiverName = ? WHERE PaymentNumber = ?",
      [recordNumber, amountPaid, paymentDate, receiverName, paymentNumber]
    );
    return result;
  },

  delete: async (paymentNumber) => {
    const [result] = await pool.query("DELETE FROM Payment WHERE PaymentNumber = ?", [paymentNumber]);
    return result;
  },

  getByRecordNumber: async (recordNumber) => {
    const [rows] = await pool.query("SELECT * FROM Payment WHERE RecordNumber = ?", [recordNumber]);
    return rows[0];
  },

  getDailyReport: async (date) => {
    const [rows] = await pool.query(`
      SELECT 
        p.PaymentNumber,
        sr.RecordNumber,
        sr.PlateNumber,
        c.Model,
        c.DriverPhone,
        p.AmountPaid,
        p.PaymentDate,
        p.ReceiverName
      FROM Payment p
      JOIN ServiceRecord sr ON p.RecordNumber = sr.RecordNumber
      JOIN Car c ON sr.PlateNumber = c.PlateNumber
      WHERE DATE(p.PaymentDate) = ?
      ORDER BY p.PaymentDate DESC
    `, [date]);
    return rows;
  },
};

module.exports = Payment;
