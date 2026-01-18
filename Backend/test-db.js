const pool = require('./config/database');

(async () => {
  try {
    console.log("\n=== Testing Database Connection ===\n");
    
    // Test 1: Get User table structure
    console.log("1. Checking User table structure...");
    const [columns] = await pool.query('DESCRIBE User');
    console.log("✓ User table columns:", columns.map(c => `${c.Field} (${c.Type})`).join(', '));
    
    // Test 2: Try a simple insert
    console.log("\n2. Testing user insert...");
    const testUsername = `testuser_${Date.now()}`;
    const testPassword = "hashedpassword123";
    const testFullName = "Test User";
    
    const [result] = await pool.query(
      'INSERT INTO User (Username, Password, FullName) VALUES (?, ?, ?)',
      [testUsername, testPassword, testFullName]
    );
    console.log("✓ Insert successful. UserID:", result.insertId);
    
    // Test 3: Check if we can read it back
    console.log("\n3. Reading back the inserted user...");
    const [rows] = await pool.query('SELECT * FROM User WHERE Username = ?', [testUsername]);
    console.log("✓ User found:", rows[0]);
    
    // Test 4: Clean up
    console.log("\n4. Cleaning up test data...");
    await pool.query('DELETE FROM User WHERE Username = ?', [testUsername]);
    console.log("✓ Test user deleted");
    
    console.log("\n=== All database tests passed! ===\n");
    
  } catch (error) {
    console.error("\n✗ Database test failed:");
    console.error("Error:", error.message);
    console.error("Code:", error.code);
    if (error.sqlMessage) console.error("SQL:", error.sqlMessage);
  } finally {
    process.exit();
  }
})();
