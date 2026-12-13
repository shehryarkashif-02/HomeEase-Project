// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("userName") || (role ? `${role.toUpperCase()} User` : null);
    const email = localStorage.getItem("userEmail") || (role ? `${role}@homeease.pk` : null);
    if (role) {
      return { id: 1, name, email, role, city: "Islamabad" };
    }
    return null;
  });

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser((prev) => ({
          id: decoded.id || 1,
          name: decoded.name || localStorage.getItem("userName") || "User",
          role: decoded.role || localStorage.getItem("role") || "employer",
          email: decoded.email || localStorage.getItem("userEmail") || "user@test.com",
          city: decoded.city || "Islamabad"
        }));
      } catch (err) {
        // Fallback for mock environment
        const role = localStorage.getItem("role") || "employer";
        setUser({ id: 1, name: "Demo User", role, email: "demo@homeease.pk", city: "Islamabad" });
      }
    }
  }, [token]);

  const login = (newToken, userData) => {
    const role = userData?.role || "employer";
    const name = userData?.name || "Demo User";
    const email = userData?.email || `${role}@homeease.pk`;

    localStorage.setItem("token", newToken || "mock-token-123");
    localStorage.setItem("role", role);
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("isLoggedIn", "true");

    setToken(newToken || "mock-token-123");
    setUser({ id: userData?.id || 1, name, email, role, city: userData?.city || "Islamabad" });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("isLoggedIn");
    setToken(null);
    setUser(null);
  };

  // Attach token to API requests automatically
  api.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: Boolean(user || token) }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
