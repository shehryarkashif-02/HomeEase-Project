// src/components/Layout.jsx
import React, { useContext, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { AuthContext } from "../context/AuthContext";
import "../styles/layout.css";

export default function Layout({ children }) {
  const { user } = useContext(AuthContext);

  // sidebar collapse state, default to true (collapsed initially)
  const [collapsed, setCollapsed] = useState(true); 

  // pages where navbar & sidebar should NOT appear
  const authPages = ["/", "/signup"];
  const currentPath = window.location.pathname;
  const hideUI = authPages.includes(currentPath);

  return (
    <div className="layout">
      {/* Navbar only visible when NOT on login/signup */}
      {!hideUI && <Navbar toggleSidebar={() => setCollapsed(!collapsed)} />}

      <div className="layout-body" style={{ marginLeft: collapsed ? "0" : "240px", transition: "margin-left 0.3s ease" }}>
        {/* Sidebar only visible if logged in and not on login/signup */}
        {user && !hideUI && <Sidebar collapsed={collapsed} />}

        <main className={hideUI ? "main-auth" : "layout-main"}>
          {children}
        </main>
      </div>
    </div>
  );
}

