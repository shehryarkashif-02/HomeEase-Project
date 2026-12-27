// backend/middleware/adminMiddleware.js
const { hasPermission } = require("../config/rbac");

function adminMiddleware(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "Authentication required." });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Administrators only." });
  }

  return next();
}

function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required." });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Administrators only." });
    }

    const adminRole = req.user.admin_role || "super_admin";
    if (!hasPermission(adminRole, permission)) {
      return res.status(403).json({
        message: `Insufficient permissions. Missing '${permission}' for role '${adminRole}'.`,
      });
    }

    return next();
  };
}

adminMiddleware.requirePermission = requirePermission;

module.exports = adminMiddleware;
