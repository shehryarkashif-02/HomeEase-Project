// frontend/src/pages/auth/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import api from "../../services/api";
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield, FiArrowRight } from "react-icons/fi";
import "../../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ email: "", password: "", role: "employer" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", {
        email: form.email,
        password: form.password,
      });
      const { token, user } = res.data;
      login(token, user);

      const resolvedRole = user?.role || form.role;
      showToast(`Welcome back, ${user?.name || "User"}!`, "success");

      if (resolvedRole === "admin") {
        navigate("/admin/dashboard");
      } else if (resolvedRole === "employee") {
        navigate("/employee/dashboard");
      } else {
        navigate("/employer/dashboard");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || "Login failed. Please check your credentials and server connection.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* Left Visual Branding Panel */}
      <div className="auth-brand-panel">
        <div className="abp-content">
          <Link to="/" className="abp-brand">
            <img src="/logo.svg" alt="HomeEase Logo" className="brand-logo" />
            <span style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff" }}>HomeEase</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ marginTop: "60px" }}
          >
            <span className="hero-pill"><FiShield /> Trusted Home Services</span>
            <h1 className="abp-title">Your Household Management Hub</h1>
            <p className="abp-desc">
              Log in to manage bookings, track helper attendance, download contracts, and make secure digital payments.
            </p>

            <div className="abp-features">
              <div className="abpf-item">✓ 100% CNIC Verified Staff</div>
              <div className="abpf-item">✓ Digital Attendance History</div>
              <div className="abpf-item">✓ Instant Replacement Guarantee</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Login Form Card */}
      <div className="auth-form-panel">
        <motion.div
          className="auth-card-modern"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="acm-header">
            <h2>Welcome Back</h2>
            <p>Log in to access your HomeEase dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="acm-form">
            {/* Role Switcher Pills */}
            <div className="role-switcher">
              <button
                type="button"
                className={`role-btn ${form.role === "employer" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "employer" })}
              >
                Employer (Hire)
              </button>
              <button
                type="button"
                className={`role-btn ${form.role === "employee" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "employee" })}
              >
                Employee (Work)
              </button>
              <button
                type="button"
                className={`role-btn ${form.role === "admin" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "admin" })}
              >
                Admin
              </button>
            </div>

            {/* Email Field */}
            <div className="auth-input-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <FiMail className="field-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="auth-input-group">
              <label>Password</label>
              <div className="input-with-icon">
                <FiLock className="field-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Demo Quick Logins */}
            <div className="demo-credentials-box">
              <span className="dcb-title">Demo Credentials (Click to Autofill):</span>
              <div className="dcb-pills">
                <button
                  type="button"
                  className="dcb-pill"
                  onClick={() => setForm({ email: "employer@test.com", password: "password123", role: "employer" })}
                >
                  Employer Demo
                </button>
                <button
                  type="button"
                  className="dcb-pill"
                  onClick={() => setForm({ email: "employee@test.com", password: "password123", role: "employee" })}
                >
                  Employee Demo
                </button>
                <button
                  type="button"
                  className="dcb-pill"
                  onClick={() => setForm({ email: "admin@test.com", password: "admin123", role: "admin" })}
                >
                  Admin Demo
                </button>
              </div>
            </div>

            <button type="submit" className="he-btn he-btn-primary full-btn" disabled={loading}>
              {loading ? "Logging in..." : "Log In to Account"} <FiArrowRight />
            </button>
          </form>

          <p className="auth-footer-alt">
            Don't have an account? <Link to="/signup">Sign Up for HomeEase</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
