// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);

  // Decode token → load user on refresh
  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (err) {
        console.error("Token decode error:", err);
        logout();
      }
    } else {
      setUser(null); // Clear user if no token
    }
  }, [token]);

  // LOGIN: Save token + set user
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);

    try {
      const decoded = jwtDecode(newToken);
      setUser(decoded);
    } catch (err) {
      console.error("Invalid token:", err);
      logout();
    }
  };

  // SAVE USER (for Signup)
  const saveUser = (data) => {
    if (data?.token) {
      login(data.token);
    }
  };

  // LOGOUT: clear everything
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  // Automatically attach token to every API request
  api.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return (
    <AuthContext.Provider value={{ user, token, login, logout, saveUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access AuthContext values
export const useAuth = () => {
  return useContext(AuthContext);
};
