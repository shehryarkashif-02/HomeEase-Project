import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { TaskProvider } from "./context/TaskContext";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

// Public Pages
import Home from "./pages/public/Home";
import Services from "./pages/public/Services";
import ServiceDetails from "./pages/public/ServiceDetails";
import Providers from "./pages/public/Providers";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Employee Module Pages
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeProfile from "./pages/employee/EmployeeProfile";
import MyJobs from "./pages/employee/MyJobs";
import EmployeeTasks from "./pages/employee/EmployeeTasks";
import MarkAttendance from "./pages/employee/MarkAttendance";
import Documents from "./pages/employee/Documents";
import UploadDoc from "./pages/employee/UploadDoc";
import LeaveRequestPage from "./pages/employee/LeaveRequestPage";
import PaymentHistory from "./pages/employee/PaymentHistory";

// Employer Module Pages
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import EmployerProfile from "./pages/employer/EmployerProfile";
import EmployerTasks from "./pages/employer/EmployerTasks";
import AttendanceView from "./pages/employer/AttendanceView";
import HireEmployee from "./pages/employer/HireEmployee";
import Payments from "./pages/employer/Payments";
import MyBookings from "./pages/employer/MyBookings";

// Admin Module Pages (Phases 3–11 Complete)
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersManagement from "./pages/admin/UsersManagement";
import EmployeesManagement from "./pages/admin/EmployeesManagement";
import EmployersManagement from "./pages/admin/EmployersManagement";
import VerifyCNIC from "./pages/admin/VerifyCNIC";
import VerifyDocs from "./pages/admin/VerifyDocs";
import ServicesManagement from "./pages/admin/ServicesManagement";
import BookingsManagement from "./pages/admin/BookingsManagement";
import ContractsManagement from "./pages/admin/ContractsManagement";
import AttendanceManagement from "./pages/admin/AttendanceManagement";
import LeaveManagement from "./pages/admin/LeaveManagement";
import FinancePayments from "./pages/admin/FinancePayments";
import ReviewsManagement from "./pages/admin/ReviewsManagement";
import ComplaintsSupport from "./pages/admin/ComplaintsSupport";
import NotificationsCenter from "./pages/admin/NotificationsCenter";
import ReportsExports from "./pages/admin/ReportsExports";
import AdminAccounts from "./pages/admin/AdminAccounts";
import AuditLogs from "./pages/admin/AuditLogs";
import PlatformSettings from "./pages/admin/PlatformSettings";

// Global Theme Styles
import "./styles/theme.css";
import "./styles/components.css";
import "./styles/navbar.css";
import "./styles/sidebar.css";
import "./styles/layout.css";
import "./styles/auth.css";
import "./styles/dashboard.css";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <TaskProvider>
          <ErrorBoundary>
          <Routes>
            {/* PUBLIC LANDING ROUTES (PublicLayout) */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
            <Route path="/services/:serviceName" element={<PublicLayout><ServiceDetails /></PublicLayout>} />
            <Route path="/providers" element={<PublicLayout><Providers /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* CONVENIENCE ALIAS REDIRECTS */}
            <Route path="/dashboard" element={<Navigate to="/employer/dashboard" replace />} />
            <Route path="/profile" element={<Navigate to="/employer/profile" replace />} />
            <Route path="/employer" element={<Navigate to="/employer/dashboard" replace />} />
            <Route path="/employee" element={<Navigate to="/employee/dashboard" replace />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

            {/* EMPLOYER DASHBOARD ROUTES (DashboardLayout) */}
            <Route path="/employer/dashboard" element={<ProtectedRoute><DashboardLayout><EmployerDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/hire" element={<ProtectedRoute><DashboardLayout><HireEmployee /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/bookings" element={<ProtectedRoute><DashboardLayout><MyBookings /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/tasks" element={<ProtectedRoute><DashboardLayout><EmployerTasks /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/attendance" element={<ProtectedRoute><DashboardLayout><AttendanceView /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/payments" element={<ProtectedRoute><DashboardLayout><Payments /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employer/profile" element={<ProtectedRoute><DashboardLayout><EmployerProfile /></DashboardLayout></ProtectedRoute>} />

            {/* EMPLOYEE DASHBOARD ROUTES (DashboardLayout) */}
            <Route path="/employee/dashboard" element={<ProtectedRoute><DashboardLayout><EmployeeDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/profile" element={<ProtectedRoute><DashboardLayout><EmployeeProfile /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/my-jobs" element={<ProtectedRoute><DashboardLayout><MyJobs /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/tasks" element={<ProtectedRoute><DashboardLayout><EmployeeTasks /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/attendance" element={<ProtectedRoute><DashboardLayout><MarkAttendance /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/mark-attendance" element={<ProtectedRoute><DashboardLayout><MarkAttendance /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/attendance-history" element={<ProtectedRoute><DashboardLayout><MarkAttendance /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/documents" element={<ProtectedRoute><DashboardLayout><Documents /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/upload-docs" element={<ProtectedRoute><DashboardLayout><UploadDoc /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/leave-request" element={<ProtectedRoute><DashboardLayout><LeaveRequestPage /></DashboardLayout></ProtectedRoute>} />
            <Route path="/employee/payment-history" element={<ProtectedRoute><DashboardLayout><PaymentHistory /></DashboardLayout></ProtectedRoute>} />

            {/* ADMIN DASHBOARD ROUTES (Dedicated AdminLayout — All 17 Live Modules) */}
            <Route path="/admin/dashboard" element={<ProtectedRoute><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute><AdminLayout><UsersManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/employees" element={<ProtectedRoute><AdminLayout><EmployeesManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/employers" element={<ProtectedRoute><AdminLayout><EmployersManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/verify-cnic" element={<ProtectedRoute><AdminLayout><VerifyCNIC /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/verify-docs" element={<ProtectedRoute><AdminLayout><VerifyDocs /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/services" element={<ProtectedRoute><AdminLayout><ServicesManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute><AdminLayout><BookingsManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/contracts" element={<ProtectedRoute><AdminLayout><ContractsManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/attendance" element={<ProtectedRoute><AdminLayout><AttendanceManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/leaves" element={<ProtectedRoute><AdminLayout><LeaveManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/payments" element={<ProtectedRoute><AdminLayout><FinancePayments /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/reviews" element={<ProtectedRoute><AdminLayout><ReviewsManagement /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/complaints" element={<ProtectedRoute><AdminLayout><ComplaintsSupport /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/notifications" element={<ProtectedRoute><AdminLayout><NotificationsCenter /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute><AdminLayout><ReportsExports /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/admins" element={<ProtectedRoute><AdminLayout><AdminAccounts /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/audit-logs" element={<ProtectedRoute><AdminLayout><AuditLogs /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/profile" element={<ProtectedRoute><AdminLayout><EmployerProfile /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute><AdminLayout><PlatformSettings /></AdminLayout></ProtectedRoute>} />

            {/* Fallback 404 Route */}
            <Route
              path="*"
              element={
                <PublicLayout>
                  <div style={{ padding: "100px 24px", textAlign: "center", minHeight: "60vh" }}>
                    <h1 style={{ fontSize: "48px", fontWeight: 800, color: "#00796b" }}>404</h1>
                    <h2>Page Not Found</h2>
                    <p style={{ color: "#64748b", margin: "16px 0 24px 0" }}>The page you are looking for does not exist or has been moved.</p>
                    <Link to="/" className="he-btn he-btn-primary">Return To Home</Link>
                  </div>
                </PublicLayout>
              }
            />
          </Routes>
        </ErrorBoundary>
        </TaskProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
