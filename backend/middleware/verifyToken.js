// backend/middleware/verifyToken.js
// Dedicated JWT Bearer authentication middleware (replaces broken middleware/auth.js imports)
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/jwt");

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"] || req.headers["Authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required. Missing Bearer token." });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ message: "Authentication required. Empty token." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded.id || decoded.userId;

    if (!userId || !decoded.role) {
      return res.status(401).json({ message: "Invalid token payload." });
    }

    req.user = {
      id: userId,
      role: decoded.role,
      admin_role:
        decoded.admin_role || (decoded.role === "admin" ? "super_admin" : null),
      name: decoded.name || null,
      email: decoded.email || null,
    };

    return next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired. Please log in again." });
    }
    return res.status(401).json({ message: "Invalid authentication token." });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required." });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role: ${allowedRoles.join(" or ")}.`,
      });
    }
    return next();
  };
}

verifyToken.requireRole = requireRole;

module.exports = verifyToken;
