import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext";

// Layout and Components
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";  // Import the ErrorBoundary

// Public Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Employee Pages (Updated)
import EmployeeProfile from "./pages/employee/EmployeeProfile";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import MarkAttendance from "./pages/employee/MarkAttendance";
import AttendanceHistory from "./pages/employee/AttendanceHistory";
import Documents from "./pages/employee/Documents";
import UploadDoc from "./pages/employee/UploadDoc";
import MyJobs from "./pages/employee/MyJobs";
import ServicesPage from "./pages/employee/Services";
import PaymentHistory from "./pages/employee/PaymentHistory";
import LeaveRequestPage from "./pages/employee/LeaveRequestPage"; // Added Leave Request

// Employer Pages
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import EmployerProfile from "./pages/employer/EmployerProfile"; // Employer Profile
import AttendanceView from "./pages/employer/AttendanceView"; // Attendance View
import BookingDetails from "./pages/employer/BookingDetails"; // Booking Details
import HireEmployee from "./pages/employer/HireEmployee"; // Hire Employee
import Payments from "./pages/employer/Payments"; // Payments
import MyBookings from "./pages/employer/MyBookings"; // My Bookings

// Global Styles
import "./styles/app.css";
import "./styles/navbar.css";
import "./styles/auth.css";
import "./styles/index.css";
import "./styles/dashboard.css";
import "./styles/employer.css"; // Add employer styles

export default function App() {
  const navigate = useNavigate();
  const [role, setRole] = useState(localStorage.getItem("role")); // Initialize role from localStorage

  useEffect(() => {
    if (role) {
      // Redirect to the correct dashboard based on role
      if (role === "employer") {
        navigate("/employer/dashboard");
      } else if (role === "employee") {
        navigate("/employee/dashboard");
      }
    }
  }, [role, navigate]); // Re-run when role changes

  return (
    <AuthProvider>
      <Routes>
        {/* ========================
            PUBLIC ROUTES
        ========================= */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceName" element={<ServiceDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ========================
            PROTECTED ROUTES (with layout)
        ========================= */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <ErrorBoundary>
                  <Routes>
                    {/* ========================
                        EMPLOYEE ROUTES (Updated)
                    ========================= */}
                    <Route path="employee/dashboard" element={<EmployeeDashboard />} />
                    <Route path="employee/mark-attendance" element={<MarkAttendance />} />
                    <Route path="employee/attendance-history" element={<AttendanceHistory />} />
                    <Route path="employee/documents" element={<Documents />} />
                    <Route path="employee/upload-docs" element={<UploadDoc />} />
                    <Route path="employee/my-jobs" element={<MyJobs />} />
                    <Route path="employee/services" element={<ServicesPage />} />
                    <Route path="employee/profile" element={<EmployeeProfile />} />
                    <Route path="employee/payment-history" element={<PaymentHistory />} />
                    <Route path="employee/leave-request" element={<LeaveRequestPage />} /> {/* Leave Request */}

                    {/* ========================
                        EMPLOYER ROUTES (Updated)
                    ========================= */}
                    <Route path="employer/dashboard" element={<EmployerDashboard />} />
                    <Route path="employer/profile" element={<EmployerProfile />} />
                    <Route path="employer/attendance" element={<AttendanceView />} />
                    <Route path="employer/bookings" element={<BookingDetails />} />
                    <Route path="employer/hire" element={<HireEmployee />} />
                    <Route path="employer/payments" element={<Payments />} />
                    <Route path="employer/my-bookings" element={<MyBookings />} />

                    {/* ========================
                        DEFAULT ROUTES (REDIRECT BASED ON ROLE)
                    ========================= */}
                    <Route
                      path="dashboard"
                      element={role === "employer" ? <EmployerDashboard /> : <EmployeeDashboard />}
                    />

                    {/* Fallback route */}
                    <Route
                      path="*"
                      element={
                        <div style={{ padding: "50px", textAlign: "center" }}>
                          <h2>404 - Page Not Found</h2>
                          <p>The page you're looking for doesn't exist.</p>
                        </div>
                      }
                    />
                  </Routes>
                </ErrorBoundary>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
