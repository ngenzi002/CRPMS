const mysql = require("mysql2/promise");

// Simple database connection configuration
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "CRPMS",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test the connection immediately
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✓ Database connected successfully to CRPMS");
    connection.release();
  } catch (error) {
    console.error("✗ Database connection failed:", error.message);
    console.error("  Make sure MySQL is running and CRPMS database exists");
  }
})();

module.exports = pool;
