import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 
 
// Public Pages 
import Home from "./pages/Home"; 
import Services from "./pages/Services"; 
import PublicServiceDetails from "./pages/admin/pages/ServiceDetails";  // RENAMED!
import About from "./pages/About"; 
import Contact from "./pages/Contact"; 
import Login from "./pages/Login"; 
import Signup from "./pages/Signup"; 
 
// Employer Pages 
import EmployerLayout from "./pages/employer/EmployerLayout"; 
import EmployerDashboard from "./pages/employer/EmployerDashboard"; 
import EmployerBookings from "./pages/employer/EmployerBookings"; 
import FindServices from "./pages/employer/FindServices"; 
import EmployerAttendance from "./pages/employer/Attendance"; 
import EmployerPayments from "./pages/employer/Payments"; 
import EmployerProfile from "./pages/employer/Profile"; 
 
// Employee Pages 
import EmployeeLayout from "./pages/employee/EmployeeLayout"; 
import EmployeeDashboard from "./pages/employee/EmployeeDashboard"; 
import MarkAttendance from "./pages/employee/MarkAttendance"; 
import AttendanceHistory from "./pages/employee/Attendance"; 
import Documents from "./pages/employee/Documents"; 
import UploadDoc from "./pages/employee/UploadDoc"; 
import MyJobs from "./pages/employee/MyJobs"; 
import EmployeeServices from "./pages/employee/Services"; 
import EmployeePayments from "./pages/employee/Payments"; 
import EmployeeProfile from "./pages/employee/Profile"; 
 
// Admin Pages 
import AdminLayout from "./components/admin/Layout"; 
import AdminDashboard from './pages/admin/admindashboard'; 
import AdminUsers from "./pages/admin/pages/Users"; 
import AdminBookings from "./pages/admin/pages/Bookings"; 
import AdminApprovals from "./pages/admin/pages/Approvals"; 
import AdminRevenue from "./pages/admin/pages/revenue"; 
import AdminSettings from "./pages/admin/pages/Settings"; 
import AdminSecurity from "./pages/admin/pages/Security"; 
import AdminMonitoring from "./pages/admin/pages/Monitoring"; 
import AdminReports from "./pages/admin/pages/Reports"; 
import AdminAudit from "./pages/admin/pages/Audit"; 
import AdminContracts from "./pages/admin/pages/Contracts"; 
import AdminCompliance from "./pages/admin/pages/Compliance"; 
import AdminServiceDetails from "./pages/admin/pages/ServiceDetails"; 
 
function App() { 
  return ( 
    <Router> 
      <Routes> 
        {/* Public Routes */}
        <Route path="/" element={<Home />} /> 
        <Route path="/services" element={<Services />} /> 
        <Route path="/services/:serviceName" element={<PublicServiceDetails />} />  {/* FIXED */}
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} /> 
 
        {/* Employer Routes */}
        <Route path="/employer" element={<EmployerLayout />}> 
          <Route path="dashboard" element={<EmployerDashboard />} /> 
          <Route path="bookings" element={<EmployerBookings />} /> 
          <Route path="search" element={<FindServices />} /> 
          <Route path="attendance" element={<EmployerAttendance />} /> 
          <Route path="payments" element={<EmployerPayments />} /> 
          <Route path="profile" element={<EmployerProfile />} /> 
        </Route> 
 
        {/* Employee Routes */}
        <Route path="/employee" element={<EmployeeLayout />}> 
          <Route path="dashboard" element={<EmployeeDashboard />} /> 
          <Route path="mark-attendance" element={<MarkAttendance />} /> 
          <Route path="attendance-history" element={<AttendanceHistory />} /> 
          <Route path="documents" element={<Documents />} /> 
          <Route path="upload-docs" element={<UploadDoc />} /> 
          <Route path="my-jobs" element={<MyJobs />} /> 
          <Route path="services" element={<EmployeeServices />} /> 
          <Route path="payments" element={<EmployeePayments />} /> 
          <Route path="profile" element={<EmployeeProfile />} /> 
        </Route> 
 
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}> 
          <Route index element={<AdminDashboard />} /> 
          <Route path="dashboard" element={<AdminDashboard />} /> 
          <Route path="users" element={<AdminUsers />} /> 
          <Route path="bookings" element={<AdminBookings />} /> 
          <Route path="approvals" element={<AdminApprovals />} /> 
          <Route path="revenue" element={<AdminRevenue />} /> 
          <Route path="settings" element={<AdminSettings />} /> 
          <Route path="security" element={<AdminSecurity />} /> 
          <Route path="monitoring" element={<AdminMonitoring />} /> 
          <Route path="reports" element={<AdminReports />} /> 
          <Route path="audit" element={<AdminAudit />} /> 
          <Route path="contracts" element={<AdminContracts />} /> 
          <Route path="compliance" element={<AdminCompliance />} /> 
          <Route path="service-details" element={<AdminServiceDetails />} /> 
        </Route> 
      </Routes> 
    </Router> 
  ); 
} 
 
export default App;