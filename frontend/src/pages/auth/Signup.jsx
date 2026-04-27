import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "../../styles/auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // Context to log in user once token is available

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "", // Add confirmPassword field
    role: "employer"
  });

  const [error, setError] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Check if passwords match
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await api.post("/api/users/register", form);

      if (!res.data?.token) {
        setError("Signup failed");
        return;
      }

      // Navigate to login page after successful signup
      navigate("/login"); // Redirect to login page

    } catch (err) {
      setError(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="sub">Join HomeEase today</p>

        <form onSubmit={submit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={change}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={change}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={change}
            required
          />

          <input
            name="confirmPassword" // Confirm Password Field
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={change}
            required
          />

          <select name="role" value={form.role} onChange={change}>
            <option value="employer">Employer</option>
            <option value="employee">Service Provider</option>
          </select>

          <button className="btn primary full">Create Account</button>

          {error && <p className="err">{error}</p>}
        </form>

        <p className="alt">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}
