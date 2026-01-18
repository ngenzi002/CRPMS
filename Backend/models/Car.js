const pool = require("./db");

const Car = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM Car");
    return rows;
  },

  getById: async (plateNumber) => {
    const [rows] = await pool.query("SELECT * FROM Car WHERE PlateNumber = ?", [plateNumber]);
    return rows[0];
  },

  create: async (plateNumber, type, model, manufacturingYear, driverPhone, mechanicName) => {
    const [result] = await pool.query(
      "INSERT INTO Car (PlateNumber, Type, Model, ManufacturingYear, DriverPhone, MechanicName) VALUES (?, ?, ?, ?, ?, ?)",
      [plateNumber, type, model, manufacturingYear, driverPhone, mechanicName]
    );
    return result;
  },

  update: async (plateNumber, type, model, manufacturingYear, driverPhone, mechanicName) => {
    const [result] = await pool.query(
      "UPDATE Car SET Type = ?, Model = ?, ManufacturingYear = ?, DriverPhone = ?, MechanicName = ? WHERE PlateNumber = ?",
      [type, model, manufacturingYear, driverPhone, mechanicName, plateNumber]
    );
    return result;
  },

  delete: async (plateNumber) => {
    const [result] = await pool.query("DELETE FROM Car WHERE PlateNumber = ?", [plateNumber]);
    return result;
  },
};

module.exports = Car;
