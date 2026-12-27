// frontend/src/config/adminNavigation.js
// 5 Grouped Navigation Sections covering all 17 HomeEase Admin Modules

import {
  FiGrid,
  FiUsers,
  FiUserCheck,
  FiBriefcase,
  FiShield,
  FiLayers,
  FiCalendar,
  FiFileText,
  FiClock,
  FiSend,
  FiCreditCard,
  FiStar,
  FiAlertCircle,
  FiBell,
  FiBarChart2,
  FiLock,
  FiActivity,
  FiSettings,
} from "react-icons/fi";

export const ADMIN_NAV_GROUPS = [
  {
    id: "overview",
    label: "Overview",
    items: [
      { label: "Dashboard", path: "/admin/dashboard", icon: FiGrid, permission: "dashboard.view" },
    ],
  },
  {
    id: "people",
    label: "People & Verification",
    items: [
      { label: "Users", path: "/admin/users", icon: FiUsers, permission: "users.view" },
      { label: "Employees", path: "/admin/employees", icon: FiUserCheck, permission: "employees.view" },
      { label: "Employers", path: "/admin/employers", icon: FiBriefcase, permission: "employers.view" },
      { label: "Verification Center", path: "/admin/verify-cnic", icon: FiShield, permission: "verifications.view" },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      { label: "Services", path: "/admin/services", icon: FiLayers, permission: "services.view" },
      { label: "Jobs & Bookings", path: "/admin/bookings", icon: FiCalendar, permission: "bookings.view" },
      { label: "Contracts", path: "/admin/contracts", icon: FiFileText, permission: "contracts.view" },
      { label: "Attendance", path: "/admin/attendance", icon: FiClock, permission: "attendance.view" },
      { label: "Leave Requests", path: "/admin/leaves", icon: FiSend, permission: "leaves.view" },
    ],
  },
  {
    id: "finance_support",
    label: "Finance & Quality",
    items: [
      { label: "Finance & Payments", path: "/admin/payments", icon: FiCreditCard, permission: "finance.view" },
      { label: "Reviews & Feedback", path: "/admin/reviews", icon: FiStar, permission: "reviews.view" },
      { label: "Complaints & Support", path: "/admin/complaints", icon: FiAlertCircle, permission: "complaints.view" },
      { label: "Notifications", path: "/admin/notifications", icon: FiBell, permission: "notifications.view" },
    ],
  },
  {
    id: "governance",
    label: "Governance & System",
    items: [
      { label: "Reports & Exports", path: "/admin/reports", icon: FiBarChart2, permission: "reports.view" },
      { label: "Admin Accounts", path: "/admin/admins", icon: FiLock, permission: "admins.view" },
      { label: "Audit Logs", path: "/admin/audit-logs", icon: FiActivity, permission: "audit_logs.view" },
      { label: "Platform Settings", path: "/admin/settings", icon: FiSettings, permission: "settings.view" },
    ],
  },
];

export const ADMIN_ROUTE_META = {
  "/admin/dashboard": { title: "Dashboard", group: "Overview" },
  "/admin/users": { title: "User Management", group: "People & Verification" },
  "/admin/employees": { title: "Employee Management", group: "People & Verification" },
  "/admin/employers": { title: "Employer Management", group: "People & Verification" },
  "/admin/verify-cnic": { title: "Verification Center", group: "People & Verification" },
  "/admin/verify-docs": { title: "Document Verification", group: "People & Verification" },
  "/admin/services": { title: "Services Management", group: "Operations" },
  "/admin/bookings": { title: "Jobs & Bookings", group: "Operations" },
  "/admin/contracts": { title: "Contracts Management", group: "Operations" },
  "/admin/attendance": { title: "Attendance Management", group: "Operations" },
  "/admin/leaves": { title: "Leave Management", group: "Operations" },
  "/admin/payments": { title: "Finance & Payments", group: "Finance & Quality" },
  "/admin/reviews": { title: "Reviews & Feedback", group: "Finance & Quality" },
  "/admin/complaints": { title: "Complaints & Support", group: "Finance & Quality" },
  "/admin/notifications": { title: "Notifications Center", group: "Finance & Quality" },
  "/admin/reports": { title: "Reports & Exports", group: "Governance & System" },
  "/admin/admins": { title: "Admin Accounts & RBAC", group: "Governance & System" },
  "/admin/audit-logs": { title: "Audit Logs", group: "Governance & System" },
  "/admin/settings": { title: "Platform Settings", group: "Governance & System" },
  "/admin/profile": { title: "Admin Profile", group: "Governance & System" },
};
