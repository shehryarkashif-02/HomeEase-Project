// frontend/src/components/common/Sidebar.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  FiGrid,
  FiUser,
  FiBriefcase,
  FiCalendar,
  FiCheckSquare,
  FiCreditCard,
  FiFileText,
  FiClock,
  FiLogOut,
  FiUsers,
  FiFile,
  FiPlusCircle,
  FiChevronLeft,
  FiChevronRight,
  FiCheckCircle,
  FiX
} from "react-icons/fi";
import "../../styles/sidebar.css";

export default function Sidebar({ collapsed, toggleSidebar, mobileOpen, closeMobileSidebar }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [confirmModal, setConfirmModal] = useState(false);

  const storedRole = localStorage.getItem("role");
  const currentRole = user?.role || storedRole || "employer";

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully", "info");
    navigate("/login");
  };

  const adminMenu = [
    { name: "Dashboard", link: "/admin/dashboard", icon: <FiGrid /> },
    { name: "Users Management", link: "/admin/users", icon: <FiUsers /> },
    { name: "Verify CNIC", link: "/admin/verify-cnic", icon: <FiFileText /> },
    { name: "Verify Docs", link: "/admin/verify-docs", icon: <FiFile /> },
    { name: "Payments", link: "/admin/payments", icon: <FiCreditCard /> },
  ];

  const employerMenu = [
    { name: "Dashboard", link: "/employer/dashboard", icon: <FiGrid /> },
    { name: "Hire Employee", link: "/employer/hire", icon: <FiPlusCircle /> },
    { name: "My Bookings", link: "/employer/bookings", icon: <FiCalendar /> },
    { name: "Tasks Management", link: "/employer/tasks", icon: <FiCheckSquare /> },
    { name: "Attendance View", link: "/employer/attendance", icon: <FiClock /> },
    { name: "Payments & Payroll", link: "/employer/payments", icon: <FiCreditCard /> },
    { name: "Profile Settings", link: "/employer/profile", icon: <FiUser /> },
  ];

  const employeeMenu = [
    { name: "Dashboard", link: "/employee/dashboard", icon: <FiGrid /> },
    { name: "Profile", link: "/employee/profile", icon: <FiUser /> },
    { name: "My Jobs", link: "/employee/my-jobs", icon: <FiBriefcase /> },
    { name: "My Assigned Tasks", link: "/employee/tasks", icon: <FiCheckSquare /> },
    { name: "Attendance & History", link: "/employee/attendance", icon: <FiClock /> },
    { name: "Leave Request", link: "/employee/leave-request", icon: <FiFileText /> },
    { name: "Documents", link: "/employee/documents", icon: <FiFile /> },
    { name: "Earnings & Payouts", link: "/employee/payment-history", icon: <FiCreditCard /> },
  ];

  const menu =
    currentRole === "admin"
      ? adminMenu
      : currentRole === "employer"
      ? employerMenu
      : employeeMenu;

  return (
    <>
      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
        {/* Top Brand Header with Embedded Sidebar Collapse Button */}
        <div className="sidebar-brand-header">
          <Link to="/" className="sidebar-brand-link" onClick={closeMobileSidebar}>
            <img src="/logo.svg" alt="HomeEase Logo" className="brand-logo" />
            {!collapsed && (
              <div className="brand-title-group">
                <span className="sidebar-brand-text">HomeEase</span>
                <span className="user-role-badge">{currentRole.toUpperCase()} PANEL</span>
              </div>
            )}
          </Link>

          {toggleSidebar && (
            <button className="sidebar-collapse-btn desktop-only-collapse" onClick={toggleSidebar} title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
              {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
            </button>
          )}

          {closeMobileSidebar && (
            <button className="sidebar-collapse-btn mobile-only-close" onClick={closeMobileSidebar} aria-label="Close navigation menu">
              <FiX />
            </button>
          )}
        </div>

        {/* Navigation List */}
        <ul className="sidebar-list">
          {menu.map((item) => {
            const isActive = location.pathname === item.link;
            return (
              <li key={item.link} className={`sidebar-item ${isActive ? "active" : ""}`}>
                <Link to={item.link} onClick={closeMobileSidebar}>
                  <span className="sidebar-icon">{item.icon}</span>
                  {!collapsed && <span className="sidebar-text">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Sidebar Footer Logout Button */}
        <div className="sidebar-footer">
          <button
            className="sidebar-logout-btn"
            onClick={() => setConfirmModal(true)}
            title="Logout"
          >
            <span className="sidebar-icon"><FiLogOut /></span>
            {!collapsed && <span className="sidebar-text">Logout Account</span>}
          </button>
        </div>
      </aside>

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>Confirm Logout</h3>
            <p style={{ color: "#64748b", marginBottom: "24px" }}>Are you sure you want to end your current session and log out?</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" onClick={() => setConfirmModal(false)}>Cancel</button>
              <button className="he-btn he-btn-danger" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
