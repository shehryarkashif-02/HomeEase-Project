// frontend/src/pages/auth/Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import api from "../../services/api";
import { FiUser, FiMail, FiLock, FiPhone, FiMapPin, FiEye, FiEyeOff, FiShield, FiArrowRight } from "react-icons/fi";
import "../../styles/auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employer",
    phone: "",
    city: "Islamabad"
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        phone: form.phone,
        city: form.city,
      });

      const loginRes = await api.post("/api/auth/login", {
        email: form.email,
        password: form.password,
      });

      const { token, user } = loginRes.data;
      login(token, user);

      showToast(`Account registered successfully as ${form.role.toUpperCase()}!`, "success");

      if (form.role === "employer") {
        navigate("/employer/dashboard");
      } else {
        navigate("/employee/dashboard");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || "Registration failed. Please check your details and try again.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* Left Branding Panel */}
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
            <span className="hero-pill"><FiShield /> Quick & Free Signup</span>
            <h1 className="abp-title">Join Pakistan's Most Trusted Domestic Network</h1>
            <p className="abp-desc">
              Whether you want to hire top-rated domestic helpers or register as a skilled service provider, HomeEase connects you in minutes.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Signup Form Card */}
      <div className="auth-form-panel">
        <motion.div
          className="auth-card-modern"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="acm-header">
            <h2>Create Your Account</h2>
            <p>Select your account type and fill in your details</p>
          </div>

          <form onSubmit={handleSubmit} className="acm-form">
            {/* Role Selector Buttons */}
            <div className="role-switcher">
              <button
                type="button"
                className={`role-btn ${form.role === "employer" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "employer" })}
              >
                Employer (I Want To Hire)
              </button>
              <button
                type="button"
                className={`role-btn ${form.role === "employee" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "employee" })}
              >
                Employee (I Want To Work)
              </button>
            </div>

            {/* Name */}
            <div className="auth-input-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <FiUser className="field-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Ahmed Ali"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="auth-input-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <FiMail className="field-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="ahmed@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Phone & City */}
            <div className="auth-row-2">
              <div className="auth-input-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <FiPhone className="field-icon" />
                  <input
                    type="text"
                    name="phone"
                    placeholder="03001234567"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label>City</label>
                <div className="input-with-icon">
                  <FiMapPin className="field-icon" />
                  <select name="city" value={form.city} onChange={handleChange} className="select-field">
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="auth-input-group">
              <label>Password</label>
              <div className="input-with-icon">
                <FiLock className="field-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="At least 6 characters"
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

            <button type="submit" className="he-btn he-btn-primary full-btn" disabled={loading}>
              {loading ? "Creating Account..." : "Complete Registration"} <FiArrowRight />
            </button>
          </form>

          <p className="auth-footer-alt">
            Already have an account? <Link to="/login">Log In Instead</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
