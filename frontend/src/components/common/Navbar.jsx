// frontend/src/components/common/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  FiMenu,
  FiX,
  FiUser,
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiHome,
  FiBriefcase,
  FiUsers,
  FiInfo,
  FiPhoneCall,
  FiGrid
} from "react-icons/fi";
import "../../styles/navbar.css";

export default function Navbar({ toggleSidebar, isPublicOverlay, sidebarCollapsed }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Scroll listener for sticky backdrop transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully", "info");
    setDropdownOpen(false);
    navigate("/login");
  };

  const getDashboardPath = () => {
    if (user?.role === "employer") return "/employer/dashboard";
    if (user?.role === "employee") return "/employee/dashboard";
    if (user?.role === "admin") return "/admin/dashboard";
    return "/employer/dashboard";
  };

  const isPublicPage = ["/", "/services", "/providers", "/about", "/contact"].some(
    (p) => location.pathname === p || location.pathname.startsWith("/services/")
  );

  const getPageTitle = (pathname, role) => {
    const roleCapitalized = role ? role.charAt(0).toUpperCase() + role.slice(1) : "User";
    if (pathname.includes("/dashboard")) return `${roleCapitalized} Dashboard`;
    if (pathname.includes("/hire")) return "Hire Domestic Helper";
    if (pathname.includes("/bookings")) return "My Bookings & Hires";
    if (pathname.includes("/attendance")) return "Attendance & Shift Logs";
    if (pathname.includes("/payments") || pathname.includes("/payment-history")) return "Payments & Payroll";
    if (pathname.includes("/my-jobs")) return "My Assigned Service Jobs";
    if (pathname.includes("/documents") || pathname.includes("/upload-docs")) return "Document Verifications";
    if (pathname.includes("/leave-request")) return "Leave Application Portal";
    if (pathname.includes("/verify-cnic")) return "Verify CNIC Documents";
    if (pathname.includes("/verify-docs")) return "Verify Staff Documents";
    if (pathname.includes("/users")) return "Users Management";
    if (pathname.includes("/profile")) return "Account Profile Settings";
    return `${roleCapitalized} Dashboard`;
  };

  const isHomePage = location.pathname === "/";

  const navLinks = [
    { path: "/", label: "Home", icon: FiHome, match: (p) => p === "/" },
    { path: "/services", label: "Services", icon: FiBriefcase, match: (p) => p.startsWith("/services") },
    { path: "/providers", label: "Providers", icon: FiUsers, match: (p) => p === "/providers" },
    { path: "/about", label: "About", icon: FiInfo, match: (p) => p === "/about" },
    { path: "/contact", label: "Contact", icon: FiPhoneCall, match: (p) => p === "/contact" },
  ];

  return (
    <motion.header
      initial={isPublicPage ? { y: -20, opacity: 0 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`navbar-header ${
        isPublicPage ? "public-navbar" : "dashboard-navbar"
      } ${isHomePage ? "home-overlay-navbar" : ""} ${scrolled ? "scrolled" : ""} ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      <div className="navbar-container">
        {/* Left Section: Public Brand or Dashboard Page Title */}
        <div className="navbar-left">
          {isPublicPage ? (
            <Link to="/" className="navbar-brand">
              <motion.img
                whileHover={{ scale: 1.08, rotate: 3 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                src="/logo.svg"
                alt="HomeEase Logo"
                className="brand-logo"
              />
              <span className="brand-text">HomeEase</span>
            </Link>
          ) : (
            <div className="dashboard-title-box">
              {toggleSidebar && (
                <button
                  type="button"
                  className="dashboard-mobile-menu-btn"
                  onClick={toggleSidebar}
                  aria-label="Open navigation menu"
                >
                  <FiMenu />
                </button>
              )}
              <h2 className="dashboard-role-heading">
                {getPageTitle(location.pathname, user?.role)}
              </h2>
            </div>
          )}
        </div>

        {/* Center Public Navigation Links ONLY rendered for Logged Out users on public pages */}
        {!isAuthenticated && isPublicPage ? (
          <nav className="navbar-nav-center" aria-label="Main navigation">
            <div className="nav-dock">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active = item.match(location.pathname);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-item ${active ? "active" : ""}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        className="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className="nav-icon" />
                    <span className="nav-label">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : (
          /* Empty Center Spacer when Logged In */
          <div className="navbar-center-spacer" style={{ flex: 1 }}></div>
        )}

        {/* Right Authentication / Avatar Area */}
        <div className="navbar-right">
          {!isAuthenticated ? (
            <div className="auth-buttons">
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link to="/login" className="nav-login-btn">
                  Login
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Link to="/signup" className="nav-signup-btn">
                  <span>Sign Up</span>
                  <span className="nav-signup-dot" />
                </Link>
              </motion.div>
            </div>
          ) : (
            <div className="user-profile-menu" ref={dropdownRef}>
              <button
                className="avatar-dropdown-trigger"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <div className="avatar-circle">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="user-details-brief">
                  <span className="user-name">{user?.name || "User Account"}</span>
                  <span className="user-role-tag">{user?.role || "Member"}</span>
                </div>
                <FiChevronDown className={`chevron-icon ${dropdownOpen ? "open" : ""}`} />
              </button>

              {/* Animated Dropdown Menu */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className="avatar-dropdown-menu"
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="dropdown-header">
                      <p className="dh-name">{user?.name}</p>
                      <p className="dh-email">{user?.email}</p>
                    </div>

                    <div className="dropdown-divider"></div>

                    <Link
                      to={getDashboardPath()}
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiGrid className="dd-icon" /> Dashboard
                    </Link>

                    <Link
                      to={user?.role === "employer" ? "/employer/profile" : "/employee/profile"}
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiUser className="dd-icon" /> Profile
                    </Link>

                    <Link
                      to="/employer/profile"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiSettings className="dd-icon" /> Settings
                    </Link>

                    <div className="dropdown-divider"></div>

                    <button className="dropdown-item logout-item" onClick={handleLogout}>
                      <FiLogOut className="dd-icon" /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Mobile Menu Toggle Button (Public pages only; Dashboard uses left sidebar toggle) */}
          {isPublicPage && (
            <button
              className="mobile-hamburger"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {!isAuthenticated ? (
              <>
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                <Link to="/providers" onClick={() => setMobileMenuOpen(false)}>Providers</Link>
                <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                <div className="mobile-auth-actions">
                  <Link to="/login" className="he-btn he-btn-outline" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                  <Link to="/signup" className="he-btn he-btn-primary" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
                </div>
              </>
            ) : (
              <>
                <Link to={getDashboardPath()} onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                <Link to={user?.role === "employer" ? "/employer/profile" : "/employee/profile"} onClick={() => setMobileMenuOpen(false)}>Profile</Link>
                <button className="he-btn he-btn-danger" onClick={handleLogout} style={{ marginTop: "8px" }}>Logout</button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
