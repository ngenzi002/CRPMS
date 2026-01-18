const pool = require("./db");

const User = {
  findByUsername: async (username) => {
    const [rows] = await pool.query("SELECT * FROM User WHERE Username = ?", [username]);
    return rows[0];
  },

  create: async (username, hashedPassword, fullName = "") => {
    const [result] = await pool.query(
      "INSERT INTO User (Username, Password, FullName) VALUES (?, ?, ?)",
      [username, hashedPassword, fullName]
    );
    return result;
  },

  findById: async (userId) => {
    const [rows] = await pool.query("SELECT * FROM User WHERE UserID = ?", [userId]);
    return rows[0];
  },
};

module.exports = User;
