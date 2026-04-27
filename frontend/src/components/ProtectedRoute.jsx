// src/components/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token, user } = useContext(AuthContext);
  const location = useLocation();

  // If no token → redirect to login
  if (!token) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  // If user is somehow missing (edge case)
  if (!user) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}
