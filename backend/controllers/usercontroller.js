// backend/controllers/userController.js
const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/jwt");

// ============================
// REGISTER USER (Simplified sign-up)
// ============================
const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, role } = req.body;

    // Basic validation for required fields
    if (!name || !email || !password || !confirmPassword || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if password and confirmPassword match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if user exists
    const [existingUser] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existingUser.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into the database
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, role, cnic_verified) 
       VALUES (?, ?, ?, ?, 'pending')`,
      [name, email, hashedPassword, role]
    );

    // Generate JWT token
    const token = jwt.sign(
      { id: result.insertId, role: role, email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: result.insertId, name, email, role }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================
// LOGIN USER
// ============================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length === 0)
      return res.status(400).json({ message: "Invalid email or password" });

    const user = rows[0];
    if (user.status === "suspended") {
      return res.status(403).json({ message: "Account is suspended. Please contact support." });
    }

    // Password check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const adminRole = user.admin_role || (user.role === "admin" ? "super_admin" : null);

    // IMPORTANT: Token valid for 7 days (NOT 5 minutes)
    const token = jwt.sign(
      { id: user.id, role: user.role, admin_role: adminRole, name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        admin_role: adminRole,
        employment_type: user.employment_type,
        city: user.city
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================
// UPDATE USER PROFILE (with CNIC upload)
// ============================
const updateProfile = async (req, res) => {
  try {
    const { phone, city, address, bio, profilePicture, cnic } = req.body;
    const userId = req.user.id; // From JWT payload

    // Ensure CNIC is provided
    if (!cnic) {
      return res.status(400).json({ message: "CNIC is required" });
    }

    // Update user profile in the database (with CNIC and profile details)
    const [result] = await pool.query(
      `UPDATE users 
       SET phone = ?, city = ?, address = ?, bio = ?, profile_picture = ?, cnic = ?, cnic_verified = 'pending'
       WHERE id = ?`,
      [phone || null, city || "", address || null, bio || null, profilePicture || null, cnic, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Profile updated successfully. CNIC verification is pending." });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin-only: Approve or Reject CNIC
const approveRejectCNIC = async (req, res) => {
  try {
    const userId = req.params.id;
    const { action } = req.body;

    if (!["verified", "rejected"].includes(action)) {
      return res.status(400).json({ message: "Invalid action (use verified/rejected)" });
    }

    // Update user CNIC status
    const [result] = await pool.query(
      `UPDATE users
       SET cnic_verified = ?, cnic_verified_at = NOW(), cnic_verifier_id = ? 
       WHERE id = ?`,
      [action, req.user.id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // Sync with user_documents (if CNIC doc exists)
    await pool.query(
      `UPDATE user_documents
       SET status = ? 
       WHERE user_id = ? AND doc_type = 'cnic'`,
      [action, userId]
    );

    res.json({ message: `CNIC ${action} successfully for user ${userId}` });
  } catch (err) {
    console.error("Update CNIC status error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { registerUser, loginUser, updateProfile, approveRejectCNIC };
