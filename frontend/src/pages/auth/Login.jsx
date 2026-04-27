import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "../../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // Context to log in the user

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/api/users/login", form);

      if (!res.data?.token) {
        setError("Login failed");
        return;
      }

      // Save the token and role in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role); // Save role

      // Call the login function to store the token in context
      login(res.data.token);

      // Redirect user based on their role after logging in
      if (res.data.user.role === "employer") {
        navigate("/employer/dashboard");
      } else if (res.data.user.role === "employee") {
        navigate("/employee/dashboard");
      }

    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login to Your Account</h2>
        <p className="sub">Welcome back to HomeEase</p>

        <form onSubmit={submit}>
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

          <button className="btn primary full">Login</button>

          {error && <p className="err">{error}</p>}
        </form>

        <p className="alt">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
