// backend/config/db.js
const mysql = require("mysql2/promise");

// ✅ Hardcoded database config
const pool = mysql.createPool({
  host: "127.0.0.1",   // or "localhost"
  user: "root",        // your MySQL username
  password: "",        // your MySQL password (empty if none)
  database: "homeease",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
