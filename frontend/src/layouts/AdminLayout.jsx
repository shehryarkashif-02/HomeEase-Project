// frontend/src/layouts/AdminLayout.jsx
import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { ADMIN_NAV_GROUPS, ADMIN_ROUTE_META } from "../config/adminNavigation";
import { ConfirmDialog } from "../components/admin/ui";
import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronDown,
  FiMenu,
  FiSearch,
  FiBell,
  FiMoon,
  FiSun,
  FiLogOut,
  FiUser,
  FiSettings,
} from "react-icons/fi";
import "../styles/admin.css";

export default function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("adminTheme") === "dark");
  const [globalQuery, setGlobalQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("adminTheme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchFocused(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const currentMeta = ADMIN_ROUTE_META[location.pathname] || {
    title: "Admin Panel",
    group: "Overview",
  };

  const allNavItems = useMemo(
    () =>
      ADMIN_NAV_GROUPS.flatMap((g) =>
        g.items.map((item) => ({ ...item, groupLabel: g.label }))
      ),
    []
  );

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    return allNavItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.groupLabel.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [globalQuery, allNavItems]);

  const handleConfirmLogout = () => {
    setLogoutDialogOpen(false);
    logout();
    showToast("Signed out of Admin Panel", "info");
    navigate("/login");
  };

  const adminName = user?.name || "Administrator";
  const adminRoleLabel = (user?.admin_role || "super_admin").replace(/_/g, " ");
  const initials = adminName
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <div className="admin-shell" data-admin-theme={darkMode ? "dark" : "light"}>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="adm-mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Collapsible Sidebar with 5 Grouped Navigation Sections */}
      <aside
        className={`adm-sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
        aria-label="Admin Navigation"
      >
        <div className="adm-sidebar-head">
          <Link to="/admin/dashboard" className="adm-brand">
            <img src="/logo.svg" alt="HomeEase" className="adm-brand-logo" />
            <div className="adm-brand-meta">
              <span className="adm-brand-name">HomeEase</span>
              <span className="adm-brand-sub">Admin Console</span>
            </div>
          </Link>

          <button
            type="button"
            className="adm-collapse-btn"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        <nav className="adm-sidebar-scroll">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <div className="adm-nav-group-label">{group.label}</div>
              <ul className="adm-nav-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`adm-nav-link ${active ? "active" : ""}`}
                        title={collapsed ? item.label : undefined}
                      >
                        <Icon className="adm-nav-icon" />
                        <span className="adm-nav-text">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="adm-sidebar-foot">
          <button
            type="button"
            className="adm-logout-btn"
            onClick={() => setLogoutDialogOpen(true)}
            title="Sign out"
          >
            <FiLogOut className="adm-nav-icon" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className={`adm-main-col ${collapsed ? "collapsed" : ""}`}>
        {/* Top Header: Breadcrumbs, Global Search, Theme, Notifications, Profile */}
        <header className="adm-topbar">
          <div className="adm-topbar-left">
            <button
              type="button"
              className="adm-mobile-menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>

            <nav className="adm-breadcrumbs" aria-label="Breadcrumb">
              <span>Admin</span>
              <span>/</span>
              <span>{currentMeta.group}</span>
              <span>/</span>
              <strong>{currentMeta.title}</strong>
            </nav>
          </div>

          <div className="adm-topbar-right">
            {/* Global Module Quick-Jump Search */}
            <div className="adm-global-search" ref={searchRef}>
              <div className="adm-search-box">
                <FiSearch />
                <input
                  type="text"
                  placeholder="Jump to module..."
                  value={globalQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                />
              </div>

              {searchFocused && searchResults.length > 0 && (
                <div className="adm-search-results">
                  {searchResults.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      className="adm-search-result-item"
                      onClick={() => {
                        navigate(item.path);
                        setGlobalQuery("");
                        setSearchFocused(false);
                      }}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.groupLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Optional Dark Mode Toggle */}
            <button
              type="button"
              className="adm-icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-label="Toggle theme"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>

            {/* Notification Center Popover */}
            <div className="adm-popover-wrap" ref={notifRef}>
              <button
                type="button"
                className="adm-icon-btn"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
              >
                <FiBell />
                <span className="adm-notif-dot" />
              </button>

              {notifOpen && (
                <div className="adm-popover">
                  <div className="adm-popover-head">
                    <span>Notifications</span>
                    <Link
                      to="/admin/notifications"
                      style={{ fontSize: "12px", color: "var(--adm-accent)" }}
                      onClick={() => setNotifOpen(false)}
                    >
                      View all
                    </Link>
                  </div>
                  <p style={{ fontSize: "12.5px", color: "var(--adm-text-muted)", margin: "8px 0" }}>
                    Live notification feed connects in Phase 9 via Socket.IO and <code>/api/admin/notifications</code>.
                  </p>
                </div>
              )}
            </div>

            {/* Admin Profile Menu */}
            <div className="adm-popover-wrap" ref={profileRef}>
              <button
                type="button"
                className="adm-profile-trigger"
                onClick={() => setProfileOpen((o) => !o)}
              >
                <span className="adm-profile-avatar">{initials}</span>
                <span className="adm-profile-name">{adminName}</span>
                <FiChevronDown style={{ fontSize: "14px" }} />
              </button>

              {profileOpen && (
                <div className="adm-popover" style={{ width: "220px" }}>
                  <div style={{ padding: "6px 8px 10px 8px", borderBottom: "1px solid var(--adm-border)", marginBottom: "6px" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: 700 }}>{adminName}</div>
                    <div style={{ fontSize: "11.5px", color: "var(--adm-text-muted)", textTransform: "capitalize" }}>
                      {adminRoleLabel}
                    </div>
                  </div>
                  <Link
                    to="/admin/profile"
                    className="adm-dropdown-link"
                    onClick={() => setProfileOpen(false)}
                  >
                    <FiUser /> Profile
                  </Link>
                  <Link
                    to="/admin/settings"
                    className="adm-dropdown-link"
                    onClick={() => setProfileOpen(false)}
                  >
                    <FiSettings /> Platform Settings
                  </Link>
                  <button
                    type="button"
                    className="adm-dropdown-link danger"
                    onClick={() => {
                      setProfileOpen(false);
                      setLogoutDialogOpen(true);
                    }}
                  >
                    <FiLogOut /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="adm-content">{children}</main>
      </div>

      {/* Logout Confirmation Dialog */}
      <ConfirmDialog
        open={logoutDialogOpen}
        title="Sign Out of Admin Console"
        description="You will be logged out of your administrator session and redirected to the login screen."
        confirmLabel="Sign Out"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutDialogOpen(false)}
      />
    </div>
  );
}
