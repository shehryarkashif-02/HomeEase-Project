// frontend/src/layouts/DashboardLayout.jsx
import React, { useState } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import "../styles/layout.css";

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed((prev) => !prev);

  return (
    <div className="layout">
      <Navbar isPublicOverlay={false} sidebarCollapsed={collapsed} />
      <div className="layout-body">
        <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
        <main className={`layout-main ${collapsed ? "sidebar-collapsed" : ""}`}>
          <div className="layout-content-container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
