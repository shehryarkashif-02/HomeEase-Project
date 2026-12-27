// backend/config/rbac.js
// Granular Role-Based Access Control (RBAC) for HomeEase Admin Panel

const ADMIN_ROLES = {
  SUPER_ADMIN: "super_admin",
  OPERATIONS_ADMIN: "operations_admin",
  VERIFICATION_ADMIN: "verification_admin",
  FINANCE_ADMIN: "finance_admin",
  SUPPORT_ADMIN: "support_admin",
};

const ROLE_PERMISSIONS = {
  [ADMIN_ROLES.SUPER_ADMIN]: ["*"],

  [ADMIN_ROLES.OPERATIONS_ADMIN]: [
    "dashboard.view",
    "users.view",
    "users.edit",
    "employees.view",
    "employees.edit",
    "employers.view",
    "employers.edit",
    "services.view",
    "services.manage",
    "jobs.view",
    "jobs.manage",
    "bookings.view",
    "bookings.manage",
    "contracts.view",
    "contracts.manage",
    "attendance.view",
    "attendance.manage",
    "leaves.view",
    "leaves.approve",
    "notifications.view",
    "notifications.send",
    "reports.view",
    "reports.export",
  ],

  [ADMIN_ROLES.VERIFICATION_ADMIN]: [
    "dashboard.view",
    "users.view",
    "employees.view",
    "verifications.view",
    "verifications.approve",
    "verifications.reject",
    "notifications.view",
    "notifications.send",
    "reports.view",
  ],

  [ADMIN_ROLES.FINANCE_ADMIN]: [
    "dashboard.view",
    "users.view",
    "employers.view",
    "employees.view",
    "contracts.view",
    "finance.view",
    "finance.settle",
    "finance.export",
    "payments.view",
    "payments.manage",
    "reports.view",
    "reports.export",
  ],

  [ADMIN_ROLES.SUPPORT_ADMIN]: [
    "dashboard.view",
    "users.view",
    "bookings.view",
    "reviews.view",
    "reviews.moderate",
    "complaints.view",
    "complaints.manage",
    "notifications.view",
    "notifications.send",
  ],
};

function hasPermission(adminRole, permission) {
  if (!adminRole) return false;
  const perms = ROLE_PERMISSIONS[adminRole];
  if (!perms) return false;
  if (perms.includes("*")) return true;
  if (!permission) return true;
  if (perms.includes(permission)) return true;

  // Support wildcard module permissions like "users.*"
  const [moduleName] = permission.split(".");
  return perms.includes(`${moduleName}.*`);
}

function getPermissionsForRole(adminRole) {
  return ROLE_PERMISSIONS[adminRole] || [];
}

module.exports = {
  ADMIN_ROLES,
  ROLE_PERMISSIONS,
  hasPermission,
  getPermissionsForRole,
};
