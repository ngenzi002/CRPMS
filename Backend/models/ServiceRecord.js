const pool = require("./db");

const ServiceRecord = {
  getAll: async () => {
    const [rows] = await pool.query(`
      SELECT sr.*, c.Model, c.Type, c.DriverPhone
      FROM ServiceRecord sr
      JOIN Car c ON sr.PlateNumber = c.PlateNumber
      ORDER BY sr.ServiceDate DESC
    `);
    return rows;
  },

  getById: async (recordNumber) => {
    const [rows] = await pool.query(`
      SELECT sr.*, c.Model, c.Type, c.DriverPhone
      FROM ServiceRecord sr
      JOIN Car c ON sr.PlateNumber = c.PlateNumber
      WHERE sr.RecordNumber = ?
    `, [recordNumber]);
    return rows[0];
  },

  getServices: async (recordNumber) => {
    const [rows] = await pool.query(`
      SELECT s.ServiceCode, s.ServiceName, s.ServicePrice
      FROM ServiceRecord_Services rss
      JOIN Services s ON rss.ServiceCode = s.ServiceCode
      WHERE rss.RecordNumber = ?
    `, [recordNumber]);
    return rows;
  },

  create: async (plateNumber, serviceDate, totalAmount = 0) => {
    const [result] = await pool.query(
      "INSERT INTO ServiceRecord (PlateNumber, ServiceDate, TotalAmount) VALUES (?, ?, ?)",
      [plateNumber, serviceDate, totalAmount]
    );
    return result;
  },

  addService: async (recordNumber, serviceCode) => {
    const [result] = await pool.query(
      "INSERT INTO ServiceRecord_Services (RecordNumber, ServiceCode) VALUES (?, ?)",
      [recordNumber, serviceCode]
    );
    return result;
  },

  removeService: async (recordNumber, serviceCode) => {
    const [result] = await pool.query(
      "DELETE FROM ServiceRecord_Services WHERE RecordNumber = ? AND ServiceCode = ?",
      [recordNumber, serviceCode]
    );
    return result;
  },

  update: async (recordNumber, plateNumber, serviceDate, totalAmount) => {
    const [result] = await pool.query(
      "UPDATE ServiceRecord SET PlateNumber = ?, ServiceDate = ?, TotalAmount = ? WHERE RecordNumber = ?",
      [plateNumber, serviceDate, totalAmount, recordNumber]
    );
    return result;
  },

  delete: async (recordNumber) => {
    const [result] = await pool.query("DELETE FROM ServiceRecord WHERE RecordNumber = ?", [recordNumber]);
    return result;
  },

  getByPlateNumber: async (plateNumber) => {
    const [rows] = await pool.query(`
      SELECT sr.* FROM ServiceRecord sr
      WHERE sr.PlateNumber = ?
      ORDER BY sr.ServiceDate DESC
    `, [plateNumber]);
    return rows;
  },
};

module.exports = ServiceRecord;
