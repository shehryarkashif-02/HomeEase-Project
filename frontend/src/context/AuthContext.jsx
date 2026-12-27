// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

function clearStoredAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("isLoggedIn");
}

function readValidToken() {
  const saved = localStorage.getItem("token");
  if (!saved || saved.split(".").length !== 3) {
    if (saved) clearStoredAuth();
    return null;
  }
  try {
    const decoded = jwtDecode(saved);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      clearStoredAuth();
      return null;
    }
    return saved;
  } catch {
    clearStoredAuth();
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => readValidToken());
  const [user, setUser] = useState(() => {
    const valid = readValidToken();
    if (!valid) return null;
    try {
      const decoded = jwtDecode(valid);
      return {
        id: decoded.id,
        name: decoded.name || localStorage.getItem("userName") || "User",
        role: decoded.role || localStorage.getItem("role") || "employer",
        email: decoded.email || localStorage.getItem("userEmail") || "",
        city: decoded.city || "Islamabad",
      };
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const decoded = jwtDecode(token);
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        clearStoredAuth();
        setToken(null);
        setUser(null);
        return;
      }
      setUser((prev) => ({
        id: decoded.id || prev?.id,
        name: decoded.name || prev?.name || localStorage.getItem("userName") || "User",
        role: decoded.role || prev?.role || localStorage.getItem("role") || "employer",
        email: decoded.email || prev?.email || localStorage.getItem("userEmail") || "",
        city: decoded.city || prev?.city || "Islamabad",
      }));
    } catch {
      clearStoredAuth();
      setToken(null);
      setUser(null);
    }
  }, [token]);

  const login = (newToken, userData) => {
    if (!newToken) return;
    const role = userData?.role || "employer";
    const name = userData?.name || "User";
    const email = userData?.email || "";

    localStorage.setItem("token", newToken);
    localStorage.setItem("role", role);
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("isLoggedIn", "true");

    setToken(newToken);
    setUser({
      id: userData?.id,
      name,
      email,
      role,
      city: userData?.city || "Islamabad",
    });
  };

  const logout = () => {
    clearStoredAuth();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: Boolean(token && user) }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
