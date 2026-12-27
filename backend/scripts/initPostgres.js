// backend/scripts/initPostgres.js
// Idempotent PostgreSQL bootstrapper: creates tables & ensures initial Super Admin exists
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const pool = require("../config/db");

async function initPostgres() {
  if (!process.env.DATABASE_URL && !process.env.DATABASE_PUBLIC_URL) {
    console.warn("⚠️  DATABASE_URL is not configured. Skipping PostgreSQL auto-init.");
    return false;
  }

  try {
    const schemaPath = path.join(__dirname, "..", "migrations", "001_postgres_schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf8");
    await pool.raw(sql);
    console.log("✅ PostgreSQL schema verified / initialized.");

    // Ensure at least one Super Admin exists so the admin panel can be accessed immediately
    const [admins] = await pool.query("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
    if (admins.length === 0) {
      const defaultAdminEmail = process.env.ADMIN_EMAIL || "admin@homeease.pk";
      const defaultAdminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
      const hashed = await bcrypt.hash(defaultAdminPassword, 10);

      await pool.query(
        `INSERT INTO users (name, email, password, role, admin_role, phone, city, status, cnic_verified)
         VALUES (?, ?, ?, 'admin', 'super_admin', '0301-5294310', 'Islamabad', 'active', 'verified')`,
        ["HomeEase Super Admin", defaultAdminEmail, hashed]
      );
      console.log(`✅ Initial Super Admin created (${defaultAdminEmail}).`);
    }

    return true;
  } catch (err) {
    console.error("❌ PostgreSQL init error:", err.message);
    return false;
  }
}

module.exports = { initPostgres };

// Allow standalone execution: `node scripts/initPostgres.js`
if (require.main === module) {
  require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
  initPostgres().then(() => process.exit(0));
}
