const mysql = require("mysql2/promise");

const initializeDatabase = async () => {
  try {
    // Connect without database to create it
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
    });

    // Create database if not exists
    await connection.execute("CREATE DATABASE IF NOT EXISTS CRPMS");
    console.log("Database CRPMS created or already exists");

    // Switch to CRPMS database
    await connection.execute("USE CRPMS");

    // Create Users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Users (
        UserID INT AUTO_INCREMENT PRIMARY KEY,
        Username VARCHAR(50) UNIQUE NOT NULL,
        Password VARCHAR(255) NOT NULL,
        Role ENUM('admin', 'mechanic') DEFAULT 'mechanic',
        CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Users table created");

    // Create Services table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Services (
        ServiceCode VARCHAR(50) PRIMARY KEY,
        ServiceName VARCHAR(100) NOT NULL,
        ServicePrice DECIMAL(10, 2) NOT NULL
      )
    `);
    console.log("Services table created");

    // Create Car table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Car (
        PlateNumber VARCHAR(50) PRIMARY KEY,
        Type VARCHAR(50) NOT NULL,
        Model VARCHAR(100) NOT NULL,
        ManufacturingYear INT NOT NULL,
        DriverPhone VARCHAR(20) NOT NULL,
        MechanicName VARCHAR(100) NOT NULL,
        CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Car table created");

    // Create ServiceRecord table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS ServiceRecord (
        RecordNumber INT AUTO_INCREMENT PRIMARY KEY,
        PlateNumber VARCHAR(50) NOT NULL,
        ServiceCode VARCHAR(50) NOT NULL,
        ServiceDate DATE NOT NULL,
        Status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
        Notes TEXT,
        CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber),
        FOREIGN KEY (ServiceCode) REFERENCES Services(ServiceCode)
      )
    `);
    console.log("ServiceRecord table created");

    // Create Payment table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Payment (
        PaymentNumber INT AUTO_INCREMENT PRIMARY KEY,
        RecordNumber INT NOT NULL,
        AmountPaid DECIMAL(10, 2) NOT NULL,
        PaymentDate DATE NOT NULL,
        PaymentMethod ENUM('cash', 'card', 'cheque') DEFAULT 'cash',
        Status ENUM('pending', 'completed', 'refunded') DEFAULT 'pending',
        CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (RecordNumber) REFERENCES ServiceRecord(RecordNumber)
      )
    `);
    console.log("Payment table created");

    // Insert default services
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC001", "Engine repair", 150000]
    );
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC002", "Transmission repair", 80000]
    );
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC003", "Oil Change", 60000]
    );
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC004", "Chain replacement", 40000]
    );
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC005", "Disc replacement", 400000]
    );
    await connection.execute(
      "INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)",
      ["SVC006", "Wheel alignment", 5000]
    );
    console.log("Default services inserted");

    await connection.end();
  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
};

module.exports = { initializeDatabase };
