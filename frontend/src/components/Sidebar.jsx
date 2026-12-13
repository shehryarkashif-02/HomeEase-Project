// src/components/Sidebar.jsx
import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/sidebar.css";

export default function Sidebar({ collapsed }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) return null;

  const adminMenu = [
    { name: "Dashboard", link: "/admin/dashboard" },
    { name: "Users", link: "/admin/users" },
    { name: "Verify CNIC", link: "/admin/verify-cnic" },
    { name: "Verify Docs", link: "/admin/verify-docs" },
    { name: "Payments", link: "/admin/payments" },
    { name: "Salary Reports", link: "/admin/salary-reports" },
    { name: "Notifications", link: "/admin/notifications" },
    { name: "Settings", link: "/admin/settings" },
  ];

  const employerMenu = [
    { name: "Dashboard", link: "/employer/dashboard" },
    { name: "Hire Employee", link: "/employer/hire" },
    { name: "My Bookings", link: "/employer/bookings" },
    { name: "Attendance View", link: "/employer/attendance" },
    { name: "Pay Employee", link: "/employer/pay" },
    { name: "Payment History", link: "/employer/payments" },
    { name: "Profile", link: "/employer/profile" },
  ];

  const employeeMenu = [
    { name: "Dashboard", link: "/employee/dashboard" },
    { name: "Profile", link: "/employee/profile" },
    { name: "My Jobs", link: "/employee/myjobs" },
    { name: "Mark Attendance", link: "/employee/mark-attendance" },
    { name: "Attendance History", link: "/employee/attendance-history" },
    { name: "Services", link: "/employee/services" },
    { name: "Payments", link: "/employee/payment-history" },
    { name: "Documents", link: "/employee/documents" },
    { name: "Upload Docs", link: "/employee/upload-docs" },

  ];

  const menu =
    user?.role === "admin"
      ? adminMenu
      : user?.role === "employer"
        ? employerMenu
        : employeeMenu;

  return (
    <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
      <ul className="sidebar-list">
        {menu.map((item) => (
          <li
            key={item.link}
            className={location.pathname === item.link ? "sidebar-item active" : "sidebar-item"}
          >
            <Link to={item.link}>
              {collapsed ? item.name.charAt(0) : item.name} {/* Show first letter when collapsed */}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
