import React from 'react'; 
import { Link } from "react-router-dom"; 
 
const EmployeeSidebar = () => {
  return ( 
    <div style={{ width: '250px', background: '#2c3e50', color: 'white', padding: '20px' }}> 
      <h3 style={{ color: 'white', marginBottom: '30px' }}>Employee Panel</h3> 
      <ul style={{ listStyle: 'none', padding: 0 }}> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/mark-attendance" style={{ color: 'white', textDecoration: 'none' }}>Mark Attendance</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/attendance-history" style={{ color: 'white', textDecoration: 'none' }}>Attendance History</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/documents" style={{ color: 'white', textDecoration: 'none' }}>Documents</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/upload-docs" style={{ color: 'white', textDecoration: 'none' }}>Upload Docs</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/my-jobs" style={{ color: 'white', textDecoration: 'none' }}>My Jobs</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/services" style={{ color: 'white', textDecoration: 'none' }}>Services</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/payments" style={{ color: 'white', textDecoration: 'none' }}>Payments</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employee/profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</Link></li> 
      </ul> 
    </div> 
  ); 
}; 
 
export default EmployeeSidebar; 
