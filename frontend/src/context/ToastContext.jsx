// frontend/src/context/ToastContext.jsx
import React, { createContext, useContext, useState } from "react";
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from "react-icons/fi";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            {t.type === "success" && <FiCheckCircle style={{ color: "#22c55e", fontSize: "18px" }} />}
            {t.type === "error" && <FiAlertCircle style={{ color: "#ef4444", fontSize: "18px" }} />}
            {t.type === "warning" && <FiAlertCircle style={{ color: "#f59e0b", fontSize: "18px" }} />}
            {t.type === "info" && <FiInfo style={{ color: "#3b82f6", fontSize: "18px" }} />}
            <span style={{ flex: 1 }}>{t.message}</span>
            <FiX style={{ cursor: "pointer", opacity: 0.7 }} onClick={() => removeToast(t.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
