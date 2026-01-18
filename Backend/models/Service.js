const pool = require("./db");

const Service = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM Services");
    return rows;
  },

  getById: async (serviceCode) => {
    const [rows] = await pool.query("SELECT * FROM Services WHERE ServiceCode = ?", [serviceCode]);
    return rows[0];
  },

  create: async (serviceCode, serviceName, servicePrice) => {
    const [result] = await pool.query(
      "INSERT INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      [serviceCode, serviceName, servicePrice]
    );
    return result;
  },

  update: async (serviceCode, serviceName, servicePrice) => {
    const [result] = await pool.query(
      "UPDATE Services SET ServiceName = ?, ServicePrice = ? WHERE ServiceCode = ?",
      [serviceName, servicePrice, serviceCode]
    );
    return result;
  },

  delete: async (serviceCode) => {
    const [result] = await pool.query("DELETE FROM Services WHERE ServiceCode = ?", [serviceCode]);
    return result;
  },
};

module.exports = Service;
