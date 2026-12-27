// frontend/src/layouts/DashboardLayout.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import "../styles/layout.css";

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setCollapsed((prev) => !prev);
  const toggleMobileSidebar = () => setMobileOpen((prev) => !prev);
  const closeMobileSidebar = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="layout">
      {mobileOpen && (
        <div
          className="dashboard-mobile-backdrop"
          onClick={closeMobileSidebar}
          aria-hidden="true"
        />
      )}
      <Navbar
        isPublicOverlay={false}
        sidebarCollapsed={collapsed}
        toggleSidebar={toggleMobileSidebar}
      />
      <div className="layout-body">
        <Sidebar
          collapsed={collapsed}
          toggleSidebar={toggleSidebar}
          mobileOpen={mobileOpen}
          closeMobileSidebar={closeMobileSidebar}
        />
        <main className={`layout-main ${collapsed ? "sidebar-collapsed" : ""}`}>
          <div className="layout-content-container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
